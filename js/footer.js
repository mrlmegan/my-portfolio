// bottom of every page. home gets the full "let's build something" block,
// other pages get a shorter "say hi."
import { SITE } from "./site.js";

export function renderFooter() {
  const mount = document.getElementById("site-footer");
  if (!mount) return;
  const home = mount.dataset.variant === "home";
  const ext = 'target="_blank" rel="noopener noreferrer"';

  mount.outerHTML = `
    <footer class="foot wrap" id="contact">
      <h2 class="foot__h" data-reveal>${home ? "let's build<br>something<span class=\"pink\">.</span>" : "say hi<span class=\"pink\">.</span>"}</h2>
      ${home ? `<p class="foot__note mono" data-reveal="80">open to internships, freelance and collabs</p>` : ""}
      <div class="foot__btns" data-reveal="140">
        <a class="btn btn--fill" href="mailto:${SITE.email}" data-copy="${SITE.email}">${home ? "email me" : SITE.email}</a>
        <a class="btn" href="${SITE.linkedin}" ${ext}>linkedin <span class="arrow" aria-hidden="true">↗</span></a>
        <a class="btn" href="${SITE.github}" ${ext}>github <span class="arrow" aria-hidden="true">↗</span></a>
        <a class="btn" href="${SITE.resume}" ${ext}>resume <span class="arrow" aria-hidden="true">↗</span></a>
      </div>
      <p class="foot__thanks script" lang="mn" data-reveal>баярлалаа!</p>
    </footer>`;

  // click "email me": copy the address, still fall back to mailto
  document.querySelectorAll("[data-copy]").forEach((a) => {
    a.addEventListener("click", (e) => {
      if (!navigator.clipboard) return;
      e.preventDefault();
      const label = a.textContent;
      navigator.clipboard.writeText(a.dataset.copy).then(
        () => { a.textContent = "copied ✓"; setTimeout(() => (a.textContent = label), 1800); },
        () => { location.href = a.href; }
      );
    });
  });
}
