"use client";

import { type RefObject, useEffect, useRef } from "react";

interface KoiRipple {
  x: number;
  y: number;
  r: number;
  maxR: number;
  life: number;
  maxLife: number;
}

interface ServicesKoiCanvasProps {
  containerRef: RefObject<HTMLDivElement | null>;
  cardRefs: RefObject<(HTMLDivElement | null)[]>;
  activeIndex: number;
  isDarkCard: boolean;
  calm?: boolean;
}

const SEG_COUNT = 18;
const SEG_LEN = 5.4;
// Larger, gracefully tapered top-down koi silhouette half-widths from nose (0) to tail base (17)
const KOI_WIDTHS = [
  5.2, 11.8, 16.2, 18.0, 17.8, 16.5, 14.8, 13.0, 11.2, 9.4, 7.8, 6.2, 4.8,
  3.6, 2.7, 2.0, 1.4, 0.9,
];

export default function ServicesKoiCanvas({
  containerRef,
  cardRefs,
  activeIndex,
  isDarkCard,
  calm = false,
}: ServicesKoiCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const calmRef = useRef(calm);
  useEffect(() => {
    calmRef.current = calm;
  }, [calm]);
  const activeIndexRef = useRef(activeIndex);
  const isDarkRef = useRef(isDarkCard);

  useEffect(() => {
    activeIndexRef.current = activeIndex;
    isDarkRef.current = isDarkCard;
  }, [activeIndex, isDarkCard]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    let rafId = 0;
    let lastTime = performance.now();
    let width = container.offsetWidth;
    let height = container.offsetHeight;

    const getCardHome = (idx: number) => {
      const card = cardRefs.current?.[idx];
      if (!card) return { cx: width * 0.42, cy: height * 0.55, rx: 64, ry: 46 };
      const cx = card.offsetLeft + card.offsetWidth * 0.69;
      const cy = card.offsetTop + card.offsetHeight * 0.53;
      const rx = Math.min(86, Math.max(40, card.offsetWidth * 0.16));
      const ry = Math.min(64, Math.max(32, card.offsetHeight * 0.19));
      return { cx, cy, rx, ry };
    };

    const initialHome = getCardHome(activeIndexRef.current);

    const koi = {
      x: initialHome.cx,
      y: initialHome.cy,
      angle: -0.4,
      phase: 0,
      orbitT: 0,
      spine: Array.from({ length: SEG_COUNT }, (_, i) => ({
        x: initialHome.cx - i * SEG_LEN,
        y: initialHome.cy,
      })),
    };

    let ripples: KoiRipple[] = [];
    let rippleCooldown = 0;

    const resize = () => {
      if (!container || !canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = container.offsetWidth;
      height = container.offsetHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      const ctx = canvas.getContext("2d");
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    const normalizeAngle = (a: number) => {
      while (a > Math.PI) a -= Math.PI * 2;
      while (a < -Math.PI) a += Math.PI * 2;
      return a;
    };

    const buildBodyPath = (
      ctx: CanvasRenderingContext2D,
      noseX: number,
      noseY: number,
      leftPts: { x: number; y: number }[],
      rightPts: { x: number; y: number }[],
      tail: { x: number; y: number }
    ) => {
      ctx.beginPath();
      ctx.moveTo(noseX, noseY);
      for (let i = 0; i < leftPts.length - 1; i++) {
        const mx = (leftPts[i].x + leftPts[i + 1].x) / 2;
        const my = (leftPts[i].y + leftPts[i + 1].y) / 2;
        ctx.quadraticCurveTo(leftPts[i].x, leftPts[i].y, mx, my);
      }
      ctx.lineTo(tail.x, tail.y);
      for (let i = rightPts.length - 1; i > 0; i--) {
        const mx = (rightPts[i].x + rightPts[i - 1].x) / 2;
        const my = (rightPts[i].y + rightPts[i - 1].y) / 2;
        ctx.quadraticCurveTo(rightPts[i].x, rightPts[i].y, mx, my);
      }
      ctx.closePath();
    };

    const drawKoi = (ctx: CanvasRenderingContext2D) => {
      const segs = koi.spine;
      const darkBg = isDarkRef.current;

      const leftPts: { x: number; y: number }[] = [];
      const rightPts: { x: number; y: number }[] = [];
      const normals: { nx: number; ny: number }[] = [];

      for (let i = 0; i < SEG_COUNT; i++) {
        const prev = segs[Math.max(0, i - 1)];
        const next = segs[Math.min(SEG_COUNT - 1, i + 1)];
        const dx = prev.x - next.x;
        const dy = prev.y - next.y;
        const len = Math.hypot(dx, dy) || 1;
        const nx = -dy / len;
        const ny = dx / len;
        normals.push({ nx, ny });
        const w = KOI_WIDTHS[i];
        leftPts.push({ x: segs[i].x + nx * w, y: segs[i].y + ny * w });
        rightPts.push({ x: segs[i].x - nx * w, y: segs[i].y - ny * w });
      }

      const headAngle = Math.atan2(
        segs[0].y - segs[2].y,
        segs[0].x - segs[2].x
      );
      const noseX = segs[0].x + Math.cos(headAngle) * 7.5;
      const noseY = segs[0].y + Math.sin(headAngle) * 7.5;
      const tail = segs[SEG_COUNT - 1];
      const tailPrev = segs[SEG_COUNT - 4];
      const tailAngle = Math.atan2(tail.y - tailPrev.y, tail.x - tailPrev.x);

      // 1) Soft curved underwater shadow following the entire body (fast, zero blur filter)
      ctx.save();
      ctx.translate(5, 13);
      ctx.globalAlpha = darkBg ? 0.2 : 0.09;
      ctx.fillStyle = "#020e1a";
      buildBodyPath(ctx, noseX, noseY, leftPts, rightPts, tail);
      ctx.fill();
      ctx.restore();

      // 2) Flowing double-layered silky caudal (tail) fin with delicate fin rays
      const tailSwing = Math.sin(koi.phase * 1.05) * 0.24;
      ctx.save();
      ctx.translate(tail.x, tail.y);
      ctx.rotate(tailAngle + tailSwing);

      const tailGrad = ctx.createLinearGradient(0, 0, 38, 0);
      if (darkBg) {
        tailGrad.addColorStop(0, "rgba(56, 189, 248, 0.8)");
        tailGrad.addColorStop(0.55, "rgba(125, 211, 252, 0.42)");
        tailGrad.addColorStop(1, "rgba(224, 242, 254, 0.05)");
      } else {
        tailGrad.addColorStop(0, "rgba(14, 71, 110, 0.72)");
        tailGrad.addColorStop(0.55, "rgba(30, 98, 160, 0.36)");
        tailGrad.addColorStop(1, "rgba(6, 32, 53, 0.05)");
      }
      ctx.fillStyle = tailGrad;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(13, -18, 28, -24, 38, -17);
      ctx.quadraticCurveTo(24, -4, 19, 0);
      ctx.quadraticCurveTo(24, 4, 38, 17);
      ctx.bezierCurveTo(28, 24, 13, 18, 0, 0);
      ctx.closePath();
      ctx.fill();

      // Subtle translucent fin rays inside tail
      ctx.strokeStyle = darkBg
        ? "rgba(224, 242, 254, 0.28)"
        : "rgba(6, 32, 53, 0.2)";
      ctx.lineWidth = 0.8;
      for (const rayY of [-13, -8, -3.5, 3.5, 8, 13]) {
        ctx.beginPath();
        ctx.moveTo(2, 0);
        ctx.quadraticCurveTo(16, rayY * 0.55, 31, rayY);
        ctx.stroke();
      }
      ctx.restore();

      // 3) Paired broad translucent pectoral fins (segment 3) with fine rays
      const shoulder = segs[3];
      const finFlutter = Math.sin(koi.phase * 0.85) * 0.16;
      for (const side of [-1, 1]) {
        ctx.save();
        ctx.translate(shoulder.x, shoulder.y);
        ctx.rotate(headAngle + side * (0.82 + finFlutter));

        const finGrad = ctx.createLinearGradient(0, 0, -22, side * 24);
        if (darkBg) {
          finGrad.addColorStop(0, "rgba(125, 211, 252, 0.7)");
          finGrad.addColorStop(0.7, "rgba(56, 189, 248, 0.28)");
          finGrad.addColorStop(1, "rgba(224, 242, 254, 0.04)");
        } else {
          finGrad.addColorStop(0, "rgba(14, 71, 110, 0.6)");
          finGrad.addColorStop(0.7, "rgba(30, 98, 160, 0.25)");
          finGrad.addColorStop(1, "rgba(6, 32, 53, 0.04)");
        }
        ctx.fillStyle = finGrad;
        ctx.beginPath();
        ctx.moveTo(3, side * 5);
        ctx.bezierCurveTo(-5, side * 24, -20, side * 29, -27, side * 19);
        ctx.quadraticCurveTo(-18, side * 8, -5, side * 2.5);
        ctx.closePath();
        ctx.fill();

        // Pectoral fin rays
        ctx.strokeStyle = darkBg
          ? "rgba(224, 242, 254, 0.25)"
          : "rgba(6, 32, 53, 0.18)";
        ctx.lineWidth = 0.7;
        for (const r of [0.35, 0.58, 0.8]) {
          ctx.beginPath();
          ctx.moveTo(0, side * 5);
          ctx.quadraticCurveTo(
            -10 * r,
            side * 18 * r,
            -23 * r,
            side * 22 * r
          );
          ctx.stroke();
        }
        ctx.restore();
      }

      // 4) Paired smaller pelvic / ventral fins (segment 9)
      const pelvis = segs[9];
      const pelvisAngle = Math.atan2(
        segs[8].y - segs[10].y,
        segs[8].x - segs[10].x
      );
      for (const side of [-1, 1]) {
        ctx.save();
        ctx.translate(pelvis.x, pelvis.y);
        ctx.rotate(pelvisAngle + side * (0.75 + finFlutter * 0.6));
        ctx.fillStyle = darkBg
          ? "rgba(125, 211, 252, 0.36)"
          : "rgba(14, 71, 110, 0.32)";
        ctx.beginPath();
        ctx.moveTo(0, side * 3);
        ctx.bezierCurveTo(-4, side * 12, -11, side * 14, -14, side * 9);
        ctx.quadraticCurveTo(-8, side * 4, -2, side * 2);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      // 5) Delicate Koi barbels (whiskers) near the snout
      ctx.save();
      ctx.strokeStyle = darkBg
        ? "rgba(186, 230, 253, 0.7)"
        : "rgba(14, 71, 110, 0.55)";
      ctx.lineWidth = 1.1;
      ctx.lineCap = "round";
      const whiskerWave = Math.sin(koi.phase * 1.2) * 1.5;
      for (const side of [-1, 1]) {
        const bx = segs[0].x + Math.cos(headAngle) * 3.5 + normals[0].nx * side * 3.5;
        const by = segs[0].y + Math.sin(headAngle) * 3.5 + normals[0].ny * side * 3.5;
        const tipX =
          bx +
          Math.cos(headAngle + side * 0.9) * 8 +
          normals[0].nx * side * (2 + whiskerWave * 0.3);
        const tipY =
          by +
          Math.sin(headAngle + side * 0.9) * 8 +
          normals[0].ny * side * (2 + whiskerWave * 0.3);
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.quadraticCurveTo(
          (bx + tipX) / 2 + Math.cos(headAngle) * 2,
          (by + tipY) / 2 + Math.sin(headAngle) * 2,
          tipX,
          tipY
        );
        ctx.stroke();
      }
      ctx.restore();

      // 6) Smooth Organic Body Silhouette + Clipped Koi Markings & Scales
      ctx.save();
      buildBodyPath(ctx, noseX, noseY, leftPts, rightPts, tail);

      const bodyGrad = ctx.createLinearGradient(
        noseX,
        noseY,
        tail.x,
        tail.y
      );
      if (darkBg) {
        bodyGrad.addColorStop(0, "#f0f9ff");
        bodyGrad.addColorStop(0.24, "#bae6fd");
        bodyGrad.addColorStop(0.62, "#38bdf8");
        bodyGrad.addColorStop(1, "#0369a1");
      } else {
        bodyGrad.addColorStop(0, "#062035");
        bodyGrad.addColorStop(0.32, "#0e476e");
        bodyGrad.addColorStop(0.7, "#1e62a0");
        bodyGrad.addColorStop(1, "#38bdf8");
      }
      ctx.fillStyle = bodyGrad;
      ctx.fill();

      // Clip interior details strictly inside the koi body
      ctx.clip();

      // Organic koi calico / sapphire patches
      const patches = [
        { seg: 3, off: 4, rx: 10, ry: 7.5, color: darkBg ? "rgba(2, 132, 199, 0.52)" : "rgba(137, 194, 230, 0.45)" },
        { seg: 6, off: -5, rx: 12, ry: 8.5, color: darkBg ? "rgba(7, 89, 133, 0.55)" : "rgba(224, 242, 254, 0.35)" },
        { seg: 10, off: 3, rx: 9, ry: 6, color: darkBg ? "rgba(224, 242, 254, 0.5)" : "rgba(6, 32, 53, 0.42)" },
      ];
      for (const p of patches) {
        const s = segs[p.seg];
        const n = normals[p.seg];
        const segAngle = Math.atan2(
          segs[p.seg - 1].y - segs[p.seg + 1].y,
          segs[p.seg - 1].x - segs[p.seg + 1].x
        );
        ctx.save();
        ctx.translate(s.x + n.nx * p.off, s.y + n.ny * p.off);
        ctx.rotate(segAngle);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.ellipse(0, 0, p.rx, p.ry, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Subtle overlapping scale shimmer arcs along torso (segments 4..12)
      ctx.strokeStyle = darkBg
        ? "rgba(255, 255, 255, 0.18)"
        : "rgba(224, 242, 254, 0.16)";
      ctx.lineWidth = 0.85;
      for (let i = 4; i <= 12; i += 2) {
        const s = segs[i];
        const n = normals[i];
        const w = KOI_WIDTHS[i] * 0.55;
        const segAngle = Math.atan2(
          segs[i - 1].y - segs[i + 1].y,
          segs[i - 1].x - segs[i + 1].x
        );
        for (const offset of [-0.5, 0, 0.5]) {
          ctx.save();
          ctx.translate(s.x + n.nx * w * offset, s.y + n.ny * w * offset);
          ctx.rotate(segAngle);
          ctx.beginPath();
          ctx.arc(-1, 0, 3.2, -0.9, 0.9);
          ctx.stroke();
          ctx.restore();
        }
      }

      // Curved gill plates (opercula) behind the head
      ctx.strokeStyle = darkBg
        ? "rgba(6, 32, 53, 0.28)"
        : "rgba(186, 230, 253, 0.35)";
      ctx.lineWidth = 1.3;
      for (const side of [-1, 1]) {
        const gStart = segs[2];
        const gEnd = segs[3];
        ctx.beginPath();
        ctx.moveTo(
          gStart.x + normals[2].nx * side * 9,
          gStart.y + normals[2].ny * side * 9
        );
        ctx.quadraticCurveTo(
          gStart.x + normals[2].nx * side * 14,
          gStart.y + normals[2].ny * side * 14,
          gEnd.x + normals[3].nx * side * 15,
          gEnd.y + normals[3].ny * side * 15
        );
        ctx.stroke();
      }

      ctx.restore(); // end body clip

      // 7) Flowing translucent Dorsal Fin Ribbon rippling along the spine
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(segs[4].x, segs[4].y);
      for (let i = 5; i <= 12; i++) {
        const ribbonOffset = Math.sin(koi.phase * 1.15 - i * 0.55) * 4.2;
        ctx.lineTo(
          segs[i].x + normals[i].nx * ribbonOffset,
          segs[i].y + normals[i].ny * ribbonOffset
        );
      }
      ctx.strokeStyle = darkBg
        ? "rgba(224, 242, 254, 0.62)"
        : "rgba(137, 194, 230, 0.65)";
      ctx.lineWidth = 3.2;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.stroke();

      ctx.strokeStyle = darkBg
        ? "rgba(14, 165, 233, 0.45)"
        : "rgba(6, 32, 53, 0.4)";
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.restore();

      // 8) Detailed Paired Top-Down Koi Eyes with iris + glint
      const eyeSeg = segs[1];
      const perpX = -Math.sin(headAngle);
      const perpY = Math.cos(headAngle);
      for (const side of [-1, 1]) {
        const ex = eyeSeg.x + perpX * side * 8.2;
        const ey = eyeSeg.y + perpY * side * 8.2;

        ctx.fillStyle = darkBg ? "rgba(186, 230, 253, 0.85)" : "rgba(255, 255, 255, 0.85)";
        ctx.beginPath();
        ctx.arc(ex, ey, 2.7, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#062035";
        ctx.beginPath();
        ctx.arc(ex, ey, 1.8, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(ex + 0.6, ey - 0.6, 0.65, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    let lastDraw = 0;
    const FRAME_MS = 28; // ~35fps cap for smooth, low-CPU koi swimming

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

      const home = getCardHome(activeIndexRef.current);
      let dist = 0;
      if (calmRef.current) {
        // Straight continuous glide left -> right (ZERO U-turns, ZERO curling into a ball!)
        const laneW = container.clientWidth || 520;
        koi.phase += dt * 5.0;
        koi.angle = Math.cos(koi.phase * 0.14) * 0.08;
        koi.x += 58 * dt;
        koi.y = home.cy + Math.sin(koi.phase * 0.14) * 10;
        if (koi.x > laneW + 130) {
          koi.x = -120;
          for (let i = 0; i < SEG_COUNT; i++) {
            koi.spine[i].x = koi.x - i * SEG_LEN;
            koi.spine[i].y = koi.y;
          }
        }
      } else {
        koi.orbitT += dt * 0.68;
        const targetX = home.cx + Math.cos(koi.orbitT) * home.rx;
        const targetY = home.cy + Math.sin(koi.orbitT * 2) * home.ry * 0.65;

        const dx = targetX - koi.x;
        const dy = targetY - koi.y;
        dist = Math.hypot(dx, dy);

        const desiredAngle = Math.atan2(dy, dx);
        const angleDiff = normalizeAngle(desiredAngle - koi.angle);
        const turnSpeed = dist > 95 ? 5.2 : 2.5;
        koi.angle += angleDiff * Math.min(1, dt * turnSpeed);

        const speed = dist > 110 ? Math.min(350, 125 + dist * 1.15) : 68;
        koi.phase += dt * (dist > 110 ? 13.5 : 6.0);

        koi.x += Math.cos(koi.angle) * speed * dt;
        koi.y += Math.sin(koi.angle) * speed * dt;
      }

      // 18-segment follow-the-leader IK spine with smooth S-curve swimming undulation
      koi.spine[0].x = koi.x;
      koi.spine[0].y = koi.y;
      for (let i = 1; i < SEG_COUNT; i++) {
        const prev = koi.spine[i - 1];
        const curr = koi.spine[i];
        const sdx = curr.x - prev.x;
        const sdy = curr.y - prev.y;
        const sdist = Math.hypot(sdx, sdy) || 0.001;
        const nx = -sdy / sdist;
        const ny = sdx / sdist;
        const wave =
          Math.sin(koi.phase - i * 0.42) * (0.3 + (i / SEG_COUNT) * 1.0);
        curr.x = prev.x + (sdx / sdist) * SEG_LEN + nx * wave * 0.48;
        curr.y = prev.y + (sdy / sdist) * SEG_LEN + ny * wave * 0.48;
      }

      // Soft water trail ripples
      rippleCooldown -= dt;
      if (rippleCooldown <= 0) {
        rippleCooldown = dist > 110 ? 0.14 : 0.42;
        ripples.push({
          x: koi.spine[4].x,
          y: koi.spine[4].y,
          r: 8,
          maxR: dist > 110 ? 40 : 28,
          life: 0,
          maxLife: 1.1,
        });
      }

      ripples = ripples.filter((r) => {
        r.life += dt;
        const p = r.life / r.maxLife;
        r.r = 8 + (r.maxR - 8) * p;
        return r.life < r.maxLife;
      });

      ctx.clearRect(0, 0, width, height);

      for (const r of ripples) {
        const alpha =
          (1 - r.life / r.maxLife) * (isDarkRef.current ? 0.24 : 0.18);
        ctx.strokeStyle = isDarkRef.current
          ? `rgba(125, 211, 252, ${alpha})`
          : `rgba(14, 71, 110, ${alpha})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.r, 0, Math.PI * 2);
        ctx.stroke();
      }

      drawKoi(ctx);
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
    io.observe(container);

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
  }, [containerRef, cardRefs]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none hidden lg:block absolute inset-0 z-20"
    />
  );
}
