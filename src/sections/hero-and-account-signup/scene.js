import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

const AMBER = new THREE.Color("#f08c00");
const GREEN = new THREE.Color("#1f9d55");

/** Original "review engine": findings orbit amber and turn green once past the approval gate. */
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
  camera.position.set(0, 3.2, 10.5);
  camera.lookAt(0, 0, 0);

  const gold = new THREE.MeshPhysicalMaterial({ color: "#e9b978", metalness: 1, roughness: 0.22, clearcoat: 1 });
  const chrome = new THREE.MeshPhysicalMaterial({ color: "#dfe4ee", metalness: 1, roughness: 0.14 });
  const ink = new THREE.MeshPhysicalMaterial({ color: "#2b303b", metalness: 0.8, roughness: 0.35 });
  const glow = new THREE.MeshBasicMaterial({ color: "#ffb347" });

  const engine = new THREE.Group();
  scene.add(engine);
  const add = (geometry, material, x = 0, y = 0, z = 0, parent = engine) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    parent.add(mesh);
    return mesh;
  };
  const flatRing = (r, t, material, y, parent) => {
    const m = add(new THREE.TorusGeometry(r, t, 32, 128), material, 0, y, 0, parent);
    m.rotation.x = Math.PI / 2;
    return m;
  };

  const decks = [-0.85, 0.85].map((y) => {
    const deck = new THREE.Group();
    deck.position.y = y;
    engine.add(deck);
    flatRing(1.75, 0.26, gold, 0, deck);
    flatRing(1.35, 0.07, chrome, 0.16, deck);
    flatRing(2.06, 0.05, chrome, 0, deck);
    flatRing(0.72, 0.13, gold, 0, deck);
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const tooth = add(new THREE.BoxGeometry(0.34, 0.09, 0.07), ink, Math.cos(a) * 1.08, 0, Math.sin(a) * 1.08, deck);
      tooth.rotation.y = -a;
    }
    return deck;
  });

  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
    const x = Math.cos(a) * 1.75;
    const z = Math.sin(a) * 1.75;
    add(new THREE.CylinderGeometry(0.1, 0.1, 1.7, 24), chrome, x, 0, z);
    add(new THREE.CylinderGeometry(0.2, 0.2, 0.16, 32), gold, x, 0.45, z);
    add(new THREE.CylinderGeometry(0.2, 0.2, 0.16, 32), gold, x, -0.45, z);
  }

  const core = add(new THREE.CapsuleGeometry(0.3, 1.1, 8, 24), glow);
  const light = new THREE.PointLight("#ffaa33", 14, 8);
  engine.add(light);

  for (const side of [-1, 1]) {
    const path = new THREE.CatmullRomCurve3(
      [[1.9, 0.85], [2.6, 0.75], [2.8, 0], [2.6, -0.75], [1.9, -0.85]].map(([x, y]) => new THREE.Vector3(x * side, y, 0)),
    );
    add(new THREE.TubeGeometry(path, 80, 0.13, 20), chrome);
  }

  const RADIUS = 3.35;
  const orbit = new THREE.Group();
  orbit.rotation.z = 0.12;
  scene.add(orbit);
  flatRing(RADIUS, 0.012, new THREE.MeshBasicMaterial({ color: AMBER, transparent: true, opacity: 0.45 }), 0, orbit);

  const gate = add(new THREE.TorusGeometry(0.42, 0.07, 20, 64), chrome, 0, 0, RADIUS, orbit);
  gate.rotation.y = Math.PI / 2;

  const pellets = Array.from({ length: 9 }, (_, i) => {
    const material = new THREE.MeshStandardMaterial({ roughness: 0.3, metalness: 0.2 });
    return { mesh: add(new THREE.SphereGeometry(0.13, 24, 16), material, 0, 0, 0, orbit), offset: i / 9 };
  });

  let pointerX = 0;
  let scroll = 0;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

  function draw(t) {
    engine.rotation.y = t * 0.22 + pointerX * 0.5 + scroll * 2.4;
    engine.rotation.z = -0.16;
    engine.position.y = Math.sin(t * 0.8) * 0.09;
    decks[0].rotation.y = -t * 0.6;
    decks[1].rotation.y = t * 0.6;
    core.scale.x = core.scale.z = 1 + Math.sin(t * 2.4) * 0.08;
    for (const p of pellets) {
      // Angle 0 is the gate (front): the first half lap after it is "cleared".
      const lap = (p.offset + t * 0.055) % 1;
      const a = lap * Math.PI * 2;
      p.mesh.position.set(Math.sin(a) * RADIUS, 0, Math.cos(a) * RADIUS);
      const color = lap < 0.5 ? GREEN : AMBER;
      p.mesh.material.color.copy(color);
      p.mesh.material.emissive.copy(color).multiplyScalar(0.35);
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
