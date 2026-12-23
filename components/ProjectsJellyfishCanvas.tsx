"use client";

import { useEffect, useRef } from "react";

interface Jellyfish {
  xFrac: number;
  y: number;
  scale: number;
  phase: number;
  pulseSpeed: number;
  driftSpeed: number;
  tilt: number;
  opacity: number;
}

export default function ProjectsJellyfishCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;

    let width = parent.offsetWidth || 1200;
    let height = parent.offsetHeight || 620;
    let rafId = 0;
    let lastTime = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      width = parent.offsetWidth || 1200;
      height = parent.offsetHeight || 620;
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

    // 4 serene translucent Moon Jellyfish (reduced from 8 for smooth performance)
    const jellies: Jellyfish[] = [
      {
        xFrac: 0.07,
        y: height * 0.56,
        scale: 1.12,
        phase: 0.2,
        pulseSpeed: 1.4,
        driftSpeed: 10,
        tilt: 0.14,
        opacity: 0.62,
      },
      {
        xFrac: 0.15,
        y: height * 0.2,
        scale: 0.68,
        phase: 2.8,
        pulseSpeed: 1.65,
        driftSpeed: 11.5,
        tilt: 0.08,
        opacity: 0.48,
      },
      {
        xFrac: 0.92,
        y: height * 0.3,
        scale: 1.04,
        phase: 1.9,
        pulseSpeed: 1.38,
        driftSpeed: 9.5,
        tilt: -0.14,
        opacity: 0.6,
      },
      {
        xFrac: 0.85,
        y: height * 0.76,
        scale: 0.74,
        phase: 4.1,
        pulseSpeed: 1.6,
        driftSpeed: 11,
        tilt: -0.1,
        opacity: 0.5,
      },
    ];

    const drawJellyfish = (
      ctx: CanvasRenderingContext2D,
      j: Jellyfish,
      x: number
    ) => {
      const s = j.scale;
      const pulse = Math.sin(j.phase);
      const bellW = (30 + pulse * 4.8) * s;
      const bellH = (24 - pulse * 3.0) * s;

      ctx.save();
      ctx.globalAlpha = j.opacity;
      ctx.translate(x, j.y);
      ctx.rotate(j.tilt + Math.sin(j.phase * 0.5) * 0.06);

      // 1) 8 Gossamer Hair-Thin Trailing Tentacles with fading gradient alpha
      const tentacleOffsets = [
        -0.82, -0.62, -0.4, -0.16, 0.16, 0.4, 0.62, 0.82,
      ];
      for (let t = 0; t < tentacleOffsets.length; t++) {
        const startX = tentacleOffsets[t] * bellW * 0.9;
        const tLen = (58 + (t % 3) * 18) * s;
        const tGrad = ctx.createLinearGradient(0, 2 * s, 0, 2 * s + tLen);
        tGrad.addColorStop(0, "rgba(14, 71, 110, 0.52)");
        tGrad.addColorStop(0.65, "rgba(30, 98, 160, 0.28)");
        tGrad.addColorStop(1, "rgba(56, 189, 248, 0)");

        ctx.beginPath();
        ctx.moveTo(startX, 2 * s);
        for (let step = 1; step <= 12; step++) {
          const frac = step / 12;
          const sway =
            Math.sin(j.phase * 1.15 - frac * 4.2 + t * 0.85) *
            (4.5 + frac * 10) *
            s;
          ctx.lineTo(startX + sway, 2 * s + frac * tLen);
        }
        ctx.strokeStyle = tGrad;
        ctx.lineWidth = Math.max(0.65, 0.9 * s);
        ctx.lineCap = "round";
        ctx.stroke();
      }

      // 2) 4 Ruffled Translucent Oral Arms (frilled ribbons trailing from center)
      for (const armIdx of [-1.2, -0.4, 0.4, 1.2]) {
        const ax = armIdx * 4.2 * s;
        const armLen = (Math.abs(armIdx) < 0.8 ? 52 : 40) * s;
        const armGrad = ctx.createLinearGradient(0, 1 * s, 0, armLen);
        armGrad.addColorStop(0, "rgba(56, 189, 248, 0.65)");
        armGrad.addColorStop(0.6, "rgba(125, 211, 252, 0.42)");
        armGrad.addColorStop(1, "rgba(224, 242, 254, 0)");

        // Outer soft frill stroke
        ctx.beginPath();
        ctx.moveTo(ax, 1 * s);
        for (let step = 1; step <= 10; step++) {
          const frac = step / 10;
          const wave =
            Math.sin(j.phase * 1.05 - frac * 3.8 + armIdx * 1.3) *
            (3.5 + frac * 6.5) *
            s;
          ctx.lineTo(ax + wave, 1 * s + frac * armLen);
        }
        ctx.strokeStyle = armGrad;
        ctx.lineWidth = (Math.abs(armIdx) < 0.8 ? 4.4 : 3.2) * s;
        ctx.lineCap = "round";
        ctx.stroke();

        // Crisp luminous inner spine of the oral arm
        ctx.strokeStyle = "rgba(255, 255, 255, 0.55)";
        ctx.lineWidth = 1.1 * s;
        ctx.stroke();
      }

      // 3) Inner Subumbrella Cavity Shadow (adds real 3D glass depth)
      ctx.fillStyle = "rgba(14, 71, 110, 0.22)";
      ctx.beginPath();
      ctx.ellipse(0, 2 * s, bellW * 0.88, 5.2 * s, 0, 0, Math.PI * 2);
      ctx.fill();

      // 4) Translucent Domed Bell (Umbrella)
      const bellGrad = ctx.createRadialGradient(
        -bellW * 0.22,
        -bellH * 0.58,
        2 * s,
        0,
        -bellH * 0.18,
        bellW * 1.18
      );
      bellGrad.addColorStop(0, "rgba(255, 255, 255, 0.92)");
      bellGrad.addColorStop(0.32, "rgba(186, 230, 253, 0.78)");
      bellGrad.addColorStop(0.68, "rgba(56, 189, 248, 0.55)");
      bellGrad.addColorStop(1, "rgba(14, 71, 110, 0.72)");

      ctx.fillStyle = bellGrad;
      ctx.beginPath();
      ctx.moveTo(-bellW, 2 * s);
      ctx.bezierCurveTo(
        -bellW * 1.06,
        -bellH * 1.12,
        bellW * 1.06,
        -bellH * 1.12,
        bellW,
        2 * s
      );
      const scallops = 6;
      const stepW = (bellW * 2) / scallops;
      for (let i = scallops; i > 0; i--) {
        const x1 = -bellW + i * stepW;
        const x0 = x1 - stepW;
        const xm = (x0 + x1) / 2;
        ctx.quadraticCurveTo(xm, (5.8 - pulse * 1.6) * s, x0, 2 * s);
      }
      ctx.closePath();
      ctx.fill();

      // Luminous rim outline
      ctx.strokeStyle = "rgba(255, 255, 255, 0.82)";
      ctx.lineWidth = 1.15 * s;
      ctx.stroke();

      // 5) Signature Moon Jellyfish Internal Horseshoe Gonads (4 soft glowing rings)
      ctx.strokeStyle = "rgba(255, 255, 255, 0.68)";
      ctx.lineWidth = 1.45 * s;
      for (const gx of [-0.34, -0.11, 0.11, 0.34]) {
        ctx.beginPath();
        ctx.arc(
          gx * bellW,
          -bellH * 0.36,
          3.4 * s,
          Math.PI * 0.15,
          Math.PI * 1.15
        );
        ctx.stroke();
      }

      // 6) Fine Radial Canals + Delicate Marginal Rim Speckles
      ctx.strokeStyle = "rgba(255, 255, 255, 0.38)";
      ctx.lineWidth = 0.8 * s;
      for (const rib of [-0.68, -0.4, -0.15, 0.15, 0.4, 0.68]) {
        ctx.beginPath();
        ctx.moveTo(0, -bellH * 0.82);
        ctx.quadraticCurveTo(
          rib * bellW * 0.72,
          -bellH * 0.35,
          rib * bellW * 0.92,
          1.5 * s
        );
        ctx.stroke();
      }

      // Delicate glowing dots along the scalloped bell rim
      ctx.fillStyle = "rgba(255, 255, 255, 0.75)";
      for (let i = 1; i < scallops; i++) {
        const dx = -bellW + i * stepW;
        ctx.beginPath();
        ctx.arc(dx, 2.2 * s, 1.15 * s, 0, Math.PI * 2);
        ctx.fill();
      }

      // Glossy top glass specular crescent
      ctx.fillStyle = "rgba(255, 255, 255, 0.68)";
      ctx.beginPath();
      ctx.ellipse(
        -bellW * 0.3,
        -bellH * 0.56,
        bellW * 0.25,
        bellH * 0.13,
        -0.42,
        0,
        Math.PI * 2
      );
      ctx.fill();

      ctx.restore();
    };

    let isVisible = false;
    let lastDraw = 0;
    const FRAME_MS = 33; // ~30fps for slow serene jellyfish (50% less CPU/GPU)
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

      const dt = Math.min(0.05, (now - lastTime) / 1000 || 0.033);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);

      for (const j of jellies) {
        j.phase += dt * j.pulseSpeed;
        const surge = Math.max(0, -Math.cos(j.phase)) * 10.5;
        j.y -= (j.driftSpeed + surge) * dt;

        if (j.y < -125) {
          j.y = height + 100;
        }

        const swayX =
          j.xFrac * width + Math.sin(j.phase * 0.35) * 14 * j.scale;
        drawJellyfish(ctx, j, swayX);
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
      className="pointer-events-none hidden md:block absolute inset-0 z-0"
    />
  );
}
