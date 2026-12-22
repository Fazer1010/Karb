import { isDark, onModeChange } from "../../theme.js";

// KARB's published figures. Each tape tears down the middle, so each milestone is [left half, right half].
const MILESTONES = [
  ["14", "ad accounts connected"],
  ["100+", "issues identified"],
  ["£50k+", "monitored every month"],
  ["£150k+", "ad spend analysed"],
  ["NI 2026", "Start-Up of the Year"],
];

const INK = "#1c2345";
const MINT = "#a9e0df";
const MINT_DARK = "#82c7ca";
const PINK = "#ee3d6b";
const PINK_DARK = "#c92554";
const YELLOW = "#ffc83d";
const ORANGE = "#ff8a1f";
const BLUE = "#2f7fd0";
const GREEN = "#4cc27d";

// Only the sky changes with the mode. The rocket and the tapes keep their colours.
const DAY = { ink: INK, cloud: "#dff3f3", cloudAlt: MINT, puff: "#fff", puffAlt: MINT, shine: "#fff", streak: "rgba(28, 35, 69, 0.13)" };
const NIGHT = { ink: "#0b1129", cloud: "#5a6fae", cloudAlt: "#465a99", puff: "#dbe4fb", puffAlt: "#9db0e0", shine: "#8a9dd4", streak: "rgba(219, 228, 251, 0.2)" };

// Drawing units: the stage is at least 720 wide, so both ends of a tape always fit.
const HALF = 315;
const TAPE = 62;
const GAP = 430;
const SPEED = 95;
const STRETCH = 75; // how far a tape is pushed before it snaps
const SIZE = 0.88; // of the rocket
const STILL = 1.4; // the moment shown when motion is reduced

const BODY = new Path2D("M0 0 C44 28 78 92 78 152 C78 192 64 224 48 242 L-48 242 C-64 224 -78 192 -78 152 C-78 92 -44 28 0 0Z");
const NOSE = new Path2D("M-100 -20 H100 V74 Q0 44 -100 74Z");
const BAND = new Path2D("M-100 74 Q0 44 100 74 V92 Q0 62 -100 92Z");
const FIN = new Path2D("M62 158 C108 176 134 222 126 292 C108 264 82 252 44 250Z");
const FIN_SHADE = new Path2D("M94 176 C112 206 116 240 100 270 L140 306 V176Z");
const KEEL = new Path2D("M0 200 C15 214 16 250 8 276 Q0 284 -8 276 C-16 250 -15 214 0 200Z");
const PUFFS = [[-46, 6, 26], [-14, -14, 36], [28, -4, 30], [56, 10, 20], [4, 12, 30]];

/** KARB's rocket climbs for ever, stretching and snapping a tape at every milestone. */
export function createScene(host) {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  host.appendChild(canvas);

  let width = 720;
  let height = 600;
  let pointerX = 0;
  let scroll = 0;
  let sky = isDark() ? NIGHT : DAY;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

  const outlined = (path, fill, line = 9) => {
    ctx.fillStyle = fill;
    ctx.fill(path);
    ctx.lineWidth = line;
    ctx.stroke(path);
  };

  const at = (x, y, paint, turn = 0, sx = 1, sy = sx) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(turn);
    ctx.scale(sx, sy);
    paint();
    ctx.restore();
  };

  // Outline every circle first, then fill them all, so only the outer edge keeps its line.
  function cloud(fill) {
    for (const pass of ["stroke", "fill"]) {
      ctx.beginPath();
      for (const [x, y, r] of PUFFS) {
        ctx.moveTo(x + r, y);
        ctx.arc(x, y, r, 0, Math.PI * 2);
      }
      ctx.lineWidth = 14;
      ctx.fillStyle = fill;
      ctx[pass]();
    }
    ctx.lineWidth = 7;
    ctx.save();
    ctx.strokeStyle = sky.shine;
    ctx.beginPath();
    ctx.arc(-14, -14, 24, Math.PI * 1.05, Math.PI * 1.5);
    ctx.stroke();
    ctx.restore();
  }

  function moon() {
    ctx.beginPath();
    ctx.arc(0, 0, 46, 0, Math.PI * 2);
    ctx.fillStyle = "#ffe9a8";
    ctx.fill();
    ctx.lineWidth = 8;
    ctx.stroke();
    ctx.fillStyle = "#f3cf74";
    for (const [x, y, r] of [[-14, -12, 9], [15, 4, 7], [-6, 19, 6]]) {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function flame(length, w) {
    ctx.beginPath();
    ctx.moveTo(-w * 0.72, 0);
    ctx.bezierCurveTo(-w * 1.5, length * 0.42, -w * 0.3, length * 0.7, 0, length);
    ctx.bezierCurveTo(w * 0.3, length * 0.7, w * 1.5, length * 0.42, w * 0.72, 0);
    ctx.closePath();
  }

  function rocket(t, thrust, roll) {
    // Three nested flames, each flickering at its own rate.
    const flicker = 1 + 0.09 * Math.sin(t * 27) + 0.06 * Math.sin(t * 41);
    at(0, 262, () => {
      flame(118 * flicker * thrust, 34);
      ctx.fillStyle = ORANGE;
      ctx.fill();
      ctx.lineWidth = 9;
      ctx.stroke();
      flame(82 * thrust * (1 + 0.1 * Math.sin(t * 33 + 1)), 21);
      ctx.fillStyle = YELLOW;
      ctx.fill();
      flame(44 * thrust * (1 + 0.12 * Math.sin(t * 38 + 2)), 11);
      ctx.fillStyle = "#fff6d8";
      ctx.fill();
    });

    for (const side of [-1, 1]) {
      at(0, 0, () => {
        outlined(FIN, PINK);
        ctx.fillStyle = PINK_DARK;
        ctx.save();
        ctx.clip(FIN);
        ctx.fill(FIN_SHADE);
        ctx.restore();
        ctx.stroke(FIN);
      }, 0, side * (1 + side * roll * 0.12), 1);
    }

    ctx.lineWidth = 9;
    for (const [w, y, h, fill] of [[32, 256, 16, ORANGE], [42, 238, 18, YELLOW]]) {
      ctx.beginPath();
      ctx.roundRect(-w, y, w * 2, h, 6);
      ctx.fillStyle = fill;
      ctx.fill();
      ctx.stroke();
    }

    ctx.save();
    ctx.clip(BODY);
    ctx.fillStyle = MINT;
    ctx.fillRect(-100, 0, 200, 260);
    ctx.fillStyle = PINK;
    ctx.fill(NOSE);
    outlined(BAND, YELLOW, 6);
    // Shade everything down the right-hand side, following the curve of the hull.
    ctx.fillStyle = "rgba(28, 35, 69, 0.16)";
    ctx.beginPath();
    ctx.moveTo(8, -5);
    ctx.bezierCurveTo(50, 60, 64, 150, 34, 250);
    ctx.lineTo(110, 250);
    ctx.lineTo(110, -5);
    ctx.fill();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.85)";
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(-59, 118);
    ctx.quadraticCurveTo(-66, 152, -58, 184);
    ctx.moveTo(-22, 32);
    ctx.quadraticCurveTo(-34, 46, -41, 60);
    ctx.stroke();
    ctx.strokeStyle = sky.ink;

    // The window, name and keel slide across the hull as it rolls.
    at(roll * 16, 0, () => {
      ctx.lineWidth = 9;
      ctx.beginPath();
      ctx.arc(0, 122, 33, 0, Math.PI * 2);
      ctx.fillStyle = "#fff";
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(0, 122, 22, 0, Math.PI * 2);
      ctx.fillStyle = BLUE;
      ctx.fill();
      ctx.lineWidth = 6;
      ctx.stroke();
      ctx.strokeStyle = "#cfe8ff";
      ctx.beginPath();
      ctx.arc(0, 122, 12, Math.PI * 1.0, Math.PI * 1.5);
      ctx.stroke();
      ctx.strokeStyle = sky.ink;
      ctx.fillStyle = INK;
      ctx.font = '700 36px "Barlow Condensed", sans-serif';
      ctx.fillText("KARB", 0, 184);
    }, 0, 1 - Math.abs(roll) * 0.08, 1);
    ctx.restore();
    ctx.lineWidth = 10;
    ctx.stroke(BODY);
    at(roll * 20, 6, () => outlined(KEEL, PINK, 8));
  }

  function tape(words, y, angle, torn) {
    for (const [i, side] of [-1, 1].entries()) {
      at(side * HALF, y, () => {
        const strip = new Path2D();
        // Square at the anchor, ragged where it tears.
        strip.moveTo(0, -TAPE / 2);
        strip.lineTo(-side * HALF, -TAPE / 2);
        if (torn) {
          for (let k = 1; k < 6; k++) strip.lineTo(-side * (HALF - (k % 2 ? 15 : 0)), -TAPE / 2 + (k * TAPE) / 6);
        }
        strip.lineTo(-side * HALF, TAPE / 2);
        strip.lineTo(0, TAPE / 2);
        strip.closePath();
        ctx.fillStyle = torn ? GREEN : YELLOW;
        ctx.fill(strip);
        ctx.save();
        ctx.clip(strip);
        ctx.fillStyle = INK;
        for (let k = 0; k < 3; k++) {
          const x = -side * (12 + k * 15) - 4;
          ctx.beginPath();
          ctx.moveTo(x + 6, -TAPE / 2); ctx.lineTo(x + 13, -TAPE / 2); ctx.lineTo(x + 5, TAPE / 2); ctx.lineTo(x - 2, TAPE / 2);
          ctx.fill();
        }
        ctx.font = `700 ${i ? 28 : 46}px "Barlow Condensed", sans-serif`;
        ctx.fillText(words[i], -side * 176, 2);
        ctx.restore();
        ctx.lineWidth = 7;
        ctx.stroke(strip);
        ctx.beginPath();
        ctx.arc(0, 0, 10, 0, Math.PI * 2);
        ctx.fillStyle = "#fff";
        ctx.fill();
        ctx.lineWidth = 6;
        ctx.stroke();
      }, side * angle, torn ? 1 : 1 / Math.cos(angle), 1);
    }
  }

  function draw(t) {
    const ratio = canvas.width / width;
    ctx.setTransform(ratio, 0, 0, ratio, canvas.width / 2, 0);
    ctx.clearRect(-width, 0, width * 2, height);
    ctx.lineJoin = ctx.lineCap = "round";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.strokeStyle = sky.ink;

    const tip = height * 0.27 - scroll * 320; // scrolling away launches it

    if (sky === NIGHT) {
      for (let i = 0; i < 34; i++) {
        ctx.globalAlpha = 0.35 + 0.6 * Math.abs(Math.sin(t * (0.5 + (i % 5) * 0.2) + i * 2.4));
        ctx.fillStyle = i % 6 ? "#fff" : YELLOW;
        ctx.beginPath();
        ctx.arc(Math.sin(i * 12.9) * width * 0.49, ((i * 0.618) % 1) * height, 1.6 + (i % 3) * 0.9, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      at(width * 0.33, 118, moon, 0, 0.9);
    }

    for (let i = 0; i < 16; i++) {
      const x = Math.sin(i * 12.9) * width * 0.48;
      const y = ((((i * 0.618) % 1) + t * (0.35 + (i % 4) * 0.09)) % 1) * (height + 160) - 80;
      ctx.fillStyle = i % 3 ? sky.streak : "rgba(255, 170, 40, 0.55)";
      ctx.beginPath();
      ctx.roundRect(x, y, 5, 46, 3);
      ctx.fill();
    }
    for (let i = 0; i < 4; i++) {
      const y = ((i / 4 + t * 0.075) % 1) * (height + 260) - 130;
      at((i % 2 ? 1 : -1) * width * (0.36 + (i % 3) * 0.05), y, () => cloud(i % 2 ? sky.cloudAlt : sky.cloud), 0, 0.72 + (i % 3) * 0.16);
    }

    let sinceSnap = Infinity;
    let press = 0;
    const loop = GAP * MILESTONES.length;
    MILESTONES.forEach((words, i) => {
      const y = ((t * SPEED + (MILESTONES.length - i) * GAP) % loop) - 60;
      if (y > height + HALF) return;
      const pushed = y - tip;
      const torn = (pushed - STRETCH) / SPEED;
      if (torn >= 0) sinceSnap = Math.min(sinceSnap, torn);
      else press = Math.max(press, pushed / STRETCH);
      // Pinned to the nose while it stretches, then a damped swing to hanging.
      const peak = Math.atan(STRETCH / HALF);
      const angle = torn < 0 ? Math.atan(Math.max(pushed, 0) / HALF) : -1.25 + (1.25 + peak) * Math.exp(-torn * 2.1) * Math.cos(torn * 5);
      tape(words, y, angle, torn >= 0);
    });

    const kick = Number.isFinite(sinceSnap) ? Math.exp(-sinceSnap * 3) * Math.sin(sinceSnap * 9) : 0;
    const roll = Math.sin(t * 0.9) * 0.6 + pointerX * 0.8;

    // Exhaust puffs, oldest and largest at the back.
    const puffs = Array.from({ length: 11 }, (_, i) => ({ i, life: (i / 11 + t * 0.6) % 1 })).sort((a, b) => b.life - a.life);
    for (const { i, life } of puffs) {
      // Billow out, then shrink away.
      const size = 0.95 * Math.sin(Math.PI * life ** 0.7) ** 0.8;
      at(Math.sin(i * 7.3) * (20 + life * 190), tip + 338 + life * 120, () => cloud(i % 3 ? sky.puff : sky.puffAlt), 0, size * (i % 2 ? 1 : -1), size);
    }

    // Squashes against the tape, then springs long when it breaks.
    const squash = 1 - Math.max(press, 0) * 0.09 + kick * 0.13;
    at(Math.sin(t * 1.4) * 5 + Math.sin(t * 47) * 0.8, tip - kick * 26, () => rocket(t, 1 + kick * 0.6 + Math.max(press, 0) * 0.25, roll), Math.sin(t * 1.4) * 0.035 + pointerX * 0.2, SIZE * (2 - squash), SIZE * squash);

    if (sinceSnap < 1.6) {
      ctx.globalAlpha = 1 - (sinceSnap / 1.6) ** 2;
      for (let i = 0; i < 20; i++) {
        const angle = i * 2.399;
        const x = Math.cos(angle) * (130 + (i % 5) * 55) * sinceSnap;
        const y = tip - (90 + Math.abs(Math.sin(angle)) * 260) * sinceSnap + 270 * sinceSnap ** 2;
        at(x, y, () => {
          ctx.beginPath();
          if (i % 3) ctx.roundRect(-9, -6, 18, 12, 3);
          else for (let k = 0; k < 10; k++) ctx.lineTo(Math.sin((k * Math.PI) / 5) * (k % 2 ? 7 : 16), -Math.cos((k * Math.PI) / 5) * (k % 2 ? 7 : 16));
          ctx.closePath();
          ctx.fillStyle = [YELLOW, PINK, GREEN, MINT_DARK][i % 4];
          ctx.fill();
          ctx.lineWidth = 4;
          ctx.stroke();
        }, sinceSnap * (i % 2 ? 6 : -5), Math.min(1, sinceSnap * 5));
      }
      ctx.globalAlpha = 1;
    }
  }

  let frame = 0;
  let visible = true;
  let gone = false;
  const loop = (now) => {
    draw(now / 1000);
    frame = requestAnimationFrame(loop);
  };
  const sync = () => {
    cancelAnimationFrame(frame);
    if (reduced.matches) draw(STILL);
    else if (visible) frame = requestAnimationFrame(loop);
  };
  const resize = () => {
    const { clientWidth: w, clientHeight: h } = host;
    if (!w || !h) return;
    const dpr = Math.min(window.devicePixelRatio, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    const scale = Math.min(w / 720, h / 600);
    width = w / scale;
    height = h / scale;
    sync();
  };

  const onPointer = (e) => { pointerX = e.clientX / window.innerWidth - 0.5; };
  // Measured from the stage, which sits further down the page on phones and tablets.
  const onScroll = () => {
    const box = host.getBoundingClientRect();
    scroll = Math.min(Math.max((80 - box.top) / box.height, 0), 1);
  };
  onScroll();
  window.addEventListener("pointermove", onPointer, { passive: true });
  window.addEventListener("scroll", onScroll, { passive: true });
  reduced.addEventListener("change", sync);
  const stopMode = onModeChange(() => { sky = isDark() ? NIGHT : DAY; sync(); });
  const sizes = new ResizeObserver(resize);
  sizes.observe(host);
  const seen = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
  seen.observe(host);
  // The canvas only picks up the web font once it has loaded.
  document.fonts.load('700 36px "Barlow Condensed"').then(() => { if (!gone) sync(); });

  return () => {
    gone = true;
    cancelAnimationFrame(frame);
    stopMode();
    sizes.disconnect();
    seen.disconnect();
    reduced.removeEventListener("change", sync);
    window.removeEventListener("pointermove", onPointer);
    window.removeEventListener("scroll", onScroll);
    canvas.remove();
  };
}
