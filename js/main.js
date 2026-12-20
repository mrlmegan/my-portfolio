// entry point: the page first, then the shared pieces. there is one page now; the old
// project pages (menkai.html, ...) send you to their place on it (index.html#menkai)
import { inject } from '@vercel/analytics';
import { renderNav } from "./nav.js";
import { initLightbox } from "./lightbox.js";
import { roll } from "./roll.js";

// Initialize Vercel Analytics
inject();

// the doodles first: the home page lights the one whose page is open
renderNav();

if (document.body.dataset.page === "home") {
  const { renderHome } = await import("./home.js");
  renderHome();
}

roll();
initLightbox();
// everything is drawn: the prerender (tools/prerender.mjs) waits for this before it copies the page
document.documentElement.classList.add("reveal-ready");
