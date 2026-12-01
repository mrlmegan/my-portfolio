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
      ${home ? `
      <div class="term mono" data-reveal="80">
        <p><span class="term__p">$</span> say-hi --to megan</p>
        <p>→ <a href="mailto:${SITE.email}">${SITE.email}</a></p>
        <p>→ open to [internships / freelance / collabs]<span class="caret" aria-hidden="true"></span></p>
      </div>` : ""}
      <div class="foot__btns" data-reveal="140">
        <a class="btn btn--fill" href="mailto:${SITE.email}" data-copy="${SITE.email}">${home ? "email me" : SITE.email}</a>
        <a class="btn" href="${SITE.linkedin}" ${ext}>linkedin <span class="arrow" aria-hidden="true">↗</span></a>
        <a class="btn" href="${SITE.github}" ${ext}>github <span class="arrow" aria-hidden="true">↗</span></a>
        <a class="btn" href="${SITE.resume}" ${ext}>resume <span class="arrow" aria-hidden="true">↗</span></a>
      </div>
      <div class="foot__end" data-reveal>
        <div>
          <p class="foot__thanks script" lang="mn">баярлалаа!</p>
          <p class="foot__saved">progress saved ✓</p>
        </div>
        <p class="foot__copy mono">© ${new Date().getFullYear()} megan ulambayar · designed in figma, built by me</p>
      </div>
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
