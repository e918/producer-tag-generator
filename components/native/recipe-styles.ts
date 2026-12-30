export const recipeStyles = `
:root {
  --bg: #16130f;
  --bg-raised: #221c16;
  --ink: #f4efe6;
  --ink-soft: #cbbfae;
  --line: #3a3128;
  --accent: #e2a15a;
  --accent-ink: #1a120c;
  --accent-deep: #c4843a;
  --danger: #e07a62;
  --font-display: "Fraunces", "Iowan Old Style", Palatino, serif;
  --font-text: "Outfit", "Avenir Next", "Segoe UI", sans-serif;
  --radius: 14px;
  --radius-sm: 8px;
  --content: min(72rem, calc(100% - 2.4rem));
  --measure: 68ch;
}
* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body {
  margin: 0;
  background: var(--bg);
  color: var(--ink);
  font-family: var(--font-text);
  font-size: 1.05rem;
  line-height: 1.55;
}
h1, h2, h3 { font-family: var(--font-display); font-weight: 560; letter-spacing: -0.02em; text-wrap: balance; line-height: 1.15; }
p { text-wrap: pretty; }
a { color: var(--accent); }
.ss-skip {
  position: absolute;
  left: 0.6rem;
  top: -4rem;
  background: var(--accent);
  color: var(--accent-ink);
  padding: 0.6rem 0.9rem;
  z-index: 20;
}
.ss-skip:focus { top: 0.6rem; }
.site-header, .site-footer, .page-main { width: min(72rem, calc(100% - 2.4rem)); margin-inline: auto; }
.site-header {
  display: flex;
  align-items: center;
  gap: 1rem;
  min-height: 4.2rem;
  padding: 0.6rem 0;
}
.brand {
  display: flex;
  align-items: center;
  gap: 0.55rem;
  color: var(--ink);
  text-decoration: none;
  font-family: var(--font-display);
  font-size: 1.15rem;
  line-height: 1.2;
}
.brand img { width: 2rem; height: 2rem; }
.site-nav { display: flex; gap: 0.35rem 1rem; margin-left: auto; align-items: center; }
.site-nav a { color: var(--ink-soft); text-decoration: none; min-height: 44px; display: inline-flex; align-items: center; }
.site-nav a[aria-current="page"] { color: var(--ink); }
.menu-toggle { display: none; min-height: 44px; min-width: 44px; }
.page-main { padding-bottom: 4rem; }
.tool-title { font-size: clamp(2rem, 4vw, 2.75rem); margin: 0.4rem 0 0.8rem; }
.tag-tool { display: grid; gap: 1rem; }
.tag-board {
  background: var(--bg-raised);
  border-radius: var(--radius);
  padding: 1.1rem;
  display: grid;
  gap: 0.9rem;
}
.tag-field { display: grid; gap: 0.35rem; }
.tag-field label, .tag-choice legend { font-size: 0.95rem; color: var(--ink-soft); }
.tag-field input[type="text"], .tag-field input:not([type]) {
  width: 100%;
  min-height: 48px;
  border: 2px solid var(--line);
  border-radius: var(--radius-sm);
  background: #120f0c;
  color: var(--ink);
  font: inherit;
  padding: 0.4rem 0.7rem;
}
.tag-field input:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }
.tag-hint, .tag-fine, .tag-meta { color: var(--ink-soft); font-size: 0.92rem; margin: 0; }
.tag-choice { border: 0; margin: 0; padding: 0; display: grid; gap: 0.4rem; }
.tag-chips, .tag-styles { display: flex; flex-wrap: wrap; gap: 0.45rem; }
.tag-chips label, .tag-styles label {
  min-height: 44px;
  display: inline-flex;
  align-items: center;
  padding: 0.35rem 0.75rem;
  border-radius: 999px;
  background: #120f0c;
  color: var(--ink);
  cursor: pointer;
}
.tag-chips label.is-on, .tag-styles label.is-on { background: var(--accent); color: var(--accent-ink); }
.tag-chips input, .tag-styles input { position: absolute; width: 1px; height: 1px; margin: 0; opacity: 0; }
.tag-go, .tag-play, .tag-file, button[data-shipsite-retry-config] {
  min-height: 48px;
  border: 0;
  border-radius: var(--radius-sm);
  background: var(--accent-deep);
  color: #1a120c;
  font: inherit;
  font-weight: 650;
  cursor: pointer;
  padding: 0.55rem 1rem;
}
.tag-go { width: 100%; font-size: 1.15rem; }
.tag-go[aria-disabled="true"] { opacity: 0.55; }
.tag-go:hover, .tag-play:hover, .tag-file:hover, button[data-shipsite-retry-config]:hover { background: var(--accent); cursor: pointer; }
.tag-go:active, .tag-play:active, .tag-file:active { background: #a86e2c; }
.tag-go:focus-visible, .tag-play:focus-visible, .tag-file:focus-visible, .tag-quiet:focus-visible { outline: 2px solid var(--ink); outline-offset: 2px; }
.tag-quiet {
  background: transparent;
  color: var(--accent);
  border: 0;
  min-height: 44px;
  text-decoration: underline;
  font: inherit;
  cursor: pointer;
  padding: 0;
}
.tag-bar { height: 8px; background: #120f0c; border-radius: 99px; overflow: hidden; }
.tag-bar span { display: block; height: 100%; background: var(--accent); transform-origin: left center; }
.tag-result { display: grid; gap: 0.6rem; background: #2a211a; border-radius: var(--radius); padding: 1rem; }
.tag-result-line { font-family: var(--font-display); font-size: 1.6rem; margin: 0; }
.tag-transport, .tag-downloads, .tag-sample-actions { display: flex; gap: 0.6rem; align-items: center; flex-wrap: wrap; }
.tag-seek { display: flex; align-items: center; gap: 0.5rem; flex: 1; min-width: 8rem; }
.tag-seek input { flex: 1; accent-color: var(--accent); min-height: 44px; }
.tag-sample { display: grid; gap: 0.3rem; }
.tag-error { display: grid; gap: 0.5rem; color: var(--danger); }
.site-footer { padding: 2rem 0 3rem; color: var(--ink-soft); display: grid; gap: 1rem; }
.footer-groups { display: grid; grid-template-columns: repeat(auto-fit, minmax(11rem, 1fr)); gap: 1rem; }
.footer-groups a { color: var(--ink-soft); text-decoration: none; display: inline-flex; min-height: 44px; align-items: center; margin-right: 0.8rem; }
.prose { max-width: var(--measure); display: grid; gap: 0.8rem; }
.prose h2 { font-size: 1.55rem; margin: 1.4rem 0 0.2rem; }
.page-band { padding: 1.2rem 0; }
@media (max-width: 760px) {
  .menu-toggle { display: inline-flex; align-items: center; justify-content: center; margin-left: auto; background: transparent; color: var(--ink); border: 2px solid var(--line); border-radius: var(--radius-sm); }
  .site-nav { display: none; }
  .site-nav.is-open { display: flex; flex-direction: column; position: absolute; inset: 4.2rem 0 auto; background: var(--bg-raised); padding: 0.6rem 1.2rem 1rem; z-index: 8; }
  .site-header { position: relative; }
}
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .tag-bar span { transition: none; }
}
`;
