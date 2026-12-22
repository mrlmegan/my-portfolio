// the ways in: about me and the four ways to get in touch, as one row of small icons along the
// foot of the column, each naming itself on hover. the same icons stand alone in the folded bar.
// on the 404 page they lead back to the home page.
const NAMES = { about: "about me", email: "email", linkedin: "linkedin", github: "github", resume: "résumé" };

// one set of soft, rounded line icons on a 24 grid, for this row, the folded bar and the folders
export const MARKS = {
  about: `<path d="M7 3h10a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3zM8.6 3v18M12.6 8.5H16M12.6 12h2"/>`,
  email: `<path d="M6.5 5h11A3.5 3.5 0 0 1 21 8.5v7a3.5 3.5 0 0 1-3.5 3.5h-11A3.5 3.5 0 0 1 3 15.5v-7A3.5 3.5 0 0 1 6.5 5zM4 7.2l6.2 4.9a2.9 2.9 0 0 0 3.6 0L20 7.2"/>`,
  linkedin: `<path d="M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5zM8 11v5.5M8 7.6v.1M12 16.5V11M12 13.5c0-3.4 4.5-3.4 4.5 0v3"/>`,
  github: `<path d="M15 21.5v-3.7a4.6 4.6 0 0 0-1-3.3c3 0 6-1.9 6-5.3.1-1.2-.3-2.4-1-3.4.3-1.1.3-2.2 0-3.3 0 0-1 0-3 1.4a14 14 0 0 0-8 0C6 2.5 5 2.5 5 2.5c-.3 1.1-.3 2.2 0 3.3-.7 1-1.1 2.2-1 3.4 0 3.4 3 5.3 6 5.3a4.6 4.6 0 0 0-1 3.3v3.7M9 18.5c-3.5 1.3-4.5-1.5-6-1.8"/>`,
  resume: `<path d="M13.5 3H8a3 3 0 0 0-3 3v12a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8.5zM13.5 3v3.5a2 2 0 0 0 2 2H19M9 13h6M9 16.5h3.5"/>`,
  grid: `<rect x="4" y="4" width="6.5" height="6.5" rx="2"/><rect x="13.5" y="4" width="6.5" height="6.5" rx="2"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="2"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="2"/>`,
  next: `<path d="M5 12h14M13 6l6 6-6 6"/>`,
};
const KEYS = Object.keys(NAMES);

export function renderNav() {
  const mount = document.getElementById("site-out");
  if (!mount) return;
  const home = document.body.dataset.page === "home" ? "" : "index.html";
  const icon = (k) => `<svg class="i i--logo" viewBox="0 0 24 24" aria-hidden="true">${MARKS[k]}</svg>`;
  mount.innerHTML = `
    <div class="links__row">${KEYS.map((k) => `
      <a class="link link--icon" href="${home}#${k}" data-page="${k}" aria-label="${NAMES[k]}">${icon(k)}<span class="link__name" aria-hidden="true">${NAMES[k]}</span></a>`).join("")}
    </div>`;
  const rail = document.getElementById("rail-icons");
  if (rail) rail.innerHTML = KEYS.map((k) => `
    <a class="rail__i" href="${home}#${k}" data-page="${k}" aria-label="${NAMES[k]}" data-tip="${NAMES[k]}">${icon(k)}</a>`).join("");
}
