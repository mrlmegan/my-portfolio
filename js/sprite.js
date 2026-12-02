// 1P: me as a pixel character, drawn the same way as the industry panel sprites.
// one character per pixel. there's a front view (with a blink) and a side view with
// two walking frames; walker() moves between them on a fixed routine.

const FRONT = [
  "........OOOOOOOO........",
  "......OOHHHHHHHHOO......",
  ".....OHHHHHHHHHHHHO.....",
  "....OHHHHHHhhHHHHHHO....",
  "...OHHHHHHhSShHHHHHHO...",
  "...OHHHHHSSSSSSHHHHHO...",
  "..OHHHHSSSSSSSSSSHHHHO..",
  "..OHHHSSSSSSSSSSSSHHHO..",
  "..OHHHSDDSSSSSSDDSHHHO..",
  "..OHHHSeeSSSSSSeeSHHHO..",
  "..OHHHSeeSSSSSSeeSHHHO..",
  "..OHHHPSSSSssSSSSPHHHO..",
  "..OHHHSSSSSMMSSSSSHHHO..",
  "..OHHHHsSSSSSSSSsHHHHO..",
  "..OHHHHHssSSSSssHHHHHO..",
  "..OHHHHHHOsSSsOHHHHHHO..",
  ".OHHHHHBBBBBBBBBBHHHHHO.",
  ".OHHHHBBBBBBBBBBBBHHHHO.",
  ".OHHHHBBbBBBBBBbBBHHHHO.",
  ".OHHHHBBbBBBBBBbBBHHHHO.",
  "..OHHHBBBBBBBBBBBBHHHO..",
  "..OOOSBBBBBBBBBBBBSOOO..",
  "....OSBBBBBBBBBBBBSO....",
  "....OOLLLLLLLLLLLLOO....",
  ".....OLLLLLOOLLLLLO.....",
  ".....OLLLLO..OLLLLO.....",
  ".....OKKKKO..OKKKKO.....",
  "....OKKKKKO..OKKKKKO....",
  ".....OOOOO....OOOOO.....",
];

// facing right: hair falls down the back, face on the right
const SIDE = [
  "........OOOOOOO.........",
  "......OOHHHHHHHOO.......",
  ".....OHHHHHHHHHHHO......",
  "....OHHHHHHHHHhhHHO.....",
  "....OHHHHHHHHHHHHHHO....",
  "...OHHHHHHHHHHHSSSSO....",
  "...OHHHHHHHHHHSSSSSSO...",
  "...OHHHHHHHHHSSSSSSSO...",
  "...OHHHHHHHHHSSSSDDSO...",
  "...OHHHHHHHHHSSSSeeSO...",
  "...OHHHHHHHHHSSSSeeSSO..",
  "...OHHHHHHHHHSSSPSSSO...",
  "...OHHHHHHHHHSSSSSMSO...",
  "...OHHHHHHHHHHsSSSSO....",
  "...OHHHHHHHHHHHsssO.....",
  "...OHHHHHHHHHHOsSO......",
  "...OHHHHHHHBBBBBBBO.....",
  "...OHHHHHHBBBBBBBBO.....",
  "...OHHHHHHBBBBbBBBO.....",
  "....OHHHHHBBBBbBBBO.....",
  "....OHHHHHBBBBSSBBO.....",
  ".....OOOOOBBBBSSBO......",
  ".........OBBBBBBO.......",
  ".........OLLLLLLO.......",
];
const SIDE_LEGS = [
  [ // stride
    "........OLLLOOLLLO......",
    ".......OLLLO..OLLLO.....",
    "......OKKKO....OKKKO....",
    ".....OKKKKO....OKKKKO...",
    "......OOOO......OOOO....",
  ],
  [ // passing
    ".........OLLLLLO........",
    ".........OLLLLO.........",
    ".........OKKKKO.........",
    ".........OKKKKKO........",
    "..........OOOOO.........",
  ],
];

// ducking: the side view with her head down and knees bent, two waddle frames.
// built from SIDE so it's still unmistakably her.
const DUCK_BODY = [
  "...OHHHHHHHBBBBBBBO.....",
  "....OHHHHHBBBBBBSSO.....",
  ".....OOOOOBBBBBBSO......",
];
const DUCK_LEGS = [
  [
    "......OLLLLLLLLO........",
    ".....OLLLO..OLLLO.......",
    "....OKKKKO..OKKKKO......",
    ".....OOOO....OOOO.......",
  ],
  [
    "......OLLLLLLLLO........",
    "......OLLLOOLLLO........",
    ".....OKKKKOKKKKO........",
    "......OOOO.OOOO.........",
  ],
];
const DUCK = DUCK_LEGS.map((legs) => [...SIDE.slice(0, 16), ...DUCK_BODY, ...legs]);

const COL = {
  O: "#1a1320", H: "#231a1f", h: "#4a3a42", S: "#f3d2bc", s: "#dcae95", D: "#231a1f",
  e: "#1a1320", P: "#f0a3c4", M: "#c7697b", B: "#16141a", b: "#2f2b36", L: "#2a2a33", K: "#ea9cc4",
};

const px = (rows, y0 = 0) => rows.flatMap((row, y) => [...row].map((c, x) =>
  COL[c] ? `<rect x="${x}" y="${y + y0}" width="1" height="1" fill="${COL[c]}"/>` : "")).join("");

export function spriteSVG(label = "pixel art of megan: long dark hair, black top") {
  return `<svg class="sprite" viewBox="0 -1 24 31" shape-rendering="crispEdges" role="img" aria-label="${label}">
    <ellipse class="sprite__shadow" cx="12" cy="29.2" rx="7" ry="1.1" fill="rgba(0,0,0,.35)"/>
    <g class="sprite__front">
      ${px(FRONT)}
      <rect x="8" y="9" width="1" height="1" fill="#fff"/><rect x="16" y="9" width="1" height="1" fill="#fff"/>
      <g class="sprite__lids">${[7, 8, 15, 16].map((x) => `<rect x="${x}" y="9" width="1" height="2" fill="${COL.S}"/>`).join("")}</g>
    </g>
    <g class="sprite__shock">
      <rect x="7" y="8" width="2" height="3" fill="#fff"/><rect x="15" y="8" width="2" height="3" fill="#fff"/>
      <rect x="7" y="9" width="1" height="1" fill="${COL.O}"/><rect x="16" y="9" width="1" height="1" fill="${COL.O}"/>
      <rect x="11" y="12" width="2" height="2" fill="${COL.O}"/>
      <rect x="21" y="-6" width="2" height="4" fill="#ea9cc4"/><rect x="21" y="-1" width="2" height="1" fill="#ea9cc4"/>
    </g>
    <g class="sprite__crawl">
      <g class="sprite__crawl--a">${px(DUCK[0], 30 - DUCK[0].length)}<rect x="18" y="${39 - DUCK[0].length}" width="1" height="1" fill="#fff"/></g>
      <g class="sprite__crawl--b">${px(DUCK[1], 30 - DUCK[1].length)}<rect x="18" y="${39 - DUCK[1].length}" width="1" height="1" fill="#fff"/></g>
    </g>
    <g class="sprite__side">
      <g class="sprite__torso">${px(SIDE)}<rect x="18" y="9" width="1" height="1" fill="#fff"/></g>
      <g class="sprite__step sprite__step--a">${px(SIDE_LEGS[0], 24)}</g>
      <g class="sprite__step sprite__step--b">${px(SIDE_LEGS[1], 24)}</g>
    </g>
  </svg>`;
}

// the routine without anything in the way
const ROUTINE = [
  { face: "front", wait: 1600 },
  { walk: 0.32 },
  { face: "front", wait: 1400 },
  { walk: 0.94 },
  { face: "front", wait: 1800 },
  { walk: 0.6 },
  { face: "front", wait: 1200 },
  { walk: 0.04 },
];

const WALK = 70;       // walking speed, px per second
const CRAWL_SPEED = 32;

export function walker(track, heading) {
  track.innerHTML = `<span class="walk__me is-front">${spriteSVG()}</span>`;
  const me = track.firstElementChild;
  const W = () => me.offsetWidth || 46;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const set = (cls) => { me.className = `walk__me ${cls}`; };
  let x = track.clientWidth * 0.04;
  const moveTo = async (to, speed, cls) => {
    const ms = Math.abs(to - x) / speed * 1000;
    set(`${cls}${to < x ? " is-left" : ""}`);
    me.style.transitionDuration = `${ms}ms`;
    me.style.left = `${to}px`;
    await sleep(ms);
    x = to;
  };
  me.style.left = `${x}px`;

  // where the g's tail hangs into the lane, in px from the track's left edge (null if it doesn't)
  let tail = null;
  const measure = () => {
    tail = null;
    track.style.marginTop = "";
    const g = heading?.querySelector(".g-hook");
    if (!g) return;
    // the baseline: an empty inline-block sits on it
    const probe = document.createElement("span");
    probe.style.cssText = "display:inline-block;width:0;height:0";
    g.after(probe);
    const base = probe.getBoundingClientRect().bottom;
    probe.remove();
    const cs = getComputedStyle(heading);
    const ctx = document.createElement("canvas").getContext("2d");
    ctx.font = `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
    const drop = ctx.measureText("g").actualBoundingBoxDescent || parseFloat(cs.fontSize) * 0.2;
    // measured against the heading's own box, so the heading's fade-in offset doesn't matter
    const tailBottom = base + drop - heading.getBoundingClientRect().top;
    // pull the lane up so the tail ends at the sprite's forehead
    const laneTop = track.offsetTop - heading.offsetTop;
    // the tail ends a third of the way down the sprite: low enough to bump her head, high enough to duck under
    track.style.marginTop = `${tailBottom - W() * 0.33 - laneTop}px`;
    const r = g.getBoundingClientRect();
    const t = track.getBoundingClientRect();
    tail = { from: r.left - t.left + r.width * 0.1, to: r.right - t.left - r.width * 0.15 };
    if (tail.to > t.width - W() * 2) tail = null;
  };

  (async function loop() {
    await document.fonts?.ready;
    measure();
    addEventListener("resize", () => { clearTimeout(measure.t); measure.t = setTimeout(measure, 200); });
    for (;;) {
      if (!tail) {
        for (const step of ROUTINE) {
          if (step.face) { set("is-front"); await sleep(step.wait); }
          else await moveTo(step.walk * track.clientWidth, WALK, "is-side is-walking");
          if (tail) break;
        }
        continue;
      }
      measure();
      if (!tail) continue;
      const w = track.clientWidth;
      x = Math.min(x, w - W());
      // hello
      set("is-front"); await sleep(1500);
      // walk right, straight into the g
      await moveTo(tail.from - W() * 0.82, WALK, "is-side is-walking");
      set("is-side is-bump"); await sleep(380);
      set("is-front is-startled"); await sleep(1200);
      // duck and waddle under it
      await moveTo(tail.to + 6, CRAWL_SPEED, "is-crawl");
      set("is-front is-shake"); await sleep(700);
      // carry on, look around, come back
      await moveTo(w * 0.92, WALK, "is-side is-walking");
      set("is-front"); await sleep(1600);
      await moveTo(tail.to + 8, WALK, "is-side is-walking");
      // this time she knows: straight into a crawl
      await moveTo(tail.from - W() - 4, CRAWL_SPEED, "is-crawl");
      set("is-front"); await sleep(600);
      await moveTo(w * 0.04, WALK, "is-side is-walking");
    }
  })();
}
