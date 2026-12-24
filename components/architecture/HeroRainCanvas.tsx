"use client";

import { useEffect, useRef } from "react";

interface RainDrop {
  x: number;
  y: number;
  len: number;
  speed: number;
  alpha: number;
  width: number;
}

/**
 * Lightweight, realistic calm sea rain canvas overlay.
 * Pauses automatically when scrolled out of view or when the tab is hidden.
 */
export default function HeroRainCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;

    let width = parent.offsetWidth || 1280;
    let height = parent.offsetHeight || 540;
    let rafId = 0;
    let isVisible = true;
    let lastDraw = 0;
    let lastTime = performance.now();
    const FRAME_MS = 30; // ~33fps cap for calm, low-CPU rain

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      width = parent.offsetWidth || 1280;
      height = parent.offsetHeight || 540;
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

    // Subtle fine rain streaks (uniform thin hairlines, never thick glowing meteors)
    const DROP_COUNT = 54;
    const makeDrop = (randomY: boolean): RainDrop => ({
      x: Math.random() * (width + 120),
      y: randomY ? Math.random() * height : -20 - Math.random() * 80,
      len: 13 + Math.random() * 14,
      speed: 420 + Math.random() * 190,
      alpha: 0.1 + Math.random() * 0.18,
      width: Math.random() < 0.25 ? 1.05 : 0.75,
    });

    const drops: RainDrop[] = Array.from({ length: DROP_COUNT }, () =>
      makeDrop(true)
    );

    // Gentle wind slant (dx per dy)
    const SLANT = -0.14;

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

      const dt = Math.min(0.05, (now - lastTime) / 1000 || 0.03);
      lastTime = now;

      ctx.clearRect(0, 0, width, height);
      ctx.lineCap = "round";

      for (const d of drops) {
        d.y += d.speed * dt;
        d.x += d.speed * SLANT * dt;

        if (d.y > height + 10 || d.x < -40) {
          d.x = Math.random() * (width + 120);
          d.y = -18 - Math.random() * 50;
          d.len = 13 + Math.random() * 14;
          d.speed = 420 + Math.random() * 190;
          d.alpha = 0.1 + Math.random() * 0.18;
        }

        ctx.strokeStyle = `rgba(186, 230, 253, ${d.alpha})`;
        ctx.lineWidth = d.width;
        ctx.beginPath();
        ctx.moveTo(d.x, d.y);
        ctx.lineTo(d.x + d.len * SLANT, d.y + d.len);
        ctx.stroke();
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0.1 }
    );
    io.observe(parent);

    const onVis = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };
    document.addEventListener("visibilitychange", onVis);
    startLoop();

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
      className="pointer-events-none absolute inset-0 z-[1]"
    />
  );
}
