// entry point: shared pieces first, then whatever the page needs
import { initReveal } from "./reveal.js";

const page = document.body.dataset.page;

initReveal();

console.log(`%cmegan.ulambayar%c ${page}`, "color:#ea9cc4;font-weight:bold", "color:inherit");
