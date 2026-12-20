// the ways in: about me and the four ways to get in touch, as one row of small icons along the
// foot of the column, each naming itself on hover. the same icons stand alone in the folded bar.
// on the 404 page they lead back to the home page.
const NAMES = { about: "about me", email: "email", linkedin: "linkedin", github: "github", resume: "résumé" };

const ICONS = {
  about: `<path d="M4 2.5 H12.5 V13.5 H4 C3.2 13.5 2.8 13 2.8 12.3 V3.7 C2.8 3 3.2 2.5 4 2.5 Z M5.5 2.5 V13.5 M7.5 5.5 H10.5"/>`,
  email: `<path d="M2 4 H14 V12 H2 Z M2 4.5 L8 9 L14 4.5"/>`,
  linkedin: `<path d="M3 4.5 H13 V13.5 H3 Z M6.5 4.5 V2.5 H9.5 V4.5 M5.5 11.5 C5.8 10.2 6.8 9.6 8 9.6 C9.2 9.6 10.2 10.2 10.5 11.5 M8 8.4 A1.3 1.3 0 1 0 8 5.8 A1.3 1.3 0 1 0 8 8.4 Z"/>`,
  github: `<path d="M3.5 4 H12.5 V10.5 H3.5 Z M1.8 12.5 H14.2 M6.5 6.2 L5.2 7.3 L6.5 8.4 M9.5 6.2 L10.8 7.3 L9.5 8.4"/>`,
  resume: `<path d="M4 2 H10 L13 5 V14 H4 Z M10 2 V5 H13 M6 8 H11 M6 10.5 H10"/>`,
};

export function renderNav() {
  const mount = document.getElementById("site-out");
  if (!mount) return;
  const home = document.body.dataset.page === "home" ? "" : "index.html";
  const icon = (k) => `<svg class="i" viewBox="0 0 16 16" aria-hidden="true">${ICONS[k]}</svg>`;
  mount.innerHTML = `
    <div class="links__row">${Object.keys(ICONS).map((k) => `
      <a class="link link--icon" href="${home}#${k}" data-page="${k}" aria-label="${NAMES[k]}">${icon(k)}<span class="link__name" aria-hidden="true">${NAMES[k]}</span></a>`).join("")}
    </div>`;
  const rail = document.getElementById("rail-icons");
  if (rail) rail.innerHTML = Object.keys(ICONS).map((k) => `
    <a class="rail__i" href="${home}#${k}" data-page="${k}" aria-label="${NAMES[k]}" data-tip="${NAMES[k]}">${icon(k)}</a>`).join("");
}
