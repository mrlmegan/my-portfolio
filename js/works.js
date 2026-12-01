// dev.html and design.html: page header + a grid of project cards.
// dev = clean two-column grid of "screens"; design = a looser, tilted wall.
import { ofKind, SIDE_QUESTS } from "./data.js";

const PAGES = {
  dev: {
    kicker: "~/dev",
    sub: "websites and code. designed first, then built by hand.",
  },
  design: {
    kicker: "~/design",
    sub: "posters, campaigns, a yearbook and other visual work, mostly for umass design and a+.",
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

function designCard(w, i) {
  const sticker = w.slug === "aplus" ? "4k views" : i === 0 ? "fav" : i === 1 ? "new!" : "";
  return `
    <li class="pcard" data-reveal="${(i % 3) * 80}" style="--tilt:${[-1.6, 1.2, -0.6][i % 3]}deg; --accent:${w.theme.accent}">
      <a href="${caseUrl(w)}" class="pcard__link">
        <span class="pcard__img">
          ${sticker ? `<span class="sticker">${sticker}</span>` : ""}
          <img src="${w.cover.src}" alt="${w.cover.alt}" loading="lazy">
        </span>
        <span class="pcard__t"><span class="pcard__title">${w.title}</span><span class="mono">${String(i + 1).padStart(2, "0")}</span></span>
        <span class="pcard__x">${w.line}</span>
      </a>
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

    <ul class="${kind === "dev" ? "dgrid" : "pwall"}">
      ${list.map(kind === "dev" ? devCard : designCard).join("")}
    </ul>

    ${kind === "design" ? `
      <section class="more" aria-labelledby="more-title">
        <h2 class="pixel h-section" id="more-title" data-reveal>&gt; more posters</h2>
        <ul class="more__grid">
          ${SIDE_QUESTS.map((q, i) => `
            <li data-reveal="${(i % 3) * 60}">
              <button class="more__item" type="button" data-zoom="${q.src}" data-alt="${q.alt}">
                <img src="${q.src}" alt="${q.alt}" loading="lazy">
                <span class="mono">${q.cap}</span>
              </button>
            </li>`).join("")}
        </ul>
      </section>` : ""}`;
}
