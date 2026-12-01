// home page: selected works rows + side quests strip
import { WORKS, SELECTED, SIDE_QUESTS, bySlug } from "./data.js";

const caseUrl = (w) => `work.html?p=${w.slug}`;
const tags = (list) => list.map((t) => `<li>${t}</li>`).join("");

export function renderHome() {
  const works = document.getElementById("selected-list");
  if (works) {
    works.innerHTML = SELECTED.map(bySlug).filter(Boolean).map((w, i) => `
      <li class="row${i % 2 ? " row--flip" : ""}" data-reveal>
        <div class="row__text">
          <p class="row__meta mono">${String(i + 1).padStart(2, "0")} / ${w.kind} · ${w.year}</p>
          <h3 class="row__title"><a href="${caseUrl(w)}">${w.title}</a></h3>
          <p class="row__line">${w.line}</p>
          <ul class="tags mono" aria-label="tools">${tags(w.tags)}</ul>
          <a class="row__btn" href="${caseUrl(w)}">read case study <span aria-hidden="true">→</span></a>
        </div>
        <a class="row__img" href="${caseUrl(w)}" tabindex="-1" aria-hidden="true">
          <img src="${w.cover.src}" alt="" loading="lazy">
        </a>
      </li>`).join("");
  }

  const strip = document.getElementById("side-quests");
  if (strip) {
    strip.innerHTML = SIDE_QUESTS.map((q, i) => `
      <li data-reveal="${i * 60}">
        <a class="sq" href="design.html">
          <span class="sq__img"><img src="${q.src}" alt="${q.alt}" loading="lazy"></span>
          <span class="sq__file mono">${q.cap}</span>
        </a>
      </li>`).join("");
  }

  const counts = document.getElementById("work-count");
  if (counts) {
    const dev = WORKS.filter((w) => w.kind === "dev").length;
    const design = WORKS.filter((w) => w.kind === "design").length;
    counts.textContent = `${dev} dev · ${design} design`;
  }
}
