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
const NOSE = 0.8; // height of the rocket's tip
const STRETCH = 0.75; // how far a tape is pushed before it snaps
const STILL = 5.4; // the moment shown when motion is reduced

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
  const porcelain = metal("#ffffff", 0.25, 0.1);
  const amber = metal("#f08c00", 0.25, 0.35);
  const chrome = metal("#dfe4ee", 0.14);
  const ink = metal("#1b2130", 0.2, 0.6);

  // Rocket, built with its tip at y = 0.
  const rocket = new THREE.Group();
  scene.add(rocket);
  const hull = new THREE.Group();
  rocket.add(hull);
  const lathe = (points) => new THREE.LatheGeometry(points.map(([r, y]) => new THREE.Vector2(r, y)), 64);
  const ogive = Array.from({ length: 14 }, (_, i) => {
    const k = i / 13;
    return [0.5 * Math.sin(((1 - k) * Math.PI) / 2) ** 0.8, -1.05 + k * 1.05];
  });
  add(lathe([[0.36, -2.35], [0.46, -2.05], [0.5, -1.7], ...ogive.slice(0, 8)]), porcelain, 0, 0, 0, hull);
  add(lathe(ogive.slice(7)), amber, 0, 0, 0, hull);
  add(new THREE.TorusGeometry(0.44, 0.035, 16, 64), chrome, 0, -2.1, 0, hull).rotation.x = Math.PI / 2;
  add(new THREE.CylinderGeometry(0.24, 0.36, 0.26, 48), ink, 0, -2.46, 0, hull);
  const porthole = add(new THREE.TorusGeometry(0.2, 0.05, 20, 48), chrome, 0, -1.06, 0.47, hull);
  add(new THREE.SphereGeometry(0.19, 32, 16), new THREE.MeshStandardMaterial({ color: "#4a78c4", roughness: 0.55 }), 0, 0, 0.02, porthole).scale.z = 0.3;
  const finShape = new THREE.Shape();
  finShape.moveTo(0, 0);
  finShape.bezierCurveTo(0.35, -0.12, 0.55, -0.5, 0.56, -1);
  finShape.bezierCurveTo(0.36, -0.82, 0.2, -0.76, -0.06, -0.72);
  const finGeometry = new THREE.ExtrudeGeometry(finShape, { depth: 0.07, bevelSize: 0.025, bevelThickness: 0.025, bevelSegments: 4, curveSegments: 20 });
  for (let i = 0; i < 4; i++) {
    const arm = new THREE.Group();
    arm.rotation.y = (i / 4) * Math.PI * 2;
    hull.add(arm);
    add(finGeometry, amber, 0.43, -1.58, -0.035, arm);
  }

  const flames = [["#ff7a00", 0.3, 1.5], ["#ffb020", 0.21, 1.1], ["#fff1c2", 0.12, 0.7]].map(([color, r, length], i) => {
    const geometry = new THREE.ConeGeometry(r, length, 32).rotateX(Math.PI).translate(0, -length / 2, 0);
    return add(geometry, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.92, toneMapped: false }), 0, -2.55, i * 0.12, rocket);
  });

  const puffGeometry = new THREE.SphereGeometry(1, 24, 16);
  const puffs = Array.from({ length: 22 }, (_, i) => {
    const material = new THREE.MeshStandardMaterial({ color: i % 4 ? "#ffffff" : "#ffd9a0", roughness: 1, transparent: true });
    return { mesh: add(puffGeometry, material), offset: i / 22, side: Math.sin(i * 7.3), depth: Math.cos(i * 4.1) };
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
      const texture = new THREE.CanvasTexture(paintHalf(words[i], side));
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.anisotropy = 8;
      const material = new THREE.MeshBasicMaterial({ map: texture, side: THREE.DoubleSide, toneMapped: false });
      add(tapeGeometry, material, (-side * HALF) / 2, 0, 0, pivot);
      add(new THREE.SphereGeometry(0.09, 24, 16), chrome, 0, 0, 0.02, pivot);
      return { pivot, material, texture, side, text: words[i] };
    });
    return { group, halves };
  });
  let gone = false;
  Promise.all(["600 150px 'Barlow Condensed'"].map((f) => document.fonts.load(f))).then(() => {
    if (gone) return;
    for (const { halves } of tapes) {
      for (const h of halves) {
        h.texture.image = paintHalf(h.text, h.side);
        h.texture.needsUpdate = true;
      }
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
    const nose = NOSE + scroll * 3.2; // scrolling away launches it

    tapes.forEach(({ group, halves }, i) => {
      const y = 4.6 - ((t * SPEED + i * GAP) % (GAP * MILESTONES.length));
      const pushed = nose - y;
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
    const strain = 0.012 * Math.sin(t * 47);
    rocket.position.set(Math.sin(t * 0.9) * 0.05 + strain, nose + kick * 0.28, 0);
    rocket.rotation.z = Math.sin(t * 0.9) * 0.035 - pointerX * 0.22;
    hull.rotation.y = Math.sin(t * 0.5) * 0.7 + pointerX * 0.9;
    flames.forEach((f, i) => {
      f.scale.set(1 + 0.08 * Math.sin(t * 31 + i), 1 + 0.16 * Math.sin(t * 23 + i * 2) + kick * 0.7, 1);
    });

    for (const p of puffs) {
      const life = (p.offset + t * 0.55) % 1;
      p.mesh.position.set(p.side * (0.1 + life * 2.4), nose - 3.1 - life * 2, p.depth * 0.5 - 0.5);
      p.mesh.scale.setScalar(0.08 + life * 0.55);
      p.mesh.material.opacity = Math.min(life * 6, 1) * (1 - life) * 0.85;
    }
    for (const s of streaks) s.mesh.position.y = 5.5 - ((s.offset + t * s.speed) % 1) * 11;
    for (const c of confetti) {
      const live = sinceSnap < 1.8;
      c.mesh.visible = live;
      if (!live) continue;
      c.mesh.position.set(c.vx * sinceSnap, nose + c.vy * sinceSnap - 2.6 * sinceSnap ** 2, 0.7 + c.vz * sinceSnap);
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
    env.dispose();
    pmrem.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
}
