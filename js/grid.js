// architectural grid background + snapping coordinate cursor.
// - faint charcoal drafting grid pinned to the window
// - lines near the pointer glow
// - on mouse/trackpad, the system cursor is hidden and replaced by a marker
//   that snaps to the nearest grid point, with guide lines and an X/Y readout

const CFG = {
  cell: 28,
  majorEvery: 4,
  minor: "rgba(120,120,120,0.10)",
  major: "rgba(120,120,120,0.20)",
  glow: "190,190,190",
  glowRadius: 240,
  glowStrength: 0.4,
  fade: 0.2,
};

const HOVERABLE = "a, button, [role='button'], input, textarea, select, label, summary, [data-hover]";

export function initGrid() {
  const finePointer = matchMedia("(pointer: fine)").matches;
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  const bg = makeCanvas("grid-bg", 0);
  const ctx = bg.getContext("2d");

  let over = null;
  let octx = null;
  if (finePointer) {
    over = makeCanvas("grid-cursor", 2147483000);
    over.style.mixBlendMode = "difference"; // stays visible over light images
    octx = over.getContext("2d");
    document.documentElement.classList.add("has-grid-cursor");
  }

  let vw = 0, vh = 0, raf = 0;
  const m = { x: -999, y: -999, sx: 0, sy: 0, a: 0, ta: 0, hover: 0, thover: 0 };

  function makeCanvas(id, z) {
    const c = document.createElement("canvas");
    c.id = id;
    c.setAttribute("aria-hidden", "true");
    Object.assign(c.style, {
      position: "fixed", inset: "0", width: "100vw", height: "100vh",
      pointerEvents: "none", zIndex: String(z),
    });
    document.body.prepend(c);
    return c;
  }

  function resize() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    vw = innerWidth;
    vh = innerHeight;
    for (const [c, cx] of [[bg, ctx], [over, octx]]) {
      if (!c) continue;
      c.width = Math.round(vw * dpr);
      c.height = Math.round(vh * dpr);
      cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    request();
  }

  const request = () => { if (!raf) raf = requestAnimationFrame(loop); };

  function lines(x0, y0, x1, y1, kind) {
    const c = CFG.cell;
    ctx.beginPath();
    for (let i = Math.max(0, Math.floor(x0 / c)); i * c <= x1; i++) {
      const isMajor = i % CFG.majorEvery === 0;
      if (kind !== "all" && isMajor !== (kind === "major")) continue;
      ctx.moveTo(i * c + 0.5, Math.max(0, y0));
      ctx.lineTo(i * c + 0.5, Math.min(vh, y1));
    }
    for (let j = Math.max(0, Math.floor(y0 / c)); j * c <= y1; j++) {
      const isMajor = j % CFG.majorEvery === 0;
      if (kind !== "all" && isMajor !== (kind === "major")) continue;
      ctx.moveTo(Math.max(0, x0), j * c + 0.5);
      ctx.lineTo(Math.min(vw, x1), j * c + 0.5);
    }
  }

  function drawGrid() {
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, vw, vh);
    ctx.lineWidth = 1;
    ctx.strokeStyle = CFG.minor; lines(0, 0, vw, vh, "minor"); ctx.stroke();
    ctx.strokeStyle = CFG.major; lines(0, 0, vw, vh, "major"); ctx.stroke();
    if (m.a < 0.01) return;

    const R = CFG.glowRadius;
    const g = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, R);
    g.addColorStop(0, `rgba(${CFG.glow},${CFG.glowStrength * m.a})`);
    g.addColorStop(1, `rgba(${CFG.glow},0)`);
    ctx.strokeStyle = g;
    lines(m.x - R, m.y - R, m.x + R, m.y + R, "all");
    ctx.stroke();

    ctx.strokeStyle = `rgba(${CFG.glow},${0.12 * m.a})`;
    ctx.beginPath();
    ctx.moveTo(m.sx + 0.5, 0); ctx.lineTo(m.sx + 0.5, vh);
    ctx.moveTo(0, m.sy + 0.5); ctx.lineTo(vw, m.sy + 0.5);
    ctx.stroke();
  }

  function drawCursor() {
    if (!octx) return;
    octx.clearRect(0, 0, vw, vh);
    if (m.a < 0.01) return;
    const h = Math.min(m.hover, 1);
    // white -> pink while over something clickable
    const r = Math.round(255 - 21 * h), gg = Math.round(255 - 99 * h), b = Math.round(255 - 59 * h);
    const col = (alpha) => `rgba(${r},${gg},${b},${alpha})`;
    const sx = m.sx + 0.5, sy = m.sy + 0.5;
    const arm = 7 + 3 * m.hover, box = 3 + 3 * m.hover;

    octx.lineWidth = 1;
    octx.strokeStyle = col(0.9 * m.a);
    octx.beginPath();
    octx.moveTo(sx - arm, sy); octx.lineTo(sx + arm, sy);
    octx.moveTo(sx, sy - arm); octx.lineTo(sx, sy + arm);
    octx.stroke();
    octx.strokeRect(sx - box, sy - box, box * 2, box * 2);

    // exact pointer, so clicks stay precise
    octx.fillStyle = col(0.95 * m.a);
    octx.fillRect(Math.round(m.x) - 1, Math.round(m.y) - 1, 2, 2);

    const pad = (n) => String(Math.round(n / CFG.cell)).padStart(3, "0");
    octx.font = "10px 'JetBrains Mono', ui-monospace, monospace";
    octx.fillStyle = col(0.6 * m.a);
    octx.fillText(`X${pad(m.sx)}  Y${pad(m.sy)}`, sx + 12, sy - 10);
  }

  function loop() {
    raf = 0;
    let moving = false;
    for (const [k, t, speed] of [["a", "ta", CFG.fade], ["hover", "thover", 0.35]]) {
      const d = m[t] - m[k];
      if (Math.abs(d) > 0.01) { m[k] += d * (reduceMotion ? 1 : speed); moving = true; }
      else m[k] = m[t];
    }
    drawGrid();
    drawCursor();
    if (moving) request();
  }

  function onMove(e) {
    if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return;
    m.x = e.clientX;
    m.y = e.clientY;
    m.sx = Math.round(m.x / CFG.cell) * CFG.cell;
    m.sy = Math.round(m.y / CFG.cell) * CFG.cell;
    // anything that draws its own cursor (the demo on the portfolio case) hides this one
    m.ta = e.target?.closest?.("[data-own-cursor]") ? 0 : 1;
    m.thover = e.target?.closest?.(HOVERABLE) ? 1 : 0;
    request();
  }

  addEventListener("resize", resize);
  addEventListener("pointermove", onMove, { passive: true });
  addEventListener("pointerdown", () => { m.thover = 1.4; request(); }, { passive: true });
  addEventListener("pointerup", onMove, { passive: true });
  document.documentElement.addEventListener("mouseleave", () => { m.ta = 0; request(); });
  resize();
}
