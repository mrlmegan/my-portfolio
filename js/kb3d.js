// ---- the keyboard, in real 3D. loaded only when you scroll near it (three.js is the heavy part).
// a black GMMK V2 65% case, a plate, a milky linear switch under every cap (banana-milk stems),
// and soft, rounded white caps with black legends, lit like a product shot. it holds still;
// caps sink when pressed. the page keeps the plain buttons underneath for
// screen readers and the keyboard, and they press the same keys here
import {
  WebGLRenderer, Scene, PerspectiveCamera, Group, Mesh, MeshStandardMaterial, MeshPhysicalMaterial, MeshBasicMaterial,
  BoxGeometry, PlaneGeometry, CanvasTexture, Vector2, Raycaster, AmbientLight, DirectionalLight,
  PCFSoftShadowMap, SRGBColorSpace, ACESFilmicToneMapping, ShadowMaterial, PMREMGenerator, MathUtils,
  RoundedBoxGeometry, RoomEnvironment,
} from "../assets/vendor/three.min.js";

const CASE_TOP = 0.5, CAP_H = 0.56, TRAVEL = 0.22;
// each row's cap sits at its own height and lean, like a sculpted (cherry-ish) profile
const ROW_TILT = [-0.12, -0.06, 0, 0.05, 0.09];
const ROW_LIFT = [0.05, 0.02, 0, 0.01, 0.02];

// a rounded cap that narrows toward its top
const capGeos = new Map();
function capGeo(w) {
  if (capGeos.has(w)) return capGeos.get(w);
  const g = new RoundedBoxGeometry(w - 0.1, CAP_H, 0.9, 5, 0.2);
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const y = p.getY(i);
    // narrower toward the top, and the top itself gently domed: soft, a little toy-like
    if (y > 0) {
      const t = y / (CAP_H / 2), k = 1 - 0.16 * t;
      const x = p.getX(i) * (1 - (1 - k) * (0.88 / (w - 0.1))), z = p.getZ(i) * k;
      p.setX(i, x); p.setZ(i, z);
      if (t > 0.6) p.setY(i, y + 0.035 * (1 - (x / ((w - 0.1) / 2)) ** 2) * (1 - (z / 0.45) ** 2) * t);
    }
  }
  g.computeVertexNormals();
  capGeos.set(w, g);
  return g;
}

// the legend, drawn the way the page draws it: shifted symbol above, words small at the bottom
function legend(lab, sh, w, arrowDir) {
  const S = 160, c = document.createElement("canvas");
  c.width = Math.round(S * w);
  c.height = S;
  const x = c.getContext("2d");
  x.fillStyle = "#1d1c1f";
  x.textBaseline = "alphabetic";
  const font = (px, wgt = 600) => `${wgt} ${px}px Geist, "Helvetica Neue", Arial, sans-serif`;
  if (arrowDir != null) {
    x.translate(c.width / 2, S / 2);
    x.rotate((arrowDir * Math.PI) / 180);
    x.beginPath(); x.moveTo(0, -24); x.lineTo(22, 16); x.lineTo(-22, 16); x.closePath(); x.fill();
  } else if (sh) {
    x.font = font(50); x.globalAlpha = 0.7; x.fillText(sh, 26, 66);
    x.font = font(58); x.globalAlpha = 1; x.fillText(lab, 26, 132);
  } else if (lab.length > 1) {
    x.font = font(40); x.fillText(lab, 24, S - 30);
  } else if (lab) {
    x.font = font(70); x.fillText(lab, 26, 86);
  }
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

export function mount(stage, rows, onPress) {
  let renderer;
  try {
    renderer = new WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
  } catch { return null; }
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.outputColorSpace = SRGBColorSpace;
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.95;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = PCFSoftShadowMap;
  const canvas = renderer.domElement;
  canvas.className = "kb__gl";
  canvas.setAttribute("aria-hidden", "true");
  stage.append(canvas);

  const scene = new Scene();
  const pm = new PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.5;
  // a long lens from up high and off to one side: a little isometric, like a toy on a shelf
  const cam = new PerspectiveCamera(17, 2, 0.1, 200);
  cam.position.set(-5, 30, 27);
  cam.lookAt(0.8, -0.8, 1.1);

  scene.add(new AmbientLight(0xfff0f3, 0.2));
  const sun = new DirectionalLight(0xfff3ea, 1.5);
  sun.position.set(-7, 15, 9);
  sun.castShadow = true;
  const small = matchMedia("(max-width: 800px)").matches;
  sun.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048);
  Object.assign(sun.shadow.camera, { left: -13, right: 13, top: 9, bottom: -9, near: 1, far: 40 });
  sun.shadow.bias = -0.0004;
  sun.shadow.radius = 10;
  scene.add(sun);
  const rim = new DirectionalLight(0xffc4d6, 0.9);
  rim.position.set(8, 6, -8);
  scene.add(rim);

  // the desk: only its shadow shows, so the board sits on the page itself
  const desk = new Mesh(new PlaneGeometry(60, 40), new ShadowMaterial({ opacity: 0.36 }));
  desk.rotation.x = -Math.PI / 2;
  desk.position.y = -0.62;
  desk.receiveShadow = true;
  scene.add(desk);

  const board = new Group();
  board.rotation.set(0.06, 0.22, 0);
  scene.add(board);

  const caseMat = new MeshStandardMaterial({ color: 0x1b1a1e, roughness: 0.42, metalness: 0.35 });
  const shell = new Mesh(new RoundedBoxGeometry(16.95, 1.1, 6, 6, 0.48), caseMat);
  shell.position.y = CASE_TOP - 0.55;
  shell.castShadow = shell.receiveShadow = true;
  board.add(shell);
  const plate = new Mesh(new BoxGeometry(16.1, 0.04, 5.12), new MeshStandardMaterial({ color: 0x0c0c0e, roughness: 0.8 }));
  plate.position.y = CASE_TOP + 0.02;
  plate.receiveShadow = true;
  board.add(plate);

  // a milky linear switch: translucent housing, pale-yellow stem
  const housingGeo = new BoxGeometry(0.62, 0.22, 0.62), stemGeo = new BoxGeometry(0.16, 0.16, 0.16);
  const housingMat = new MeshPhysicalMaterial({ color: 0xf5f0e4, roughness: 0.3, clearcoat: 0.4, transparent: true, opacity: 0.9 });
  const stemMat = new MeshStandardMaterial({ color: 0xf2d77e, roughness: 0.5 });
  const sw = (parent, x, z, y = CASE_TOP + 0.15) => {
    const h = new Mesh(housingGeo, housingMat);
    h.position.set(x, y, z);
    h.castShadow = true;
    const s = new Mesh(stemGeo, stemMat);
    s.position.set(0, 0.15, 0);
    h.add(s);
    parent.add(h);
    return h;
  };

  const capMat = new MeshPhysicalMaterial({ color: 0xeeebe4, roughness: 0.58, sheen: 0.3, sheenColor: 0xffe6ee });
  const caps = new Map(), pick = [];
  rows.forEach((row, ry) => {
    let x = 0;
    row.forEach(([lab, code, w = 1, sh]) => {
      const cx = x + w / 2 - 8, cz = ry + 0.5 - 2.5;
      sw(board, cx, cz);
      if (w >= 2) { sw(board, cx - w / 2 + 0.6, cz); sw(board, cx + w / 2 - 0.6, cz); }
      const g = new Group();
      const baseY = CASE_TOP + 0.26 + CAP_H / 2 + ROW_LIFT[ry];
      g.position.set(cx, baseY, cz);
      g.rotation.x = ROW_TILT[ry];
      const m = new Mesh(capGeo(w), capMat);
      m.castShadow = m.receiveShadow = true;
      m.userData.code = code;
      g.add(m);
      const ARW = { up: 0, right: 90, down: 180, left: 270 };
      const top = new Mesh(new PlaneGeometry((w - 0.1) * 0.78, 0.9 * 0.78), new MeshBasicMaterial({ map: legend(lab, sh, (w - 0.1) * 0.78 / (0.9 * 0.78), ARW[lab]), transparent: true, toneMapped: false }));
      top.rotation.x = -Math.PI / 2;
      top.position.y = CAP_H / 2 + 0.04;
      g.add(top);
      board.add(g);
      caps.set(code, { g, baseY, depth: 0, target: 0 });
      pick.push(m);
      x += w;
    });
  });

  // the cap I pulled and its switch, set down beside the board
  const loose = new Group();
  loose.position.set(10, CASE_TOP - 1.12, -0.4);
  loose.rotation.y = 0.5;
  board.add(loose);
  sw(loose, 0, 1.6, 0.11).rotation.y = -0.4;
  const lc = new Mesh(capGeo(1), capMat);
  lc.castShadow = true;
  lc.position.set(0.2, CAP_H / 2, -0.3);
  lc.rotation.y = 0.3;
  loose.add(lc);

  // size
  const fit = () => {
    const w = stage.clientWidth, h = Math.round(w * (matchMedia("(max-width: 800px)").matches ? 0.56 : 0.42));
    renderer.setSize(w, h, false);
    canvas.style.height = `${h}px`;
    cam.aspect = w / h;
    // wide enough to keep the whole board (and the loose cap) in frame
    cam.fov = w / h < 1.8 ? 17.5 : 17;
    cam.updateProjectionMatrix();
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
  canvas.addEventListener("pointermove", (e) => {
    canvas.style.cursor = at(e) ? "pointer" : "default";
  });
  canvas.addEventListener("pointerleave", () => { if (held) { onPress(held, false); held = null; } });
  canvas.addEventListener("pointerdown", (e) => {
    const code = at(e);
    if (!code) return;
    e.preventDefault();
    try { canvas.setPointerCapture(e.pointerId); } catch {}
    held = code;
    onPress(code, true);
  });
  const release = () => { if (held) { onPress(held, false); held = null; } };
  canvas.addEventListener("pointerup", release);
  canvas.addEventListener("pointercancel", release);

  // draw only while it's on screen
  let on = false, raf = 0, last = performance.now();
  const tick = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    for (const c of caps.values()) {
      // down fast, back up a touch slower, like a linear spring
      c.depth = MathUtils.damp(c.depth, c.target, c.target > c.depth ? 40 : 22, dt);
      c.g.position.y = c.baseY - c.depth * TRAVEL;
    }
    renderer.render(scene, cam);
    raf = on ? requestAnimationFrame(tick) : 0;
  };
  new IntersectionObserver(([e]) => {
    on = e.isIntersecting;
    if (on && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); }
  }).observe(stage);

  return {
    press(code, down) { const c = caps.get(code); if (c) c.target = down ? 1 : 0; },
  };
}
