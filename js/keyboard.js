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
            <div class="kb__foot">
              <p class="kb__hint">Click a key, or type on yours.</p>
              <button class="pill kb__snd" type="button" aria-pressed="true">Sound on</button>
            </div>
          </div>`;
}

// ---- the thock
let ctx, out, noise, soundOn = true;
const audio = () => {
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  // iPhones mute web sound on silent unless the page says it's playing media
  try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch {}
  ctx = new AC();
  // warm the whole board a little, like lube does
  out = ctx.createBiquadFilter();
  out.type = "lowpass";
  out.frequency.value = 2600;
  const vol = ctx.createGain();
  vol.gain.value = 0.7;
  out.connect(vol).connect(ctx.destination);
  noise = ctx.createBuffer(1, ctx.sampleRate * 0.25, ctx.sampleRate);
  const d = noise.getChannelData(0);
  for (let j = 0; j < d.length; j++) d[j] = Math.random() * 2 - 1;
  return ctx;
};
// the same key always sounds the same, and no two keys quite alike
const rnd = (i, s) => { const x = Math.sin(i * 12.9898 + s * 78.233) * 43758.5453; return x - Math.floor(x); };
function burst(t, { type, f, q, g, len }) {
  const src = ctx.createBufferSource();
  src.buffer = noise;
  const fl = ctx.createBiquadFilter();
  fl.type = type;
  fl.frequency.value = f;
  fl.Q.value = q;
  const gn = ctx.createGain();
  gn.gain.setValueAtTime(g, t);
  gn.gain.exponentialRampToValueAtTime(0.0008, t + len);
  src.connect(fl).connect(gn).connect(out);
  src.start(t, Math.random() * 0.1, len + 0.02);
}
function tone(t, f0, f1, g, len) {
  const o = ctx.createOscillator(), gn = ctx.createGain();
  o.type = "sine";
  o.frequency.setValueAtTime(f0, t);
  o.frequency.exponentialRampToValueAtTime(f1, t + len * 0.6);
  gn.gain.setValueAtTime(0.0001, t);
  gn.gain.exponentialRampToValueAtTime(g, t + 0.003);
  gn.gain.exponentialRampToValueAtTime(0.0008, t + len);
  o.connect(gn).connect(out);
  o.start(t);
  o.stop(t + len + 0.02);
}
function thock(i, w, up) {
  if (!soundOn || !audio()) return;
  if (ctx.state === "suspended") ctx.resume();
  const t = ctx.currentTime + 0.002, a = rnd(i, 1), b = rnd(i, 2), big = Math.min(w, 6.25);
  if (up) {
    // the return: a small, soft, muted tock
    tone(t, 230 + a * 50, 170, 0.1, 0.035);
    burst(t, { type: "bandpass", f: 520 + b * 120, q: 3, g: 0.12, len: 0.03 });
    return;
  }
  // the thock: a deep body that drops, a woody case resonance, a muffled puff of air.
  // almost no high click, because the switches are lubed. wider keys sit lower
  const f = 112 + a * 26 - (big - 1) * 5;
  tone(t, f * 1.5, f * 0.62, 0.55, 0.1 + big * 0.012);
  burst(t, { type: "bandpass", f: 360 + b * 140 - big * 8, q: 4.5, g: 0.55, len: 0.07 + big * 0.006 });
  burst(t, { type: "lowpass", f: 420 + b * 120, q: 0.6, g: 0.45, len: 0.05 });
  burst(t, { type: "bandpass", f: 1900 + b * 500, q: 2, g: 0.035, len: 0.012 });
  // a stabilised key adds its own low knock
  if (w >= 2) tone(t + 0.005, 82 + a * 10, 58, 0.3, 0.14);
}

export function initKeyboard(root) {
  const kb = root?.querySelector("[data-kb]");
  if (!kb) return;
  const keys = [...kb.querySelectorAll(".kk[data-code]")];
  const byCode = new Map(keys.map((k) => [k.dataset.code, k]));
  let gl = null;
  const down = (k) => { if (k.classList.contains("is-down")) return; k.classList.add("is-down"); gl?.press(k.dataset.code, true); thock(+k.dataset.i, +k.dataset.w, false); };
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
    if (SCROLLERS.has(e.code)) e.preventDefault();
    if (!e.repeat) down(k);
  });
  window.addEventListener("keyup", (e) => { const k = byCode.get(e.code); if (k) up(k); });
  window.addEventListener("blur", () => keys.forEach(up));
  if (matchMedia("(hover: none)").matches) kb.querySelector(".kb__hint").textContent = "Tap a key.";
  const snd = kb.querySelector(".kb__snd");
  snd.addEventListener("click", () => {
    soundOn = !soundOn;
    snd.setAttribute("aria-pressed", String(soundOn));
    snd.textContent = soundOn ? "Sound on" : "Sound off";
  });
}
