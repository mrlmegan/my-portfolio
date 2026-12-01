// work.html?p=<slug> — one template, every project gets its own accent,
// layout variant and a small interactive piece (see WIDGETS below)
import { WORKS, bySlug } from "./data.js";

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const pad = (n) => String(n).padStart(2, "0");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

export function renderCase() {
  const slug = new URLSearchParams(location.search).get("p");
  const w = bySlug(slug);
  const mount = document.getElementById("case");

  if (!w) {
    document.title = "not found · megan ulambayar";
    mount.innerHTML = `
      <div class="wrap cs__missing">
        <p class="mono pink">404 / ${slug ? `${escape(slug)}.case` : "no project picked"}</p>
        <h1 class="cs__h">nothing here<span class="cursor" aria-hidden="true"></span></h1>
        <p class="cs__tag">that project doesn't exist (yet). try <a class="pink" href="dev.html">dev</a> or <a class="pink" href="design.html">design</a>.</p>
      </div>`;
    return null;
  }

  document.title = `${w.title} · megan ulambayar`;
  document.body.dataset.section = w.kind;
  const i = WORKS.indexOf(w);
  const next = WORKS[(i + 1) % WORKS.length];
  const [move, ...rest] = w.did;

  mount.innerHTML = `
    <article class="cs cs--${w.theme.variant}" style="--accent:${w.theme.accent}">
      <header class="cs__head wrap">
        <p class="cs__crumb mono" data-reveal><a href="${w.kind}.html">${w.kind}</a> / ${w.slug}.case</p>
        <h1 class="cs__h" data-reveal="60">${w.title}<span class="cursor" aria-hidden="true"></span></h1>
        <p class="cs__tag" data-reveal="120">${w.line}</p>
        <dl class="cs__meta mono" data-reveal="180">
          <div><dt>role</dt><dd>${w.role}</dd></div>
          ${w.client ? `<div><dt>client</dt><dd>${w.client}</dd></div>` : ""}
          <div><dt>year</dt><dd>${w.year}</dd></div>
          <div><dt>tools</dt><dd>${w.tags.join(" · ")}</dd></div>
        </dl>
      </header>

      <section class="cs__stage wrap" aria-label="interactive preview" data-reveal></section>

      <section class="cs__cards wrap" aria-label="summary">
        <div class="cs__card" data-reveal><h2>the problem</h2><p>${w.brief}</p></div>
        <div class="cs__card" data-reveal="80"><h2>the move</h2><p>${move}</p></div>
        <div class="cs__card cs__card--hi" data-reveal="160"><h2>the result</h2><p>${w.result}</p></div>
      </section>

      ${w.stats ? `
      <section class="cs__stats wrap" aria-label="numbers">
        ${w.stats.map(([n, l], k) => `
          <div class="cs__stat" data-reveal="${k * 80}"><b data-count="${n}">${n}</b><span>${l}</span></div>`).join("")}
      </section>` : ""}

      ${rest.length ? `
      <section class="cs__sec wrap">
        <div data-reveal><span class="cs__n mono">01</span><h2 class="cs__sh">what i did</h2></div>
        <ol class="cs__did" data-reveal="80">${rest.map((d) => `<li>${d}</li>`).join("")}</ol>
      </section>` : ""}

      ${w.links ? `
      <p class="cs__links wrap" data-reveal>${w.links.map((l) => `<a class="btn" href="${l.href}" target="_blank" rel="noopener noreferrer">${l.label} <span class="arrow" aria-hidden="true">↗</span></a>`).join("")}</p>` : ""}

      <a class="cs__next wrap" href="work.html?p=${next.slug}" data-reveal>
        <span><small class="mono">next: ${pad(WORKS.indexOf(next) + 1)} / ${next.slug}.case</small><strong>${next.title}</strong></span>
        <span class="cs__arrow" aria-hidden="true">&gt;</span>
      </a>
    </article>`;

  const stage = $(".cs__stage", mount);
  (WIDGETS[w.widget] || WIDGETS.gallery)(stage, w);
  countUp($$("[data-count]", mount));
  return w;
}

function escape(s) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

// numbers count up the first time they scroll into view: "4,000+" -> 0..4000 + "+"
function countUp(els) {
  if (reduceMotion || !("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (!e.isIntersecting) continue;
      io.unobserve(e.target);
      const raw = e.target.dataset.count;
      const m = raw.match(/^(\D*)([\d,]+)(.*)$/);
      if (!m || raw.includes("–")) continue;
      const [, pre, num, post] = m;
      const end = Number(num.replace(/,/g, ""));
      const t0 = performance.now();
      const tick = (t) => {
        const k = Math.min(1, (t - t0) / 900);
        const v = Math.round(end * (1 - Math.pow(1 - k, 3)));
        e.target.textContent = pre + v.toLocaleString("en-US") + post;
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }
  }, { threshold: 0.6 });
  els.forEach((el) => io.observe(el));
}

/* ------------------------------------------------------------------ */
/* interactive pieces                                                  */
/* ------------------------------------------------------------------ */

const WIDGETS = {
  // fallback: simple zoomable grid
  gallery(stage, w) {
    stage.innerHTML = `<div class="w-gallery">${(w.gallery || []).map((g) => `
      <button type="button" data-zoom="${g.src}" data-alt="${g.alt}"><img src="${g.src}" alt="${g.alt}" loading="lazy"><span class="mono">${g.cap}</span></button>`).join("")}</div>`;
  },

  // menkai: a browser frame you can switch between pages
  device(stage, w) {
    const shots = w.gallery;
    stage.innerHTML = `
      <div class="w-device">
        <div class="w-device__tabs" role="tablist" aria-label="view">
          ${shots.map((s, k) => `<button role="tab" type="button" aria-selected="${k === 0}" data-k="${k}">${s.cap}</button>`).join("")}
        </div>
        <div class="w-device__frame" data-device="desktop">
          <div class="w-device__bar" aria-hidden="true"><i></i><i></i><i></i><span class="mono">мэнкай — ${shots[0].cap}</span></div>
          <div class="w-device__screen"><img src="${shots[0].src}" alt="${shots[0].alt}"></div>
        </div>
        <p class="w-hint mono">click a tab · the site was hand-coded in 2024, these are screenshots of it</p>
      </div>`;
    const frame = $(".w-device__frame", stage);
    const img = $("img", frame);
    const label = $(".w-device__bar span", frame);
    $$("[role=tab]", stage).forEach((tab) => tab.addEventListener("click", () => {
      const s = shots[tab.dataset.k];
      $$("[role=tab]", stage).forEach((t) => t.setAttribute("aria-selected", t === tab));
      frame.classList.add("is-swapping");
      setTimeout(() => {
        frame.dataset.device = s.device;
        img.src = s.src;
        img.alt = s.alt;
        label.textContent = `мэнкай — ${s.cap}`;
        frame.classList.remove("is-swapping");
      }, reduceMotion ? 0 : 180);
    }));
  },

  // a+: switchable carousels (freeze / lighting), a flippable door hanger and reels
  carousel(stage, w) {
    let slides = w.collections[0].slides;
    stage.innerHTML = `
      <div class="w-seg w-feed__switch" role="group" aria-label="campaign">
        ${w.collections.map((c, k) => `<button type="button" data-col="${k}" aria-pressed="${k === 0}">${c.name}</button>`).join("")}
      </div>
      <div class="w-feed">
        <div class="w-post">
          <div class="w-post__head mono"><span class="w-post__av">A+</span>a+ gutter &amp; window cleaning<span class="w-post__more">···</span></div>
          <div class="w-post__track" tabindex="0" aria-label="carousel, use arrow keys">
            <div class="w-post__slides"></div>
            <button class="w-post__nav w-post__nav--prev" type="button" aria-label="previous slide">‹</button>
            <button class="w-post__nav w-post__nav--next" type="button" aria-label="next slide">›</button>
            <span class="w-post__count mono"></span>
          </div>
          <div class="w-post__dots" aria-hidden="true"></div>
          <p class="w-post__cap mono"></p>
        </div>

        <div class="w-side">
          <button class="w-flip" type="button" aria-label="flip the door hanger">
            <span class="w-flip__in">
              <img class="w-flip__front" src="${w.extras[0].src}" alt="${w.extras[0].alt}">
              <img class="w-flip__back" src="${w.extras[1].src}" alt="${w.extras[1].alt}">
            </span>
          </button>
          <p class="w-hint mono">door hanger · click to flip</p>
        </div>

      </div>

      <div class="w-reels">
        <p class="w-reels__head mono"><span class="pixel">reels</span> concept, editing and upload · capcut · hover or tap to play</p>
        <ul class="w-reels__row">
          ${w.reels.map((r, k) => `
            <li>
              <button class="w-reel" type="button" aria-label="play reel ${k + 1}: ${r.cap}">
                <video src="${r.src}#t=0.1" muted loop playsinline preload="metadata"></video>
                <span class="w-reel__play" aria-hidden="true">▶</span>
              </button>
              <p class="w-hint mono">${String(k + 1).padStart(2, "0")} · ${r.cap}</p>
            </li>`).join("")}
        </ul>
      </div>`;

    const strip = $(".w-post__slides", stage);
    const track = $(".w-post__track", stage);
    const dotsBox = $(".w-post__dots", stage);
    const count = $(".w-post__count", stage);
    const cap = $(".w-post__cap", stage);
    let at = 0;
    const go = (k) => {
      at = Math.max(0, Math.min(slides.length - 1, k));
      strip.style.transform = `translateX(${-100 * at}%)`;
      $$("i", dotsBox).forEach((d, j) => d.classList.toggle("is-on", j === at));
      count.textContent = `${at + 1}/${slides.length}`;
      cap.textContent = slides[at].cap;
    };
    // switch campaign: swap the slides without animating back to the start
    const load = (k) => {
      slides = w.collections[k].slides;
      $$("[data-col]", stage).forEach((b) => b.setAttribute("aria-pressed", +b.dataset.col === k));
      strip.style.transition = "none";
      strip.innerHTML = slides.map((s) => `<img src="${s.src}" alt="${s.alt}" draggable="false">`).join("");
      dotsBox.innerHTML = slides.map(() => "<i></i>").join("");
      go(0);
      void strip.offsetWidth;
      strip.style.transition = "";
    };
    $$("[data-col]", stage).forEach((b) => b.addEventListener("click", () => load(+b.dataset.col)));
    load(0);
    $(".w-post__nav--prev", stage).addEventListener("click", () => go(at - 1));
    $(".w-post__nav--next", stage).addEventListener("click", () => go(at + 1));
    track.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") go(at - 1);
      if (e.key === "ArrowRight") go(at + 1);
    });
    // drag / swipe
    let x0 = null;
    track.addEventListener("pointerdown", (e) => { if (e.target.closest("button")) return; x0 = e.clientX; track.setPointerCapture(e.pointerId); });
    track.addEventListener("pointerup", (e) => {
      if (x0 === null) return;
      const dx = e.clientX - x0; x0 = null;
      if (Math.abs(dx) > 40) go(at + (dx < 0 ? 1 : -1));
    });

    $(".w-flip", stage).addEventListener("click", (e) => e.currentTarget.classList.toggle("is-flipped"));

    // reels: only load + play when you hover (mouse) or tap; one plays at a time
    const reels = $$(".w-reel", stage);
    const stopAll = (except) => reels.forEach((r) => {
      if (r === except) return;
      const v = $("video", r);
      v.pause();
      r.classList.remove("is-playing");
    });
    const play = (r) => {
      stopAll(r);
      const v = $("video", r);
      v.play().then(() => r.classList.add("is-playing")).catch(() => {});
    };
    reels.forEach((r) => {
      const v = $("video", r);
      r.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") play(r); });
      r.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") { v.pause(); r.classList.remove("is-playing"); } });
      r.addEventListener("click", () => {
        if (r.classList.contains("is-playing")) { v.pause(); r.classList.remove("is-playing"); }
        else { v.muted = false; play(r); }
      });
    });
  },

  // umass: pick an event and a channel; the frame reshapes to that format
  formats(stage, w) {
    let set = 0, fmt = 0;
    stage.innerHTML = `
      <div class="w-formats">
        <div class="w-formats__controls">
          <div class="w-seg" role="group" aria-label="event">
            ${w.sets.map((s, k) => `<button type="button" data-set="${k}" aria-pressed="${k === 0}">${s.name}</button>`).join("")}
          </div>
          <div class="w-seg" role="group" aria-label="format">
            ${w.sets[0].items.map((it, k) => `<button type="button" data-fmt="${k}" aria-pressed="${k === 0}">${it.cap}<small>${it.ratio.replace(/ /g, "")}</small></button>`).join("")}
          </div>
        </div>
        <div class="w-formats__stage">
          <figure class="w-formats__frame" style="aspect-ratio:${w.sets[0].items[0].ratio}">
            <img src="${w.sets[0].items[0].src}" alt="${w.sets[0].items[0].alt}">
          </figure>
        </div>
        <ul class="w-formats__all" aria-label="every format">
          ${w.sets.map((s, k) => s.items.map((it, j) => `
            <li><button type="button" data-pick="${k}:${j}" style="aspect-ratio:${it.ratio}"><img src="${it.src}" alt="${it.alt}" loading="lazy"></button></li>`).join("")).join("")}
        </ul>
      </div>`;

    const frame = $(".w-formats__frame", stage);
    const img = $("img", frame);
    const show = () => {
      const it = w.sets[set].items[fmt];
      $$("[data-set]", stage).forEach((b) => b.setAttribute("aria-pressed", +b.dataset.set === set));
      $$("[data-fmt]", stage).forEach((b) => b.setAttribute("aria-pressed", +b.dataset.fmt === fmt));
      $$("[data-pick]", stage).forEach((b) => b.classList.toggle("is-on", b.dataset.pick === `${set}:${fmt}`));
      frame.style.aspectRatio = it.ratio;
      frame.dataset.shape = it.ratio === "9 / 16" ? "tall" : it.ratio === "4 / 5" ? "post" : "wide";
      img.style.opacity = 0;
      setTimeout(() => { img.src = it.src; img.alt = it.alt; img.style.opacity = 1; }, reduceMotion ? 0 : 200);
    };
    stage.addEventListener("click", (e) => {
      const b = e.target.closest("button");
      if (!b) return;
      if (b.dataset.set) set = +b.dataset.set;
      if (b.dataset.fmt) fmt = +b.dataset.fmt;
      if (b.dataset.pick) [set, fmt] = b.dataset.pick.split(":").map(Number);
      show();
    });
    show();
  },

  // player select: a character-select screen
  select(stage, w) {
    const roster = w.gallery.slice(2);
    let at = 0;
    stage.innerHTML = `
      <div class="w-select">
        <div class="w-select__screen">
          <p class="w-select__title pixel">player select</p>
          <figure class="w-select__big"><img src="${roster[0].src}" alt="${roster[0].alt}"></figure>
          <ul class="w-select__roster" role="listbox" aria-label="panelists" tabindex="0">
            ${roster.map((r, k) => `
              <li role="option" aria-selected="${k === 0}" data-k="${k}">
                <img src="${r.src}" alt="" loading="lazy"><span class="pixel">${r.cap}</span>
              </li>`).join("")}
          </ul>
          <p class="w-select__hint pixel">← → choose · enter to select</p>
        </div>
        <div class="w-select__posters">
          ${w.gallery.slice(0, 2).map((g) => `<button type="button" data-zoom="${g.src}" data-alt="${g.alt}"><img src="${g.src}" alt="${g.alt}" loading="lazy"><span class="mono">${g.cap}</span></button>`).join("")}
        </div>
      </div>`;

    const big = $(".w-select__big", stage);
    const bigImg = $("img", big);
    const list = $(".w-select__roster", stage);
    const pick = (k, confirm = false) => {
      at = (k + roster.length) % roster.length;
      $$("[role=option]", stage).forEach((o) => o.setAttribute("aria-selected", +o.dataset.k === at));
      bigImg.src = roster[at].src;
      bigImg.alt = roster[at].alt;
      big.classList.remove("is-chosen");
      if (confirm) { void big.offsetWidth; big.classList.add("is-chosen"); }
    };
    list.addEventListener("click", (e) => {
      const o = e.target.closest("[role=option]");
      if (o) pick(+o.dataset.k, true);
    });
    list.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); pick(at + 1); }
      if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); pick(at - 1); }
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(at, true); }
    });
    $$("[role=option]", stage).forEach((o) => o.addEventListener("pointerenter", () => pick(+o.dataset.k)));
  },

  // $0.00: tap a tool, it prints onto the receipt. the total never moves.
  receipt(stage, w) {
    const tools = w.gallery.slice(1);
    stage.innerHTML = `
      <div class="w-receipt">
        <div class="w-receipt__pick">
          <p class="mono w-hint">tap a tool to ring it up</p>
          <div class="w-receipt__tools">
            ${tools.map((t, k) => `<button type="button" data-k="${k}">${t.cap}</button>`).join("")}
          </div>
          <figure class="w-receipt__preview"><img src="${w.gallery[0].src}" alt="${w.gallery[0].alt}"></figure>
        </div>
        <div class="w-receipt__paper mono" aria-live="polite">
          <p class="w-receipt__shop">umass design<br>student tool shop</p>
          <p class="w-receipt__rule">--------------------------------</p>
          <ol class="w-receipt__lines"><li class="w-receipt__empty">nothing yet</li></ol>
          <p class="w-receipt__rule">--------------------------------</p>
          <p class="w-receipt__total"><span>total</span><span>$0.00</span></p>
          <p class="w-receipt__thanks">thank you for being a student ♡</p>
          <svg class="w-receipt__barcode" viewBox="0 0 120 24" aria-hidden="true">${Array.from({ length: 40 }, (_, k) => `<rect x="${k * 3}" width="${1 + ((k * 7) % 3)}" height="24"/>`).join("")}</svg>
        </div>
      </div>`;

    const lines = $(".w-receipt__lines", stage);
    const prev = $(".w-receipt__preview img", stage);
    $$(".w-receipt__tools button", stage).forEach((b) => b.addEventListener("click", () => {
      const t = tools[b.dataset.k];
      $(".w-receipt__empty", lines)?.remove();
      if (!b.classList.contains("is-rung")) {
        const li = document.createElement("li");
        li.innerHTML = `<span>${t.cap}</span><span>$0.00</span>`;
        lines.append(li);
        b.classList.add("is-rung");
      }
      prev.src = t.src;
      prev.alt = t.alt;
    }));
  },

  // thanksgiving: a deck — click (or swipe) to deal the next slide
  deck(stage, w) {
    const cards = w.gallery;
    stage.innerHTML = `
      <div class="w-deck">
        <div class="w-deck__pile" tabindex="0" role="button" aria-label="deal the next slide">
          ${cards.map((c, k) => `<img src="${c.src}" alt="${c.alt}" style="--k:${k}" draggable="false">`).join("")}
        </div>
        <div class="w-deck__side">
          <p class="w-deck__count pixel">1 / ${cards.length}</p>
          <p class="w-deck__cap">${cards[0].cap}</p>
          <p class="w-hint mono">click the deck to deal the next slide</p>
        </div>
      </div>`;
    const pile = $(".w-deck__pile", stage);
    const imgs = $$("img", pile);
    let order = imgs.map((_, k) => k);
    const layout = () => order.forEach((idx, pos) => {
      imgs[idx].style.setProperty("--pos", pos);
      imgs[idx].style.zIndex = cards.length - pos;
    });
    const deal = () => {
      const top = order.shift();
      imgs[top].classList.add("is-dealt");
      setTimeout(() => { imgs[top].classList.remove("is-dealt"); order.push(top); layout(); }, reduceMotion ? 0 : 380);
      $(".w-deck__count", stage).textContent = `${order[0] + 1} / ${cards.length}`;
      $(".w-deck__cap", stage).textContent = cards[order[0]].cap;
    };
    pile.addEventListener("click", deal);
    pile.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); deal(); } });
    layout();
  },

  // yearbook: flip through spreads like the real book
  book(stage, w) {
    const spreads = w.spreads;
    let at = 0;
    stage.innerHTML = `
      <div class="w-book">
        <div class="w-book__spread" tabindex="0" aria-label="yearbook spreads, use arrow keys">
          <img class="w-book__l" alt="">
          <img class="w-book__r" alt="">
          <span class="w-book__turn" aria-hidden="true"></span>
        </div>
        <div class="w-book__bar">
          <button type="button" class="w-book__prev" aria-label="previous spread">←</button>
          <span class="w-book__n mono"></span>
          <button type="button" class="w-book__next" aria-label="next spread">→</button>
        </div>
        <p class="w-hint mono">click the right page to turn it · ← → on the keyboard</p>
      </div>`;
    const spread = $(".w-book__spread", stage);
    const [L, R] = [$(".w-book__l", stage), $(".w-book__r", stage)];
    const turn = $(".w-book__turn", stage);
    const show = () => {
      const [a, b] = spreads[at];
      L.src = a.src; L.alt = a.alt;
      if (b) { R.src = b.src; R.alt = b.alt; R.hidden = false; } else { R.hidden = true; }
      spread.classList.toggle("is-single", !b);
      $(".w-book__n", stage).textContent = `${a.cap}${b ? ` – ${b.cap}` : ""}`;
      $(".w-book__prev", stage).disabled = at === 0;
      $(".w-book__next", stage).disabled = at === spreads.length - 1;
    };
    const go = (d) => {
      const n = at + d;
      if (n < 0 || n >= spreads.length) return;
      if (!reduceMotion) {
        turn.style.backgroundImage = `url("${(d > 0 ? R : L).src}")`;
        turn.className = `w-book__turn is-${d > 0 ? "fwd" : "back"}`;
        setTimeout(() => (turn.className = "w-book__turn"), 600);
      }
      at = n;
      show();
    };
    spread.addEventListener("click", (e) => go(e.clientX > spread.getBoundingClientRect().left + spread.offsetWidth / 2 ? 1 : -1));
    spread.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    });
    $(".w-book__prev", stage).addEventListener("click", () => go(-1));
    $(".w-book__next", stage).addEventListener("click", () => go(1));
    show();
  },

  // this portfolio: blueprint mode outlines every box on the page
  blueprint(stage, w) {
    stage.innerHTML = `
      <div class="w-blue">
        <figure class="w-blue__shot"><img src="${w.gallery[0].src}" alt="${w.gallery[0].alt}"></figure>
        <div class="w-blue__panel">
          <label class="w-switch">
            <input type="checkbox" id="blueprint">
            <span class="w-switch__track" aria-hidden="true"></span>
            <span class="mono">blueprint mode</span>
          </label>
          <p class="w-hint mono">turn it on to see every box this page is made of.</p>
          <pre class="w-blue__tree mono">my-portfolio/
├─ index.html
├─ dev.html · design.html
├─ work.html   <span class="pink">← you are here</span>
├─ css/style.css
├─ js/
│  ├─ main.js     entry
│  ├─ grid.js     canvas grid + cursor
│  ├─ nav.js · footer.js
│  ├─ data.js     every project
│  └─ case.js     this page
└─ assets/</pre>
        </div>
      </div>`;
    $("#blueprint", stage).addEventListener("change", (e) => {
      document.documentElement.classList.toggle("is-blueprint", e.target.checked);
    });
  },
};
