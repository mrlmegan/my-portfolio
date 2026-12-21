// ---- the keyboard on my desk: a Glorious GMMK V2 65%, lubed linear switches (milky housings,
// banana-milk stems), plain black-on-white caps. every key can be pressed: click it, or type on
// your own keyboard while it's on screen. each key gets its own thock, made in the browser
// (no sound files): a low body that drops in pitch, a soft muffled knock, and a lighter tick
// on the way back up. bigger keys sit lower, like they do on a real stabilised board

// [legend, code, width in units, shifted legend]
const ROWS = [
  [["Esc", "Escape"], ["1", "Digit1", 1, "!"], ["2", "Digit2", 1, "@"], ["3", "Digit3", 1, "#"], ["4", "Digit4", 1, "$"], ["5", "Digit5", 1, "%"], ["6", "Digit6", 1, "^"], ["7", "Digit7", 1, "&"], ["8", "Digit8", 1, "*"], ["9", "Digit9", 1, "("], ["0", "Digit0", 1, ")"], ["-", "Minus", 1, "_"], ["=", "Equal", 1, "+"], ["Back", "Backspace", 2], ["Del", "Delete"]],
  [["Tab", "Tab", 1.5], ["Q", "KeyQ"], ["W", "KeyW"], ["E", "KeyE"], ["R", "KeyR"], ["T", "KeyT"], ["Y", "KeyY"], ["U", "KeyU"], ["I", "KeyI"], ["O", "KeyO"], ["P", "KeyP"], ["[", "BracketLeft", 1, "{"], ["]", "BracketRight", 1, "}"], ["\\", "Backslash", 1.5, "|"], ["PgUp", "PageUp"]],
  [["Caps", "CapsLock", 1.75], ["A", "KeyA"], ["S", "KeyS"], ["D", "KeyD"], ["F", "KeyF"], ["G", "KeyG"], ["H", "KeyH"], ["J", "KeyJ"], ["K", "KeyK"], ["L", "KeyL"], [";", "Semicolon", 1, ":"], ["'", "Quote", 1, '"'], ["Enter", "Enter", 2.25], ["PgDn", "PageDown"]],
  [["Shift", "ShiftLeft", 2.25], ["Z", "KeyZ"], ["X", "KeyX"], ["C", "KeyC"], ["V", "KeyV"], ["B", "KeyB"], ["N", "KeyN"], ["M", "KeyM"], [",", "Comma", 1, "<"], [".", "Period", 1, ">"], ["/", "Slash", 1, "?"], ["Shift", "ShiftRight", 1.75], ["up", "ArrowUp"], ["End", "End"]],
  [["Ctrl", "ControlLeft", 1.25], ["Win", "MetaLeft", 1.25], ["Alt", "AltLeft", 1.25], ["", "Space", 6.25], ["Alt", "AltRight"], ["Fn", "Fn"], ["Ctrl", "ControlRight"], ["left", "ArrowLeft"], ["down", "ArrowDown"], ["right", "ArrowRight"]],
];
// arrows drawn, so no phone turns them into emoji
const ARROW = { up: 0, right: 90, down: 180, left: 270 };
const arrow = (d) => `<svg viewBox="0 0 10 10" aria-hidden="true" style="transform:rotate(${ARROW[d]}deg)"><path d="M5 2 L8.2 6.6 H1.8 Z"/></svg>`;
const NAMES = { up: "Up arrow", down: "Down arrow", left: "Left arrow", right: "Right arrow", "": "Space", Back: "Backspace", Del: "Delete", Caps: "Caps Lock", PgUp: "Page Up", PgDn: "Page Down", Esc: "Escape" };

export function keyboard() {
  let i = 0;
  const keys = ROWS.map((row, y) => {
    let x = 0;
    return row.map(([lab, code, w = 1, sh]) => {
      const k = `<button class="kk${w >= 2 ? " kk--wide" : ""}${lab.length > 1 && !(lab in ARROW) ? " kk--word" : ""}" type="button" data-code="${code}" data-i="${i++}" data-w="${w}" style="--x:${x};--y:${y};--w:${w}" aria-label="${NAMES[lab] ?? (lab || code)}"><span class="kk__cap">${lab in ARROW ? arrow(lab) : sh ? `<span class="kk__sh">${sh}</span><span>${lab}</span>` : lab}</span></button>`;
      x += w;
      return k;
    }).join("");
  }).join("");
  return `
          <div class="kb" data-kb>
            <div class="kb__stage">
              <div class="kb__tilt">
                <div class="kb__case"><div class="kb__plate" role="group" aria-label="My keyboard. Press the keys, or type.">${keys}</div></div>
                <div class="kb__loose" aria-hidden="true">
                  <span class="kb__switch"><i></i></span>
                  <span class="kk kk--loose"><span class="kk__cap">J</span></span>
                </div>
              </div>
            </div>
            <div class="kb__chat">
              <p class="kb__bubble is-empty" aria-live="polite" aria-label="What you've typed on my keyboard"><span class="kb__text"></span><span class="kb__caret" aria-hidden="true"></span><span class="kb__ph" aria-hidden="true">Type something</span></p>
              <span class="kb__count" aria-hidden="true">0/${MAX}</span>
            </div>
            <div class="kb__foot">
              <p class="kb__hint">Click a key, or type on yours.</p>
              <button class="kb__snd" type="button" aria-pressed="true" aria-label="Sound" title="Sound">${SPK}</button>
            </div>
          </div>`;
}

// ---- the message bubble: what's typed on the board, up to MAX characters
const MAX = 40;

// ---- the thock
// the sound toggle: a speaker with waves when on, crossed out when off
const SPK = `<svg class="i" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 6 H5 L8.5 3 V13 L5 10 H2.5 Z"/><path class="kb__on" d="M10.8 5.6 C11.8 6.8 11.8 9.2 10.8 10.4 M12.8 3.9 C14.7 6.2 14.7 9.8 12.8 12.1"/><path class="kb__off" d="M10.8 6.2 L14.2 9.8 M14.2 6.2 L10.8 9.8"/></svg>`;
let ctx, out, noise, soundOn = true;
const audio = () => {
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  // iPhones mute web sound on silent unless the page says it's playing media
  try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch {}
  ctx = new AC();
  out = ctx.createGain();
  out.gain.value = 0.9;
  // a gentle limiter, so a fast run of keys never clips
  const lim = ctx.createDynamicsCompressor();
  lim.threshold.value = -10; lim.ratio.value = 8; lim.attack.value = 0.001; lim.release.value = 0.08;
  out.connect(lim).connect(ctx.destination);
  noise = makeNoise(ctx);
  return ctx;
};
const makeNoise = (c) => {
  const b = c.createBuffer(1, c.sampleRate * 0.5, c.sampleRate), d = b.getChannelData(0);
  for (let j = 0; j < d.length; j++) d[j] = Math.random() * 2 - 1;
  return b;
};
// the same key always sounds the same, and no two keys quite alike
const rnd = (i, s) => { const x = Math.sin(i * 12.9898 + s * 78.233) * 43758.5453; return x - Math.floor(x); };

// a key is a tiny strike that rings the parts it hits. these are those parts' resonances, from
// recordings of lubed linears in an aluminium-plate board: a low case and plate body (the thock),
// the keycap's own ring, and a faint tick right at the start. [hz, q, level]
const MODES = [
  [190, 7, 1.0],
  [420, 9, 0.75],
  [880, 8, 0.42],
  [1750, 6, 0.2],
  [3300, 4, 0.08],
];
function strike(c, dest, nz, t, { scale, amp, len, ring = 1, low = 1 }) {
  const src = c.createBufferSource();
  src.buffer = nz;
  const ex = c.createGain();
  ex.gain.setValueAtTime(0, t);
  ex.gain.linearRampToValueAtTime(amp, t + 0.0004);
  ex.gain.exponentialRampToValueAtTime(0.0003, t + len);
  src.connect(ex);
  MODES.forEach(([f, q, g], k) => {
    const bp = c.createBiquadFilter();
    bp.type = "bandpass";
    bp.frequency.value = f * scale * (0.98 + Math.random() * 0.04);
    bp.Q.value = q * ring;
    const gg = c.createGain();
    // a narrow filter lets little of a short burst through: make that back up
    gg.gain.value = g * (k < 2 ? low : 1) * q * ring * 0.9;
    ex.connect(bp).connect(gg).connect(dest);
  });
  // the very front of the sound: a dry, quiet click of plastic on plastic
  const hp = c.createBiquadFilter();
  hp.type = "highpass";
  hp.frequency.value = 2500;
  const cg = c.createGain();
  cg.gain.value = 0.18;
  ex.connect(hp).connect(cg).connect(dest);
  src.start(t, Math.random() * 0.4, len + 0.01);
}
// one key going down (the bottom-out) or coming back up (the top-out)
export function voice(c, dest, nz, t, i, w, up) {
  const a = rnd(i, 1), big = Math.min(w, 6.25), j = 0.96 + Math.random() * 0.08;
  // wider keys are lower; each key sits a little apart from its neighbours
  const scale = (0.94 + a * 0.12) * (1 - Math.min(big - 1, 3) * 0.05);
  if (up) {
    // the return is lighter and higher: the stem meets the top of the housing
    strike(c, dest, nz, t, { scale: scale * 1.35, amp: 0.32 * j, len: 0.002, ring: 0.8, low: 0.45 });
    return;
  }
  strike(c, dest, nz, t, { scale, amp: (w >= 2 ? 1.3 : 0.9) * j, len: 0.0035, ring: 1 });
  // a stabilised key lands on both sides, a hair apart, and rings a touch longer
  if (w >= 2) strike(c, dest, nz, t + 0.004 + Math.random() * 0.003, { scale: scale * 0.92, amp: 0.55 * j, len: 0.003, ring: 1.25 });
}
function thock(i, w, up) {
  if (!soundOn || !audio()) return;
  if (ctx.state === "suspended") ctx.resume();
  voice(ctx, out, noise, ctx.currentTime + 0.002, i, w, up);
}
export { makeNoise };

export function initKeyboard(root) {
  const kb = root?.querySelector("[data-kb]");
  if (!kb) return;
  const keys = [...kb.querySelectorAll(".kk[data-code]")];
  const byCode = new Map(keys.map((k) => [k.dataset.code, k]));
  let gl = null;
  // the bubble: letters from my keys (or yours), shift and caps work, backspace and delete take
  // one back, enter sends it off and starts again. it stops at MAX and shakes if you push on
  const bubble = kb.querySelector(".kb__bubble"), textEl = kb.querySelector(".kb__text"), count = kb.querySelector(".kb__count");
  const legend = new Map(ROWS.flat().map(([lab, code, , sh]) => [code, [lab, sh]]));
  let msg = "", caps = false, sticky = false;
  const shiftOn = () => sticky || keys.some((k) => k.dataset.code.startsWith("Shift") && k.classList.contains("is-down"));
  const show = () => {
    textEl.textContent = msg;
    bubble.classList.toggle("is-empty", !msg);
    count.textContent = `${msg.length}/${MAX}`;
    count.classList.toggle("is-full", msg.length >= MAX);
  };
  const nudge = () => { bubble.classList.remove("is-full"); void bubble.offsetWidth; bubble.classList.add("is-full"); };
  const put = (ch) => { if (msg.length >= MAX) return nudge(); msg += ch; show(); };
  const type = (code, key) => {
    if (code === "Backspace" || code === "Delete") { msg = msg.slice(0, -1); return show(); }
    if (code === "Enter") {
      if (!msg) return;
      bubble.classList.add("is-sent");
      setTimeout(() => { msg = ""; show(); bubble.classList.remove("is-sent"); }, 320);
      return;
    }
    if (code === "Escape") { msg = ""; return show(); }
    if (code === "CapsLock") { caps = !caps; return; }
    if (code.startsWith("Shift")) { if (key === undefined) sticky = !sticky; return; }
    if (code === "Space") return put(" ");
    // your own keyboard knows its own layout: use what it typed
    if (key !== undefined) { if (key.length === 1) put(key); return; }
    const [lab, sh] = legend.get(code) || [];
    if (!lab || lab.length > 1) return;
    const shift = shiftOn();
    sticky = false;
    if (/[A-Z]/.test(lab)) put(shift !== caps ? lab : lab.toLowerCase());
    else put(shift && sh ? sh : lab);
  };
  const down = (k, key) => { if (k.classList.contains("is-down")) return; type(k.dataset.code, key); k.classList.add("is-down"); gl?.press(k.dataset.code, true); thock(+k.dataset.i, +k.dataset.w, false); };
  const up = (k) => { if (!k.classList.contains("is-down")) return; k.classList.remove("is-down"); gl?.press(k.dataset.code, false); thock(+k.dataset.i, +k.dataset.w, true); };
  // the real 3D board, fetched when you come near it. until then (or without WebGL) the drawn
  // one stands in; once it's up, the buttons stay for screen readers and the tab key
  const near = new IntersectionObserver(async ([e]) => {
    if (!e.isIntersecting) return;
    near.disconnect();
    try {
      const { mount } = await import("./kb3d.js");
      if (document.fonts?.ready) await document.fonts.ready;
      gl = mount(kb.querySelector(".kb__stage"), ROWS, (code, isDown) => { const k = byCode.get(code); if (k) (isDown ? down : up)(k); });
      if (gl) kb.classList.add("kb--3d");
    } catch (err) { console.warn("3D keyboard unavailable", err); }
  }, { rootMargin: "600px 0px" });
  near.observe(kb);
  keys.forEach((k) => {
    k.addEventListener("pointerdown", (e) => { e.preventDefault(); try { k.setPointerCapture(e.pointerId); } catch {} down(k); });
    k.addEventListener("pointerup", () => up(k));
    k.addEventListener("pointercancel", () => up(k));
    k.addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && !e.repeat) { e.preventDefault(); e.stopPropagation(); down(k); } });
    k.addEventListener("keyup", (e) => { if (e.key === "Enter" || e.key === " ") { e.stopPropagation(); up(k); } });
  });
  // typing on your own keyboard presses mine, while it's on screen
  let seen = false;
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; }, { threshold: 0.4 }).observe(kb);
  const busy = (e) => e.target.closest?.("input, textarea, select, [contenteditable], dialog[open]") || document.querySelector("dialog[open]");
  const SCROLLERS = new Set(["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "PageUp", "PageDown", "End"]);
  window.addEventListener("keydown", (e) => {
    if (!seen || busy(e) || e.target.closest?.(".kk")) return;
    const k = byCode.get(e.code);
    if (!k) return;
    if (SCROLLERS.has(e.code) || e.code === "Backspace" || e.code === "Quote" || e.code === "Slash") e.preventDefault();
    if (e.ctrlKey || e.metaKey || e.altKey) { if (!e.repeat) { k.classList.add("is-down"); gl?.press(k.dataset.code, true); thock(+k.dataset.i, +k.dataset.w, false); } return; }
    if (e.repeat) { if (e.code === "Backspace") type("Backspace"); return; }
    down(k, e.key);
  });
  window.addEventListener("keyup", (e) => { const k = byCode.get(e.code); if (k) up(k); });
  window.addEventListener("blur", () => keys.forEach(up));
  if (matchMedia("(hover: none)").matches) kb.querySelector(".kb__hint").textContent = "Tap a key.";
  const snd = kb.querySelector(".kb__snd");
  snd.addEventListener("click", () => {
    soundOn = !soundOn;
    snd.setAttribute("aria-pressed", String(soundOn));
  });
}
