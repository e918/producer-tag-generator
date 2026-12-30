import { chromium, webkit } from "playwright";

const url = process.env.SHIPSITE_URL;
const browserName = process.env.SHIPSITE_BROWSER || "chromium";
if (!url) {
  console.error("SHIPSITE_URL is required");
  process.exit(1);
}

const controls = [];
const downloads = [];
const overflow = [];
const consoleErrors = [];
const failedRequests = [];
const share = { ok: false, detail: "no share link" };

function note(list, name, ok, detail) {
  list.push({ name, ok, detail });
}

function ignoreConsole(text) {
  return text.includes("[Report Only]") || text.includes("report-only mode") || text.includes("Content-Security-Policy");
}

function attach(page) {
  page.on("console", (msg) => {
    if (msg.type() === "error" && !ignoreConsole(msg.text())) consoleErrors.push(msg.text().slice(0, 180));
  });
  page.on("requestfailed", (req) => {
    const target = req.url();
    if (target.startsWith(url)) failedRequests.push(`${req.failure()?.errorText || "failed"} ${target}`.slice(0, 180));
  });
  page.on("response", (res) => {
    if (res.status() >= 400 && res.url().startsWith(url) && !res.url().includes("/api/")) {
      failedRequests.push(`${res.status()} ${res.url()}`.slice(0, 180));
    }
  });
}

async function openPage(browser, path, contextOptions) {
  const context = await browser.newContext(contextOptions || { viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();
  attach(page);
  const response = await page.goto(url.replace(/\/$/, "") + path, { waitUntil: "domcontentloaded", timeout: 60000 });
  if (!response || response.status() >= 400) throw new Error(`${path} status ${response?.status()}`);
  return { context, page };
}

async function selectValue(page, root, input, value) {
  const select = root.locator(`[data-tool-input='${input}']`);
  await select.selectOption(value);
  const got = await select.inputValue();
  note(controls, `${input}-${value}`, got === value, got);
}

async function generateAndWait(page, root, timeout) {
  const start = root.locator("[data-tool-start]");
  const startLabel = (await start.innerText()).trim();
  note(controls, "start-ready", /generate/i.test(startLabel), startLabel);
  await start.click();
  await page.waitForFunction(
    () => {
      const node = document.querySelector("[data-tool='producer-tag']");
      return node && (node.getAttribute("data-state") === "success" || node.getAttribute("data-state") === "error");
    },
    null,
    { timeout },
  );
  return root.getAttribute("data-state");
}

async function driveTool(page, label) {
  const root = page.locator("[data-tool='producer-tag']");
  await root.waitFor({ timeout: 20000 });
  const name = root.locator("[data-tool-input='name']");
  await name.fill("Leo");
  note(controls, `${label}-name`, (await name.inputValue()) === "Leo", await name.inputValue());

  for (const form of ["prod-by", "made-this", "on-the-track", "custom"]) {
    await selectValue(page, root, "line", form);
  }
  const custom = root.locator("[data-tool-input='custom']");
  await custom.fill("Leo on the beat");
  note(controls, `${label}-custom`, (await custom.inputValue()) === "Leo on the beat", await custom.inputValue());
  await selectValue(page, root, "line", "on-the-beat");

  const styleInputs = root.locator("[data-tool-input='style']");
  const styleCount = await styleInputs.count();
  note(controls, `${label}-six-styles`, styleCount === 6, String(styleCount));
  for (const style of ["whisper-female", "high-female", "robot", "stutter", "walkie-talkie", "deep-male"]) {
    const radio = root.locator(`[data-tool-input='style'][value='${style}']`);
    await radio.check();
    note(controls, `${label}-style-${style}`, await radio.isChecked(), style);
  }
  const pairCount = await page.locator("[data-style-pair]").count();
  note(controls, `${label}-six-pairs`, pairCount === 6, String(pairCount));

  const state = await generateAndWait(page, root, 180000);
  const output = ((await root.locator("[data-tool-output]").first().textContent()) || "").trim();
  note(controls, `${label}-result`, state === "success" && /Leo on the beat/.test(output), `${state}: ${output.slice(0, 90)}`);
  if (state !== "success") return;

  const play = root.locator("[data-tool-action='play']");
  await play.click();
  await page.waitForTimeout(500);
  const playing = await page.evaluate(() => {
    const audio = document.querySelector("[data-tool='producer-tag'] audio");
    return audio ? { paused: audio.paused, time: audio.currentTime } : null;
  });
  const playLabel = ((await play.getAttribute("aria-label")) || "").toLowerCase();
  note(controls, `${label}-play`, Boolean(playing && !playing.paused && playLabel.includes("pause")), JSON.stringify(playing) + " " + playLabel);

  await play.click();
  await page.waitForTimeout(250);
  const paused = await page.evaluate(() => document.querySelector("[data-tool='producer-tag'] audio")?.paused);
  const pauseLabel = ((await play.getAttribute("aria-label")) || "").toLowerCase();
  note(controls, `${label}-pause`, paused === true && pauseLabel.includes("play"), `paused=${paused} label=${pauseLabel}`);

  const seek = root.locator("[data-tool-action='seek']");
  await seek.fill("1");
  await page.waitForTimeout(150);
  const time = await page.evaluate(() => document.querySelector("[data-tool='producer-tag'] audio")?.currentTime || 0);
  note(controls, `${label}-seek`, time > 0.2, `currentTime=${time}`);

  for (const kind of ["wav", "mp3"]) {
    const [download] = await Promise.all([
      page.waitForEvent("download", { timeout: 20000 }),
      root.locator(`[data-tool-action='download-${kind}']`).click(),
    ]);
    const stream = await download.createReadStream();
    const chunks = [];
    for await (const chunk of stream) chunks.push(chunk);
    const bytes = Buffer.concat(chunks);
    const head = bytes.subarray(0, 4).toString("latin1");
    const okType = kind === "wav" ? head === "RIFF" : head.startsWith("ID3") || (bytes[0] === 0xff && (bytes[1] & 0xe0) === 0xe0);
    note(downloads, `${label}-${kind}`, bytes.length > 1000 && okType, `${head}/${bytes.length}`);
  }
}

async function measureOverflow(page, label) {
  const extra = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  if (extra > 1) overflow.push({ name: label, ok: false, detail: `scrollWidth +${extra}` });
}

const engine = browserName === "webkit" ? webkit : chromium;
const browser = await engine.launch();
try {
  const desktop = await openPage(browser, "/");
  await driveTool(desktop.page, "home");
  await measureOverflow(desktop.page, "home-1440");

  const maker = await openPage(browser, "/producer-tag-maker/");
  const makerRoot = maker.page.locator("[data-tool='producer-tag']");
  await makerRoot.waitFor();
  await makerRoot.locator("[data-tool-input='name']").fill("Nova");
  note(controls, "maker-name", (await makerRoot.locator("[data-tool-input='name']").inputValue()) === "Nova", "Nova");
  await measureOverflow(maker.page, "maker-1440");

  const free = await openPage(browser, "/free-producer-tag-maker/");
  const freeRoot = free.page.locator("[data-tool='producer-tag']");
  await freeRoot.locator("[data-tool-input='line']").selectOption("custom");
  note(controls, "free-custom", await freeRoot.locator("[data-tool-input='custom']").isVisible(), "custom field");
  await measureOverflow(free.page, "free-1440");

  const contact = await openPage(browser, "/contact/");
  await contact.page.locator("input[name='email']").fill("leo@example.com");
  await contact.page.locator("textarea[name='message']").fill("A question about the tag generator.");
  await contact.page.locator("form[data-shipsite-contact] button[type='submit']").click();
  await contact.page.waitForFunction(
    () => (document.querySelector("[data-shipsite-status]")?.textContent || "").trim().length > 0,
    null,
    { timeout: 15000 },
  );
  const status = ((await contact.page.locator("[data-shipsite-status]").textContent()) || "").trim();
  note(controls, "contact-status", status.length > 0, status.slice(0, 80));
  await measureOverflow(contact.page, "contact-1440");

  if (browserName === "chromium") {
    const phone = await browser.newContext({
      viewport: { width: 390, height: 844 },
      isMobile: true,
      hasTouch: true,
    });
    await phone.addInitScript(() => { delete Navigator.prototype.gpu; });
    const page = await phone.newPage();
    attach(page);
    await page.goto(url.replace(/\/$/, "") + "/", { waitUntil: "domcontentloaded", timeout: 60000 });
    const root = page.locator("[data-tool='producer-tag']");
    await root.waitFor();
    const box = await root.boundingBox();
    note(controls, "phone-tool-visible", Boolean(box && box.y < 844), box ? `y=${Math.round(box.y)}` : "missing");
    await root.locator("[data-tool-input='name']").fill("Leo");
    await root.locator("[data-tool-start]").click();
    await page.waitForFunction(
      () => {
        const node = document.querySelector("[data-tool='producer-tag']");
        return node && (node.getAttribute("data-state") === "success" || node.getAttribute("data-state") === "error");
      },
      null,
      { timeout: 180000 },
    );
    const state = await root.getAttribute("data-state");
    note(controls, "phone-result", state === "success", state || "none");
    const extra = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    if (extra > 1) overflow.push({ name: "home-390", ok: false, detail: `scrollWidth +${extra}` });
    await phone.close();
  }

  await desktop.context.close();
  await maker.context.close();
  await free.context.close();
  await contact.context.close();
} finally {
  await browser.close();
}

const failed = [...controls, ...downloads].filter((item) => !item.ok);
const report = { controls, downloads, share, overflow, consoleErrors, failedRequests };
console.log("VERIFY_LIVE " + JSON.stringify(report));
if (failed.length || overflow.length || consoleErrors.length || failedRequests.length) process.exit(1);
