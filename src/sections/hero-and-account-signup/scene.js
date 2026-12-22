import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

// KARB's published figures. Each tape tears down the middle, so each milestone is [left half, right half].
const MILESTONES = [
  ["14", "ad accounts connected"],
  ["100+", "issues identified"],
  ["£50k+", "monitored every month"],
  ["£150k+", "ad spend analysed"],
  ["NI 2026", "Start-Up of the Year"],
];

const AMBER = new THREE.Color("#f5a524");
const GREEN = new THREE.Color("#4cc27d");
const HALF = 3.15; // length of half a tape
const GAP = 4.3; // distance between milestones
const SPEED = 0.95;
const NOSE = 1.6; // height of the rocket's tip
const STRETCH = 0.75; // how far a tape is pushed before it snaps
const STILL = 6.2; // the moment shown when motion is reduced

function paintHalf(text, side) {
  const canvas = document.createElement("canvas");
  canvas.width = 1000;
  canvas.height = 200;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, 1000, 200);
  // Hazard stripes at the anchored end.
  ctx.fillStyle = "#171c26";
  for (let i = 0; i < 3; i++) {
    const x = side < 0 ? 20 + i * 44 : 850 + i * 44;
    ctx.beginPath();
    ctx.moveTo(x + 20, 0); ctx.lineTo(x + 42, 0); ctx.lineTo(x + 22, 200); ctx.lineTo(x, 200);
    ctx.fill();
  }
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `600 ${side < 0 ? 150 : 98}px "Barlow Condensed", sans-serif`;
  ctx.fillText(text, side < 0 ? 520 : 465, 106);
  return canvas;
}

/** Hull livery: panel seams, a carbon band, scorching near the engines and the KARB name. */
function paintHull(height, name) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#f7f8fa";
  ctx.fillRect(0, 0, 1024, height);
  ctx.strokeStyle = "rgba(40, 50, 70, 0.45)";
  ctx.lineWidth = 3;
  for (let y = 150; y < height; y += 190) {
    ctx.strokeRect(-4, y, 1032, 190);
    ctx.fillStyle = "rgba(40, 50, 70, 0.45)";
    for (let x = 16; x < 1024; x += 32) ctx.fillRect(x, y + 9, 5, 5);
  }
  for (let x = 128; x < 1024; x += 256) ctx.strokeRect(x, -4, 0, height + 8);
  ctx.fillStyle = "#171b24";
  ctx.fillRect(0, 0, 1024, 110);
  ctx.fillStyle = "#f08c00";
  ctx.fillRect(0, 110, 1024, 22);
  if (name) {
    ctx.save();
    ctx.translate(512, height * 0.5);
    ctx.rotate(-Math.PI / 2);
    ctx.fillStyle = "#f7f8fa";
    ctx.fillRect(-400, -130, 800, 260);
    ctx.fillStyle = "#171b24";
    ctx.font = '700 300px "Barlow Condensed", sans-serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("KARB", 0, 14);
    ctx.restore();
  }
  const soot = ctx.createLinearGradient(0, height * 0.8, 0, height);
  soot.addColorStop(0, "rgba(30, 26, 24, 0)");
  soot.addColorStop(1, "rgba(30, 26, 24, 0.6)");
  ctx.fillStyle = soot;
  ctx.fillRect(0, 0, 1024, height);
  return canvas;
}

/** A soft billow, shaded from the lower side so it reads on a light page. */
function paintSmoke() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext("2d");
  for (let i = 0; i < 26; i++) {
    const a = i * 2.399;
    const d = Math.sqrt(i / 26) * 74;
    const x = 128 + Math.cos(a) * d;
    const y = 128 + Math.sin(a) * d;
    const shade = Math.round(246 - (y / 256) * 74);
    const blob = ctx.createRadialGradient(x, y, 0, x, y, 50);
    blob.addColorStop(0, `rgba(${shade}, ${shade}, ${shade + 6}, 0.5)`);
    blob.addColorStop(1, `rgba(${shade}, ${shade}, ${shade + 6}, 0)`);
    ctx.fillStyle = blob;
    ctx.fillRect(0, 0, 256, 256);
  }
  return canvas;
}

const PLUME_VERTEX = "varying vec2 v; void main() { v = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }";
// Hot core, orange sheath and shock diamonds that shiver as the engine burns.
const PLUME_FRAGMENT = `
uniform float time;
varying vec2 v;
float hash(vec2 p) { return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
}
void main() {
  float d = 1.0 - v.y;
  float n = noise(vec2(v.x * 7.0, d * 7.0 + time * 13.0)) * 0.6 + noise(vec2(v.x * 15.0, d * 14.0 + time * 21.0)) * 0.4;
  float x = abs(v.x - 0.5) * 2.0 + (n - 0.5) * 0.34 * d;
  float width = mix(0.36, 0.78, pow(d, 0.7)) * (1.0 - 0.45 * d * d);
  float sheath = 1.0 - smoothstep(width * 0.35, width, x);
  float core = 1.0 - smoothstep(0.0, width * 0.5, x);
  float diamonds = pow(0.5 + 0.5 * cos(d * 44.0 - 0.4), 4.0) * exp(-d * 3.2);
  vec3 color = mix(vec3(0.98, 0.33, 0.03), vec3(1.0, 0.68, 0.16), core);
  color = mix(color, vec3(1.0, 0.97, 0.86), clamp(core * (1.15 - d * 1.5) + diamonds * core, 0.0, 1.0));
  float alpha = sheath * (1.0 - smoothstep(0.35 + n * 0.25, 1.0, d));
  gl_FragColor = vec4(color, alpha);
}`;

/** KARB's rocket climbs for ever, stretching and snapping a tape at every milestone. */
export function createScene(host) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = env.texture;

  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 60);
  camera.position.set(0, 0, 11.5);

  const add = (geometry, material, x = 0, y = 0, z = 0, parent = scene) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  };
  const metal = (color, roughness, metalness = 1) => new THREE.MeshPhysicalMaterial({ color, roughness, metalness, clearcoat: 1 });
  const white = metal("#f7f8fa", 0.32, 0.05);
  white.envMapIntensity = 0.62;
  const amber = metal("#f08c00", 0.3, 0.2);
  const carbon = metal("#1a1e27", 0.42, 0.3);
  const chrome = metal("#dfe4ee", 0.14);
  const bell = new THREE.MeshPhysicalMaterial({ color: "#6d6660", roughness: 0.32, metalness: 1, side: THREE.DoubleSide });

  // A hard key light from the upper right gives the hull its bright edge and dark side.
  const key = new THREE.DirectionalLight("#fff4e2", 3.2);
  key.position.set(5, 5, 4);
  scene.add(key);
  const repaint = []; // canvases to redraw once the web font has loaded
  const paint = (draw) => {
    const texture = new THREE.CanvasTexture(draw());
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.anisotropy = 8;
    repaint.push([texture, draw]);
    return texture;
  };

  // Rocket, built with its tip at y = 0. Overall about ten times as tall as the core is wide.
  const rocket = new THREE.Group();
  scene.add(rocket);
  const hull = new THREE.Group();
  rocket.add(hull);
  const nose = (radius, height, material, x, y) => {
    const profile = Array.from({ length: 28 }, (_, i) => {
      const k = i / 27;
      return new THREE.Vector2(Math.max(radius * (1 - k ** 1.9), 0.0001), -height + k * height);
    });
    add(new THREE.LatheGeometry(profile, 64), material, x, y, 0, hull);
  };
  const tube = (radius, height, name, x, top) => {
    const map = paint(() => paintHull(Math.round((1024 * height) / (2 * Math.PI * radius)), name));
    const skin = new THREE.MeshPhysicalMaterial({ map, roughness: 0.34, metalness: 0.05, clearcoat: 1, envMapIntensity: 0.62 });
    // The seam of a cylinder faces the camera, so turn the painted side to the front.
    add(new THREE.CylinderGeometry(radius, radius, height, 64, 1, true), skin, x, top - height / 2, 0, hull).rotation.y = Math.PI;
  };
  const engine = (scale, x, y, z) => {
    const profile = [[0.05, 0], [0.045, -0.04], [0.07, -0.1], [0.095, -0.17], [0.108, -0.24]];
    const mesh = add(new THREE.LatheGeometry(profile.map(([a, b]) => new THREE.Vector2(a, b)), 40), bell, x, y, z, hull);
    mesh.scale.setScalar(scale);
  };

  const CORE = 0.25;
  const BASE = -3.05;
  nose(CORE, 0.78, white, 0, 0);
  add(new THREE.TorusGeometry(CORE, 0.012, 12, 64), amber, 0, -0.78, 0, hull).rotation.x = Math.PI / 2;
  tube(CORE, 2.19, true, 0, -0.78);
  add(new THREE.CylinderGeometry(CORE, CORE * 0.92, 0.1, 64), carbon, 0, -3.02, 0, hull);
  engine(1, 0, BASE, 0);
  for (let i = 0; i < 6; i++) engine(0.72, Math.cos((i * Math.PI) / 3) * 0.155, BASE, Math.sin((i * Math.PI) / 3) * 0.155);

  const BOOSTER_X = 0.43;
  for (const side of [-1, 1]) {
    const x = side * BOOSTER_X;
    nose(0.155, 0.46, carbon, x, -1.32);
    tube(0.155, 1.24, false, x, -1.78);
    add(new THREE.CylinderGeometry(0.155, 0.142, 0.08, 48), carbon, x, -3.06, 0, hull);
    engine(1.15, x, -3.09, 0);
    for (const y of [-1.92, -2.86]) add(new THREE.BoxGeometry(0.1, 0.045, 0.07), chrome, side * 0.265, y, 0, hull);
  }

  const finShape = new THREE.Shape([[0, 0], [0.3, -0.42], [0.3, -0.62], [0, -0.56]].map(([x, y]) => new THREE.Vector2(x, y)));
  const finGeometry = new THREE.ExtrudeGeometry(finShape, { depth: 0.02, bevelSize: 0.008, bevelThickness: 0.008, bevelSegments: 2 });
  for (let i = 0; i < 4; i++) {
    const arm = new THREE.Group();
    // Two fins on the outside of the boosters, two on the core.
    arm.rotation.y = (i * Math.PI) / 2;
    hull.add(arm);
    add(finGeometry, carbon, i % 2 ? CORE - 0.01 : BOOSTER_X + 0.145, -2.5, -0.01, arm);
  }

  const burn = { value: 0 };
  const plumes = [[0, 1.05, 2.1], [-1, 0.62, 1.5], [1, 0.62, 1.5]].map(([side, width, length]) => {
    const material = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { time: burn }, vertexShader: PLUME_VERTEX, fragmentShader: PLUME_FRAGMENT });
    return { side, mesh: add(new THREE.PlaneGeometry(width, length).translate(0, -length / 2, 0), material, 0, BASE - 0.2, 0, rocket) };
  });

  const smokeMap = new THREE.CanvasTexture(paintSmoke());
  smokeMap.colorSpace = THREE.SRGBColorSpace;
  const puffs = Array.from({ length: 34 }, (_, i) => {
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: smokeMap, transparent: true, depthWrite: false, toneMapped: false, rotation: i * 1.7 }));
    scene.add(sprite);
    return { sprite, offset: i / 34, side: Math.sin(i * 7.3), depth: Math.cos(i * 4.1) };
  });

  const streakGeometry = new THREE.CapsuleGeometry(0.012, 0.7, 4, 8);
  const streaks = Array.from({ length: 26 }, (_, i) => {
    const material = new THREE.MeshBasicMaterial({ color: i % 3 ? "#9aa5b8" : "#f0a030", transparent: true, opacity: 0.5, toneMapped: false });
    return { mesh: add(streakGeometry, material, Math.sin(i * 12.9) * 4.6, 0, -1.5 - (i % 5) * 0.5), offset: (i * 0.618) % 1, speed: 0.3 + (i % 4) * 0.08 };
  });

  // Each half hangs from its outer end, so rotating the pivot swings the torn end.
  const tapeGeometry = new THREE.PlaneGeometry(HALF, HALF / 5);
  const tapes = MILESTONES.map((words) => {
    const group = new THREE.Group();
    scene.add(group);
    const halves = [-1, 1].map((side, i) => {
      const pivot = new THREE.Group();
      pivot.position.x = side * HALF;
      group.add(pivot);
      const material = new THREE.MeshBasicMaterial({ map: paint(() => paintHalf(words[i], side)), side: THREE.DoubleSide, toneMapped: false });
      add(tapeGeometry, material, (-side * HALF) / 2, 0, 0, pivot);
      add(new THREE.SphereGeometry(0.09, 24, 16), chrome, 0, 0, 0.02, pivot);
      return { pivot, material, side };
    });
    return { group, halves };
  });
  let gone = false;
  Promise.all(["600 150px 'Barlow Condensed'", "700 300px 'Barlow Condensed'"].map((f) => document.fonts.load(f))).then(() => {
    if (gone) return;
    for (const [texture, redraw] of repaint) {
      texture.image = redraw();
      texture.needsUpdate = true;
    }
    if (reduced.matches) draw(STILL);
  });

  const confettiGeometry = new THREE.PlaneGeometry(0.13, 0.08);
  const confetti = Array.from({ length: 28 }, (_, i) => {
    const material = new THREE.MeshBasicMaterial({ color: i % 2 ? GREEN : AMBER, side: THREE.DoubleSide, transparent: true, toneMapped: false });
    const angle = i * 2.399;
    return { mesh: add(confettiGeometry, material), vx: Math.cos(angle) * (1 + (i % 5) * 0.45), vy: 1 + Math.abs(Math.sin(angle)) * 2.4, vz: Math.sin(i * 5.1) };
  });

  let pointerX = 0;
  let scroll = 0;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

  function draw(t) {
    let sinceSnap = Infinity;
    const tip = NOSE + scroll * 3.2; // scrolling away launches it

    tapes.forEach(({ group, halves }, i) => {
      const y = 4.6 - ((t * SPEED + i * GAP) % (GAP * MILESTONES.length));
      const pushed = tip - y;
      group.position.y = y;
      group.visible = y > -7;
      const torn = (pushed - STRETCH) / SPEED;
      if (torn >= 0) sinceSnap = Math.min(sinceSnap, torn);
      // Pinned to the nose while it stretches, then a damped swing to hanging.
      const peak = Math.atan(STRETCH / HALF);
      const angle = torn < 0 ? Math.atan(Math.max(pushed, 0) / HALF) : -1.25 + (1.25 + peak) * Math.exp(-torn * 2.1) * Math.cos(torn * 5);
      for (const h of halves) {
        h.pivot.rotation.z = -h.side * angle;
        // Meet exactly at the nose as the tape lengthens.
        h.pivot.scale.x = torn < 0 ? 1 / Math.cos(angle) : 1;
        h.material.color.copy(torn < 0 ? AMBER : GREEN);
      }
    });

    const kick = Number.isFinite(sinceSnap) ? Math.exp(-sinceSnap * 3) * Math.sin(Math.min(sinceSnap * 6, Math.PI)) : 0;
    const strain = 0.006 * Math.sin(t * 47);
    const roll = Math.sin(t * 0.4) * 0.4 + pointerX * 0.6;
    rocket.position.set(Math.sin(t * 0.9) * 0.03 + strain, tip + kick * 0.2, 0);
    rocket.rotation.z = Math.sin(t * 0.9) * 0.015 - pointerX * 0.12;
    hull.rotation.y = roll;
    burn.value = t;
    for (const { side, mesh } of plumes) {
      // Follow the boosters round as the hull rolls.
      mesh.position.x = side * BOOSTER_X * Math.cos(roll);
      mesh.position.z = -side * BOOSTER_X * Math.sin(roll);
      mesh.scale.y = 1 + 0.05 * Math.sin(t * 29 + side) + kick * 0.35;
    }

    for (const p of puffs) {
      const life = (p.offset + t * 0.42) % 1;
      p.sprite.position.set(p.side * (0.15 + life * 2.6), tip + BASE - 1.15 - life * 1.5, p.depth * 0.6 - 0.8);
      p.sprite.scale.setScalar(0.4 + life * 2.1);
      p.sprite.material.opacity = Math.min(life * 5, 1) * (1 - life) * 0.8;
    }
    for (const s of streaks) s.mesh.position.y = 5.5 - ((s.offset + t * s.speed) % 1) * 11;
    for (const c of confetti) {
      const live = sinceSnap < 1.8;
      c.mesh.visible = live;
      if (!live) continue;
      c.mesh.position.set(c.vx * sinceSnap, tip + c.vy * sinceSnap - 2.6 * sinceSnap ** 2, 0.7 + c.vz * sinceSnap);
      c.mesh.rotation.set(sinceSnap * 7 * c.vz, sinceSnap * 5, sinceSnap * c.vx * 4);
      c.mesh.material.opacity = 1 - sinceSnap / 1.8;
    }
    renderer.render(scene, camera);
  }

  let frame = 0;
  let visible = true;
  const clock = new THREE.Timer();
  const loop = () => {
    clock.update();
    draw(clock.getElapsed() + 1);
    frame = requestAnimationFrame(loop);
  };
  const sync = () => {
    cancelAnimationFrame(frame);
    if (reduced.matches) draw(STILL);
    else if (visible) loop();
  };

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = host;
    if (!w || !h) return;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    // Keep both ends of the tapes in frame on narrow stages.
    camera.position.setLength(Math.max(11.5, 11.8 / camera.aspect));
    camera.updateProjectionMatrix();
    draw(STILL);
    sync();
  };

  const onPointer = (e) => { pointerX = e.clientX / window.innerWidth - 0.5; };
  const onScroll = () => { scroll = Math.min(window.scrollY / window.innerHeight, 1); };
  window.addEventListener("pointermove", onPointer, { passive: true });
  window.addEventListener("scroll", onScroll, { passive: true });
  reduced.addEventListener("change", sync);
  const sizes = new ResizeObserver(resize);
  sizes.observe(host);
  const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
  seen.observe(host);

  return () => {
    gone = true;
    cancelAnimationFrame(frame);
    sizes.disconnect();
    seen.disconnect();
    reduced.removeEventListener("change", sync);
    window.removeEventListener("pointermove", onPointer);
    window.removeEventListener("scroll", onScroll);
    scene.traverse((o) => { o.geometry?.dispose(); o.material?.map?.dispose(); o.material?.dispose(); });
    smokeMap.dispose();
    env.dispose();
    pmrem.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
}
