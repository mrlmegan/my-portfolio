// dev.html and design.html: page header + a grid of project cards.
// both pages: a two-column grid of cards; an odd last card sits centred underneath.
import { ofKind } from "./data.js";

const PAGES = {
  dev: {
    kicker: "~/dev",
    sub: "websites and code. designed first, then built by hand.",
  },
  design: {
    kicker: "~/design",
    sub: "campaigns, event graphics and a yearbook, mostly for umass design and a+.",
  },
};

const caseUrl = (w) => `work.html?p=${w.slug}`;
const tags = (list) => list.map((t) => `<li>${t}</li>`).join("");

// dev and design use the same card: the picture in a window frame, the name and one line underneath
function card(w, i) {
  return `
    <li class="dcard" data-reveal="${(i % 2) * 90}">
      <a class="dcard__screen" href="${caseUrl(w)}" aria-label="${w.title}">
        <span class="dcard__bar" aria-hidden="true"><i></i><i></i><i></i><span class="mono">${w.slug}.case</span></span>
        <img src="${w.kind === "design" ? w.thumb || w.cover.src : w.cover.src}" alt="${w.cover.alt}" loading="lazy">
      </a>
      <div class="dcard__meta">
        <h2 class="dcard__t"><a href="${caseUrl(w)}">${w.title}</a></h2>
        <span class="dcard__y mono">${w.year}</span>
      </div>
      <p class="dcard__x">${w.line}</p>
      <ul class="tags mono" aria-label="tools">${tags(w.tags)}</ul>
    </li>`;
}

export function renderWorks(kind) {
  const P = PAGES[kind];
  const list = ofKind(kind);
  const mount = document.getElementById("works");

  mount.innerHTML = `
    <header class="wp">
      <p class="wp__kick mono" data-reveal><span class="pink">megan</span>${P.kicker}</p>
      <h1 class="wp__h" data-reveal="60">${kind}<span class="cursor" aria-hidden="true"></span></h1>
      <div class="wp__row" data-reveal="140">
        <p class="wp__sub">${P.sub}</p>
        <p class="wp__count mono">${list.length} ${list.length === 1 ? "project" : "projects"}</p>
      </div>
    </header>

    <ul class="dgrid">
      ${list.map(card).join("")}
    </ul>`;
}
