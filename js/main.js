// entry point: page content first (so the nav knows which section it's in),
// then the shared pieces
import { initGrid } from "./grid.js";
import { renderNav } from "./nav.js";
import { renderFooter } from "./footer.js";
import { initReveal } from "./reveal.js";
import { initLightbox } from "./lightbox.js";

const page = document.body.dataset.page;

initGrid();

if (page === "home") {
  const { renderHome } = await import("./home.js");
  renderHome();
} else if (page === "dev" || page === "design") {
  const { renderWorks } = await import("./works.js");
  renderWorks(page);
} else if (page === "work") {
  const { renderCase } = await import("./case.js");
  await renderCase();
}

renderNav(page, document.body.dataset.section);
renderFooter();
initLightbox();
initReveal();
