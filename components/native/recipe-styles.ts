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
a { color: var(--accent); text-decoration: underline; text-underline-offset: 0.16em; }
:root { --on-accent: #1a1208; }
a.ss-primary, button.ss-primary, .ss-primary { color: #1a1208; background: var(--accent); text-decoration: none; }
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
.page-main { width: 100%; margin-inline: 0; }
.site-header .brand span { white-space: normal; }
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
.ss-hero > .ss-hero-head > :is(h1, :has(h1)) {
  font-size: clamp(1.35rem, 2.4vw, 1.85rem);
  line-height: 1.08;
  margin-block-end: 0.2rem;
}
.ss-hero { padding-block: 0.35rem 0.4rem; row-gap: 0.35rem; }
.ss-hero-tool { margin-block: 0; }
.tag-tool { display: grid; gap: 0.55rem; background: transparent; border-radius: 0; }
.tag-board {
  background: var(--bg-raised);
  border-radius: var(--radius);
  padding: 1.1rem 1.15rem 1.15rem;
  display: grid;
  gap: 0.85rem;
}
.tag-row { display: grid; gap: 0.7rem; min-width: 0; max-width: 100%; }
.tag-field select { width: 100%; max-width: 100%; }
.tag-pair { display: grid; grid-template-columns: minmax(0, 1fr); gap: 0.55rem; align-items: end; }
@media (min-width: 900px) {
  .tag-row { grid-template-columns: minmax(9rem, 1.1fr) minmax(0, 1.5fr) minmax(0, 0.9fr); align-items: end; gap: 0.75rem; }
  .tag-pair { grid-template-columns: minmax(0, 1.2fr) minmax(0, 0.8fr); }
  .tag-board { padding: 1.35rem 1.4rem 1.3rem; gap: 1rem; }
}
.tag-field { display: grid; gap: 0.28rem; min-width: 0; }
.tag-field label, .tag-choice legend { font-size: 0.92rem; line-height: 1.2; color: var(--ink-soft); }
.tag-field input[type="text"], .tag-field input:not([type]), .tag-field select {
  width: 100%;
  max-width: 100%;
  min-width: 0;
  box-sizing: border-box;
  min-height: 48px;
  height: 48px;
  overflow: hidden;
  text-overflow: ellipsis;
  border: 2px solid var(--line);
  border-radius: var(--radius-sm);
  background: #120f0c;
  color: var(--ink);
  font: inherit;
  font-size: 1.05rem;
  padding: 0.35rem 0.7rem;
}
.tag-more[hidden] { display: none; }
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
.tag-pairs { display: grid; gap: 0.7rem; margin-top: 1.5rem; padding-top: 1.2rem; border-top: 1px solid var(--line); }
.tag-pairs h2 { font-family: var(--font-display); font-size: 1.7rem; margin: 0; }
.tag-pair-list { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 0.7rem; margin: 0; padding: 0; list-style: none; }
.tag-pair-list li { display: grid; gap: 0.35rem; padding: 0.75rem; background: #2a211a; border-radius: var(--radius); }
.tag-pair-list p { margin: 0; }
.tag-pair-line { color: var(--ink-soft); }
.tag-pair-plays { display: flex; flex-wrap: wrap; gap: 0.45rem; }
.tag-pair-plays button { min-height: 44px; border: 0; border-radius: 999px; background: #120f0c; color: var(--ink); font: inherit; cursor: pointer; padding: 0.35rem 0.75rem; }
.tag-pair-plays button[aria-pressed="true"] { background: var(--accent); color: var(--accent-ink); }
@media (max-width: 800px) { .tag-pair-list { grid-template-columns: 1fr; } }
.tag-chips label, .tag-styles label { gap: 0.4rem; }
.tag-chips input, .tag-styles input {
  width: 1.05rem;
  height: 1.05rem;
  margin: 0;
  accent-color: var(--accent-ink);
  cursor: pointer;
}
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
.tag-go { width: 100%; justify-self: stretch; font-size: 1.05rem; min-height: 52px; height: 52px; padding: 0.45rem 1rem; }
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
.tag-transport, .tag-downloads, .tag-sample-actions { display: flex; gap: 0.6rem; align-items: center; flex-wrap: wrap; min-width: 0; }
.tag-seek { display: flex; align-items: center; gap: 0.5rem; flex: 1 1 8rem; min-width: 0; max-width: 100%; }
.tag-seek input { flex: 1 1 auto; width: 100%; min-width: 0; accent-color: var(--accent); min-height: 44px; }
.tag-sample { display: grid; gap: 0.3rem; margin-top: 0.4rem; }
.tag-error { display: grid; gap: 0.5rem; color: var(--danger); }
.site-footer { color: var(--ink-soft); }
.footer-groups { display: grid; grid-template-columns: repeat(auto-fit, minmax(11rem, 1fr)); gap: 1rem; }
.footer-groups a { color: var(--ink-soft); text-decoration: none; display: inline-flex; min-height: 44px; align-items: center; margin-right: 0.8rem; }
.prose { max-width: var(--measure); display: grid; gap: 0.8rem; }
.prose h2 { font-size: 1.55rem; margin: 1.4rem 0 0.2rem; }
.page-band { padding: 1.2rem 0; }
@media (max-width: 899px) {
  .tag-field label { font-size: 0.82rem; }
  .tag-field input[type="text"], .tag-field input:not([type]), .tag-field select { min-height: 44px; height: 44px; font-size: 1rem; }
  .tag-board { padding: 0.85rem 0.75rem 0.9rem; gap: 0.6rem; }
  .tag-row { gap: 0.5rem; }
  .tag-go { min-height: 48px; height: 48px; }
  .ss-hero > .ss-hero-head > :is(h1, :has(h1)) { font-size: 1.35rem; margin-block-end: 0.1rem; }
  .ss-hero { padding-block: 0.2rem 0.25rem; }
}
@media (max-width: 760px) {
  .site-header .ss-header-links { display: none; }
  .site-header .ss-menu { display: inline-flex; }
}
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .tag-bar span { transition: none; }
}
.page-guide main, .page-define main, .page-method main, .page-about main,
.page-compare main, .page-legal main {
  padding-block: 1.4rem 3.5rem;
  display: grid;
  gap: 1.6rem;
}
.guide-head, .define-head, .method-head, .about-head, .compare-head, .legal-head, .page-head {
  display: grid;
  gap: 0.55rem;
  max-width: var(--measure);
  margin-inline: 0;
  width: 100%;
}
.guide-head h1, .define-head h1, .method-head h1, .about-head h1, .compare-head h1, .legal-head h1 {
  font-size: clamp(2rem, 4vw, 3.1rem);
  margin: 0;
}
.guide-head p, .define-lede, .method-head p, .about-head p, .compare-head p, .legal-head p {
  margin: 0;
  color: var(--ink-soft);
  max-width: 68ch;
}
.guide-paths { display: flex; flex-wrap: wrap; gap: 0.4rem 1.1rem; }
.guide-path {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  padding: 0.35rem 0.95rem;
  background: var(--accent);
  color: var(--accent-ink);
  text-decoration: none;
  border-radius: var(--radius-sm);
  font-weight: 650;
}
.page-column, .guide-grid, .method-split, .page-return, .cookie-main, .cookie-aside,
.about-cols, .compare-pair, .define-stack, .legal-notes, .legal-clauses {
  width: 100%;
  max-width: none;
  margin-inline: 0;
}
.guide-grid {
  display: grid;
  gap: 1.4rem;
}
@media (min-width: 900px) {
  .guide-grid { grid-template-columns: 1fr 1fr; gap: 1.2rem 1.6rem; align-items: start; }
  .guide-grid > :first-child { grid-column: 1 / -1; }
}
.define-stack { list-style: none; margin: 0; padding: 0; display: grid; gap: 0; }
.define-stack > li { padding-block: 1.2rem; }
.define-stack > li + li { border-top: 0; }
.define-n {
  display: block;
  font-family: var(--font-display);
  font-size: 1.8rem;
  color: var(--accent);
  line-height: 1;
  margin-bottom: 0.3rem;
}
.method-split { display: grid; gap: 1.4rem; width: 100%; margin-inline: 0; }
@media (min-width: 900px) {
  .method-split { grid-template-columns: 1.1fr 0.9fr; gap: 1.6rem; align-items: start; }
  .method-voices { max-width: 78ch; }
}
.about-cols { display: grid; gap: 1.2rem; }
@media (min-width: 900px) {
  .about-cols { grid-template-columns: 1fr 1fr; gap: 1.6rem; align-items: start; }
}
.compare-pair { display: grid; gap: 1.2rem; }
@media (min-width: 900px) {
  .compare-pair { grid-template-columns: 1fr 1fr; gap: 1.4rem; align-items: start; }
}
.compare-row { padding-block: 0.2rem; }
.legal-notes, .legal-clauses { margin: 0; padding: 0; display: grid; gap: 1.1rem; }
.legal-notes > .ss-section { padding-inline: 0; }
.legal-clauses { list-style: decimal; padding-inline-start: 1.4rem; }
.legal-notes > div, .legal-clauses > li { max-width: 72ch; }
.page-cookies main { display: block; }
.cookie-main { max-width: 68ch; }
.cookie-aside {
  margin-top: 1.4rem;
  background: var(--bg-raised);
  border-radius: var(--radius);
  padding: 1.1rem 1.15rem;
  max-width: 36rem;
}
.page-return { margin: 0.4rem 0 0; }
.page-return a {
  display: inline-flex;
  align-items: center;
  min-height: 44px;
  font-weight: 650;
}
.copy-list, .copy-steps { display: grid; gap: 0.7rem; padding-inline-start: 1.15rem; }
.copy-list li, .copy-steps li { display: grid; gap: 0.15rem; }
.prose table, .ss-scroll table { border-collapse: collapse; width: 100%; }
.ss-scroll th, .ss-scroll td { text-align: left; padding: 0.45rem 0.7rem; vertical-align: top; }
.ss-scroll th { color: var(--ink-soft); font-weight: 650; }
.ss-scroll tr + tr td { border-top: 1px solid var(--line); }
.contact-form { display: grid; gap: 0.7rem; max-width: 36rem; }
.contact-form label { display: grid; gap: 0.3rem; color: var(--ink-soft); }
.contact-form input, .contact-form textarea {
  width: 100%;
  min-height: 48px;
  border: 2px solid var(--line);
  border-radius: var(--radius-sm);
  background: #120f0c;
  color: var(--ink);
  font: inherit;
  padding: 0.5rem 0.7rem;
}
.contact-form textarea { min-height: 8rem; }
.contact-form button {
  min-height: 48px;
  border: 0;
  border-radius: var(--radius-sm);
  background: var(--accent-deep);
  color: #1a120c;
  font: inherit;
  font-weight: 650;
  cursor: pointer;
}
.contact-form button:hover { background: var(--accent); }
.contact-form button:disabled { opacity: 0.55; cursor: not-allowed; }
`;
