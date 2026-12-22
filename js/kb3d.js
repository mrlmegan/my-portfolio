// ---- the keyboard, in real 3D. loaded only when you scroll near it (three.js is the heavy part).
// a black GMMK V2 65% case, sculpted white caps with their legends printed on, a pink backlight
// showing in the gaps, and one pulled cap beside its milky linear switch. it holds still; caps
// sink (and blush) when pressed. the page keeps the plain buttons underneath for screen readers
// and the tab key, and they press the same keys here
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, MeshStandardMaterial, MeshPhysicalMaterial, MeshBasicMaterial,
  BoxGeometry, PlaneGeometry, CylinderGeometry, ExtrudeGeometry, BufferGeometry, Float32BufferAttribute, Shape, Color,
  CanvasTexture, Vector2, Raycaster, DirectionalLight, SRGBColorSpace, ACESFilmicToneMapping,
  ShadowMaterial, PMREMGenerator, MathUtils, RoundedBoxGeometry,
} from "../assets/vendor/three.min.js";

// one unit is one key wide (19mm). the plate is at 0
const CAP_H = 0.5, CAP_Y = 0.2, TRAVEL = 0.19, DESK = -0.82;
// each row leans and lifts a little, like a real sculpted set
const ROW_TILT = [0.13, 0.07, 0, -0.05, -0.05];
const ROW_LIFT = [0.09, 0.03, 0, 0.01, 0.02];
const PINK = 0xee8fbc;

// a rounded rectangle, walked once round
function outline(hx, hz, r, n = 7) {
  const pts = [];
  [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]].forEach(([sx, sz, q]) => {
    for (let i = 0; i <= n; i++) {
      const a = ((q + i / n) * Math.PI) / 2;
      pts.push([sx * (hx - r) + Math.cos(a) * r, sz * (hz - r) + Math.sin(a) * r]);
    }
  });
  return pts;
}
// a keycap: walls that lean in, a soft top edge, and a shallow dish for the fingertip
const capGeos = new Map();
function capGeo(w) {
  if (capGeos.has(w)) return capGeos.get(w);
  const b = 0.1, rings = [];
  const ring = (y, lean, inset, k = 1, top = false) => {
    const hx = w / 2 - 0.035 - 0.115 * lean - inset, hz = 0.465 - 0.115 * lean - inset;
    rings.push(outline(hx, hz, 0.1 + 0.07 * lean).map(([x, z]) => {
      const px = x * k, pz = z * k;
      const dish = top ? 0.05 * (1 - (px / hx) ** 2) * (1 - (pz / hz) ** 2) : 0;
      return [px, y - dish, pz - 0.02 * lean];
    }));
  };
  ring(0, 0, 0); ring(0.03, 0.05, 0); ring((CAP_H - b) * 0.6, 0.6, 0); ring(CAP_H - b, 1, 0);
  for (let i = 1; i <= 6; i++) { const a = (i / 6) * (Math.PI / 2); ring(CAP_H - b + b * Math.sin(a), 1, b * 0.8 * (1 - Math.cos(a))); }
  for (const k of [0.94, 0.8, 0.6, 0.4, 0.2, 0.001]) ring(CAP_H, 1, b * 0.8, k, true);
  const pos = [], uv = [], idx = [], n = rings[0].length;
  rings.flat().forEach(([x, y, z]) => { pos.push(x, y, z); uv.push(x / w + 0.5, 0.5 - z); });
  for (let j = 0; j < rings.length - 1; j++) for (let i = 0; i < n; i++) {
    const a = j * n + i, c = j * n + ((i + 1) % n), d = a + n, e = c + n;
    idx.push(a, d, c, c, d, e);
  }
  const g = new BufferGeometry();
  g.setAttribute("position", new Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  capGeos.set(w, g);
  return g;
}

// what's printed on a cap, drawn on the cap's own surface so it follows the dish
const ARW = { up: 0, right: 90, down: 180, left: 270 };
function print(lab, sh, w, aniso) {
  const S = 192, c = document.createElement("canvas");
  c.width = Math.round(S * w);
  c.height = S;
  const x = c.getContext("2d");
  x.fillStyle = "#fff";
  x.fillRect(0, 0, c.width, S);
  x.fillStyle = "#17161a";
  const font = (px) => { x.font = `600 ${px}px Geist, "Helvetica Neue", Arial, sans-serif`; };
  const L = 48;
  if (lab in ARW) {
    x.translate(c.width / 2, S / 2 - 4);
    x.rotate((ARW[lab] * Math.PI) / 180);
    x.beginPath(); x.moveTo(0, -17); x.lineTo(17, 13); x.lineTo(-17, 13); x.closePath(); x.fill();
  } else if (lab === "heart") {
    x.fillStyle = "#e58bb4";
    const u = S / 2, h = 34; // a plain, soft heart
    x.beginPath(); x.moveTo(u, u + h);
    x.bezierCurveTo(u - h * 1.6, u - h * 0.1, u - h * 0.9, u - h * 1.25, u, u - h * 0.42);
    x.bezierCurveTo(u + h * 0.9, u - h * 1.25, u + h * 1.6, u - h * 0.1, u, u + h); x.fill();
  } else if (sh) {
    font(42); x.fillText(sh, L, 82); x.fillText(lab, L, 134);
  } else if (lab.length > 1) {
    font(33); x.fillText(lab, L - 3, 82);
  } else if (lab) {
    font(58); x.fillText(lab, L, 92);
  }
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = aniso;
  return t;
}

const roundRect = (w, h, r) => {
  const s = new Shape(), x = w / 2, y = h / 2;
  s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.absarc(x - r, -y + r, r, -Math.PI / 2, 0);
  s.lineTo(x, y - r); s.absarc(x - r, y - r, r, 0, Math.PI / 2);
  s.lineTo(-x + r, y); s.absarc(-x + r, y - r, r, Math.PI / 2, Math.PI);
  s.lineTo(-x, -y + r); s.absarc(-x + r, -y + r, r, Math.PI, Math.PI * 1.5);
  return s;
};

// the studio: a dark room with softboxes, which is what the case and caps reflect
function studio() {
  const s = new Scene();
  const box = (w, h, d, x, y, z, hex, k) => {
    const m = new Mesh(new BoxGeometry(w, h, d), new MeshBasicMaterial({ color: new Color(hex).multiplyScalar(k) }));
    m.position.set(x, y, z);
    s.add(m);
  };
  s.background = new Color(0x141114);
  box(9, 0.2, 5, -2, 8, -1, 0xfff4ee, 7);
  box(0.2, 4, 9, -10, 4, 1, 0xffeef2, 3.5);
  box(0.2, 3, 8, 10, 3, -2, 0xffb3d0, 3.5);
  box(14, 2.2, 0.2, 0, 2.6, 10, 0xffeaf1, 3.2);
  return s;
}

export function mount(stage, rows, onPress) {
  let renderer;
  try {
    renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  } catch { return null; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  const aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const canvas = renderer.domElement;
  canvas.className = "kb__gl";
  canvas.setAttribute("aria-hidden", "true");
  stage.append(canvas);

  const scene = new Scene();
  const pm = new PMREMGenerator(renderer);
  scene.environment = pm.fromScene(studio(), 0.03).texture;
  scene.environmentIntensity = 0.55;
  pm.dispose();
  // a long lens, three-quarters on: a little isometric, like a toy on a shelf
  const cam = new PerspectiveCamera(17, 2, 1, 120);
  cam.position.set(-6, 27, 30);
  cam.lookAt(0.55, -0.4, 0.35);

  const small = matchMedia("(max-width: 800px)").matches;
  const sun = new DirectionalLight(0xfff1e8, 2.1);
  sun.position.set(-9, 13, -3);
  sun.castShadow = true;
  sun.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048);
  Object.assign(sun.shadow.camera, { left: -12, right: 12, top: 9, bottom: -9, near: 1, far: 34 });
  sun.shadow.bias = -0.0005;
  sun.shadow.normalBias = 0.02;
  sun.shadow.radius = 5;
  scene.add(sun);
  const front = new DirectionalLight(0xffe3ee, 1.7);
  front.position.set(-3, 3, 14);
  scene.add(front);
  const rim = new DirectionalLight(0xff9cc6, 0.8);
  rim.position.set(9, 5, -7);
  scene.add(rim);

  // the desk is the page itself: only a soft pink pool of light, and the shadows falling in it
  const lit = document.createElement("canvas");
  lit.width = lit.height = 256;
  const lx = lit.getContext("2d"), gr = lx.createRadialGradient(128, 128, 0, 128, 128, 128);
  gr.addColorStop(0, "rgba(238,160,196,.42)"); gr.addColorStop(0.45, "rgba(238,160,196,.15)"); gr.addColorStop(0.75, "rgba(238,160,196,.035)"); gr.addColorStop(1, "rgba(238,160,196,0)");
  lx.fillStyle = gr; lx.fillRect(0, 0, 256, 256);
  const flat = (m, w, h, y) => { const p = new Mesh(new PlaneGeometry(w, h), m); p.rotation.x = -Math.PI / 2; p.position.y = y; scene.add(p); return p; };
  const pool = new CanvasTexture(lit);
  pool.colorSpace = SRGBColorSpace;
  flat(new MeshBasicMaterial({ map: pool, transparent: true, depthWrite: false, toneMapped: false }), 19, 9.5, DESK - 0.01).rotation.z = 0.2;
  flat(new ShadowMaterial({ opacity: 0.6 }), 40, 30, DESK).receiveShadow = true;

  const board = new Group();
  board.rotation.y = 0.13;
  scene.add(board);

  // the case: a thick frame round the keys, its floor glowing pink between them
  const frame = roundRect(16.86, 5.86, 0.5);
  frame.holes.push(roundRect(16.24, 5.24, 0.2));
  const caseMat = new MeshPhysicalMaterial({ color: 0x201e24, roughness: 0.4, metalness: 0.25, clearcoat: 0.25, clearcoatRoughness: 0.5 });
  const shellGeo = new ExtrudeGeometry(frame, { depth: 0.98, bevelEnabled: true, bevelSize: 0.09, bevelThickness: 0.09, bevelSegments: 6, curveSegments: 20 });
  shellGeo.rotateX(-Math.PI / 2);
  const shell = new Mesh(shellGeo, caseMat);
  shell.position.y = DESK + 0.09;
  shell.castShadow = shell.receiveShadow = true;
  board.add(shell);
  const plate = new Mesh(new BoxGeometry(16.4, 0.7, 5.4), new MeshStandardMaterial({ color: 0x2a1620, roughness: 0.7, emissive: PINK, emissiveIntensity: 0.38 }));
  plate.position.y = -0.35;
  plate.castShadow = true;
  board.add(plate);

  const capMat = (map) => new MeshPhysicalMaterial({ color: 0xe9e5df, map, roughness: 0.52, clearcoat: 0.12, clearcoatRoughness: 0.6, emissive: PINK, emissiveIntensity: 0 });
  const caps = new Map(), pick = [];
  rows.forEach((row, ry) => {
    let x = 0;
    row.forEach(([lab, code, w = 1, sh]) => {
      const m = new Mesh(capGeo(w), capMat(print(lab, sh, w, aniso)));
      const y = CAP_Y + ROW_LIFT[ry];
      m.position.set(x + w / 2 - 8, y, ry - 2);
      m.rotation.x = ROW_TILT[ry];
      m.castShadow = m.receiveShadow = true;
      m.userData.code = code;
      board.add(m);
      caps.set(code, { m, y, depth: 0, target: 0 });
      pick.push(m);
      x += w;
    });
  });

  // a spare cap, pulled, and the switch from under it: milky housing, banana-milk stem
  const put = (x, z, ry) => { const g = new Group(); g.position.set(x, DESK, z); g.rotation.y = ry; board.add(g); return g; };
  const part = (g, geo, mat, x, y, z) => { const m = new Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; g.add(m); return m; };
  part(put(9.75, -1.1, -0.35), capGeo(1), capMat(print("heart", null, 1, aniso)), 0, 0, 0);
  const sw = put(9.85, 0.75, 0.45);
  const milk = new MeshPhysicalMaterial({ color: 0xf6f0e2, roughness: 0.28, clearcoat: 0.5, transparent: true, opacity: 0.93 });
  const banana = new MeshStandardMaterial({ color: 0xf5d56b, roughness: 0.42 });
  const metal = new MeshStandardMaterial({ color: 0xd9a25f, roughness: 0.25, metalness: 1 });
  part(sw, new RoundedBoxGeometry(0.72, 0.26, 0.72, 4, 0.05), milk, 0, 0.29, 0);
  part(sw, new RoundedBoxGeometry(0.8, 0.06, 0.8, 3, 0.025), milk, 0, 0.42, 0);
  const lid = new CylinderGeometry(0.36, 0.5, 0.26, 4, 1);
  lid.rotateY(Math.PI / 4);
  part(sw, lid, milk, 0, 0.57, 0);
  part(sw, new BoxGeometry(0.3, 0.06, 0.24), banana, 0, 0.72, 0);
  part(sw, new BoxGeometry(0.21, 0.2, 0.066), banana, 0, 0.83, 0);
  part(sw, new BoxGeometry(0.066, 0.2, 0.21), banana, 0, 0.83, 0);
  part(sw, new CylinderGeometry(0.1, 0.1, 0.16, 20), milk, 0, 0.09, 0);
  part(sw, new BoxGeometry(0.06, 0.18, 0.02), metal, -0.2, 0.08, 0.14);
  part(sw, new BoxGeometry(0.06, 0.18, 0.02), metal, 0.13, 0.08, 0.26);

  // drawn only when something changes: a still board costs nothing
  let on = false, raf = 0, last = 0;
  const tick = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
    last = now;
    let moving = false;
    for (const c of caps.values()) {
      if (c.depth === c.target) continue;
      // down fast, back up a touch slower, like a linear spring
      c.depth = MathUtils.damp(c.depth, c.target, c.target > c.depth ? 42 : 20, dt);
      if (Math.abs(c.depth - c.target) < 0.002) c.depth = c.target; else moving = true;
      c.m.position.y = c.y - c.depth * TRAVEL;
      c.m.material.emissiveIntensity = c.depth * 0.42;
    }
    renderer.render(scene, cam);
    raf = moving && on ? requestAnimationFrame(tick) : 0;
  };
  const draw = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };

  // size: the lens widens on narrow screens so the whole board stays in frame
  const fit = () => {
    const w = stage.clientWidth, h = Math.round(w * (matchMedia("(max-width: 800px)").matches ? 0.56 : 0.45));
    if (!w) return;
    renderer.setSize(w, h, false);
    canvas.style.height = `${h}px`;
    cam.aspect = w / h;
    cam.fov = 2 * MathUtils.radToDeg(Math.atan(Math.tan(MathUtils.degToRad(15.8)) / cam.aspect));
    cam.updateProjectionMatrix();
    draw();
  };
  fit();
  new ResizeObserver(fit).observe(stage);

  // pointer: press what's under it
  const ray = new Raycaster(), nd = new Vector2();
  let held = null;
  const at = (e) => {
    const r = canvas.getBoundingClientRect();
    nd.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(nd, cam);
    return ray.intersectObjects(pick, false)[0]?.object.userData.code;
  };
  const release = () => { if (held) { onPress(held, false); held = null; } };
  canvas.addEventListener("pointermove", (e) => { if (e.pointerType === "mouse") canvas.style.cursor = at(e) ? "pointer" : "default"; });
  canvas.addEventListener("pointerdown", (e) => {
    const code = at(e);
    if (!code) return;
    e.preventDefault();
    try { canvas.setPointerCapture(e.pointerId); } catch {}
    held = code;
    onPress(code, true);
  });
  for (const ev of ["pointerup", "pointercancel", "pointerleave"]) canvas.addEventListener(ev, release);
  canvas.addEventListener("webglcontextrestored", draw);
  new IntersectionObserver(([e]) => { on = e.isIntersecting; if (on) draw(); }).observe(stage);

  return {
    press(code, down) { const c = caps.get(code); if (c) { c.target = down ? 1 : 0; draw(); } },
  };
}
