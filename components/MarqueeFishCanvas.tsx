"use client";

import { useEffect, useRef } from "react";

interface SchoolMember {
  x: number;
  baseY: number;
  scale: number;
  speed: number;
  phase: number;
  bobAmp: number;
  bobFreq: number;
  spine: { x: number; y: number }[];
}

interface MouthBubble {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  life: number;
  maxLife: number;
}

const SEG_COUNT = 12;
const BASE_SEG_LEN = 3.6;
// Realistic side-view streamlined fish profile (half-heights along spine from snout to tail base)
const PROFILE_H = [
  1.8, 5.2, 7.6, 8.6, 8.8, 8.3, 7.4, 6.2, 4.9, 3.6, 2.3, 1.3,
];

const SCHOOL_CONFIG = [
  { startFrac: 0.14, yFrac: 0.24, scale: 0.85, speed: 38, bobAmp: 2.3, bobFreq: 0.88 },
  { startFrac: 0.24, yFrac: 0.3, scale: 1.12, speed: 38, bobAmp: 2.5, bobFreq: 0.85 },
];

export default function MarqueeFishCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;

    let width = parent.offsetWidth || 1200;
    let height = parent.offsetHeight || 210;
    let rafId = 0;
    let lastTime = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = parent.offsetWidth || 1200;
      height = parent.offsetHeight || 210;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      const ctx = canvas.getContext("2d");
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(parent);

    const school: SchoolMember[] = SCHOOL_CONFIG.map((cfg, idx) => {
      const x = cfg.startFrac * width;
      const baseY = cfg.yFrac * height;
      const segLen = BASE_SEG_LEN * cfg.scale;
      return {
        x,
        baseY,
        scale: cfg.scale,
        speed: cfg.speed,
        phase: idx * 1.15,
        bobAmp: cfg.bobAmp,
        bobFreq: cfg.bobFreq,
        spine: Array.from({ length: SEG_COUNT }, (_, i) => ({
          x: x - i * segLen,
          y: baseY,
        })),
      };
    });

    const turtle = {
      x: width * 0.62,
      y: height * 0.56,
      angle: -0.35,
      targetX: width * 0.35,
      targetY: height * 0.42,
      phase: 0,
      retargetTimer: 3.5,
      bubbleCooldown: 0,
    };

    let bubbles: MouthBubble[] = [];
    let bubbleTimer = 0;

    const normalizeAngle = (a: number) => {
      while (a > Math.PI) a -= Math.PI * 2;
      while (a < -Math.PI) a += Math.PI * 2;
      return a;
    };

    const pickTurtleWaypoint = () => {
      const padX = Math.min(110, width * 0.14);
      const padY = 46;
      const minX = padX;
      const maxX = Math.max(padX + 40, width - padX);
      const minY = padY;
      const maxY = Math.max(padY + 24, height - padY);
      turtle.targetX = minX + Math.random() * (maxX - minX);
      turtle.targetY = minY + Math.random() * (maxY - minY);
      turtle.retargetTimer = 3.2 + Math.random() * 2.8;
    };

    const drawSeaTurtle = (
      ctx: CanvasRenderingContext2D,
      x: number,
      y: number,
      angle: number,
      phase: number
    ) => {
      // Realistic sea-turtle rowing stroke: sweeps from forward down & backward along the flanks
      const stroke = Math.sin(phase);
      const rearKick = Math.sin(phase - 1.1) * 0.16;

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);

      // 1) Fast radial-gradient underwater shadow (replaces heavy ctx.filter blur)
      ctx.save();
      ctx.translate(4, 10);
      const sGrad = ctx.createRadialGradient(0, 0, 3, 0, 0, 24);
      sGrad.addColorStop(0, "rgba(4, 24, 41, 0.16)");
      sGrad.addColorStop(1, "rgba(4, 24, 41, 0)");
      ctx.fillStyle = sGrad;
      ctx.beginPath();
      ctx.ellipse(0, 0, 24, 18, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // 2) Tiny tucked rear tail
      ctx.fillStyle = "#0c4a73";
      ctx.beginPath();
      ctx.moveTo(-21, -2);
      ctx.lineTo(-27, Math.sin(phase) * 1.2);
      ctx.lineTo(-21, 2);
      ctx.closePath();
      ctx.fill();

      // 3) Webbed Rear Flippers (swept gently backward)
      for (const side of [-1, 1]) {
        ctx.save();
        ctx.translate(-16, side * 9);
        ctx.rotate(side * (0.48 + rearKick));
        const rGrad = ctx.createLinearGradient(0, 0, -14, side * 6);
        rGrad.addColorStop(0, "#0b4670");
        rGrad.addColorStop(1, "#1d7cb8");
        ctx.fillStyle = rGrad;
        ctx.beginPath();
        ctx.moveTo(2, -side * 1.5);
        ctx.bezierCurveTo(-4, side * 6.5, -12, side * 7.5, -15, side * 3.5);
        ctx.bezierCurveTo(-11, side * 0.5, -4, -side * 1.5, 2, -side * 1.5);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      // 4) Graceful Crescent Front Flippers (swept naturally backward, never stiff 90° sticks)
      const frontAngle = 0.42 + stroke * 0.42; // sweeps smoothly between ~0.0 and ~0.84 rad backward
      for (const side of [-1, 1]) {
        ctx.save();
        ctx.translate(8, side * 11);
        ctx.rotate(side * frontAngle);

        const fGrad = ctx.createLinearGradient(4, 0, -18, side * 26);
        fGrad.addColorStop(0, "#0a4c7a");
        fGrad.addColorStop(0.5, "#1980bf");
        fGrad.addColorStop(1, "#38bdf8");
        ctx.fillStyle = fGrad;

        ctx.beginPath();
        ctx.moveTo(5, -side * 2);
        ctx.bezierCurveTo(10, side * 10, 0, side * 24, -15, side * 27);
        ctx.bezierCurveTo(-14, side * 19, -9, side * 11, -5, side * 1);
        ctx.closePath();
        ctx.fill();

        // Subtle flipper scale spots along outer leading edge
        ctx.fillStyle = "rgba(186, 230, 253, 0.42)";
        for (const [sx, sy, sr] of [
          [4, side * 7, 1.8],
          [2, side * 13, 1.6],
          [-2, side * 18.5, 1.4],
          [-7, side * 23, 1.1],
        ]) {
          ctx.beginPath();
          ctx.arc(sx, sy, sr, 0, Math.PI * 2);
          ctx.fill();
        }

        // Delicate pale highlight along leading edge
        ctx.strokeStyle = "rgba(224, 242, 254, 0.5)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(5, side * 1);
        ctx.quadraticCurveTo(6, side * 13, -10, side * 24.5);
        ctx.stroke();

        ctx.restore();
      }

      // 5) Realistic Tapered Neck & Head with Side Eyes + Subtle Markings
      const headBob = Math.sin(phase * 0.5) * 0.05;
      ctx.save();
      ctx.rotate(headBob);

      // Neck
      ctx.fillStyle = "#0e5a8c";
      ctx.beginPath();
      ctx.ellipse(18, 0, 6.5, 5.2, 0, 0, Math.PI * 2);
      ctx.fill();

      // Head
      const headGrad = ctx.createRadialGradient(25, -1.5, 1, 24, 0, 9.5);
      headGrad.addColorStop(0, "#4ebdf5");
      headGrad.addColorStop(0.55, "#1578b8");
      headGrad.addColorStop(1, "#093f68");
      ctx.fillStyle = headGrad;
      ctx.beginPath();
      ctx.moveTo(19, -5.2);
      ctx.bezierCurveTo(25, -6.5, 31.5, -4, 33, 0);
      ctx.bezierCurveTo(31.5, 4, 25, 6.5, 19, 5.2);
      ctx.closePath();
      ctx.fill();

      // Subtle mottled head scales
      ctx.fillStyle = "rgba(186, 230, 253, 0.35)";
      ctx.beginPath();
      ctx.ellipse(24.5, 0, 2.2, 1.3, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(21.5, -1.8, 1.4, 1, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(21.5, 1.8, 1.4, 1, 0, 0, Math.PI * 2);
      ctx.fill();

      // Side-set expressive dark eyes with white glint
      for (const side of [-1, 1]) {
        ctx.fillStyle = "#e0f2fe";
        ctx.beginPath();
        ctx.ellipse(27.5, side * 4.1, 1.7, 1.2, side * 0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#062035";
        ctx.beginPath();
        ctx.arc(27.8, side * 4.2, 1.05, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(28.2, side * 4.0 - 0.3, 0.38, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      // 6) Realistic Teardrop-Tapered Carapace (Shell) with Organic Mosaic Scutes
      const buildShellPath = () => {
        ctx.beginPath();
        ctx.moveTo(21, 0);
        ctx.bezierCurveTo(20, -13.5, 5, -17.5, -10, -14.5);
        ctx.bezierCurveTo(-19, -12.5, -23.5, -6, -23.5, 0);
        ctx.bezierCurveTo(-23.5, 6, -19, 12.5, -10, 14.5);
        ctx.bezierCurveTo(5, 17.5, 20, 13.5, 21, 0);
        ctx.closePath();
      };

      // Outer marginal rim
      buildShellPath();
      const shellGrad = ctx.createRadialGradient(4, -3, 2, -1, 0, 24);
      shellGrad.addColorStop(0, "#38bdf8");
      shellGrad.addColorStop(0.42, "#1475b3");
      shellGrad.addColorStop(0.78, "#0a4978");
      shellGrad.addColorStop(1, "#052d4d");
      ctx.fillStyle = shellGrad;
      ctx.fill();

      ctx.strokeStyle = "rgba(186, 230, 253, 0.72)";
      ctx.lineWidth = 1.4;
      ctx.stroke();

      // Clipped anatomical scute plates inside the carapace
      ctx.save();
      buildShellPath();
      ctx.clip();

      // Central vertebral ridge scutes (3 organic shields down the spine)
      const vertebral = [
        { cx: 8, rx: 5.5, ry: 4.6 },
        { cx: -2.5, rx: 6.2, ry: 5.0 },
        { cx: -13, rx: 5.2, ry: 4.0 },
      ];
      for (const v of vertebral) {
        ctx.fillStyle = "rgba(6, 32, 53, 0.34)";
        ctx.strokeStyle = "rgba(186, 230, 253, 0.48)";
        ctx.lineWidth = 0.95;
        ctx.beginPath();
        ctx.ellipse(v.cx, 0, v.rx, v.ry, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      // Lateral costal scutes (paired shields on left & right flanks)
      const costals = [
        { cx: 5.5, cy: 9.2, rx: 5.8, ry: 4.2, rot: -0.22 },
        { cx: -5.5, cy: 9.5, rx: 6.2, ry: 4.2, rot: 0.15 },
        { cx: -14.5, cy: 7.4, rx: 4.4, ry: 3.3, rot: 0.42 },
      ];
      for (const side of [-1, 1]) {
        for (const c of costals) {
          ctx.fillStyle = "rgba(14, 71, 110, 0.42)";
          ctx.strokeStyle = "rgba(186, 230, 253, 0.42)";
          ctx.lineWidth = 0.85;
          ctx.beginPath();
          ctx.ellipse(c.cx, side * c.cy, c.rx, c.ry, side * c.rot, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      }

      // Glossy water-surface reflection across the domed shell
      const shine = ctx.createRadialGradient(5, -5, 1, 5, -5, 13);
      shine.addColorStop(0, "rgba(255, 255, 255, 0.38)");
      shine.addColorStop(1, "rgba(255, 255, 255, 0)");
      ctx.fillStyle = shine;
      ctx.beginPath();
      ctx.ellipse(5, -5, 11, 6.5, -0.25, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
      ctx.restore();
    };

    const drawRealisticFish = (
      ctx: CanvasRenderingContext2D,
      fish: SchoolMember
    ) => {
      const segs = fish.spine;
      const s = fish.scale;

      const topPts: { x: number; y: number }[] = [];
      const botPts: { x: number; y: number }[] = [];
      const normals: { nx: number; ny: number }[] = [];

      for (let i = 0; i < SEG_COUNT; i++) {
        const prev = segs[Math.max(0, i - 1)];
        const next = segs[Math.min(SEG_COUNT - 1, i + 1)];
        const dx = prev.x - next.x;
        const dy = prev.y - next.y;
        const len = Math.hypot(dx, dy) || 1;
        // Normal pointing upward relative to fish moving left -> right
        const nx = dy / len;
        const ny = -dx / len;
        normals.push({ nx, ny });

        const h = PROFILE_H[i] * s;
        topPts.push({ x: segs[i].x + nx * h, y: segs[i].y + ny * h });
        botPts.push({ x: segs[i].x - nx * h * 0.92, y: segs[i].y - ny * h * 0.92 });
      }

      const headAngle = Math.atan2(
        segs[0].y - segs[2].y,
        segs[0].x - segs[2].x
      );
      const noseX = segs[0].x + Math.cos(headAngle) * 4.5 * s;
      const noseY = segs[0].y + Math.sin(headAngle) * 4.5 * s;
      const tail = segs[SEG_COUNT - 1];
      const tailPrev = segs[SEG_COUNT - 3];
      const tailAngle = Math.atan2(tail.y - tailPrev.y, tail.x - tailPrev.x);

      // 1) Translucent Flowing Forked Caudal Tail with delicate fin rays
      const tailFlick = Math.sin(fish.phase * 1.1) * 0.2;
      ctx.save();
      ctx.translate(tail.x, tail.y);
      ctx.rotate(tailAngle + tailFlick);

      const tailGrad = ctx.createLinearGradient(0, 0, 15 * s, 0);
      tailGrad.addColorStop(0, "rgba(14, 71, 110, 0.92)");
      tailGrad.addColorStop(0.55, "rgba(56, 189, 248, 0.72)");
      tailGrad.addColorStop(1, "rgba(224, 242, 254, 0.25)");
      ctx.fillStyle = tailGrad;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(5 * s, -8.5 * s, 11 * s, -11.5 * s, 15.5 * s, -9.5 * s);
      ctx.quadraticCurveTo(9.5 * s, -2 * s, 7.5 * s, 0);
      ctx.quadraticCurveTo(9.5 * s, 2 * s, 15.5 * s, 9.5 * s);
      ctx.bezierCurveTo(11 * s, 11.5 * s, 5 * s, 8.5 * s, 0, 0);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = "rgba(224, 242, 254, 0.45)";
      ctx.lineWidth = Math.max(0.6, 0.75 * s);
      for (const ry of [-7, -4, 0, 4, 7]) {
        ctx.beginPath();
        ctx.moveTo(1 * s, 0);
        ctx.quadraticCurveTo(7 * s, ry * 0.55 * s, 13 * s, ry * s);
        ctx.stroke();
      }
      ctx.restore();

      // 2) Ribbed Translucent Dorsal Fin along segments 3..8
      ctx.save();
      const dGrad = ctx.createLinearGradient(
        topPts[5].x,
        topPts[5].y - 8 * s,
        topPts[5].x,
        topPts[5].y + 2 * s
      );
      dGrad.addColorStop(0, "rgba(125, 211, 252, 0.55)");
      dGrad.addColorStop(1, "rgba(14, 71, 110, 0.88)");
      ctx.fillStyle = dGrad;
      ctx.beginPath();
      ctx.moveTo(topPts[3].x, topPts[3].y);
      ctx.quadraticCurveTo(
        topPts[5].x + normals[5].nx * 8.5 * s,
        topPts[5].y + normals[5].ny * 8.5 * s,
        topPts[8].x + normals[8].nx * 4 * s,
        topPts[8].y + normals[8].ny * 4 * s
      );
      ctx.lineTo(topPts[8].x, topPts[8].y);
      ctx.closePath();
      ctx.fill();

      // Dorsal fin rays
      ctx.strokeStyle = "rgba(224, 242, 254, 0.35)";
      ctx.lineWidth = Math.max(0.5, 0.65 * s);
      for (const idx of [4, 5, 6, 7]) {
        ctx.beginPath();
        ctx.moveTo(topPts[idx].x, topPts[idx].y);
        ctx.lineTo(
          topPts[idx].x + normals[idx].nx * 5.2 * s,
          topPts[idx].y + normals[idx].ny * 5.2 * s
        );
        ctx.stroke();
      }
      ctx.restore();

      // 3) Pelvic & Anal Lower Fins
      ctx.save();
      ctx.fillStyle = "rgba(21, 94, 145, 0.72)";
      ctx.beginPath();
      ctx.moveTo(botPts[4].x, botPts[4].y);
      ctx.quadraticCurveTo(
        botPts[5].x - normals[5].nx * 5.5 * s,
        botPts[5].y - normals[5].ny * 5.5 * s,
        botPts[6].x,
        botPts[6].y
      );
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(botPts[7].x, botPts[7].y);
      ctx.quadraticCurveTo(
        botPts[8].x - normals[8].nx * 4.2 * s,
        botPts[8].y - normals[8].ny * 4.2 * s,
        botPts[9].x,
        botPts[9].y
      );
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // 4) Streamlined Realistic Body Silhouette with Clipped Shading & Scales
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(noseX, noseY);
      for (let i = 0; i < topPts.length - 1; i++) {
        const mx = (topPts[i].x + topPts[i + 1].x) / 2;
        const my = (topPts[i].y + topPts[i + 1].y) / 2;
        ctx.quadraticCurveTo(topPts[i].x, topPts[i].y, mx, my);
      }
      ctx.lineTo(tail.x, tail.y);
      for (let i = botPts.length - 1; i > 0; i--) {
        const mx = (botPts[i].x + botPts[i - 1].x) / 2;
        const my = (botPts[i].y + botPts[i - 1].y) / 2;
        ctx.quadraticCurveTo(botPts[i].x, botPts[i].y, mx, my);
      }
      ctx.closePath();

      // Multi-stop vertical iridescent gradient (deep navy back -> cobalt -> silver belly)
      const bodyGrad = ctx.createLinearGradient(
        topPts[4].x,
        topPts[4].y,
        botPts[4].x,
        botPts[4].y
      );
      bodyGrad.addColorStop(0, "#062a47");
      bodyGrad.addColorStop(0.35, "#15659e");
      bodyGrad.addColorStop(0.7, "#38bdf8");
      bodyGrad.addColorStop(0.92, "#dff2fe");
      bodyGrad.addColorStop(1, "#ffffff");
      ctx.fillStyle = bodyGrad;
      ctx.fill();

      ctx.clip();

      // Iridescent lateral line shimmer
      ctx.strokeStyle = "rgba(255, 255, 255, 0.5)";
      ctx.lineWidth = 1.2 * s;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(segs[2].x, segs[2].y - 1.2 * s);
      for (let i = 3; i < 10; i++) {
        ctx.lineTo(segs[i].x, segs[i].y - 0.8 * s);
      }
      ctx.stroke();

      // Fine subtle diamond scales along mid-body
      ctx.strokeStyle = "rgba(224, 242, 254, 0.28)";
      ctx.lineWidth = Math.max(0.5, 0.7 * s);
      for (let i = 3; i <= 8; i++) {
        const pt = segs[i];
        for (const row of [-0.32, 0.15]) {
          ctx.beginPath();
          ctx.arc(
            pt.x + normals[i].nx * PROFILE_H[i] * s * row,
            pt.y + normals[i].ny * PROFILE_H[i] * s * row,
            2.1 * s,
            -0.95,
            0.95
          );
          ctx.stroke();
        }
      }

      // Curved operculum (gill plate)
      ctx.strokeStyle = "rgba(6, 32, 53, 0.45)";
      ctx.lineWidth = 1.15 * s;
      ctx.beginPath();
      ctx.moveTo(
        segs[2].x + normals[2].nx * 3.5 * s,
        segs[2].y + normals[2].ny * 3.5 * s
      );
      ctx.quadraticCurveTo(
        segs[3].x - 1 * s,
        segs[3].y,
        segs[2].x - normals[2].nx * 4.5 * s,
        segs[2].y - normals[2].ny * 4.5 * s
      );
      ctx.stroke();

      ctx.restore(); // end body clip

      // 5) Fluttering Translucent Pectoral Side Fin
      const pec = segs[3];
      const pecFlutter = Math.sin(fish.phase * 1.35) * 0.22;
      ctx.save();
      ctx.translate(pec.x, pec.y + 1.8 * s);
      ctx.rotate(headAngle + 0.35 + pecFlutter);
      ctx.fillStyle = "rgba(125, 211, 252, 0.72)";
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(-5 * s, 4.5 * s, -8.5 * s, 3.2 * s);
      ctx.quadraticCurveTo(-5.5 * s, 0.5 * s, -1 * s, -0.8 * s);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // 6) Realistic 3-Layer Eye (silver iris + dark pupil + bright glint)
      const ex = segs[1].x + Math.cos(headAngle) * 1.6 * s + normals[1].nx * 1.8 * s;
      const ey = segs[1].y + Math.sin(headAngle) * 1.6 * s + normals[1].ny * 1.8 * s;

      ctx.fillStyle = "#e0f2fe";
      ctx.beginPath();
      ctx.arc(ex, ey, 2.3 * s, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#062035";
      ctx.beginPath();
      ctx.arc(ex + 0.25 * s, ey, 1.35 * s, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(ex + 0.7 * s, ey - 0.65 * s, 0.55 * s, 0, Math.PI * 2);
      ctx.fill();
    };

    let lastDraw = 0;
    const FRAME_MS = 28; // ~35fps cap for smooth, low-CPU fish & turtle

    const tick = (now: number) => {
      rafId = 0;
      if (!isVisible || document.hidden) return;
      rafId = requestAnimationFrame(tick);

      if (now - lastDraw < FRAME_MS) return;
      lastDraw = now;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const dt = Math.min(0.05, (now - lastTime) / 1000 || 0.028);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      // Spawn delicate rising bubbles near the swimming fish
      bubbleTimer -= dt;
      if (bubbleTimer <= 0 && school.length > 0) {
        bubbleTimer = 0.28 + Math.random() * 0.25;
        const f = school[Math.floor(Math.random() * school.length)];
        bubbles.push({
          x: f.spine[0].x + (Math.random() - 0.5) * 8,
          y: f.spine[0].y + (Math.random() - 0.5) * 6,
          r: 1.5 + Math.random() * 2.6,
          vy: -(18 + Math.random() * 22),
          vx: (Math.random() - 0.5) * 8,
          life: 0,
          maxLife: 1.6 + Math.random() * 0.9,
        });
      }

      // Draw & update rising bubbles with glossy highlight
      bubbles = bubbles.filter((b) => {
        b.life += dt;
        b.y += b.vy * dt;
        b.x += b.vx * dt + Math.sin(b.life * 5) * 0.15;
        if (b.life >= b.maxLife) return false;

        const alpha = Math.sin((b.life / b.maxLife) * Math.PI) * 0.85;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = "rgba(56, 189, 248, 0.85)";
        ctx.fillStyle = "rgba(224, 242, 254, 0.35)";
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Tiny white specular dot inside bubble
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(b.x - b.r * 0.32, b.y - b.r * 0.32, b.r * 0.28, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        return true;
      });

      // Update & draw each swimming fish in the school (calm, smooth, natural glide)
      for (let fIdx = 0; fIdx < school.length; fIdx++) {
        const fish = school[fIdx];
        const segLen = BASE_SEG_LEN * fish.scale;
        fish.phase += dt * 3.4;
        fish.x += fish.speed * dt;

        // Seamless wrap around from right edge back to left edge
        if (fish.x > width + 80) {
          fish.x = -70;
          for (let i = 0; i < SEG_COUNT; i++) {
            fish.spine[i].x = fish.x - i * segLen;
            fish.spine[i].y = fish.baseY;
          }
        }

        const headY =
          fish.baseY + Math.sin(fish.phase * 0.45 * fish.bobFreq) * fish.bobAmp;
        fish.spine[0].x = fish.x;
        fish.spine[0].y = headY;

        // Gentle organic IK follow-the-leader spine
        for (let i = 1; i < SEG_COUNT; i++) {
          const prev = fish.spine[i - 1];
          const curr = fish.spine[i];
          const dx = curr.x - prev.x;
          const dy = curr.y - prev.y;
          const dist = Math.hypot(dx, dy) || 0.001;
          const wave =
            Math.sin(fish.phase - i * 0.45) *
            (0.06 + (i / SEG_COUNT) * 0.22) *
            fish.scale;
          curr.x = prev.x + (dx / dist) * segLen;
          curr.y = prev.y + (dy / dist) * segLen + wave;
        }

        drawRealisticFish(ctx, fish);
      }

      // Update & draw the single free-roaming Sea Turtle (cruises organically inside bounds, never exits!)
      turtle.phase += dt * 1.85;
      turtle.retargetTimer -= dt;

      const tdx = turtle.targetX - turtle.x;
      const tdy = turtle.targetY - turtle.y;
      const tdist = Math.hypot(tdx, tdy);

      if (tdist < 48 || turtle.retargetTimer <= 0) {
        pickTurtleWaypoint();
      }

      // Smooth organic turning toward waypoint
      const desiredAngle = Math.atan2(
        turtle.targetY - turtle.y,
        turtle.targetX - turtle.x
      );
      const angleDiff = normalizeAngle(desiredAngle - turtle.angle);
      turtle.angle += angleDiff * Math.min(1, dt * 1.25);

      // Realistic flipper propulsion surge: push forward on power stroke, calm glide on recovery
      const propulsion = 20 + Math.max(0, Math.sin(turtle.phase)) * 16;
      turtle.x += Math.cos(turtle.angle) * propulsion * dt;
      turtle.y += Math.sin(turtle.angle) * propulsion * dt;

      // Soft boundary clamp so the turtle never leaves the marquee area
      const marginX = 52;
      const marginY = 38;
      if (turtle.x < marginX) turtle.x = marginX;
      if (turtle.x > width - marginX) turtle.x = width - marginX;
      if (turtle.y < marginY) turtle.y = marginY;
      if (turtle.y > height - marginY) turtle.y = height - marginY;

      turtle.bubbleCooldown -= dt;
      if (turtle.bubbleCooldown <= 0) {
        turtle.bubbleCooldown = 0.5 + Math.random() * 0.4;
        bubbles.push({
          x:
            turtle.x -
            Math.cos(turtle.angle) * 20 +
            (Math.random() - 0.5) * 6,
          y:
            turtle.y -
            Math.sin(turtle.angle) * 20 +
            (Math.random() - 0.5) * 6,
          r: 1.6 + Math.random() * 2.2,
          vy: -(14 + Math.random() * 14),
          vx: (Math.random() - 0.5) * 8,
          life: 0,
          maxLife: 1.8 + Math.random() * 0.8,
        });
      }

      drawSeaTurtle(ctx, turtle.x, turtle.y, turtle.angle, turtle.phase);
    };

    let isVisible = false;
    const startLoop = () => {
      if (!rafId && isVisible && !document.hidden) {
        lastTime = performance.now();
        lastDraw = 0;
        rafId = requestAnimationFrame(tick);
      }
    };
    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0.2 }
    );
    io.observe(parent);

    const onVis = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      stopLoop();
      io.disconnect();
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-40"
    />
  );
}
