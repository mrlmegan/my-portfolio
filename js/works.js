// dev.html and design.html: page header + a grid of project cards.
// dev = two-column grid of "screens"; design = one row per project, alternating sides.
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

function devCard(w, i) {
  return `
    <li class="dcard" data-reveal="${(i % 2) * 90}">
      <a class="dcard__screen" href="${caseUrl(w)}" aria-label="${w.title}">
        <span class="dcard__bar" aria-hidden="true"><i></i><i></i><i></i><span class="mono">${w.slug}.case</span></span>
        <img src="${w.cover.src}" alt="${w.cover.alt}" loading="lazy">
      </a>
      <div class="dcard__meta">
        <span class="dcard__n mono">${String(i + 1).padStart(2, "0")}</span>
        <h2 class="dcard__t"><a href="${caseUrl(w)}">${w.title}</a></h2>
        <span class="dcard__y mono">${w.year}</span>
      </div>
      <p class="dcard__x">${w.line}</p>
      <ul class="tags mono" aria-label="tools">${tags(w.tags)}</ul>
    </li>`;
}

// design: one project per row, image and text swapping sides each time
function designCard(w, i) {
  return `
    <li class="prow${i % 2 ? " prow--flip" : ""}" data-reveal style="--accent:${w.theme.accent}">
      <a class="prow__img" href="${caseUrl(w)}" tabindex="-1" aria-hidden="true">
        <img src="${w.thumb || w.cover.src}" alt="" loading="lazy">
      </a>
      <div class="prow__text">
        <p class="prow__n mono">${String(i + 1).padStart(2, "0")} · ${w.year}</p>
        <h2 class="prow__t"><a href="${caseUrl(w)}">${w.title}</a></h2>
        <p class="prow__x">${w.line}</p>
        <p class="prow__role mono">${w.role}</p>
        <ul class="tags mono" aria-label="tools">${tags(w.tags)}</ul>
        <a class="prow__go mono" href="${caseUrl(w)}">view case study <span aria-hidden="true">↗</span><span class="sr-only">: ${w.title}</span></a>
      </div>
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

    <ul class="${kind === "dev" ? "dgrid" : "prows"}">
      ${list.map(kind === "dev" ? devCard : designCard).join("")}
    </ul>`;
}
