"use client";

import { useEffect, useRef } from "react";

interface PilotFish {
  offsetX: number;
  offsetY: number;
  scale: number;
  phaseOffset: number;
}

interface Bubble {
  x: number;
  y: number;
  r: number;
  vy: number;
  life: number;
  maxLife: number;
}

export default function FooterSharkCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;

    let width = parent.offsetWidth || 1280;
    let height = parent.offsetHeight || 260;
    let rafId = 0;
    let lastTime = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = parent.offsetWidth || 1280;
      height = parent.offsetHeight || 260;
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

    // 16-segment IK spine for a realistic side-view Reef / Great White Shark
    const SEGS = 16;
    const SEG_LEN = 12.5;
    // Upper dorsal contour (distance above spine) & lower ventral contour (distance below spine)
    const TOP_W = [
      3.5, 9.5, 14.5, 18.2, 20.4, 21.2, 20.6, 18.6, 15.8, 12.8, 10.0, 7.6, 5.6,
      4.2, 3.3, 2.6,
    ];
    const BOT_W = [
      3.0, 7.0, 11.2, 14.5, 16.5, 17.2, 16.4, 14.4, 11.8, 9.2, 7.0, 5.2, 3.8,
      2.9, 2.3, 1.9,
    ];

    const shark = {
      x: width * 0.36,
      y: height * 0.44,
      baseY: height * 0.44,
      speed: 38,
      phase: 0,
      spine: Array.from({ length: SEGS }, (_, i) => ({
        x: width * 0.36 - i * SEG_LEN,
        y: height * 0.44,
      })),
    };

    const pilotFish: PilotFish[] = [
      { offsetX: -145, offsetY: 28, scale: 0.72, phaseOffset: 0.4 },
      { offsetX: -92, offsetY: 42, scale: 0.88, phaseOffset: 2.1 },
      { offsetX: 34, offsetY: -36, scale: 0.64, phaseOffset: 4.0 },
    ];

    let bubbles: Bubble[] = [];
    let bubbleTimer = 0.25;

    const drawPilotFish = (
      ctx: CanvasRenderingContext2D,
      px: number,
      py: number,
      scale: number,
      phase: number
    ) => {
      const wag = Math.sin(phase * 3.8) * 3.2;
      ctx.save();
      ctx.translate(px, py);
      ctx.scale(scale, scale);

      // Tail fin
      ctx.fillStyle = "#3b8fc7";
      ctx.beginPath();
      ctx.moveTo(-14, 0);
      ctx.lineTo(-24, -7 + wag * 0.6);
      ctx.lineTo(-19, wag * 0.3);
      ctx.lineTo(-24, 7 + wag * 0.6);
      ctx.closePath();
      ctx.fill();

      // Body
      const grad = ctx.createLinearGradient(0, -7, 0, 7);
      grad.addColorStop(0, "#3b8fc7");
      grad.addColorStop(0.55, "#7dd3fc");
      grad.addColorStop(1, "#e0f2fe");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(16, 0);
      ctx.bezierCurveTo(8, -7, -6, -6, -15, 0);
      ctx.bezierCurveTo(-6, 6, 8, 7, 16, 0);
      ctx.closePath();
      ctx.fill();

      // Subtle pilot-fish vertical bands
      ctx.strokeStyle = "rgba(6, 32, 53, 0.32)";
      ctx.lineWidth = 1.6;
      for (const bx of [-4, 1, 6]) {
        ctx.beginPath();
        ctx.moveTo(bx, -4.5);
        ctx.lineTo(bx - 1, 4.5);
        ctx.stroke();
      }

      // Eye
      ctx.fillStyle = "#041524";
      ctx.beginPath();
      ctx.arc(10.5, -1.2, 1.35, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(11, -1.6, 0.45, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    const drawRealisticShark = (ctx: CanvasRenderingContext2D) => {
      const segs = shark.spine;
      const topPts: { x: number; y: number }[] = [];
      const botPts: { x: number; y: number }[] = [];
      const midPts: { x: number; y: number }[] = [];

      for (let i = 0; i < SEGS; i++) {
        const prev = segs[Math.max(0, i - 1)];
        const next = segs[Math.min(SEGS - 1, i + 1)];
        const dx = prev.x - next.x;
        const dy = prev.y - next.y;
        const len = Math.hypot(dx, dy) || 1;
        // Normal pointing upward (negative Y when swimming right)
        const nx = dy / len;
        const ny = -dx / len;

        topPts.push({ x: segs[i].x + nx * TOP_W[i], y: segs[i].y + ny * TOP_W[i] });
        botPts.push({ x: segs[i].x - nx * BOT_W[i], y: segs[i].y - ny * BOT_W[i] });
        // Counter-shading lateral division line
        midPts.push({
          x: segs[i].x - nx * (BOT_W[i] * 0.14),
          y: segs[i].y - ny * (BOT_W[i] * 0.14),
        });
      }

      const headAngle = Math.atan2(segs[0].y - segs[2].y, segs[0].x - segs[2].x);
      const tail = segs[SEGS - 1];
      const preTail = segs[SEGS - 3];
      const tailAngle = Math.atan2(tail.y - preTail.y, tail.x - preTail.x);

      ctx.save();

      // 1) Far Pectoral Fin (behind body for 3D depth)
      ctx.save();
      ctx.translate(segs[4].x + 2, segs[4].y + BOT_W[4] * 0.65);
      ctx.rotate(headAngle + 0.18 + Math.sin(shark.phase * 0.9) * 0.04);
      ctx.fillStyle = "#165078";
      ctx.beginPath();
      ctx.moveTo(8, -2);
      ctx.bezierCurveTo(-4, 18, -16, 29, -28, 30);
      ctx.bezierCurveTo(-18, 17, -11, 7, -10, -2);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // 2) Iconic Swept-Back First Dorsal Fin (segments 5 -> 8)
      const dStart = topPts[5];
      const dMid = topPts[6];
      const dEnd = topPts[8];
      const dorsalGrad = ctx.createLinearGradient(
        dMid.x,
        dMid.y - 38,
        dMid.x,
        dMid.y + 4
      );
      dorsalGrad.addColorStop(0, "#1c679c");
      dorsalGrad.addColorStop(0.55, "#2b83bc");
      dorsalGrad.addColorStop(1, "#4aa4da");
      ctx.fillStyle = dorsalGrad;
      ctx.beginPath();
      ctx.moveTo(dStart.x + 8, dStart.y + 3);
      ctx.bezierCurveTo(
        dStart.x - 2,
        dStart.y - 20,
        dMid.x - 16,
        dMid.y - 38,
        dEnd.x - 8,
        dEnd.y - 34
      );
      ctx.bezierCurveTo(
        dEnd.x - 6,
        dEnd.y - 18,
        dEnd.x - 2,
        dEnd.y - 8,
        dEnd.x - 2,
        dEnd.y + 3
      );
      ctx.closePath();
      ctx.fill();

      // Subtle dorsal leading-edge highlight
      ctx.strokeStyle = "rgba(186, 230, 253, 0.45)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(dStart.x + 6, dStart.y + 1);
      ctx.quadraticCurveTo(
        dMid.x - 8,
        dMid.y - 24,
        dEnd.x - 8,
        dEnd.y - 33
      );
      ctx.stroke();

      // 3) Small Second Dorsal Fin (segments 12 -> 13) & Pelvic / Anal Fins
      ctx.fillStyle = "#2b83bc";
      ctx.beginPath();
      ctx.moveTo(topPts[11].x + 2, topPts[11].y + 2);
      ctx.quadraticCurveTo(topPts[12].x - 6, topPts[12].y - 11, topPts[13].x - 4, topPts[13].y - 8);
      ctx.lineTo(topPts[13].x, topPts[13].y + 2);
      ctx.closePath();
      ctx.fill();

      // Pelvic fin
      ctx.fillStyle = "#7cc8f2";
      ctx.beginPath();
      ctx.moveTo(botPts[9].x + 4, botPts[9].y - 2);
      ctx.quadraticCurveTo(botPts[10].x - 4, botPts[10].y + 12, botPts[11].x - 7, botPts[11].y + 10);
      ctx.lineTo(botPts[11].x, botPts[11].y - 2);
      ctx.closePath();
      ctx.fill();

      // Small anal fin
      ctx.fillStyle = "#5cb4e6";
      ctx.beginPath();
      ctx.moveTo(botPts[12].x + 2, botPts[12].y - 1);
      ctx.quadraticCurveTo(botPts[13].x - 3, botPts[13].y + 8, botPts[14].x - 4, botPts[14].y + 6);
      ctx.lineTo(botPts[14].x, botPts[14].y - 1);
      ctx.closePath();
      ctx.fill();

      // 4) Asymmetrical Heterocercal Shark Caudal (Tail) Fin with subterminal notch
      const tailSwing = Math.sin(shark.phase * 1.45) * 0.16;
      ctx.save();
      ctx.translate(tail.x, tail.y);
      ctx.rotate(tailAngle + tailSwing);

      const tailGrad = ctx.createLinearGradient(0, -40, 26, 28);
      tailGrad.addColorStop(0, "#1d6ba1");
      tailGrad.addColorStop(0.55, "#429fd6");
      tailGrad.addColorStop(1, "#bae6fd");
      ctx.fillStyle = tailGrad;

      ctx.beginPath();
      ctx.moveTo(0, -3);
      // Tall swept upper caudal lobe
      ctx.bezierCurveTo(10, -18, 22, -38, 42, -46);
      // Subterminal notch on trailing edge
      ctx.bezierCurveTo(32, -32, 26, -18, 21, -8);
      ctx.lineTo(15, 0);
      // Shorter strong lower caudal lobe
      ctx.lineTo(20, 8);
      ctx.bezierCurveTo(24, 18, 28, 28, 32, 34);
      ctx.bezierCurveTo(16, 26, 8, 14, 0, 3);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = "rgba(224, 242, 254, 0.35)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(3, -2);
      ctx.quadraticCurveTo(18, -22, 39, -43);
      ctx.stroke();
      ctx.restore();

      // 5) Streamlined Shark Body with Realistic Counter-Shading (clipped)
      const noseX = segs[0].x + Math.cos(headAngle) * 24;
      const noseY = segs[0].y + Math.sin(headAngle) * 24;

      const buildBodyPath = () => {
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
        // Taper cleanly back to pointed snout tip
        ctx.quadraticCurveTo(botPts[0].x + 8, botPts[0].y + 1, noseX, noseY);
        ctx.closePath();
      };

      ctx.save();
      buildBodyPath();
      // Upper slate-ocean blue back gradient
      const backGrad = ctx.createLinearGradient(
        segs[4].x,
        segs[4].y - 24,
        segs[4].x,
        segs[4].y + 20
      );
      backGrad.addColorStop(0, "#1c6da3");
      backGrad.addColorStop(0.45, "#49a8de");
      backGrad.addColorStop(0.75, "#7dd3fc");
      backGrad.addColorStop(1, "#e0f2fe");
      ctx.fillStyle = backGrad;
      ctx.fill();

      ctx.clip();

      // Crisp pale silvery-white ventral counter-shading belly
      ctx.fillStyle = "#e6f5fe";
      ctx.beginPath();
      ctx.moveTo(noseX - 6, noseY + 2);
      for (let i = 0; i < midPts.length; i++) {
        ctx.lineTo(midPts[i].x, midPts[i].y + 1);
      }
      ctx.lineTo(tail.x, tail.y + 4);
      for (let i = botPts.length - 1; i >= 0; i--) {
        ctx.lineTo(botPts[i].x, botPts[i].y + 4);
      }
      ctx.closePath();
      ctx.fill();

      // Sunlit ocean dorsal rim highlight along upper back
      ctx.strokeStyle = "rgba(224, 242, 254, 0.52)";
      ctx.lineWidth = 2.2;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(segs[1].x, topPts[1].y + 2.5);
      for (let i = 2; i < 11; i++) {
        ctx.lineTo(segs[i].x, topPts[i].y + 2.5);
      }
      ctx.stroke();

      // 5 Distinct Shark Gill Slits (curved vertical vents behind jaw)
      ctx.strokeStyle = "rgba(4, 22, 38, 0.58)";
      ctx.lineWidth = 1.35;
      ctx.lineCap = "round";
      for (let g = 0; g < 5; g++) {
        const gx = segs[3].x + 12 - g * 4.4;
        const gy = segs[3].y + 1.5;
        ctx.beginPath();
        ctx.moveTo(gx, gy - 6.5 + g * 0.25);
        ctx.quadraticCurveTo(gx - 1.6, gy, gx - 0.3, gy + 7 - g * 0.3);
        ctx.stroke();
      }

      // Subtle Sleek Underslung Shark Jaw Line
      ctx.strokeStyle = "rgba(4, 22, 38, 0.55)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(segs[0].x + 9, segs[0].y + 4.5);
      ctx.quadraticCurveTo(segs[1].x + 4, segs[1].y + 7.5, segs[2].x - 2, segs[2].y + 6.5);
      ctx.stroke();

      // Tiny nostril near snout tip
      ctx.fillStyle = "rgba(4, 22, 38, 0.6)";
      ctx.beginPath();
      ctx.ellipse(segs[0].x + 12, segs[0].y + 1.2, 1.5, 0.8, headAngle, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore(); // end body clip

      // 6) Sharp Expressive Shark Eye
      const eyeX = segs[1].x + 4;
      const eyeY = segs[1].y - 2.4;
      ctx.fillStyle = "#041524";
      ctx.beginPath();
      ctx.arc(eyeX, eyeY, 2.7, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "rgba(224, 242, 254, 0.45)";
      ctx.lineWidth = 0.7;
      ctx.stroke();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(eyeX + 0.85, eyeY - 0.85, 0.85, 0, Math.PI * 2);
      ctx.fill();

      // 7) Near Sweeping Pectoral Fin (foreground, overlaps belly)
      ctx.save();
      ctx.translate(segs[4].x + 5, segs[4].y + BOT_W[4] * 0.45);
      ctx.rotate(headAngle + 0.08 + Math.sin(shark.phase * 0.9) * 0.05);

      const pecGrad = ctx.createLinearGradient(6, -2, -34, 38);
      pecGrad.addColorStop(0, "#3b98d1");
      pecGrad.addColorStop(0.55, "#1f6fa6");
      pecGrad.addColorStop(1, "#0b3d63");
      ctx.fillStyle = pecGrad;

      ctx.beginPath();
      ctx.moveTo(10, -2);
      ctx.bezierCurveTo(-4, 20, -20, 35, -38, 38);
      ctx.bezierCurveTo(-26, 22, -16, 10, -14, -2);
      ctx.closePath();
      ctx.fill();

      // Crisp pale leading-edge rim on pectoral fin
      ctx.strokeStyle = "rgba(186, 230, 253, 0.5)";
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(9, -1);
      ctx.quadraticCurveTo(-8, 22, -35, 36);
      ctx.stroke();
      ctx.restore();

      ctx.restore();
    };

    let isVisible = false;
    let lastDraw = 0;
    const FRAME_MS = 33; // ~30fps for smooth gliding shark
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

    const tick = (now: number) => {
      rafId = 0;
      if (!isVisible || document.hidden) return;
      rafId = requestAnimationFrame(tick);

      if (now - lastDraw < FRAME_MS) return;
      lastDraw = now;

      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const dt = Math.min(0.05, (now - lastTime) / 1000 || 0.016);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      // Smooth forward shark glide across the entire "Jeremiah" wordmark
      shark.phase += dt * 2.2;
      shark.x += shark.speed * dt;
      shark.baseY = height * 0.44;

      if (shark.x > width + SEGS * SEG_LEN + 110) {
        shark.x = -110;
        for (let i = 0; i < SEGS; i++) {
          shark.spine[i].x = shark.x - i * SEG_LEN;
          shark.spine[i].y = shark.baseY;
        }
      }

      const headY = shark.baseY + Math.sin(shark.phase * 0.55) * 10;
      shark.spine[0].x = shark.x;
      shark.spine[0].y = headY;

      for (let i = 1; i < SEGS; i++) {
        const prev = shark.spine[i - 1];
        const curr = shark.spine[i];
        const dx = curr.x - prev.x;
        const dy = curr.y - prev.y;
        const d = Math.hypot(dx, dy) || 0.001;
        const wave = Math.sin(shark.phase - i * 0.36) * (0.2 + (i / SEGS) * 2.1);
        curr.x = prev.x + (dx / d) * SEG_LEN;
        curr.y = prev.y + (dy / d) * SEG_LEN + wave * 0.42;
      }

      // Subtle trailing bubbles behind shark gills & tail
      bubbleTimer -= dt;
      if (bubbleTimer <= 0) {
        bubbleTimer = 0.38 + Math.random() * 0.45;
        const tailPt = shark.spine[SEGS - 1];
        bubbles.push({
          x: tailPt.x - 10 + (Math.random() - 0.5) * 14,
          y: tailPt.y + (Math.random() - 0.5) * 12,
          r: 1.4 + Math.random() * 2.2,
          vy: -(16 + Math.random() * 14),
          life: 0,
          maxLife: 1.9 + Math.random() * 0.9,
        });
      }

      bubbles = bubbles.filter((b) => {
        b.life += dt;
        b.y += b.vy * dt;
        b.x += Math.sin(b.life * 4.5) * 0.16;
        if (b.life >= b.maxLife) return false;

        const alpha = Math.sin((b.life / b.maxLife) * Math.PI) * 0.55;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = "rgba(186, 230, 253, 0.72)";
        ctx.fillStyle = "rgba(125, 211, 252, 0.14)";
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
        return true;
      });

      // Draw pilot fish schooling faithfully alongside the shark
      for (const pf of pilotFish) {
        const px = shark.x + pf.offsetX + Math.sin(shark.phase * 0.7 + pf.phaseOffset) * 7;
        const py = headY + pf.offsetY + Math.cos(shark.phase * 0.9 + pf.phaseOffset) * 4;
        drawPilotFish(ctx, px, py, pf.scale, shark.phase + pf.phaseOffset);
      }

      // Draw the detailed Great White / Reef Shark
      drawRealisticShark(ctx);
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
      className="pointer-events-none absolute inset-0 z-30"
    />
  );
}
