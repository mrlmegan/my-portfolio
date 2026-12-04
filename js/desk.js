// the little desk: a case study you sit down at. the page is the desk at night.
// pull the lamp's chain to switch it on, hover the desk to find each feature,
// and every section after that is one of the objects on it.
import { withCursor, meta } from "./case.js";

const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const pic = (f) => `assets/img/little-desk/${f}`;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ext = `target="_blank" rel="noopener noreferrer"`;
const newTab = `<span class="arrow" aria-hidden="true">↗</span><span class="sr-only"> (opens in a new tab)</span>`;

// the app's own lamp, on its 16-pixel grid. the chain is drawn separately, as a button
const LAMP = [
  "................",
  "................",
  ".....######.....",
  "...##########...",
  "..############..",
  ".##############.",
  "..oooooooooooo..",
  ".......##.......",
  ".......##.......",
  ".......##.......",
  ".......##.......",
  ".......##.......",
  ".......##.......",
  ".....######.....",
  "..############..",
  "................",
];

const lampSvg = () => `
  <svg class="dk-lamp__svg" viewBox="0 0 16 16" shape-rendering="crispEdges" aria-hidden="true">
    ${LAMP.flatMap((row, y) => [...row].map((c, x) =>
      c === "#" ? `<rect x="${x}" y="${y}" width="1" height="1" class="dk-px"/>`
      : c === "o" ? `<rect x="${x}" y="${y}" width="1" height="1" class="dk-bulb"/>` : "")).join("")}
  </svg>`;

// where each object sits on the night photo, in percent, and what its hover says (just like the app)
const SPOTS = [
  { id: "computer", label: "computer", say: "see what's next", go: "s-computer", box: [42.5, 37, 29.5, 46] },
  { id: "calendar", label: "calendar", say: "plan the week", go: "s-calendar", box: [77, 58.5, 22.5, 27] },
  { id: "clock", label: "clock", say: "focus timer", go: "s-clock", box: [30.8, 64.5, 11.5, 12.5] },
  { id: "notebook", label: "notebook", say: "read my notes", go: "s-notebook", box: [12.5, 80.5, 26, 18.5] },
  { id: "radio", label: "radio", say: "turn on the rain", act: "rain", box: [19, 48, 18, 16] },
  { id: "lamp", label: "lamp", say: "lights off", act: "lamp", box: [69, 21, 26, 16] },
  { id: "window", label: "window", say: "make it day", act: "sky", box: [27, 1, 41, 29] },
];

// a week of evenings, and what the planner put in them (start and length in minutes after 6p)
const WEEK = ["mon", "tue", "wed", "thu", "fri"];
const PLAN = {
  before: [
    { id: "a", t: "math pset", c: "blue", d: 0, s: 30, l: 60 },
    { id: "b", t: "lab report", c: "plum", d: 0, s: 100, l: 60 },
    { id: "c", t: "lab report", c: "plum", d: 1, s: 30, l: 90 },
    { id: "d", t: "reading", c: "green", d: 2, s: 30, l: 45 },
    { id: "e", t: "bio midterm", c: "gold", d: 2, s: 85, l: 90 },
    { id: "f", t: "bio midterm", c: "gold", d: 3, s: 30, l: 90 },
    { id: "g", t: "essay", c: "blue", d: 4, s: 30, l: 60 },
  ],
  // tuesday's session is skipped: the lab report is due first, so it takes wednesday,
  // and the midterm studying that was there moves to thursday
  after: { c: { d: 2, s: 85, l: 90 }, e: { d: 3, s: 130, l: 90 } },
};
const DUE = [{ d: 2, t: "lab report due 11:59p" }, { d: 4, t: "bio midterm 9a" }];

// the clock's estimate, worked out exactly as the app does it (src/engine/estimate.ts)
const GUESS = 60;
const WEEKS = [82, 75, 88, 79, 84, 77, 86, 80];
const round5 = (n) => Math.round(n / 5) * 5;
function weightedMedian(values, weights) {
  const pairs = values.map((v, i) => [v, weights[i]]).sort((a, b) => a[0] - b[0]);
  const total = pairs.reduce((s, p) => s + p[1], 0);
  let acc = 0;
  for (const [v, w] of pairs) if ((acc += w) >= total / 2) return v;
  return pairs[pairs.length - 1][0];
}
function planned(actualsNewestFirst) {
  const margin = 0.2, prior = 2;
  const h = actualsNewestFirst.slice(0, 8);
  if (!h.length) return { min: Math.max(15, round5(GUESS * (1 + margin))), why: "your guess, plus a little extra" };
  const n = h.length;
  const hist = weightedMedian(h, h.map((_, i) => Math.pow(0.8, i)));
  const blended = (n * hist + prior * GUESS) / (n + prior);
  const min = Math.max(15, round5(blended * (1 + (margin * prior) / (n + prior))));
  return { min, why: `based on your last ${n === 1 ? "one" : n}, about ${hist} min each` };
}

const NOTES = [
  ["every object opens a window", "you lean in, and the controls sit on the object itself. the planner is drawn on the calendar's own paper."],
  ["“calendar: plan the week”", "“plan the week”. a hover says what something does, not what it is."],
  ["a check-in after every session", "nothing. the timer already knows how long it took, so it doesn't ask."],
  ["sitting close enough to touch it", "sat back, so the whole desk fits in one look and nothing needs a walk over."],
  ["a button for every way out", "esc. tap it to step back, hold it to leave the desk."],
  ["a logo on a loading screen", "the lamp's chain gets a tug, and the room lights up."],
];

export async function render(w, mount, next) {
  await loadStyles("css/desk.css");

  mount.innerHTML = `
    <article class="cs dk" style="--accent:${w.theme.accent}">
      <header class="dk-head" id="s-intro">
        <div class="wrap dk-head__in">
          <div class="dk-head__text">
            <p class="cs__crumb mono" data-reveal><a href="${w.kind}.html">${w.kind}</a> / ${w.slug}.case</p>
            <h1 class="cs__h dk-title" data-reveal="80">${withCursor(w.title)}</h1>
            <p class="cs__tag" data-reveal="140">${w.line}</p>
          </div>
          <div class="dk-lamp" data-reveal="200">
            ${lampSvg()}
            <button class="dk-chain" type="button" aria-pressed="false" aria-label="pull the lamp's chain">
              <i class="dk-chain__line"></i><i class="dk-chain__bob"></i>
            </button>
            <p class="dk-hint" aria-hidden="true">
              <svg viewBox="0 0 48 32" class="dk-hint__arrow"><path d="M44 6 C 34 22, 20 26, 5 22 M5 22 l8 -6 M5 22 l8 5"/></svg>
              <span class="script">pull me</span>
            </p>
          </div>
        </div>
        <div class="wrap">
          <dl class="cs__meta" data-reveal="240">
            ${meta("role", w.role)}
            ${meta("year", w.year)}
            ${meta("tools", w.tags.join(" · "))}
          </dl>
          <p class="cs__status" data-reveal="280"><span class="cs__status-tag mono">status</span>${w.status}</p>
          <p class="cs__links" data-reveal="300">${links(w)}</p>
        </div>
      </header>

      ${section("s-desk", "00", "the desk", "everything on it does one thing.",
        "hover around. each object is one feature, and it tells you what it does, not what it is. that's how the app works too.", `
        <figure class="dk-room wrap" data-reveal>
          <div class="dk-room__frame">
            <img class="dk-room__img" src="${pic("desk-night.png")}" alt="The little desk at night: an old computer, a desk lamp, a radio, a clock, a notebook and a flip calendar in front of a window onto city lights" width="1280" height="800">
            <img class="dk-room__img dk-room__day" src="${pic("desk-day.png")}" alt="" aria-hidden="true" width="1280" height="800" loading="lazy">
            <span class="dk-rain" aria-hidden="true"></span>
            ${SPOTS.map((s) => `
              <button class="dk-spot" type="button" data-spot="${s.id}" ${s.go ? `data-go="${s.go}"` : `data-act="${s.act}"`}
                style="left:${s.box[0]}%;top:${s.box[1]}%;width:${s.box[2]}%;height:${s.box[3]}%"
                aria-label="${s.label}: ${s.say}"><span class="dk-say mono" aria-hidden="true">${s.say}</span></button>`).join("")}
          </div>
          <figcaption class="dk-cap mono"><span class="dk-cap__dot"></span><span data-readout>10:00p · the window follows your real clock</span></figcaption>
        </figure>`)}

      ${section("s-computer", "01", "the computer", "planners ask too much.", null, `
        <div class="dk-crt wrap" data-reveal>
          <div class="dk-crt__glass">
            <p class="dk-crt__file mono">&gt; why_another_planner.txt</p>
            <p>every planner i tried wanted something from me: categories, priorities, a rating after every session. i'd set one up on sunday and stop opening it by wednesday.</p>
            <p>so the little desk asks for two things. <mark>what's due</mark>, and <mark>when you're free</mark>. it works out the rest, and it gets better by watching, not by asking.</p>
            <p class="dk-crt__file mono" aria-hidden="true">&gt; <span class="dk-caret"></span></p>
          </div>
        </div>
        <figure class="dk-shot wrap" data-reveal>
          <img src="${pic("whats-next.png")}" alt="The computer's screen up close: reading, chapter 7 is next, with a start button and four more things coming up" width="1280" height="800" loading="lazy" data-zoom>
          <figcaption class="mono">lean in to the computer: one thing to do next, and what's after it.</figcaption>
        </figure>`)}

      ${section("s-calendar", "02", "the calendar", "you say when you're free. it plans the rest.",
        "the week is drawn on the calendar's own paper. miss a session, and everything after it shuffles to make room.", `
        <div class="dk-week wrap" data-reveal>
          <div class="dk-paper">
            <div class="dk-paper__rings" aria-hidden="true">${"<i></i>".repeat(9)}</div>
            <p class="dk-paper__month">dec 1 – 5 · evenings</p>
            <div class="dk-grid" role="img" aria-label="A week of evening study sessions. After tuesday's session is skipped, the lab report moves to wednesday and the bio midterm studying moves to thursday.">
              ${WEEK.map((d, i) => `<span class="dk-grid__day" style="--d:${i}">${d}</span>`).join("")}
              ${["6p", "7p", "8p", "9p", "10p"].map((t, i) => `<span class="dk-grid__hr" style="--h:${i}">${t}</span>`).join("")}
              ${DUE.map((x) => `<span class="dk-due" style="--d:${x.d}">${x.t}</span>`).join("")}
              <span class="dk-ghost" style="--d:1;--s:30;--l:90" aria-hidden="true">skipped</span>
              ${PLAN.before.map((b) => `<span class="dk-blk dk-blk--${b.c}" data-b="${b.id}" style="--d:${b.d};--s:${b.s};--l:${b.l}">${b.t}</span>`).join("")}
            </div>
          </div>
          <div class="dk-week__side">
            <button class="btn btn--fill dk-skip" type="button">skip tuesday's session</button>
            <p class="dk-week__log mono" aria-live="polite">a normal week. nothing's moved.</p>
            ${list([
              "you add what's due and when you're free. those hours are the only ones it plans in.",
              "work is split into 20 to 90 minute sessions, never more than four hours in a day.",
              "it starts early enough to leave a margin, and the margin shrinks as it gets to know you.",
              "if something won't fit, it says so once, early, not the night before.",
            ])}
          </div>
        </div>
        <figure class="dk-shot wrap" data-reveal>
          <img src="${pic("planner.png")}" alt="The week planner drawn on the calendar's paper, with coloured study sessions spread through the week" width="1280" height="800" loading="lazy" data-zoom>
          <figcaption class="mono">the real thing: drag a session to move it, or click an empty time to add something, to the minute, with repeats.</figcaption>
        </figure>`)}

      ${section("s-clock", "03", "the clock", "it learns by watching, not asking.",
        "the clock is the focus timer. every session it times is a little data, and the plan quietly bends to it.", `
        <div class="dk-learn wrap">
          <figure class="dk-shot dk-shot--tight" data-reveal>
            <img src="${pic("timer.png")}" alt="The desk clock up close, set to a 30 minute focus timer, with a paper tag to pick the task and length" width="1280" height="800" loading="lazy" data-zoom>
          </figure>
          <div class="dk-est" data-reveal="120">
            <p class="dk-est__task mono">math pset · every week · you guessed <b>${GUESS} min</b></p>
            <p class="dk-est__label mono">next week it plans</p>
            <p class="dk-est__big"><span data-est>72</span><small>min</small></p>
            <p class="dk-est__why mono" data-why aria-live="polite">your guess, plus a little extra</p>
            <ol class="dk-est__weeks mono" data-weeks aria-label="how long each week really took"></ol>
            <div class="dk-est__btns">
              <button class="btn btn--fill" type="button" data-do>do this week's pset</button>
              <button class="btn" type="button" data-reset hidden>start over</button>
            </div>
            <p class="dk-est__src mono">the same maths as the app: a recency-weighted median, pulled toward your guess until there's enough history to trust.</p>
          </div>
        </div>
        <ul class="dk-tags wrap" data-reveal>
          <li><b>how long things take</b>repeating work follows its own history. one-offs borrow your overall ratio of real time to guessed time.</li>
          <li><b>when you show up</b>hours when you actually start sessions are gently preferred next time.</li>
          <li><b>how long your breaks are</b>the gap between back-to-back sessions matches the one you really take.</li>
          <li><b>none of it is shown back</b>no stats page, no streaks, nothing to rate. it just plans a little better.</li>
        </ul>`)}

      ${section("s-notebook", "04", "the notebook", "the first versions asked too much too.",
        "i used it every day while i built it. these are the notes i kept, crossed out where the idea didn't survive.", `
        <div class="dk-book wrap" data-reveal>
          <div class="dk-book__page">
            <p class="dk-book__head script">notes to self</p>
            <ol class="dk-book__notes">
              ${NOTES.map(([was, now], i) => `
                <li data-reveal="${i * 70}"><s>${was}</s><span>${now}</span></li>`).join("")}
            </ol>
            <p class="dk-book__doodle script" aria-hidden="true">less, but cozier ♡</p>
          </div>
        </div>`)}

      ${section("s-under", "05", "under the desk", "real pixels, drawn in code.",
        "no sprites and no image files in the room. every surface is painted at runtime, then rendered small and scaled up.", `
        <figure class="dk-res wrap" data-reveal>
          <div class="dk-res__stage" data-size="screen">
            <img src="${pic("desk-night.png")}" alt="The desk at night, shown at the size it is actually rendered" width="1280" height="800" loading="lazy">
            <span class="dk-res__w mono" aria-hidden="true">320 px</span>
            <span class="dk-res__h mono" aria-hidden="true">200 px</span>
          </div>
          <figcaption class="dk-res__bar">
            <span class="mono">size</span>
            <button class="btn" type="button" data-size-btn="screen" aria-pressed="true">on your screen</button>
            <button class="btn" type="button" data-size-btn="real" aria-pressed="false">what it really draws</button>
          </figcaption>
        </figure>
        <div class="cs__body wrap" data-reveal>
          ${list([
            "the room renders at a quarter of the window's size, then scales up with nearest-neighbour filtering, so the pixels are real, not a filter on top.",
            "every face is painted in code on a small canvas: the computer's screen, the clock's digits, the calendar page and the radio's display. they redraw with your real plan.",
            "an outline pass makes whatever you're looking at glow, the way the desk above lights up under your cursor.",
            "static furniture is merged into a handful of meshes, and the frame rate halves while you sit still in front of something.",
            "the scheduler is plain typescript with no interface code in it, so it's tested on its own with vitest.",
            "electron holds the mouse while you look around, like a game. esc always gives it back.",
          ])}
        </div>
        <figure class="snip wrap" data-reveal>
          <figcaption class="snip__bar mono"><i></i><i></i><i></i><span>src/engine/estimate.ts, the clock's maths</span></figcaption>
          <pre class="mono"><code>// repeating work: its own history takes over from the guess as weeks pass
const weights = history.map((_, i) =&gt; Math.pow(0.8, i))
const hist = weightedMedian(history.map((h) =&gt; h.actualMin), weights)
const blended = (n * hist + PRIOR_WEIGHT * item.guessMin) / (n + PRIOR_WEIGHT)
// the margin fades as the history grows: data is more trustworthy than a guess
planned = blended * (1 + (margin * PRIOR_WEIGHT) / (n + PRIOR_WEIGHT))</code></pre>
        </figure>`)}

      ${section("s-radio", "06", "the radio", "sound is half of cozy.",
        "the rain is made live from filtered noise, so there's nothing to license. the lofi is licensed for the app, so it stays in the app.", `
        <div class="dk-radio wrap" data-reveal>
          <div class="dk-box">
            <span class="dk-box__handle" aria-hidden="true"></span>
            <span class="dk-box__spk" aria-hidden="true"></span>
            <div class="dk-box__mid">
              <p class="dk-box__lcd mono" data-lcd aria-live="polite">off</p>
              <div class="dk-box__keys">
                <button type="button" class="dk-key" data-rain aria-pressed="false">rain</button>
                <button type="button" class="dk-key" data-lofi>lofi</button>
              </div>
            </div>
            <span class="dk-box__spk" aria-hidden="true"></span>
          </div>
          <p class="dk-radio__note script">turn on the rain, then scroll back up ↑</p>
        </div>`)}

      ${section("s-out", "07", "lights out", "coming soon to itch.io.",
        "the windows build is done. it's going up on itch.io, and this page gets a download button when it does. until then, the code is on github.", `
        <div class="wrap dk-out" data-reveal>
          <p class="cs__links">${links(w)}</p>
          <button class="dk-off mono" type="button" aria-pressed="false">
            <span class="dk-off__sw" aria-hidden="true"><i></i></span><span data-off-label>turn the lamp off</span>
          </button>
          <p class="dk-night script" aria-live="polite"></p>
        </div>`)}

      <a class="cs__next wrap" href="work.html?p=${next.slug}" data-reveal>
        <span><small class="mono">next: ${next.slug}.case</small><strong>${next.title}</strong></span>
        <span class="cs__arrow" aria-hidden="true">&gt;</span>
      </a>
    </article>`;

  const root = $(".dk", mount);
  lamp(root);
  desk(root);
  week(root);
  clock(root);
  sizes(root);
  radio(root);
}

function section(id, n, label, title, lead, inner) {
  return `
    <section class="dk-sec" id="${id}" aria-labelledby="${id}-h">
      <div class="wrap dk-sec__head" data-reveal>
        <p class="dk-n mono">${n} / ${label}</p>
        <h2 class="cs__sh" id="${id}-h">${title}</h2>
        ${lead ? `<p class="dk-lead">${lead}</p>` : ""}
      </div>
      ${inner}
    </section>`;
}

const list = (items) => `<ul class="cs__list">${items.map((p) => `<li>${p}</li>`).join("")}</ul>`;

function links(w) {
  return `${w.links.map((l) => `<a class="btn" href="${l.href}" ${ext}>${l.label} ${newTab}</a>`).join("")}
    <span class="btn dk-soon" aria-disabled="true">download for windows · soon</span>`;
}

function loadStyles(href) {
  if ($(`link[href="${href}"]`)) return Promise.resolve();
  return new Promise((done) => {
    const l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = href;
    l.onload = l.onerror = done;
    document.head.append(l);
  });
}

// ---- the lamp: its chain lights the page, and the switch at the end puts it out
function lamp(root) {
  const chain = $(".dk-chain", root);
  const off = $(".dk-off", root);
  const night = $(".dk-night", root);
  const set = (on) => {
    root.classList.toggle("is-lit", on);
    chain.setAttribute("aria-pressed", String(on));
    chain.setAttribute("aria-label", on ? "pull the lamp's chain to switch it off" : "pull the lamp's chain");
    off.setAttribute("aria-pressed", String(!on));
    $("[data-off-label]", off).textContent = on ? "turn the lamp off" : "turn it back on";
    night.textContent = on ? "" : "goodnight.";
    const spot = $('[data-spot="lamp"]', root);
    spot.setAttribute("aria-label", `lamp: ${on ? "lights off" : "lights on"}`);
    $(".dk-say", spot).textContent = on ? "lights off" : "lights on";
  };
  const pull = () => {
    chain.classList.remove("is-pulled");
    void chain.offsetWidth;
    chain.classList.add("is-pulled");
    root.classList.add("was-pulled");
    set(!root.classList.contains("is-lit"));
  };
  chain.addEventListener("click", pull);
  off.addEventListener("click", () => set(!root.classList.contains("is-lit")));
  root.lamp = { set, pull, on: () => root.classList.contains("is-lit") };

  // anyone who scrolls on without pulling it still gets the light
  const io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting && !root.classList.contains("was-pulled")) {
      root.classList.add("was-pulled");
      set(true);
    }
    if (!e.isIntersecting) io.disconnect();
  }, { threshold: 0.35 });
  io.observe($(".dk-head", root));
}

// ---- the desk: hotspots that glow and say what they do
function desk(root) {
  const frame = $(".dk-room__frame", root);
  const readout = $("[data-readout]", root);
  let day = false;
  frame.addEventListener("click", (e) => {
    const b = e.target.closest(".dk-spot");
    if (!b) return;
    if (b.dataset.go) {
      document.getElementById(b.dataset.go)?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      return;
    }
    const act = b.dataset.act;
    if (act === "sky") {
      day = !day;
      frame.classList.toggle("is-day", day);
      const say = day ? "make it night" : "make it day";
      b.setAttribute("aria-label", `window: ${say}`);
      $(".dk-say", b).textContent = say;
      readout.textContent = day ? "2:00p · or pick a sky yourself" : "10:00p · the window follows your real clock";
    } else if (act === "lamp") {
      root.lamp.pull();
    } else if (act === "rain") {
      root.rain?.toggle();
    }
  });
}

// ---- the calendar: skip a session and watch the week replan
function week(root) {
  const grid = $(".dk-grid", root);
  const btn = $(".dk-skip", root);
  const log = $(".dk-week__log", root);
  let skipped = false;
  const place = (id, p) => {
    const el = $(`[data-b="${id}"]`, grid);
    el.style.setProperty("--d", p.d);
    el.style.setProperty("--s", p.s);
    el.style.setProperty("--l", p.l);
  };
  btn.addEventListener("click", () => {
    skipped = !skipped;
    grid.classList.toggle("is-skipped", skipped);
    for (const b of PLAN.before) place(b.id, skipped && PLAN.after[b.id] ? PLAN.after[b.id] : b);
    btn.textContent = skipped ? "put the week back" : "skip tuesday's session";
    log.textContent = skipped
      ? "replanned: the lab report is due first, so it takes wednesday. the midterm studying moves to thursday."
      : "a normal week. nothing's moved.";
  });
}

// ---- the clock: each week's real time nudges next week's plan
function clock(root) {
  const est = $("[data-est]", root);
  const why = $("[data-why]", root);
  const weeks = $("[data-weeks]", root);
  const go = $("[data-do]", root);
  const reset = $("[data-reset]", root);
  let done = [];
  const show = () => {
    const p = planned([...done].reverse());
    tick(est, +est.textContent, p.min);
    why.textContent = p.why;
    weeks.innerHTML = done.map((m, i) => `<li><span>wk ${i + 1}</span><b style="--w:${m}">${m} min</b></li>`).join("");
    go.disabled = done.length >= WEEKS.length;
    go.textContent = done.length >= WEEKS.length ? "that's a whole term" : done.length ? "do next week's" : "do this week's pset";
    reset.hidden = !done.length;
  };
  go.addEventListener("click", () => {
    done.push(WEEKS[done.length]);
    show();
  });
  reset.addEventListener("click", () => {
    done = [];
    show();
    go.focus();
  });
}

// count the clock's big number from one value to the next
function tick(el, from, to) {
  if (reduce || from === to) {
    el.textContent = to;
    return;
  }
  const t0 = performance.now();
  const step = (now) => {
    const k = Math.min(1, (now - t0) / 500);
    el.textContent = Math.round(from + (to - from) * k);
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

// ---- under the desk: see the room at the size it is really drawn
function sizes(root) {
  const stage = $(".dk-res__stage", root);
  $$("[data-size-btn]", root).forEach((b) =>
    b.addEventListener("click", () => {
      stage.dataset.size = b.dataset.sizeBtn;
      $$("[data-size-btn]", root).forEach((o) => o.setAttribute("aria-pressed", String(o === b)));
    })
  );
}

// ---- the radio: rain made from noise, the same recipe as the app
function radio(root) {
  const btn = $("[data-rain]", root);
  const lofi = $("[data-lofi]", root);
  const lcd = $("[data-lcd]", root);
  const spot = $('[data-spot="radio"]', root);
  let ctx, master, drops = 0, on = false;

  const noise = (c, seconds) => {
    const buf = c.createBuffer(1, c.sampleRate * seconds, c.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return buf;
  };
  const setup = () => {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);
    const src = ctx.createBufferSource();
    src.buffer = noise(ctx, 4);
    src.loop = true;
    const hp = ctx.createBiquadFilter();
    hp.type = "highpass";
    hp.frequency.value = 400;
    const lp = ctx.createBiquadFilter();
    lp.type = "lowpass";
    lp.frequency.value = 2600;
    src.connect(hp).connect(lp).connect(master);
    src.start();
  };
  const droplet = () => {
    const src = ctx.createBufferSource();
    src.buffer = noise(ctx, 0.05);
    const bp = ctx.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = 1800 + Math.random() * 2400;
    bp.Q.value = 8;
    const g = ctx.createGain();
    const t = ctx.currentTime;
    g.gain.setValueAtTime(0.25 + Math.random() * 0.25, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.05);
    src.connect(bp).connect(g).connect(master);
    src.start();
  };
  const toggle = () => {
    on = !on;
    if (!ctx) setup();
    if (ctx.state === "suspended") ctx.resume();
    master.gain.setTargetAtTime(on ? 0.13 : 0, ctx.currentTime, 0.6);
    clearInterval(drops);
    if (on) drops = setInterval(() => Math.random() < 0.5 && droplet(), 260);
    root.classList.toggle("is-raining", on);
    btn.setAttribute("aria-pressed", String(on));
    lcd.textContent = on ? "rain · live" : "off";
    spot.setAttribute("aria-label", `radio: ${on ? "stop the rain" : "turn on the rain"}`);
    $(".dk-say", spot).textContent = on ? "stop the rain" : "turn on the rain";
  };
  btn.addEventListener("click", toggle);
  lofi.addEventListener("click", () => {
    lcd.textContent = "lofi lives in the app";
    setTimeout(() => (lcd.textContent = on ? "rain · live" : "off"), 2200);
  });
  root.rain = { toggle };
}
