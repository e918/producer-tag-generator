# Site memory

<!-- site-memory/1 -->

What this site's agents (the engineer, its repairs, the designer and the maker) decided and learned, so a mistake fixed once stays fixed.
Every build, repair and design run reads it first. It is your file: edit, add or delete any line, and add sections of your own.
One line per entry: `- date · what — why: reason (from where)`.
An owner decision that relays your words reads `- date · intent — owner's words: "…" — examples, not rules: … — why: …`: your words kept verbatim, the intent in one sentence, and what you named only as an example.

## Owner decisions
- 2026-12-30 · 首版必须六种风格含 Walkie-Talkie，并在首屏工具下有六组 Leo dry/wet 对比；当前构建不能吸收时只做一次紧接着修的变更，不重开完整规划。 — owner's words: "六种必须同时出现在首屏工具的风格选择、实际合成处理和验收里。第六种 Walkie-Talkie 用 Kokoro bm_george、速度 1.00×、500 Hz 高通和 2800 Hz 低通，原样参考 FFmpeg 增益 +6 dB、7-bit acrusher 混合 40%、压缩 8:1、makeup=3，按 140 BPM 做 0.5 拍双声道交替延迟，反馈 0.35 共 3 次，不加混响。首页在首屏工具下补六组可播放的效果前后对比。当前运行如果不能吸收改动，就只登记一次紧接着修的变更，别停当前构建、别重复开完整规划。" — why: 设计稿写成五种，漏了 Walkie-Talkie。主人要求优先在做页面时补上，构建中途无法改源码。 (from dijiang:turn_075e1a62184d41a9a135)
- 2026-12-30 · Only the first release to the free workers.dev URL is approved as a trial. No domain purchase or binding, payments, plan upgrade, search or sitemap submission, backlinks, or daily growth. Trial pages must send X-Robots-T — owner's words: "允许首次自动上线到免费的 workers.dev 临时网址，当试用版。仅批准这一站的免费 workers.dev 首次发布，其他在线动作没有授权。不要购买或绑定域名、开收款、升级套餐、提交搜索引擎或站点地图、发外链或开启每日增长。" (from dijiang:turn_a8f535f54c19416998c0)

## Never do
_(none yet)_

## Product decisions
- 2026-12-30 · Walkie-Talkie preset was cut from the research note: bm_george, speed 1.00x, HPF 500 Hz, LPF 2.8 kHz, gain +6 dB, 7-bit distortion at 40%, compression 8:1, makeup 3; delay 0.5 beats / feedback 0.35 / 3 echoes; no reverb. (from dijiang:turn_a8f535f54c19416998c0)
- 2026-12-30 · English producer tag generator for beat sellers. Free in-browser Kokoro 82M tags, six presets from make.py, no pricing, no voice cloning or real artist imitation. (from dijiang:turn_a8f535f54c19416998c0)

## Open issues
- 2026-12-30 · Home first screen was not rendered: the owner's Cloudflare browser allowance was already spent, so render_draft cannot run until that allowance resets. — why: render_draft returned owner_browser_unavailable:daily_allowance_spent. The draft exists with empty, working, success, playing (Pause) and error states, but no measured screenshots. (from run_4d1ffa2a-9ee-design)

## Lessons
- 2026-12-30 · Kokoro single-thread pin must set env.backends.onnx.wasm (numThreads=1, proxy=false), not only a top-level env.wasm that transformers 3.5.1 does not export. — why: transformers 3.5.1 env.d.ts exposes wasm under backends.onnx. A pin on env.wasm alone leaves ONNX waiting on SharedArrayBuffer. (from run_c9aa3741-0a0)
