"use client";

import { useEffect, useRef } from "react";

interface SeaTurtle {
  x: number;
  y: number;
  angle: number;
  targetX: number;
  targetY: number;
  scale: number;
  phase: number;
  strokeRate: number;
  baseSpeed: number;
  alpha: number;
  retargetTimer: number;
  bubbleCooldown: number;
}

interface Bubble {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  life: number;
  maxLife: number;
}

export default function ContactTurtlesCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;

    let width = parent.offsetWidth || 1200;
    let height = parent.offsetHeight || 520;
    let rafId = 0;
    let lastTime = performance.now();
    let lastDraw = 0;
    let isVisible = false;
    const FRAME_MS = 33; // ~30fps cap for ultra-lightweight ambient motion

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      width = parent.offsetWidth || 1200;
      height = parent.offsetHeight || 520;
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

    const normalizeAngle = (a: number) => {
      while (a > Math.PI) a -= Math.PI * 2;
      while (a < -Math.PI) a += Math.PI * 2;
      return a;
    };

    // 2 large calm realistic sea turtles cruising peacefully in the deep ocean backdrop
    const turtles: SeaTurtle[] = [
      {
        x: width * 0.45,
        y: height * 0.22,
        angle: 0.18,
        targetX: width * 0.74,
        targetY: height * 0.26,
        scale: 1.78,
        phase: 0.4,
        strokeRate: 1.25,
        baseSpeed: 15,
        alpha: 0.68,
        retargetTimer: 4.8,
        bubbleCooldown: 0.35,
      },
      {
        x: width * 0.34,
        y: height * 0.78,
        angle: -0.28,
        targetX: width * 0.64,
        targetY: height * 0.72,
        scale: 1.46,
        phase: 2.3,
        strokeRate: 1.4,
        baseSpeed: 17,
        alpha: 0.56,
        retargetTimer: 4.0,
        bubbleCooldown: 0.6,
      },
    ];

    let bubbles: Bubble[] = [];
    let ambientBubbleTimer = 0.45;

    const pickWaypoint = (t: SeaTurtle) => {
      const padX = Math.min(120, width * 0.12);
      const padY = 75;
      t.targetX = padX + Math.random() * Math.max(40, width - padX * 2);
      t.targetY = padY + Math.random() * Math.max(40, height - padY * 2);
      t.retargetTimer = 4.2 + Math.random() * 3.4;
    };

    const drawSeaTurtle = (ctx: CanvasRenderingContext2D, t: SeaTurtle) => {
      const stroke = Math.sin(t.phase);
      const rearKick = Math.sin(t.phase - 1.1) * 0.15;

      ctx.save();
      ctx.globalAlpha = t.alpha;
      ctx.translate(t.x, t.y);
      ctx.rotate(t.angle);
      ctx.scale(t.scale, t.scale);

      // Soft radial-gradient underwater shadow (zero blur filter)
      ctx.save();
      ctx.translate(5, 10);
      const shadowGrad = ctx.createRadialGradient(0, 0, 3, 0, 0, 26);
      shadowGrad.addColorStop(0, "rgba(1, 10, 20, 0.25)");
      shadowGrad.addColorStop(1, "rgba(1, 10, 20, 0)");
      ctx.fillStyle = shadowGrad;
      ctx.beginPath();
      ctx.ellipse(0, 0, 26, 18, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Rear tail
      ctx.fillStyle = "#0a4269";
      ctx.beginPath();
      ctx.moveTo(-22, -2.4);
      ctx.lineTo(-29, Math.sin(t.phase) * 1.2);
      ctx.lineTo(-22, 2.4);
      ctx.closePath();
      ctx.fill();

      // Rear flippers
      for (const side of [-1, 1]) {
        ctx.save();
        ctx.translate(-17, side * 9.5);
        ctx.rotate(side * (0.48 + rearKick));
        const rGrad = ctx.createLinearGradient(0, 0, -16, side * 8);
        rGrad.addColorStop(0, "#0b4b75");
        rGrad.addColorStop(1, "#38bdf8");
        ctx.fillStyle = rGrad;
        ctx.beginPath();
        ctx.moveTo(2, -side * 1.6);
        ctx.bezierCurveTo(-4, side * 7.5, -13, side * 9, -17, side * 4);
        ctx.bezierCurveTo(-12, side * 0.5, -4, -side * 1.6, 2, -side * 1.6);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      // Crescent front flippers
      const frontAngle = 0.36 + stroke * 0.42;
      for (const side of [-1, 1]) {
        ctx.save();
        ctx.translate(8.5, side * 11.5);
        ctx.rotate(side * frontAngle);
        const fGrad = ctx.createLinearGradient(6, 0, -20, side * 32);
        fGrad.addColorStop(0, "#0a4b75");
        fGrad.addColorStop(0.5, "#1579b5");
        fGrad.addColorStop(1, "#7dd3fc");
        ctx.fillStyle = fGrad;
        ctx.beginPath();
        ctx.moveTo(6, -side * 2.2);
        ctx.bezierCurveTo(12, side * 11, 2, side * 28, -17, side * 32);
        ctx.bezierCurveTo(-16, side * 22, -10, side * 12, -5.5, side * 1.2);
        ctx.closePath();
        ctx.fill();

        ctx.strokeStyle = "rgba(224, 242, 254, 0.45)";
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.moveTo(6, side * 1);
        ctx.quadraticCurveTo(7.5, side * 15, -12, side * 29);
        ctx.stroke();
        ctx.restore();
      }

      // Neck & head
      ctx.fillStyle = "#0e5a8a";
      ctx.beginPath();
      ctx.ellipse(19, 0, 7, 5.6, 0, 0, Math.PI * 2);
      ctx.fill();

      const headGrad = ctx.createRadialGradient(27, -1.5, 1, 26, 0, 11);
      headGrad.addColorStop(0, "#5cc8fa");
      headGrad.addColorStop(0.55, "#1579b5");
      headGrad.addColorStop(1, "#083c63");
      ctx.fillStyle = headGrad;
      ctx.beginPath();
      ctx.moveTo(20, -5.6);
      ctx.bezierCurveTo(27, -7, 34, -4.2, 35.5, 0);
      ctx.bezierCurveTo(34, 4.2, 27, 7, 20, 5.6);
      ctx.closePath();
      ctx.fill();

      for (const side of [-1, 1]) {
        ctx.fillStyle = "#041626";
        ctx.beginPath();
        ctx.arc(30, side * 4.4, 1.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(30.4, side * 4.2 - 0.3, 0.4, 0, Math.PI * 2);
        ctx.fill();
      }

      // Carapace (shell) with scutes
      const buildShell = () => {
        ctx.beginPath();
        ctx.moveTo(22, 0);
        ctx.bezierCurveTo(21, -14.5, 5.5, -19, -10.5, -15.8);
        ctx.bezierCurveTo(-20, -13.5, -25, -6.5, -25, 0);
        ctx.bezierCurveTo(-25, 6.5, -20, 13.5, -10.5, 15.8);
        ctx.bezierCurveTo(5.5, 19, 21, 14.5, 22, 0);
        ctx.closePath();
      };

      buildShell();
      const shellGrad = ctx.createRadialGradient(4, -3, 2, -1, 0, 26);
      shellGrad.addColorStop(0, "#5cc8fa");
      shellGrad.addColorStop(0.4, "#167db8");
      shellGrad.addColorStop(0.78, "#0a4c7a");
      shellGrad.addColorStop(1, "#042642");
      ctx.fillStyle = shellGrad;
      ctx.fill();
      ctx.strokeStyle = "rgba(186, 230, 253, 0.65)";
      ctx.lineWidth = 1.3;
      ctx.stroke();

      ctx.save();
      buildShell();
      ctx.clip();

      // Central vertebral scutes
      for (const v of [
        { cx: 11.5, rx: 4.5, ry: 4.0 },
        { cx: 2.2, rx: 6.0, ry: 5.0 },
        { cx: -7.5, rx: 5.8, ry: 4.6 },
        { cx: -16.5, rx: 4.4, ry: 3.2 },
      ]) {
        ctx.fillStyle = "rgba(4, 24, 42, 0.32)";
        ctx.strokeStyle = "rgba(186, 230, 253, 0.5)";
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.ellipse(v.cx, 0, v.rx, v.ry, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
      }

      // Lateral costal scutes
      for (const side of [-1, 1]) {
        for (const c of [
          { cx: 9, cy: 9.6, rx: 5.4, ry: 4.0, rot: -0.26 },
          { cx: -0.5, cy: 10.4, rx: 6.2, ry: 4.3, rot: 0.04 },
          { cx: -10.2, cy: 9.2, rx: 5.2, ry: 3.6, rot: 0.26 },
        ]) {
          ctx.fillStyle = "rgba(10, 58, 94, 0.42)";
          ctx.strokeStyle = "rgba(186, 230, 253, 0.42)";
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.ellipse(c.cx, side * c.cy, c.rx, c.ry, side * c.rot, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }
      }

      ctx.restore();
      ctx.restore();
    };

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

      // Gentle ambient rising ocean bubbles
      ambientBubbleTimer -= dt;
      if (ambientBubbleTimer <= 0 && bubbles.length < 24) {
        ambientBubbleTimer = 0.38 + Math.random() * 0.48;
        bubbles.push({
          x: Math.random() * width,
          y: height - 10,
          r: 2.4 + Math.random() * 4.6,
          vy: -(18 + Math.random() * 18),
          vx: (Math.random() - 0.5) * 6,
          life: 0,
          maxLife: 4.8 + Math.random() * 2.5,
        });
      }

      // Draw & update bubbles
      bubbles = bubbles.filter((b) => {
        b.life += dt;
        b.y += b.vy * dt;
        b.x += b.vx * dt + Math.sin(b.life * 3.5) * 0.18;
        if (b.life >= b.maxLife || b.y < -10) return false;

        const alpha = Math.sin((b.life / b.maxLife) * Math.PI) * 0.58;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.strokeStyle = "rgba(186, 230, 253, 0.72)";
        ctx.fillStyle = "rgba(125, 211, 252, 0.12)";
        ctx.lineWidth = 0.9;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();

        // Tiny glossy highlight dot
        ctx.fillStyle = "rgba(255, 255, 255, 0.75)";
        ctx.beginPath();
        ctx.arc(b.x - b.r * 0.32, b.y - b.r * 0.32, b.r * 0.25, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        return true;
      });

      // Update & draw 2 sea turtles
      for (const t of turtles) {
        t.phase += dt * t.strokeRate;
        t.retargetTimer -= dt;

        const dist = Math.hypot(t.targetX - t.x, t.targetY - t.y);
        if (dist < 64 || t.retargetTimer <= 0) {
          pickWaypoint(t);
        }

        const desiredAngle = Math.atan2(t.targetY - t.y, t.targetX - t.x);
        const angleDiff = normalizeAngle(desiredAngle - t.angle);
        t.angle += angleDiff * Math.min(1, dt * 0.9);

        const speed = t.baseSpeed + Math.max(0, Math.sin(t.phase)) * 12;
        t.x += Math.cos(t.angle) * speed * dt;
        t.y += Math.sin(t.angle) * speed * dt;

        const padX = 70;
        const padY = 60;
        if (t.x < padX) t.x = padX;
        if (t.x > width - padX) t.x = width - padX;
        if (t.y < padY) t.y = padY;
        if (t.y > height - padY) t.y = height - padY;

        t.bubbleCooldown -= dt;
        if (t.bubbleCooldown <= 0 && bubbles.length < 18) {
          t.bubbleCooldown = 1.1 + Math.random() * 0.8;
          bubbles.push({
            x: t.x - Math.cos(t.angle) * 20 * t.scale,
            y: t.y - Math.sin(t.angle) * 20 * t.scale,
            r: 1.6 + Math.random() * 2.2,
            vy: -(12 + Math.random() * 14),
            vx: (Math.random() - 0.5) * 5,
            life: 0,
            maxLife: 2.2 + Math.random() * 0.9,
          });
        }

        drawSeaTurtle(ctx, t);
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
      className="pointer-events-none absolute inset-0 z-0"
    />
  );
}
