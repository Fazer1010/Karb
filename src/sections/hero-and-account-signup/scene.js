import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

const AMBER = new THREE.Color("#f08c00");
const GREEN = new THREE.Color("#1f9d55");

/** KARB's review gate: account cards arrive flagged amber and leave cleared green once through it. */
export function createScene(host) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  host.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const env = pmrem.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = env.texture;

  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 50);
  camera.position.set(0, 1.9, 11);
  camera.lookAt(0, 0, 0);

  const gold = new THREE.MeshPhysicalMaterial({ color: "#e9b978", metalness: 1, roughness: 0.22, clearcoat: 1 });
  const chrome = new THREE.MeshPhysicalMaterial({ color: "#dfe4ee", metalness: 1, roughness: 0.14 });
  const ink = new THREE.MeshPhysicalMaterial({ color: "#2b303b", metalness: 0.8, roughness: 0.35 });
  const porcelain = new THREE.MeshPhysicalMaterial({ color: "#ffffff", metalness: 0.15, roughness: 0.3, clearcoat: 1 });
  const line = new THREE.MeshStandardMaterial({ color: "#b9c0cf", roughness: 0.5 });

  const engine = new THREE.Group();
  scene.add(engine);
  const add = (geometry, material, x = 0, y = 0, z = 0, parent = engine) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  };

  // The gate stands across the card path, so its face looks along x.
  const gate = new THREE.Group();
  gate.rotation.y = Math.PI / 2;
  engine.add(gate);
  add(new THREE.TorusGeometry(1.8, 0.2, 32, 128), gold, 0, 0, 0, gate);
  add(new THREE.TorusGeometry(2.14, 0.045, 16, 128), chrome, 0, 0, 0, gate);
  const dial = new THREE.Group();
  gate.add(dial);
  add(new THREE.TorusGeometry(1.48, 0.05, 16, 128), chrome, 0, 0, 0, dial);
  for (let i = 0; i < 36; i++) {
    const a = (i / 36) * Math.PI * 2;
    add(new THREE.BoxGeometry(0.14, 0.035, 0.05), ink, Math.cos(a) * 1.6, Math.sin(a) * 1.6, 0, dial).rotation.z = a;
  }
  const veil = new THREE.MeshBasicMaterial({ color: AMBER, transparent: true, opacity: 0.1, side: THREE.DoubleSide, depthWrite: false });
  add(new THREE.CircleGeometry(1.42, 64), veil, 0, 0, 0, gate);

  const flows = [];
  for (let i = 0; i < 14; i++) {
    const lane = i / 13 - 0.5;
    const points = Array.from({ length: 7 }, (_, k) => {
      const x = (k - 3) * 1.75;
      const spread = 0.25 + Math.abs(k - 3) * 0.3;
      return new THREE.Vector3(x, -1.35 - Math.abs(k - 3) * 0.08 + Math.sin(k * 1.9 + i) * 0.16, lane * spread * 3 + Math.sin(k * 1.3 + i * 2) * 0.2);
    });
    const material = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: { time: { value: 0 }, phase: { value: i * 0.37 }, before: { value: AMBER }, after: { value: GREEN } },
      vertexShader: "varying float u; void main() { u = uv.x; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
      fragmentShader: "uniform float time; uniform float phase; uniform vec3 before; uniform vec3 after; varying float u; void main() { float pulse = pow(0.5 + 0.5 * sin((u * 1.8 - time * 0.35 + phase) * 6.2831), 3.0); vec3 tint = mix(before, after, smoothstep(0.42, 0.58, u)); gl_FragColor = vec4(tint, pulse * smoothstep(0.0, 0.2, u) * (1.0 - smoothstep(0.8, 1.0, u)) * 0.75);\n#include <colorspace_fragment>\n}",
    });
    add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), 120, 0.018, 6), material);
    flows.push(material);
  }

  const plate = new RoundedBoxGeometry(1.15, 1.5, 0.12, 4, 0.06);
  const row = new RoundedBoxGeometry(0.75, 0.09, 0.04, 2, 0.02);
  const badge = new RoundedBoxGeometry(0.5, 0.2, 0.05, 3, 0.025);
  const cards = Array.from({ length: 5 }, (_, i) => {
    const card = new THREE.Group();
    engine.add(card);
    add(plate, porcelain, 0, 0, 0, card);
    const status = new THREE.MeshStandardMaterial({ roughness: 0.35 });
    add(badge, status, -0.14, 0.45, 0.07, card);
    for (let r = 0; r < 3; r++) add(row, line, -0.02, 0.08 - r * 0.27, 0.07, card).scale.x = 1 - ((i + r) % 3) * 0.2;
    return { card, status, offset: i / 5 };
  });
  const light = new THREE.PointLight("#ffaa33", 6, 6);
  engine.add(light);

  let pointerX = 0;
  let scroll = 0;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

  function draw(t) {
    engine.rotation.y = -0.62 + Math.sin(t * 0.4) * 0.16 + pointerX * 0.35 + scroll * 0.9;
    engine.position.y = Math.sin(t * 0.8) * 0.07;
    dial.rotation.z = t * 0.25;
    veil.opacity = 0.09 + Math.sin(t * 2.2) * 0.04;
    for (const m of flows) m.uniforms.time.value = t;
    for (const c of cards) {
      const lap = (c.offset + t * 0.06) % 1;
      const x = (lap - 0.5) * 7.6;
      c.card.position.set(x, Math.sin(t * 1.1 + c.offset * 9) * 0.09, 0);
      // Grow in at the start of the path and shrink away at the end.
      c.card.scale.setScalar(THREE.MathUtils.smoothstep(Math.min(lap, 1 - lap), 0, 0.15));
      const color = x < 0 ? AMBER : GREEN;
      c.status.color.copy(color);
      c.status.emissive.copy(color).multiplyScalar(0.3);
    }
    renderer.render(scene, camera);
  }

  let frame = 0;
  let visible = true;
  const clock = new THREE.Timer();
  const loop = () => {
    clock.update();
    draw(clock.getElapsed() + 2);
    frame = requestAnimationFrame(loop);
  };
  const sync = () => {
    cancelAnimationFrame(frame);
    if (reduced.matches) draw(2);
    else if (visible) loop();
  };

  const resize = () => {
    const { clientWidth: w, clientHeight: h } = host;
    if (!w || !h) return;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    // Keep the full orbit in frame on narrow stages.
    camera.position.setLength(Math.max(11, 13.2 / camera.aspect));
    camera.updateProjectionMatrix();
    draw(2);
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
    cancelAnimationFrame(frame);
    sizes.disconnect();
    seen.disconnect();
    reduced.removeEventListener("change", sync);
    window.removeEventListener("pointermove", onPointer);
    window.removeEventListener("scroll", onScroll);
    scene.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); });
    env.dispose();
    pmrem.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
}
