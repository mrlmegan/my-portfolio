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
  { id: "notebook", label: "notebook", say: "see the old versions", go: "s-notebook", box: [12.5, 80.5, 26, 18.5] },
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

// the three versions in the app's git history, oldest first
const VERSIONS = [
  {
    tab: "v1", name: "a picture of a desk", desk: "v1-desk.png", cal: "v1-calendar.png",
    deskAlt: "Version one: a flat painted desk at night with a computer, a lamp, a wall calendar and a sleeping cat",
    calAlt: "Version one's calendar: a full-screen planner with tabs, a day, week and month switch and a back-to-desk link",
    design: "a flat, painted 2d desk with no motion. you clicked each object with your normal cursor, and its pop-up covered the entire screen, with tabs across the top like any other app.",
    logic: "it was doing too much. you blocked out your committed times first, then scheduled around them and added your tasks on top. asking for that much forced the ui to be cluttered, and it went against the whole idea of the app: don't ask too much of the person using it.",
  },
  {
    tab: "in between", name: "a room with windows", desk: "mid-desk.png", cal: "mid-calendar.png",
    deskAlt: "The in-between version: a 3D lamp-lit desk seen from the side, with a banker's lamp, a flip calendar and a cat",
    calAlt: "The in-between version's calendar: a floating paper window over a blurred room, with a week grid, a today list and a sticky note",
    design: "i wanted a real 3d atmosphere, so the room went 3d, and the pop-ups got much simpler, which i liked. but the room looked off: it wasn't angled nicely, and the cat was too complicated to make and looked weird. the ui also didn't fit the room yet, so its design had to change.",
    logic: "scaled way down, and focused on students. it only asks for assignment deadlines and exam dates, and instead of your entire schedule, just when you're free.",
    more: [
      ["mid-computer.png", "the computer", "The in-between version's computer window: what's now, today's plan and what's due soon"],
      ["mid-clock.png", "the clock", "The in-between version's clock: a large pixel clock with a focus for 30 min button"],
      ["mid-task.png", "a new task", "The in-between version's new task sheet: assignment or exam, a due day, and a rough guess of how long"],
      ["mid-free.png", "when you're free", "The in-between version's free time sheet: weekdays 6:30 to 10p and weekend afternoons"],
    ],
  },
  {
    tab: "v2 · shipped", name: "a desk you sit at", desk: "desk-night.png", cal: "planner.png",
    deskAlt: "The shipped version: sitting at the desk in first person at night",
    calAlt: "The shipped version's calendar: the week drawn straight onto the calendar's paper",
    design: "i changed the system almost entirely. everything is 3d, from a new perspective: you sit at the desk, and the screen isn't static anymore, so you move your cursor to look around. leaning in to an object moves the camera and softens the room with a focus blur. every pop-up follows the game's style now, like the week drawn on the calendar's own paper.",
    logic: "the same small set of questions, with new ways to use them: click a free time on the calendar to add something right there, and the radio plays music now, not only rain.",
  },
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
            ${SPOTS.map((s) => `
              <button class="dk-spot" type="button" data-spot="${s.id}" ${s.go ? `data-go="${s.go}"` : `data-act="${s.act}"`}
                style="left:${s.box[0]}%;top:${s.box[1]}%;width:${s.box[2]}%;height:${s.box[3]}%"
                aria-label="${s.label}: ${s.say}"><span class="dk-say mono" aria-hidden="true">${s.say}</span></button>`).join("")}
          </div>
          <figcaption class="dk-cap mono"><span class="dk-cap__dot"></span><span data-readout>10:00p · the window follows your real clock</span></figcaption>
        </figure>
        ${w.video ? `
        <figure class="dk-film wrap" data-reveal>
          <p class="dk-film__k mono">or watch a minute of it</p>
          <video src="${pic(w.video)}" poster="${pic("desk-night.png")}" controls muted playsinline preload="metadata" width="1280" height="800"
            aria-label="A screen recording of the little desk: looking around the room and opening each object"></video>
        </figure>` : ""}`)}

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
          <img src="${pic("whats-next.png")}" alt="The computer's screen up close: reading, chapter 7 is next, with a start button and four more things coming up" width="1280" height="800" loading="lazy" data-zoom="${pic("whats-next.png")}" data-alt="The computer's screen up close: reading, chapter 7 is next, with a start button and four more things coming up">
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
          <img src="${pic("planner.png")}" alt="The week planner drawn on the calendar's paper, with coloured study sessions spread through the week" width="1280" height="800" loading="lazy" data-zoom="${pic("planner.png")}" data-alt="The week planner drawn on the calendar's paper, with coloured study sessions spread through the week">
          <figcaption class="mono">the real thing: drag a session to move it, or click an empty time to add something, to the minute, with repeats.</figcaption>
        </figure>`)}

      ${section("s-clock", "03", "the clock", "it learns by watching, not asking.",
        "the clock is the focus timer. every session it times is a little data, and the plan quietly bends to it.", `
        <div class="dk-learn wrap">
          <figure class="dk-shot dk-shot--tight" data-reveal>
            <img src="${pic("timer.png")}" alt="The desk clock up close, set to a 30 minute focus timer, with a paper tag to pick the task and length" width="1280" height="800" loading="lazy" data-zoom="${pic("timer.png")}" data-alt="The desk clock up close, set to a 30 minute focus timer, with a paper tag to pick the task and length">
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

      ${section("s-notebook", "04", "the notebook", "it took three tries to sit down.",
        "each version kept what worked and dropped what didn't. the look moved closer to a game, and the planning asked for less.", `
        <div class="dk-vers wrap" data-reveal>
          <div class="dk-vers__tabs" role="tablist" aria-label="versions">
            ${VERSIONS.map((v, i) => `<button type="button" role="tab" id="dk-tab-${i}" aria-controls="dk-ver-${i}" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}">${v.tab}</button>`).join("")}
          </div>
          ${VERSIONS.map((v, i) => `
            <div class="dk-ver" role="tabpanel" id="dk-ver-${i}" aria-labelledby="dk-tab-${i}" ${i ? "hidden" : ""}>
              <div class="dk-ver__shots">
                <figure><img src="${pic(v.desk)}" alt="${v.deskAlt}" width="1280" height="800" loading="lazy" data-zoom="${pic(v.desk)}" data-alt="${v.deskAlt}"><figcaption class="mono">the desk</figcaption></figure>
                <figure><img src="${pic(v.cal)}" alt="${v.calAlt}" width="1280" height="800" loading="lazy" data-zoom="${pic(v.cal)}" data-alt="${v.calAlt}"><figcaption class="mono">the calendar, opened</figcaption></figure>
              </div>
              ${v.more ? `
              <div class="dk-ver__more">
                <p class="dk-ver__k mono">the simpler pop-ups</p>
                <div class="dk-ver__row">
                  ${v.more.map(([f, cap, alt]) => `<figure><img src="${pic(f)}" alt="${alt}" width="1280" height="800" loading="lazy" data-zoom="${pic(f)}" data-alt="${alt}"><figcaption class="mono">${cap}</figcaption></figure>`).join("")}
                </div>
              </div>` : ""}
              <div class="dk-ver__note">
                <p class="dk-ver__name script">${v.name}</p>
                <div class="dk-ver__cols">
                  <div><p class="dk-ver__k mono">design</p><p>${v.design}</p></div>
                  <div><p class="dk-ver__k mono">logic</p><p>${v.logic}</p></div>
                </div>
              </div>
            </div>`).join("")}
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

      ${section("s-out", "06", "lights out", "coming soon to itch.io.",
        "the windows build is done. it's going up on itch.io, and this page gets a download button when it does. until then, the code is on github.", `
        <div class="wrap dk-out" data-reveal>
          <p class="cs__links">${links(w)}</p>
          <button class="dk-off mono" type="button" aria-pressed="false">
            <span class="dk-off__sw" aria-hidden="true"><i></i></span><span data-off-label>turn the lamp off</span>
          </button>
          <p class="dk-night script" aria-live="polite"></p>
        </div>`)}

      <a class="cs__next wrap" href="${next.slug}.html" data-reveal>
        <span><small class="mono">next: ${next.slug}.case</small><strong>${next.title}</strong></span>
        <span class="cs__arrow" aria-hidden="true">&gt;</span>
      </a>
    </article>`;

  const root = $(".dk", mount);
  lamp(root);
  desk(root);
  week(root);
  clock(root);
  versions(root);
  sizes(root);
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

// ---- the notebook: flip between the three versions (arrow keys move between tabs)
function versions(root) {
  const tabs = $$('[role="tab"]', root);
  const pick = (t) => {
    tabs.forEach((o) => {
      const on = o === t;
      o.setAttribute("aria-selected", String(on));
      o.tabIndex = on ? 0 : -1;
      document.getElementById(o.getAttribute("aria-controls")).hidden = !on;
    });
  };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => pick(t));
    t.addEventListener("keydown", (e) => {
      const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
      if (!d) return;
      const n = tabs[(i + d + tabs.length) % tabs.length];
      pick(n);
      n.focus();
    });
  });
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
