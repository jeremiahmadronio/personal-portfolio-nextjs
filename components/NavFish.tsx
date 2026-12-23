"use client";

import { type RefObject, useEffect, useRef } from "react";

type Droplet = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  life: number;
  maxLife: number;
  isFoam: boolean;
};

type Ripple = {
  x: number;
  y: number;
  rx: number;
  maxRx: number;
  life: number;
  maxLife: number;
};

interface NavFishProps {
  navRef: RefObject<HTMLUListElement | null>;
  itemRefs: RefObject<(HTMLLIElement | null)[]>;
  targetIndex: number;
}

const TOP_PAD = 42;
const BOTTOM_PAD = 20;
const SEG_COUNT = 12;
const SEG_LEN = 2.6;
// Tapered organic body half-widths from nose (0) to tail base (11)
const BODY_WIDTHS = [
  2.2, 4.4, 5.4, 5.5, 5.0, 4.3, 3.5, 2.7, 2.0, 1.4, 0.9, 0.5,
];

export default function NavFish({
  navRef,
  itemRefs,
  targetIndex,
}: NavFishProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);
  const widthRef = useRef(0);
  const heightRef = useRef(0);
  const initializedRef = useRef(false);
  const targetIndexRef = useRef(targetIndex);

  const fishRef = useRef({
    x: 0,
    y: 0,
    prevX: 0,
    prevY: 0,
    startX: 0,
    targetX: 0,
    baseY: 0,
    facing: 1 as 1 | -1,
    isJumping: false,
    jumpT: 0,
    jumpDuration: 0.62,
    arcHeight: 40,
    swimPhase: 0,
    spine: Array.from({ length: SEG_COUNT }, () => ({ x: 0, y: 0 })),
  });

  const dropletsRef = useRef<Droplet[]>([]);
  const ripplesRef = useRef<Ripple[]>([]);

  useEffect(() => {
    targetIndexRef.current = targetIndex;
  }, [targetIndex]);

  useEffect(() => {
    const spawnSplash = (
      x: number,
      y: number,
      intensity = 1,
      dirBias = 0
    ) => {
      const count = Math.round(12 * intensity);
      for (let i = 0; i < count; i++) {
        const spread = (Math.random() - 0.5) * 2.4 + dirBias * 0.4;
        dropletsRef.current.push({
          x: x + (Math.random() - 0.5) * 6,
          y,
          vx: spread * 52 * intensity,
          vy: -(65 + Math.random() * 95) * intensity,
          r: 1.1 + Math.random() * 1.7,
          life: 0,
          maxLife: 0.42 + Math.random() * 0.28,
          isFoam: Math.random() < 0.35,
        });
      }
      ripplesRef.current.push({
        x,
        y,
        rx: 2,
        maxRx: 24 * intensity,
        life: 0,
        maxLife: 0.62,
      });
      ripplesRef.current.push({
        x,
        y,
        rx: 1,
        maxRx: 14 * intensity,
        life: 0,
        maxLife: 0.44,
      });
    };

    const resetSpineAt = (x: number, y: number, facing: 1 | -1) => {
      const spine = fishRef.current.spine;
      for (let i = 0; i < SEG_COUNT; i++) {
        spine[i].x = x - i * SEG_LEN * facing;
        spine[i].y = y;
      }
    };

    // True follow-the-leader Inverse Kinematics spine so the fish bends naturally along its jump arc
    const updateIKSpine = () => {
      const fish = fishRef.current;
      const spine = fish.spine;
      spine[0].x = fish.x;
      spine[0].y = fish.y;

      // Subtle lateral swimming wave perpendicular to each segment
      for (let i = 1; i < SEG_COUNT; i++) {
        const prev = spine[i - 1];
        const curr = spine[i];

        let dx = curr.x - prev.x;
        let dy = curr.y - prev.y;
        const dist = Math.hypot(dx, dy) || 0.001;

        // When idling gently, keep body aligned with facing direction + organic tail undulation
        if (!fish.isJumping) {
          const desiredX = -fish.facing;
          const desiredY =
            Math.sin(fish.swimPhase - i * 0.55) * (0.08 + i * 0.032);
          dx = dx * 0.72 + desiredX * SEG_LEN * 0.28;
          dy = dy * 0.72 + desiredY * SEG_LEN * 0.28;
          const d2 = Math.hypot(dx, dy) || 0.001;
          curr.x = prev.x + (dx / d2) * SEG_LEN;
          curr.y = prev.y + (dy / d2) * SEG_LEN;
        } else {
          // While jumping, follow the exact curved trajectory + fast tail flick
          const nx = -dy / dist;
          const ny = dx / dist;
          const flick =
            Math.sin(fish.swimPhase - i * 0.6) * (i / SEG_COUNT) * 0.45;
          curr.x = prev.x + (dx / dist) * SEG_LEN + nx * flick;
          curr.y = prev.y + (dy / dist) * SEG_LEN + ny * flick;
        }
      }
    };

    const drawFishBody = (ctx: CanvasRenderingContext2D, alpha: number) => {
      const fish = fishRef.current;
      const segs = fish.spine;

      ctx.save();
      ctx.globalAlpha = alpha;

      const leftPts: { x: number; y: number }[] = [];
      const rightPts: { x: number; y: number }[] = [];

      for (let i = 0; i < SEG_COUNT; i++) {
        const prev = segs[Math.max(0, i - 1)];
        const next = segs[Math.min(SEG_COUNT - 1, i + 1)];
        const dx = prev.x - next.x;
        const dy = prev.y - next.y;
        const len = Math.hypot(dx, dy) || 1;
        const nx = -dy / len;
        const ny = dx / len;
        const w = BODY_WIDTHS[i];
        leftPts.push({ x: segs[i].x + nx * w, y: segs[i].y + ny * w });
        rightPts.push({ x: segs[i].x - nx * w, y: segs[i].y - ny * w });
      }

      const headAngle = Math.atan2(
        segs[0].y - segs[2].y,
        segs[0].x - segs[2].x
      );

      // 1) Translucent Flowing Forked Tail Fin
      const tail = segs[SEG_COUNT - 1];
      const preTail = segs[SEG_COUNT - 3];
      const tailAngle = Math.atan2(tail.y - preTail.y, tail.x - preTail.x);
      ctx.save();
      ctx.translate(tail.x, tail.y);
      ctx.rotate(tailAngle);
      const tailGrad = ctx.createLinearGradient(0, 0, 12, 0);
      tailGrad.addColorStop(0, "rgba(14, 116, 180, 0.9)");
      tailGrad.addColorStop(1, "rgba(125, 211, 252, 0.45)");
      ctx.fillStyle = tailGrad;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(6, -6.5, 11.5, -6.8);
      ctx.quadraticCurveTo(8, -1.5, 6.2, 0);
      ctx.quadraticCurveTo(8, 1.5, 11.5, 6.8);
      ctx.quadraticCurveTo(6, 6.5, 0, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // 2) Paired Translucent Pectoral Fins
      const shoulder = segs[3];
      const finBeat = Math.sin(fish.swimPhase * 1.4) * 0.22;
      for (const side of [-1, 1]) {
        ctx.save();
        ctx.translate(shoulder.x, shoulder.y);
        ctx.rotate(headAngle + side * (0.65 + finBeat));
        ctx.fillStyle = "rgba(125, 211, 252, 0.52)";
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(-5, side * 5.5, -8.5, side * 7.5);
        ctx.quadraticCurveTo(-5.5, side * 1.8, -1.5, side * 0.5);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      }

      // 3) Smooth Curved Organic Body Silhouette
      const bodyGrad = ctx.createLinearGradient(
        segs[0].x,
        segs[0].y,
        segs[SEG_COUNT - 1].x,
        segs[SEG_COUNT - 1].y
      );
      bodyGrad.addColorStop(0, "#0b4f82");
      bodyGrad.addColorStop(0.45, "#0284c7");
      bodyGrad.addColorStop(0.85, "#38bdf8");
      bodyGrad.addColorStop(1, "#0e7490");
      ctx.fillStyle = bodyGrad;

      const noseX = segs[0].x + Math.cos(headAngle) * 3.8;
      const noseY = segs[0].y + Math.sin(headAngle) * 3.8;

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
      ctx.fill();

      // 4) Glossy Dorsal Ridge Highlight along spine
      ctx.strokeStyle = "rgba(224, 242, 254, 0.55)";
      ctx.lineWidth = 1.4;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(segs[1].x, segs[1].y);
      for (let i = 2; i < 8; i++) {
        ctx.lineTo(segs[i].x, segs[i].y);
      }
      ctx.stroke();

      // 5) Realistic Eye with white specular glint
      const eyeOffset = 1.6;
      const eyeX =
        segs[1].x +
        Math.cos(headAngle) * 1.4 -
        Math.sin(headAngle) * eyeOffset * fish.facing;
      const eyeY =
        segs[1].y +
        Math.sin(headAngle) * 1.4 +
        Math.cos(headAngle) * eyeOffset * fish.facing;

      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(eyeX, eyeY, 1.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#062035";
      ctx.beginPath();
      ctx.arc(eyeX, eyeY, 0.95, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.arc(eyeX + 0.35, eyeY - 0.35, 0.35, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    const drawFrame = (
      ctx: CanvasRenderingContext2D,
      w: number,
      h: number
    ) => {
      ctx.clearRect(0, 0, w, h);
      const fish = fishRef.current;
      const waterY = fish.baseY;

      // Subtle shimmering water surface line
      const grad = ctx.createLinearGradient(0, waterY, w, waterY);
      grad.addColorStop(0, "rgba(14, 165, 233, 0)");
      grad.addColorStop(0.12, "rgba(14, 165, 233, 0.32)");
      grad.addColorStop(0.88, "rgba(14, 165, 233, 0.32)");
      grad.addColorStop(1, "rgba(14, 165, 233, 0)");
      ctx.strokeStyle = grad;
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(0, waterY);
      ctx.lineTo(w, waterY);
      ctx.stroke();

      // Underwater clipped portion of the fish (softer refraction below waterY)
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, waterY, w, h - waterY);
      ctx.clip();
      drawFishBody(ctx, 0.42);
      ctx.restore();

      // Above-water crisp portion of the fish (bursting cleanly out of the surface!)
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 0, w, waterY);
      ctx.clip();
      drawFishBody(ctx, 1);
      ctx.restore();

      // Expanding surface water ripples
      for (const r of ripplesRef.current) {
        const p = r.life / r.maxLife;
        const alpha = (1 - p) * 0.78;
        ctx.strokeStyle = `rgba(14, 165, 233, ${alpha})`;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.ellipse(r.x, r.y, r.rx, r.rx * 0.25, 0, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Gravity-simulated splash droplets + white foam spray
      for (const d of dropletsRef.current) {
        const alpha = Math.max(0, 1 - d.life / d.maxLife);
        ctx.fillStyle = d.isFoam
          ? `rgba(224, 242, 254, ${alpha})`
          : `rgba(14, 165, 233, ${alpha})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const tick = (now: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const dt = Math.min(0.05, (now - lastTimeRef.current) / 1000 || 0.016);
      lastTimeRef.current = now;

      const fish = fishRef.current;
      fish.swimPhase += dt * (fish.isJumping ? 20 : 6);
      fish.prevX = fish.x;
      fish.prevY = fish.y;

      if (fish.isJumping) {
        fish.jumpT += dt / fish.jumpDuration;
        const t = Math.min(1, fish.jumpT);

        // Smooth ease-in-out horizontal travel
        const easeX = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        fish.x = fish.startX + (fish.targetX - fish.startX) * easeX;

        // Real breach-and-dive parabola: starts just underwater (+5), leaps high (-arcHeight), dives back underwater (+5)
        const parabola = 4 * t * (1 - t);
        fish.y = fish.baseY + 5 - (fish.arcHeight + 5) * parabola;

        if (t >= 1) {
          fish.isJumping = false;
          fish.y = fish.baseY + 4;
          spawnSplash(fish.targetX, fish.baseY, 1.15, fish.facing);
        }
      } else {
        // Resting calmly just below the water line with gentle idle swim
        fish.x += Math.sin(fish.swimPhase * 0.45) * 0.14;
        fish.y = fish.baseY + 4 + Math.sin(fish.swimPhase * 0.7) * 1.1;
      }

      updateIKSpine();

      dropletsRef.current = dropletsRef.current.filter((d) => {
        d.life += dt;
        d.vy += 290 * dt; // gravity
        d.x += d.vx * dt;
        d.y += d.vy * dt;
        return d.life < d.maxLife;
      });

      ripplesRef.current = ripplesRef.current.filter((r) => {
        r.life += dt;
        const p = r.life / r.maxLife;
        r.rx = 2 + r.maxRx * p;
        return r.life < r.maxLife;
      });

      drawFrame(ctx, widthRef.current, heightRef.current);
      rafRef.current = requestAnimationFrame(tick);
    };

    const moveFishTo = (index: number, instant = false) => {
      const navEl = navRef.current;
      const targetEl = itemRefs.current?.[index];
      if (!navEl || !targetEl) return;

      const targetX = targetEl.offsetLeft + targetEl.offsetWidth / 2;
      const baseY = TOP_PAD + navEl.offsetHeight + 4;

      const fish = fishRef.current;
      fish.baseY = baseY;

      if (instant || Math.abs(targetX - fish.x) < 2) {
        fish.x = targetX;
        fish.y = baseY + 4;
        fish.targetX = targetX;
        fish.isJumping = false;
        resetSpineAt(fish.x, fish.y, fish.facing);
        return;
      }

      const distance = Math.abs(targetX - fish.x);
      fish.startX = fish.x;
      fish.targetX = targetX;
      fish.facing = targetX >= fish.x ? 1 : -1;
      fish.arcHeight = Math.min(44, Math.max(26, distance * 0.22));
      fish.jumpDuration = Math.min(0.7, Math.max(0.46, distance / 390));
      fish.jumpT = 0;
      fish.isJumping = true;

      spawnSplash(fish.startX, baseY, 0.9, -fish.facing);
    };

    const resize = () => {
      const navEl = navRef.current;
      const canvas = canvasRef.current;
      if (!navEl || !canvas) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = navEl.offsetWidth;
      const h = TOP_PAD + navEl.offsetHeight + BOTTOM_PAD;
      widthRef.current = w;
      heightRef.current = h;

      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;

      const ctx = canvas.getContext("2d");
      if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      moveFishTo(targetIndexRef.current, true);
    };

    resize();
    initializedRef.current = true;
    lastTimeRef.current = performance.now();
    rafRef.current = requestAnimationFrame(tick);

    const onFishJump = (e: Event) => {
      const custom = e as CustomEvent<number>;
      moveFishTo(custom.detail, false);
    };

    const canvasEl = canvasRef.current;
    canvasEl?.addEventListener("fish-jump", onFishJump);
    window.addEventListener("resize", resize);

    return () => {
      canvasEl?.removeEventListener("fish-jump", onFishJump);
      window.removeEventListener("resize", resize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [navRef, itemRefs]);

  useEffect(() => {
    if (!initializedRef.current) return;
    canvasRef.current?.dispatchEvent(
      new CustomEvent("fish-jump", { detail: targetIndex })
    );
  }, [targetIndex]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute -top-[42px] left-0 z-20"
    />
  );
}
