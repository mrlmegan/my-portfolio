// entry point: shared pieces first, then whatever the page needs
import { initGrid } from "./grid.js";
import { renderNav } from "./nav.js";
import { initReveal } from "./reveal.js";

const page = document.body.dataset.page;

initGrid();
renderNav(page, document.body.dataset.section);

if (page === "home") {
  const { renderHome } = await import("./home.js");
  renderHome();
}

initReveal();

console.log(`%cmegan.ulambayar%c ${page}`, "color:#ea9cc4;font-weight:bold", "color:inherit");
