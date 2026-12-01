// site nav: hides when you scroll down, comes back when you scroll up,
// with a black fade behind it so content never clashes with the links
import { SITE, NAV } from "./site.js";

export function renderNav(page, section) {
  const mount = document.getElementById("site-nav");
  if (!mount) return;

  const current = section || page;
  const links = NAV.map((l) => {
    const active = l.match?.includes(current);
    const ext = l.external ? ' target="_blank" rel="noopener noreferrer"' : "";
    return `<li><a class="nav__a${active ? " is-active" : ""}" href="${l.href}"${ext}${active ? ' aria-current="page"' : ""}>
      ${l.label}${l.external ? '<span class="nav__arrow" aria-hidden="true">↗</span><span class="sr-only"> (opens in a new tab)</span>' : ""}
    </a></li>`;
  }).join("");

  mount.outerHTML = `
    <nav class="nav" id="site-nav" aria-label="main">
      <div class="nav__in">
        <a class="nav__logo" href="index.html" aria-label="home">
          <span class="nav__long">${SITE.name}</span><span class="nav__short" aria-hidden="true">m.u</span>
        </a>
        <ul class="nav__links">${links}</ul>
      </div>
    </nav>`;

  const nav = document.getElementById("site-nav");
  let lastY = scrollY;
  let ticking = false;

  addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      const y = scrollY;
      const d = y - lastY;
      nav.classList.toggle("is-scrolled", y > 8);
      if (y < 80) nav.classList.remove("is-hidden");
      else if (d > 6) nav.classList.add("is-hidden");
      else if (d < -6) nav.classList.remove("is-hidden");
      if (Math.abs(d) > 6) lastY = y;
    });
  }, { passive: true });

  // keyboard users should always be able to reach it
  nav.addEventListener("focusin", () => nav.classList.remove("is-hidden"));
}
