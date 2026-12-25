"use client";

import { useEffect, useRef } from "react";

interface TechItem {
  name: string;
  badge: string;
  weight: number; // proportional visual width so gaps stay perfectly even
}

const WORK_TECH_STACK: TechItem[] = [
  { name: "Java", badge: "JV", weight: 1.0 },
  { name: "Spring Boot", badge: "SB", weight: 1.48 },
  { name: "Spring Security", badge: "SS", weight: 1.68 },
  { name: "PostgreSQL", badge: "PG", weight: 1.42 },
  { name: "JPA / Hibernate", badge: "JPA", weight: 1.62 },
  { name: "JUnit", badge: "JU", weight: 1.05 },
  { name: "Docker", badge: "DK", weight: 1.15 },
  { name: "GitHub Actions", badge: "GA", weight: 1.58 },
  { name: "AWS", badge: "AWS", weight: 1.0 },
  { name: "DigitalOcean", badge: "DO", weight: 1.0 },
  { name: "Postman", badge: "PM", weight: 1.0 },
  { name: "IntelliJ IDEA", badge: "IJ", weight: 1.0 },
  { name: "React", badge: "RE", weight: 1.05 },
  { name: "TypeScript", badge: "TS", weight: 1.38 },
  { name: "Tailwind CSS", badge: "TW", weight: 1.52 },
];

const FREELANCE_TECH_STACK: TechItem[] = [
  { name: "Java", badge: "JV", weight: 1.0 },
  { name: "Spring Boot", badge: "SB", weight: 1.0 },
  { name: "HTML", badge: "HT", weight: 1.0 },
  { name: "CSS", badge: "CS", weight: 1.0 },
  { name: "JavaScript", badge: "JS", weight: 1.0 },
  { name: "React", badge: "RE", weight: 1.0 },
  { name: "TypeScript", badge: "TS", weight: 1.0 },
  { name: "Next.js", badge: "NX", weight: 1.0 },
  { name: "Tailwind CSS", badge: "TW", weight: 1.0 },
  { name: "Python", badge: "PY", weight: 1.0 },
  { name: "Node.js", badge: "ND", weight: 1.0 },
  { name: "WordPress", badge: "WP", weight: 1.0 },
  { name: "Web Scraping", badge: "WS", weight: 1.0 },
  { name: "REST API", badge: "API", weight: 1.0 },
  { name: "PostgreSQL", badge: "PG", weight: 1.0 },
];

const WORK_BACK_PHRASES = [
  "Layered Architecture",
  "SOLID Principles",
  "OWASP Top 10",
  "JWT & MFA",
  "AES-256-GCM",
  "Audit Logging",
  "Clean APIs",
];

const FREELANCE_BACK_PHRASES = [
  "Custom Web Apps",
  "API Integrations",
  "SEO Ready",
  "Web Scraping",
  "Bug Fixes",
  "Fast Loading",
  "Responsive UI",
  "Clean Code",
];

const IS_FREELANCE_MODE =
  process.env.NEXT_PUBLIC_PORTFOLIO_MODE?.toLowerCase() === "freelance";

const TECH_STACK = IS_FREELANCE_MODE ? FREELANCE_TECH_STACK : WORK_TECH_STACK;
const BACK_PHRASES = IS_FREELANCE_MODE
  ? FREELANCE_BACK_PHRASES
  : WORK_BACK_PHRASES;

const TOTAL_TECH_WEIGHT = TECH_STACK.reduce(
  (sum, item) => sum + item.weight,
  0
);
const TECH_OFFSETS = TECH_STACK.map((item, idx) => {
  const before = TECH_STACK.slice(0, idx).reduce((sum, x) => sum + x.weight, 0);
  return (before + item.weight / 2) / TOTAL_TECH_WEIGHT;
});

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

const DEVICON_BASE = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";

const TECH_ICON_URLS: Record<string, string> = {
  Java: `${DEVICON_BASE}/java/java-original.svg`,
  "Spring Boot": `${DEVICON_BASE}/spring/spring-original.svg`,
  "Spring Security": `${DEVICON_BASE}/spring/spring-original.svg`,
  PostgreSQL: `${DEVICON_BASE}/postgresql/postgresql-original.svg`,
  "JPA / Hibernate": `${DEVICON_BASE}/hibernate/hibernate-original.svg`,
  JUnit: `${DEVICON_BASE}/junit/junit-original.svg`,
  Docker: `${DEVICON_BASE}/docker/docker-original.svg`,
  "GitHub Actions": `${DEVICON_BASE}/githubactions/githubactions-original.svg`,
  DigitalOcean: `${DEVICON_BASE}/digitalocean/digitalocean-original.svg`,
  Postman: `${DEVICON_BASE}/postman/postman-original.svg`,
  "IntelliJ IDEA": `${DEVICON_BASE}/intellij/intellij-original.svg`,
  React: `${DEVICON_BASE}/react/react-original.svg`,
  TypeScript: `${DEVICON_BASE}/typescript/typescript-original.svg`,
  "Tailwind CSS": `${DEVICON_BASE}/tailwindcss/tailwindcss-original.svg`,
  HTML: `${DEVICON_BASE}/html5/html5-original.svg`,
  CSS: `${DEVICON_BASE}/css3/css3-original.svg`,
  JavaScript: `${DEVICON_BASE}/javascript/javascript-original.svg`,
  "Next.js": `${DEVICON_BASE}/nextjs/nextjs-original.svg`,
  Python: `${DEVICON_BASE}/python/python-original.svg`,
  "Node.js": `${DEVICON_BASE}/nodejs/nodejs-original.svg`,
  WordPress: `${DEVICON_BASE}/wordpress/wordpress-plain.svg`,
  "Web Scraping": `${DEVICON_BASE}/playwright/playwright-original.svg`,
  "REST API": `${DEVICON_BASE}/openapi/openapi-original.svg`,
};

function TechIcon({ name }: { name: string }) {
  if (name === "AWS") {
    return (
      <svg viewBox="0 0 36 24" fill="none" aria-hidden="true" className="h-[14px] w-[20px]">
        <text
          x="18"
          y="13"
          textAnchor="middle"
          fill="#232F3E"
          fontSize="12"
          fontWeight="800"
          fontFamily="sans-serif"
          letterSpacing="-0.5"
        >
          aws
        </text>
        <path
          d="M5 17.5 C12 22.2, 23 22.2, 30 17.5"
          stroke="#FF9900"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M27.6 16.4 L31 17.3 L29.4 20.4"
          stroke="#FF9900"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  const iconUrl = TECH_ICON_URLS[name];
  if (iconUrl) {
    return (
      /* eslint-disable-next-line @next/next/no-img-element */
      <img
        src={iconUrl}
        alt=""
        width={18}
        height={18}
        loading="lazy"
        decoding="async"
        className="h-[18px] w-[18px] object-contain"
      />
    );
  }
  return (
    <span className="text-[8.5px] font-black tracking-tighter text-[#062035]">
      {TECH_STACK.find((t) => t.name === name)?.badge ?? "JS"}
    </span>
  );
}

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
  const frontItemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const backItemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const stageEl = stageRef.current;
    if (!stageEl) return;

    let rafId = 0;
    let last = performance.now();
    let phasePxF = 0;
    let phasePxB = 0;
    let isVisible = false;

    let frontArcLen = 1600;
    let loopLenF = 1600;
    let frontCentersPx: number[] = [];

    let backArcLen = 1600;
    let loopLenB = 1600;
    let backCentersPx: number[] = [];

    const getTrueArcLength = (lut: CurveSample[], sx: number, sy: number) => {
      let len = 0;
      for (let i = 1; i < lut.length; i++) {
        len += Math.hypot(
          (lut[i].x - lut[i - 1].x) * sx,
          (lut[i].y - lut[i - 1].y) * sy
        );
      }
      return len || 1;
    };

    const recomputeOffsets = () => {
      const sx = stageEl.offsetWidth / 1440;
      const sy = stageEl.offsetHeight / 210;

      // Exact 1:1 screen-pixel layout for front navy ribbon pills
      const fWidths = TECH_STACK.map(
        (_, i) => frontItemRefs.current[i]?.offsetWidth || 130
      );
      const totalF = fWidths.reduce((sum, w) => sum + w, 0);
      frontArcLen = getTrueArcLength(FRONT_LUT, sx, sy);
      const minGapF = 36;
      const maxPillF = Math.max(...fWidths, 120);
      // Reserve extra off-screen margin so pills enter/exit cleanly without popping
      loopLenF = Math.max(
        frontArcLen + maxPillF + minGapF,
        totalF + TECH_STACK.length * minGapF
      );
      const gapF = (loopLenF - totalF) / TECH_STACK.length;
      let accF = 0;
      frontCentersPx = fWidths.map((w) => {
        const center = accF + w / 2;
        accF += w + gapF;
        return center;
      });

      // Exact 1:1 screen-pixel layout for back sky-blue ribbon phrases
      const bWidths = BACK_PHRASES.map(
        (_, i) => backItemRefs.current[i]?.offsetWidth || 140
      );
      const totalB = bWidths.reduce((sum, w) => sum + w, 0);
      backArcLen = getTrueArcLength(BACK_LUT, sx, sy);
      const minGapB = 48;
      const maxPhraseB = Math.max(...bWidths, 140);
      loopLenB = Math.max(
        backArcLen + maxPhraseB + minGapB,
        totalB + BACK_PHRASES.length * minGapB
      );
      const gapB = (loopLenB - totalB) / BACK_PHRASES.length;
      let accB = 0;
      backCentersPx = bWidths.map((w) => {
        const center = accB + w / 2;
        accB += w + gapB;
        return center;
      });
    };

    const renderFrame = () => {
      const w = stageEl.offsetWidth;
      const h = stageEl.offsetHeight;
      const sx = w / 1440;
      const sy = h / 210;

      // Front navy ribbon moves RIGHT → LEFT at constant 1:1 pixels/sec
      for (let idx = 0; idx < TECH_STACK.length; idx++) {
        const el = frontItemRefs.current[idx];
        if (!el) continue;
        const pos =
          (((frontCentersPx[idx] - phasePxF) % loopLenF) + loopLenF) % loopLenF;
        if (pos > frontArcLen) {
          el.style.transform = "translate3d(-9999px, 0, 0)";
          continue;
        }
        const s = pos / frontArcLen;
        const pt = sampleByArcLength(FRONT_LUT, s);
        const px = pt.x * sx;
        const py = pt.y * sy;
        el.style.transform = `translate3d(${px.toFixed(2)}px, ${py.toFixed(2)}px, 0) translate(-50%, -50%) rotate(${pt.angleDeg.toFixed(2)}deg)`;
      }

      // Back sky-blue ribbon moves LEFT → RIGHT at constant 1:1 pixels/sec
      for (let idx = 0; idx < BACK_PHRASES.length; idx++) {
        const el = backItemRefs.current[idx];
        if (!el) continue;
        const pos =
          (((backCentersPx[idx] + phasePxB) % loopLenB) + loopLenB) % loopLenB;
        if (pos > backArcLen) {
          el.style.transform = "translate3d(-9999px, 0, 0)";
          continue;
        }
        const s = pos / backArcLen;
        const pt = sampleByArcLength(BACK_LUT, s);
        const px = pt.x * sx;
        const py = pt.y * sy;
        el.style.transform = `translate3d(${px.toFixed(2)}px, ${py.toFixed(2)}px, 0) translate(-50%, -50%) rotate(${pt.angleDeg.toFixed(2)}deg)`;
      }
    };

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

      phasePxF = (phasePxF + dt * 52) % loopLenF;
      phasePxB = (phasePxB + dt * 38) % loopLenB;

      renderFrame();

      rafId = requestAnimationFrame(tick);
    };

    recomputeOffsets();
    renderFrame();

    // Re-measure after custom fonts finish loading & after short layout settle
    let fontCancelled = false;
    document.fonts?.ready.then(() => {
      if (fontCancelled) return;
      recomputeOffsets();
      renderFrame();
    });
    const settleTimer = window.setTimeout(() => {
      recomputeOffsets();
      renderFrame();
    }, 150);

    const ro = new ResizeObserver(() => {
      recomputeOffsets();
      renderFrame();
    });
    ro.observe(stageEl);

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
      fontCancelled = true;
      window.clearTimeout(settleTimer);
      stopLoop();
      ro.disconnect();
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
              style={{ transform: "translate3d(-9999px, 0, 0)" }}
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
              style={{ transform: "translate3d(-9999px, 0, 0)" }}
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
      </div>
    </section>
  );
}
