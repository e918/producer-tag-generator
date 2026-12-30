// The site's own visual recipe, written by the design stage and owned by the
// site's engineer from then on. PageRenderer links it in every page's <head>.
// The page's geometry is the platform's layout kit (app/frame.css); the site's
// look is this recipe and the styles its engineer writes. Rules that fetch,
// execute or cover the page are not allowed in it.
export const recipeStyles: string = ":root{--background:#16191E;--surface:#22272E;--text:#F2EDE4;--accent:#E8A317;--secondary:#8E96A3;--on-accent:#1A1408;--line:#3A4048;--radius:10px}html,body{background:var(--background);color:var(--text);font-family:var(--font)}h1,h2,h3{font-family:var(--headingFont);font-weight:650;letter-spacing:-0.015em}.ss-primary{background:var(--accent);color:var(--on-accent);border-radius:var(--radius)}.ss-primary:hover{background:#F0B02A}.ss-primary:focus-visible{outline:2px solid var(--text);outline-offset:3px}.ss-primary[aria-disabled=true]{opacity:0.55}";
