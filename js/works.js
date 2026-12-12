// dev.html and design.html: page header + a grid of project cards.
// both pages: a two-column grid of cards; an odd last card sits centred underneath.
import { ofKind } from "./data.js";
import { wh } from "./sizes.js";

const PAGES = {
  dev: { sub: "websites and code. designed first, then built by hand." },
  design: { sub: "campaigns, event graphics and a yearbook, mostly for umass design and a+." },
};

const caseUrl = (w) => `${w.slug}.html`;

// every project card on the site (home, dev, design): one picture with the name set on it,
// and under the name what the project is (its short card line when the case-study line is long)
export function tile(w, h = "h2") {
  return `
      <a class="tile" href="${caseUrl(w)}" style="--accent:${w.theme.accent}">
        <img class="tile__img" src="${w.thumb || w.cover.src}"${wh(w.thumb || w.cover.src)} alt="" loading="lazy" decoding="async">
        <span class="tile__chip mono">${w.year}</span>
        <div class="tile__txt">
          <${h} class="tile__t">${w.title}</${h}>
          <span class="tile__line"><span class="tile__k mono">${w.kind}</span> ${w.card || w.line}</span>
        </div>
      </a>`;
}
const card = (w, i) => `
    <li data-reveal="${(i % 2) * 90}">${tile(w)}
    </li>`;

export function renderWorks(kind) {
  const P = PAGES[kind];
  const list = ofKind(kind);
  const mount = document.getElementById("works");

  mount.innerHTML = `
    <header class="wp">
      <h1 class="wp__h" data-reveal>${kind}<span class="cursor" aria-hidden="true"></span></h1>
      <div class="wp__row" data-reveal="140">
        <p class="wp__sub">${P.sub}</p>
      </div>
    </header>

    <ul class="dgrid">
      ${list.map(card).join("")}
    </ul>`;
}
