"use client";

import { useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import MarqueeFishCanvas from "@/components/home/MarqueeFishCanvas";

interface TechItem {
  name: string;
  badge: string;
  weight: number; // proportional visual width so gaps stay perfectly even
}

const TECH_STACK: TechItem[] = [
  { name: "Java", badge: "JV", weight: 1.0 },
  { name: "Spring Boot", badge: "SB", weight: 1.48 },
  { name: "Spring Security", badge: "SS", weight: 1.68 },
  { name: "PostgreSQL", badge: "PG", weight: 1.42 },
  { name: "Docker", badge: "DK", weight: 1.15 },
  { name: "Next.js", badge: "NX", weight: 1.12 },
  { name: "TypeScript", badge: "TS", weight: 1.38 },
  { name: "React", badge: "RE", weight: 1.05 },
  { name: "Tailwind CSS", badge: "TW", weight: 1.52 },
  { name: "Git", badge: "GT", weight: 0.92 },
  { name: "REST API", badge: "API", weight: 1.25 },
  { name: "MySQL", badge: "SQL", weight: 1.12 },
];

const TOTAL_TECH_WEIGHT = TECH_STACK.reduce(
  (sum, item) => sum + item.weight,
  0
);
const TECH_OFFSETS = TECH_STACK.map((item, idx) => {
  const before = TECH_STACK.slice(0, idx).reduce((sum, x) => sum + x.weight, 0);
  return (before + item.weight / 2) / TOTAL_TECH_WEIGHT;
});

const BACK_PHRASES = [
  "Clean APIs",
  "Secure by design",
  "Built to scale",
  "Zero-trust auth",
  "Fast & reliable",
  "Production ready",
];

interface Point {
  x: number;
  y: number;
}

interface CurveSample {
  x: number;
  y: number;
  angleDeg: number;
  s: number; // normalized arc length in [0, 1]
}

function buildArcLengthLUT(
  p0: Point,
  p1: Point,
  p2: Point,
  p3: Point,
  steps = 360
): CurveSample[] {
  const raw: { x: number; y: number; angleDeg: number; cumLen: number }[] = [];
  let cumLen = 0;
  let prevX = p0.x;
  let prevY = p0.y;

  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const mt = 1 - t;
    const x =
      mt * mt * mt * p0.x +
      3 * mt * mt * t * p1.x +
      3 * mt * t * t * p2.x +
      t * t * t * p3.x;
    const y =
      mt * mt * mt * p0.y +
      3 * mt * mt * t * p1.y +
      3 * mt * t * t * p2.y +
      t * t * t * p3.y;

    const dx =
      3 * mt * mt * (p1.x - p0.x) +
      6 * mt * t * (p2.x - p1.x) +
      3 * t * t * (p3.x - p2.x);
    const dy =
      3 * mt * mt * (p1.y - p0.y) +
      6 * mt * t * (p2.y - p1.y) +
      3 * t * t * (p3.y - p2.y);

    if (i > 0) cumLen += Math.hypot(x - prevX, y - prevY);
    prevX = x;
    prevY = y;

    raw.push({
      x,
      y,
      angleDeg: (Math.atan2(dy, dx) * 180) / Math.PI,
      cumLen,
    });
  }

  const totalLen = cumLen || 1;
  return raw.map((r) => ({
    x: r.x,
    y: r.y,
    angleDeg: r.angleDeg,
    s: r.cumLen / totalLen,
  }));
}

function sampleByArcLength(lut: CurveSample[], s: number): CurveSample {
  const wrapped = ((s % 1) + 1) % 1;
  let lo = 0;
  let hi = lut.length - 1;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (lut[mid].s < wrapped) lo = mid + 1;
    else hi = mid;
  }
  const idx = Math.max(1, lo);
  const a = lut[idx - 1];
  const b = lut[idx];
  const span = b.s - a.s || 1;
  const f = (wrapped - a.s) / span;
  return {
    x: a.x + (b.x - a.x) * f,
    y: a.y + (b.y - a.y) * f,
    angleDeg: a.angleDeg + (b.angleDeg - a.angleDeg) * f,
    s: wrapped,
  };
}

function TechIcon({ name }: { name: string }) {
  const cls = "h-4 w-4 text-[#062035]";
  switch (name) {
    case "Java":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls}>
          <path
            d="M8 16.5C8 16.5 14.5 17.5 16.5 15.5M9 13.5C9 13.5 13.5 14 15 12.5M12.5 4C14 5.8 10 7.2 12 9.5M15 5.5C16.2 6.8 13.5 8 14.8 9.5M6.5 19.5C10.5 20.5 15.5 20 18 18.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case "Spring Boot":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls}>
          <path
            d="M19.5 5.5C14.5 5 8 8 6.5 14.5C6 16.8 7 18.5 9.5 18.5C15 18.5 19.5 13 19.5 5.5Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M7 18C9.5 15 12.5 12.5 16 10.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case "Spring Security":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls}>
          <path
            d="M12 3.5L5.5 6.2V11.8C5.5 16 8.3 19.3 12 20.5C15.7 19.3 18.5 16 18.5 11.8V6.2L12 3.5Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M9.5 12L11.2 13.7L14.8 10.1"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "PostgreSQL":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls}>
          <ellipse
            cx="12"
            cy="6.5"
            rx="6.5"
            ry="2.8"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M5.5 6.5V17.5C5.5 19 8.4 20.2 12 20.2C15.6 20.2 18.5 19 18.5 17.5V6.5M5.5 12C5.5 13.5 8.4 14.7 12 14.7C15.6 14.7 18.5 13.5 18.5 12"
            stroke="currentColor"
            strokeWidth="1.8"
          />
        </svg>
      );
    case "Docker":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls}>
          <path
            d="M5 13H19C18.7 16.5 15.8 18.8 11.5 18.8C7.6 18.8 5.2 16.5 5 13Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M7.5 10H10V12.5H7.5V10ZM11 10H13.5V12.5H11V10ZM14.5 10H17V12.5H14.5V10ZM11 6.8H13.5V9.3H11V6.8Z"
            fill="currentColor"
          />
        </svg>
      );
    case "React":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls}>
          <circle cx="12" cy="12" r="2" fill="currentColor" />
          <ellipse
            cx="12"
            cy="12"
            rx="8.5"
            ry="3.4"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="8.5"
            ry="3.4"
            transform="rotate(60 12 12)"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="8.5"
            ry="3.4"
            transform="rotate(120 12 12)"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        </svg>
      );
    case "Tailwind CSS":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls}>
          <path
            d="M6.5 10.5C7.3 7.8 9.2 6.8 11.8 7.5C13.8 8 14.5 9.8 16.2 10.2C17.4 10.5 18.4 10 19.2 9C18.4 11.7 16.5 12.7 13.9 12C11.9 11.5 11.2 9.7 9.5 9.3C8.3 9 7.3 9.5 6.5 10.5ZM4.8 15C5.6 12.3 7.5 11.3 10.1 12C12.1 12.5 12.8 14.3 14.5 14.7C15.7 15 16.7 14.5 17.5 13.5C16.7 16.2 14.8 17.2 12.2 16.5C10.2 16 9.5 14.2 7.8 13.8C6.6 13.5 5.6 14 4.8 15Z"
            fill="currentColor"
          />
        </svg>
      );
    case "Git":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={cls}>
          <circle cx="7.5" cy="7" r="2" stroke="currentColor" strokeWidth="1.8" />
          <circle
            cx="16.5"
            cy="7"
            r="2"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <circle
            cx="7.5"
            cy="17"
            r="2"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M7.5 9V15M16.5 9C16.5 12 13.5 12.5 7.5 13"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    default:
      return (
        <span className="text-[8.5px] font-black tracking-tighter text-[#062035]">
          {TECH_STACK.find((t) => t.name === name)?.badge ?? "JS"}
        </span>
      );
  }
}

// Lightweight rising ocean bubbles (reduced to 7 for crisp, low-overhead animation)
const OCEAN_BUBBLES = [
  { left: "9%", bottom: "20%", size: 7, dur: 4.4, delay: 0.2 },
  { left: "22%", bottom: "28%", size: 5.5, dur: 4.0, delay: 1.1 },
  { left: "36%", bottom: "24%", size: 8, dur: 4.6, delay: 0.5 },
  { left: "51%", bottom: "30%", size: 6, dur: 4.2, delay: 1.6 },
  { left: "67%", bottom: "22%", size: 8.5, dur: 4.8, delay: 0.7 },
  { left: "81%", bottom: "30%", size: 5.5, dur: 4.1, delay: 1.3 },
  { left: "93%", bottom: "20%", size: 7, dur: 4.5, delay: 0.4 },
];

// Slightly steeper, dynamic X-crossing ribbons in compact 1440 x 210 coordinate space
const FRONT_P0 = { x: -160, y: 174 };
const FRONT_P1 = { x: 420, y: 106 };
const FRONT_P2 = { x: 980, y: 120 };
const FRONT_P3 = { x: 1600, y: 36 };

const BACK_P0 = { x: -160, y: 42 };
const BACK_P1 = { x: 430, y: 102 };
const BACK_P2 = { x: 970, y: 92 };
const BACK_P3 = { x: 1600, y: 174 };

// Precompute arc-length LUTs once at module scope
const FRONT_LUT = buildArcLengthLUT(FRONT_P0, FRONT_P1, FRONT_P2, FRONT_P3, 600);
const BACK_LUT = buildArcLengthLUT(BACK_P0, BACK_P1, BACK_P2, BACK_P3, 600);

export default function TechWaveMarquee() {
  const stageRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(stageRef, { amount: 0.2 });
  const frontItemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const backItemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl) return;

    let rafId = 0;
    let last = performance.now();
    let phase = 0;
    let backPhase = 0;
    let isVisible = false;

    const startLoop = () => {
      if (!rafId && isVisible && !document.hidden) {
        last = performance.now();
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
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now;

      phase = (phase + dt * 0.032) % 1;
      backPhase = (backPhase + dt * 0.024) % 1;

      const stage = stageRef.current;
      if (stage) {
        const w = stage.offsetWidth;
        const h = stage.offsetHeight;
        const sx = w / 1440;
        const sy = h / 210;

        // Pure GPU translate3d updates (zero React re-renders, zero sub-pixel text shake!)
        for (let idx = 0; idx < TECH_STACK.length; idx++) {
          const el = frontItemRefs.current[idx];
          if (!el) continue;
          const s = (1 - ((TECH_OFFSETS[idx] + phase) % 1) + 1) % 1;
          const pt = sampleByArcLength(FRONT_LUT, s);
          const px = pt.x * sx;
          const py = pt.y * sy;
          el.style.transform = `translate3d(${px.toFixed(2)}px, ${py.toFixed(2)}px, 0) translate(-50%, -50%) rotate(${pt.angleDeg.toFixed(2)}deg)`;
        }

        for (let idx = 0; idx < BACK_PHRASES.length; idx++) {
          const el = backItemRefs.current[idx];
          if (!el) continue;
          const s = (idx / BACK_PHRASES.length + backPhase) % 1;
          const pt = sampleByArcLength(BACK_LUT, s);
          const px = pt.x * sx;
          const py = pt.y * sy;
          el.style.transform = `translate3d(${px.toFixed(2)}px, ${py.toFixed(2)}px, 0) translate(-50%, -50%) rotate(${pt.angleDeg.toFixed(2)}deg)`;
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) startLoop();
        else stopLoop();
      },
      { threshold: 0.2 }
    );
    io.observe(stageEl);

    const onVis = () => {
      if (document.hidden) stopLoop();
      else startLoop();
    };
    document.addEventListener("visibilitychange", onVis);

    return () => {
      stopLoop();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  const frontPathD = `M ${FRONT_P0.x} ${FRONT_P0.y} C ${FRONT_P1.x} ${FRONT_P1.y}, ${FRONT_P2.x} ${FRONT_P2.y}, ${FRONT_P3.x} ${FRONT_P3.y}`;
  const backPathD = `M ${BACK_P0.x} ${BACK_P0.y} C ${BACK_P1.x} ${BACK_P1.y}, ${BACK_P2.x} ${BACK_P2.y}, ${BACK_P3.x} ${BACK_P3.y}`;

  return (
    <section
      aria-label="Technologies and engineering principles"
      className="relative w-full bg-white pt-0 pb-1 sm:pb-2 overflow-hidden select-none"
    >
      <div
        ref={stageRef}
        className="relative mx-auto w-full h-[175px] sm:h-[195px] md:h-[210px]"
      >
        {/* Layer 1: Back Sky-Blue Curved Ribbon */}
        <svg
          viewBox="0 0 1440 210"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 z-0 h-full w-full"
          aria-hidden="true"
        >
          <path
            d={backPathD}
            fill="none"
            stroke="#89c2e6"
            strokeWidth="42"
            strokeLinecap="round"
          />
        </svg>

        {/* Layer 2: Back Sky-Blue Ribbon Scrolling Phrases (GPU translate3d = silky smooth) */}
        <div className="pointer-events-none absolute inset-0 z-10 overflow-hidden">
          {BACK_PHRASES.map((phrase, idx) => (
            <div
              key={phrase}
              ref={(el) => {
                backItemRefs.current[idx] = el;
              }}
              className="absolute top-0 left-0 flex items-center gap-5 whitespace-nowrap text-[12px] sm:text-[13.5px] font-bold tracking-[-0.01em] text-[#062035] will-change-transform [backface-visibility:hidden]"
            >
              <span>{phrase}</span>
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="shrink-0 text-[#062035]/80"
              >
                <path
                  d="M12 20V11M12 15C12 12.5 9.8 11 8 10C6.5 9.2 6 7.5 6.5 6M8.8 10.6C8.2 9 8.5 7 9.5 5.5M12 13C12 10.5 14.2 9.2 16 8.2C17.4 7.4 18 5.8 17.6 4.5M15.2 8.8C15.8 7.2 15.5 5.5 14.5 4.2M12 11C12 8.5 11.8 6.5 12 4M7 20H17"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          ))}
        </div>

        {/* Layer 3: Thick Front Deep-Navy Curved Ribbon crossing OVER the sky-blue ribbon */}
        <svg
          viewBox="0 0 1440 210"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 z-20 h-full w-full"
          aria-hidden="true"
        >
          <path
            d={frontPathD}
            fill="none"
            stroke="#062035"
            strokeWidth="76"
            strokeLinecap="round"
          />
        </svg>

        {/* Layer 4: Front Deep-Navy Ribbon Scrolling Tech Stack Pills (GPU translate3d = zero text shake!) */}
        <div className="pointer-events-none absolute inset-0 z-30 overflow-hidden">
          {TECH_STACK.map((tech, idx) => (
            <div
              key={tech.name}
              ref={(el) => {
                frontItemRefs.current[idx] = el;
              }}
              className="absolute top-0 left-0 flex items-center gap-2 sm:gap-2.5 rounded-full bg-[#0e476e] pl-1.5 pr-4 py-1.5 shadow-[0_5px_14px_rgba(0,0,0,0.26)] border border-white/10 will-change-transform [backface-visibility:hidden]"
            >
              <span className="flex h-6 w-6 sm:h-7 sm:w-7 shrink-0 items-center justify-center rounded-full bg-white shadow-inner">
                <TechIcon name={tech.name} />
              </span>
              <span className="whitespace-nowrap text-[12px] sm:text-[13.5px] font-bold tracking-[-0.01em] text-white">
                {tech.name}
              </span>
            </div>
          ))}
        </div>

        {/* Layer 5: Luminous Rising Ocean Bubbles (only animated while in view) */}
        {isInView && (
          <div
            className="pointer-events-none absolute inset-0 z-[35] overflow-hidden"
            aria-hidden="true"
          >
            {OCEAN_BUBBLES.map((b, i) => (
              <motion.span
                key={i}
                initial={{ y: 0, x: 0, opacity: 0, scale: 0.6 }}
                animate={{
                  y: [0, -78, -135],
                  x: [0, i % 2 === 0 ? 7 : -7, i % 2 === 0 ? -4 : 4],
                  opacity: [0, 0.85, 0.55, 0],
                  scale: [0.65, 1.05, 0.85],
                }}
                transition={{
                  duration: b.dur,
                  delay: b.delay,
                  repeat: Infinity,
                  ease: "easeOut",
                }}
                style={{
                  left: b.left,
                  bottom: b.bottom,
                  width: b.size,
                  height: b.size,
                  background:
                    "radial-gradient(circle at 32% 30%, rgba(255,255,255,0.95) 0%, rgba(186,230,253,0.45) 45%, rgba(56,189,248,0.18) 100%)",
                }}
                className="absolute rounded-full border border-sky-300/75 shadow-[0_0_6px_rgba(125,211,252,0.55)]"
              />
            ))}
          </div>
        )}

        {/* Layer 6: Realistic 12-segment IK Canvas School of 6 Fish + live bubbles */}
        <MarqueeFishCanvas />
      </div>
    </section>
  );
}
