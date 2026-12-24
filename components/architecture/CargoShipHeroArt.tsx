"use client";

import { useRef } from "react";
import {
  motion,
  useInView,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";

interface ContainerSpec {
  label: string;
  col: number; // 0..4
  row: number; // 0 = bottom, 1 = top
  frontTop: string;
  frontBottom: string;
  roof: string;
  side: string;
}

const CONTAINERS: ContainerSpec[] = [
  // Bottom row (Core Backend, Data & Infra)
  {
    label: "Java",
    col: 0,
    row: 0,
    frontTop: "#1a689e",
    frontBottom: "#10456b",
    roof: "#3b98d1",
    side: "#0b314e",
  },
  {
    label: "Spring Boot",
    col: 1,
    row: 0,
    frontTop: "#1e74ad",
    frontBottom: "#134e78",
    roof: "#4aa6db",
    side: "#0d3857",
  },
  {
    label: "PostgreSQL",
    col: 2,
    row: 0,
    frontTop: "#186294",
    frontBottom: "#0f4063",
    roof: "#3891c7",
    side: "#0a2d47",
  },
  {
    label: "JWT · RBAC",
    col: 3,
    row: 0,
    frontTop: "#1d70a6",
    frontBottom: "#124a73",
    roof: "#45a0d6",
    side: "#0c3554",
  },
  {
    label: "Docker",
    col: 4,
    row: 0,
    frontTop: "#1b699e",
    frontBottom: "#104469",
    roof: "#3f9ad1",
    side: "#0b304c",
  },
  // Top row (Frontend, Security & Tooling)
  {
    label: "React",
    col: 0,
    row: 1,
    frontTop: "#2787c4",
    frontBottom: "#185d8d",
    roof: "#66baf0",
    side: "#11446b",
  },
  {
    label: "TypeScript",
    col: 1,
    row: 1,
    frontTop: "#2d91cf",
    frontBottom: "#1b6699",
    roof: "#74c4f2",
    side: "#134b75",
  },
  {
    label: "Tailwind CSS",
    col: 2,
    row: 1,
    frontTop: "#2483bd",
    frontBottom: "#165985",
    roof: "#5fb4e8",
    side: "#104063",
  },
  {
    label: "Spring Sec.",
    col: 3,
    row: 1,
    frontTop: "#2b8cc9",
    frontBottom: "#1a6294",
    roof: "#6ec0f0",
    side: "#12486e",
  },
  {
    label: "Git",
    col: 4,
    row: 1,
    frontTop: "#227eb8",
    frontBottom: "#155580",
    roof: "#58afe3",
    side: "#0f3d5e",
  },
];

function LevelContainer({ c }: { c: ContainerSpec }) {
  const x = 160 + c.col * 78;
  const w = 75;
  const h = 42;
  const y = 178 - c.row * (h + 3);
  const dx = 18;
  const dy = -12;
  const gradId = `ship-cont-${c.row}-${c.col}`;

  return (
    <g className="transition-transform duration-300 ease-out hover:-translate-y-1.5 cursor-pointer">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={c.frontTop} />
          <stop offset="100%" stopColor={c.frontBottom} />
        </linearGradient>
      </defs>

      <polygon
        points={`${x},${y} ${x + dx},${y + dy} ${x + w + dx},${y + dy} ${x + w},${y}`}
        fill={c.roof}
        stroke="#bae6fd"
        strokeOpacity="0.45"
        strokeWidth="0.8"
      />
      <polygon
        points={`${x + w},${y} ${x + w + dx},${y + dy} ${x + w + dx},${y + h + dy} ${x + w},${y + h}`}
        fill={c.side}
        stroke="#7dd3fc"
        strokeOpacity="0.28"
        strokeWidth="0.7"
      />
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="1.5"
        fill={`url(#${gradId})`}
        stroke="#bae6fd"
        strokeOpacity="0.52"
        strokeWidth="0.9"
      />

      {[12, 22, 32, 42, 52, 62].map((rx) => (
        <line
          key={rx}
          x1={x + rx}
          y1={y + 4}
          x2={x + rx}
          y2={y + h - 4}
          stroke="#041524"
          strokeOpacity="0.16"
          strokeWidth="1.1"
        />
      ))}

      <circle cx={x + 4} cy={y + 4} r="1" fill="#e0f2fe" fillOpacity="0.45" />
      <circle cx={x + w - 4} cy={y + 4} r="1" fill="#e0f2fe" fillOpacity="0.45" />
      <circle cx={x + 4} cy={y + h - 4} r="1" fill="#e0f2fe" fillOpacity="0.35" />
      <circle cx={x + w - 4} cy={y + h - 4} r="1" fill="#e0f2fe" fillOpacity="0.35" />

      <line
        x1={x + 3}
        y1={y + 1.2}
        x2={x + w - 3}
        y2={y + 1.2}
        stroke="#e0f2fe"
        strokeOpacity="0.42"
        strokeWidth="1"
      />

      <text
        x={x + w / 2}
        y={y + h / 2 + 0.5}
        textAnchor="middle"
        dominantBaseline="middle"
        fill="#f0f9ff"
        fontSize={c.label.length > 11 ? "9" : "10.3"}
        fontWeight="700"
        letterSpacing="0.01em"
      >
        {c.label}
      </text>
    </g>
  );
}

// 57 steel chain links dropping from y=240 deep into the white 2nd section (#blueprints)
const CHAIN_LINKS = Array.from({ length: 57 }, (_, i) => i);

export default function CargoShipHeroArt({
  scrollProgress,
}: {
  scrollProgress: MotionValue<number>;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(wrapRef, { amount: 0.05 });

  // Smooth spring response to user scroll
  const smoothProgress = useSpring(scrollProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.35,
  });

  // Phase 1 (0 -> 0.42): Anchor rises cleanly from deep inside the 2nd section up into the hawsepipe
  const anchorLiftY = useTransform(smoothProgress, [0, 0.42], [0, -364]);

  // Phase 2 (0.28 -> 1.0): Ship sails forward to the RIGHT completely off-screen like a passing car
  const shipSailX = useTransform(smoothProgress, [0.28, 1], [0, 960]);

  return (
    <div
      ref={wrapRef}
      className="relative w-full max-w-[720px] lg:ml-auto lg:translate-x-4 select-none"
    >
      <svg
        viewBox="0 0 700 340"
        fill="none"
        role="img"
        aria-label="Sleek level cargo ship facing right with anchor reaching the next section that lifts and sails away on scroll"
        className="relative z-10 h-auto w-full overflow-visible"
      >
        <defs>
          <linearGradient id="hullMainGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#144b78" />
            <stop offset="55%" stopColor="#0b2f4f" />
            <stop offset="100%" stopColor="#061d33" />
          </linearGradient>
          <linearGradient id="hullBowGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#1c6299" />
            <stop offset="100%" stopColor="#092845" />
          </linearGradient>
          <linearGradient id="bridgeFace" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f8fcff" />
            <stop offset="100%" stopColor="#c9e5f7" />
          </linearGradient>
          <linearGradient id="bridgeSideFace" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#a0cef0" />
            <stop offset="100%" stopColor="#69add9" />
          </linearGradient>
          <linearGradient id="anchorMetal" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#38bdf8" />
            <stop offset="45%" stopColor="#0e476e" />
            <stop offset="100%" stopColor="#062035" />
          </linearGradient>
          <linearGradient id="shipWaveGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0e4b78" stopOpacity="0.88" />
            <stop offset="55%" stopColor="#072742" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#062035" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="crestGlow" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0" />
            <stop offset="18%" stopColor="#38bdf8" stopOpacity="0.55" />
            <stop offset="50%" stopColor="#bae6fd" stopOpacity="0.9" />
            <stop offset="82%" stopColor="#38bdf8" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0" />
          </linearGradient>

          {/* Horizontal fade gradient + mask so wave edges dissolve smoothly */}
          <linearGradient id="waveSideFadeGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#000000" />
            <stop offset="16%" stopColor="#ffffff" />
            <stop offset="84%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#000000" />
          </linearGradient>
          <mask id="waveEdgeFade" maskUnits="userSpaceOnUse" x="0" y="0" width="700" height="340">
            <rect x="0" y="0" width="700" height="340" fill="url(#waveSideFadeGrad)" />
          </mask>

          {/* Clip chain cleanly at the bow hawsepipe so links reel inside the ship when lifting */}
          <clipPath id="hawsepipeClip">
            <rect x="572" y="241" width="72" height="560" />
          </clipPath>
        </defs>

        {/* 1) Distant back ocean swell behind the ship hull (softly faded on both ends) */}
        <g mask="url(#waveEdgeFade)">
          <motion.path
            animate={isInView ? { x: [-14, 14, -14] } : { x: 0 }}
            transition={
              isInView
                ? { duration: 7.5, repeat: Infinity, ease: "easeInOut" }
                : { duration: 0.2 }
            }
            d="M-30 278 C80 264, 200 286, 350 274 C500 262, 620 284, 730 272"
            stroke="url(#crestGlow)"
            strokeOpacity="0.4"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
        </g>

        {/* 2) Cargo Ship facing RIGHT (Bridge on LEFT, Bow + Anchor facing RIGHT) */}
        <motion.g style={{ x: shipSailX }}>
          {/* Idle ocean bobbing */}
          <motion.g
            animate={
              isInView
                ? { y: [0, -3.5, 0, 2, 0], rotate: [-0.4, 0.48, -0.3, 0.3, -0.4] }
                : { y: 0, rotate: 0 }
            }
            transition={
              isInView
                ? { duration: 5.8, repeat: Infinity, ease: "easeInOut" }
                : { duration: 0.2 }
            }
            style={{ transformOrigin: "340px 250px" }}
          >
            {/* Exhaust Funnel + Radar Mast + Gentle Steam */}
            <g>
              {isInView &&
                [0, 1].map((s) => (
                  <motion.circle
                    key={s}
                    cx={112 + s * 6}
                    cy={106}
                    r={3.5 + s * 1.5}
                    fill="#bae6fd"
                    initial={{ y: 0, x: 0, opacity: 0, scale: 0.55 }}
                    animate={{
                      y: [-2, -24 - s * 8],
                      x: [0, -16 - s * 8],
                      opacity: [0, 0.22, 0],
                      scale: [0.55, 1.6],
                    }}
                    transition={{
                      duration: 3.4 + s * 0.9,
                      delay: s * 1.5,
                      repeat: Infinity,
                      ease: "easeOut",
                    }}
                  />
                ))}

              <polygon
                points="102,114 122,114 126,154 98,154"
                fill="#0e476e"
                stroke="#7dd3fc"
                strokeOpacity="0.45"
                strokeWidth="0.9"
              />
              <polygon
                points="102,114 114,106 134,106 122,114"
                fill="#38bdf8"
              />
              <rect
                x="100"
                y="124"
                width="23.5"
                height="4.5"
                fill="#bae6fd"
                fillOpacity="0.72"
              />

              <line
                x1="92"
                y1="96"
                x2="92"
                y2="62"
                stroke="#bae6fd"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <line
                x1="80"
                y1="76"
                x2="104"
                y2="76"
                stroke="#bae6fd"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
              <motion.circle
                cx="92"
                cy="60"
                r="2.6"
                fill="#7dd3fc"
                animate={isInView ? { opacity: [0.35, 1, 0.35] } : { opacity: 0.7 }}
                transition={
                  isInView
                    ? { duration: 2.1, repeat: Infinity, ease: "easeInOut" }
                    : { duration: 0.2 }
                }
              />
            </g>

            {/* Multi-Tier Bridge Superstructure */}
            <g>
              <polygon
                points="64,96 82,84 140,84 122,96"
                fill="#ffffff"
                stroke="#bae6fd"
                strokeWidth="0.8"
              />
              <rect
                x="64"
                y="96"
                width="58"
                height="28"
                fill="url(#bridgeFace)"
                stroke="#9fd4f4"
                strokeWidth="0.9"
              />
              <polygon
                points="122,96 140,84 140,112 122,124"
                fill="url(#bridgeSideFace)"
                stroke="#7dd3fc"
                strokeOpacity="0.45"
                strokeWidth="0.8"
              />
              {[71, 82, 93, 104, 113].map((wx, i) => (
                <rect
                  key={wx}
                  x={wx}
                  y="104"
                  width={i === 4 ? 5 : 7}
                  height="6.5"
                  rx="1"
                  fill={i === 1 || i === 2 ? "#38bdf8" : "#062035"}
                  fillOpacity={i === 1 || i === 2 ? "0.85" : "0.92"}
                />
              ))}

              <polygon
                points="52,124 70,112 152,112 134,124"
                fill="#e6f4fd"
                stroke="#bae6fd"
                strokeWidth="0.8"
              />
              <rect
                x="52"
                y="124"
                width="82"
                height="96"
                fill="url(#bridgeFace)"
                stroke="#9fd4f4"
                strokeWidth="0.9"
              />
              <polygon
                points="134,124 152,112 152,208 134,220"
                fill="url(#bridgeSideFace)"
                stroke="#7dd3fc"
                strokeOpacity="0.45"
                strokeWidth="0.8"
              />
              {[0, 1, 2].map((r) =>
                [62, 78, 94, 110].map((wx, c) => (
                  <rect
                    key={`${r}-${c}`}
                    x={wx}
                    y={138 + r * 22}
                    width="9"
                    height="7"
                    rx="1.2"
                    fill={r === 1 && c === 2 ? "#38bdf8" : "#062035"}
                    fillOpacity={r === 1 && c === 2 ? "0.75" : "0.86"}
                  />
                ))
              )}
            </g>

            {/* Main Ship Deck Surface */}
            <polygon
              points="36,220 56,208 654,208 630,220"
              fill="#0d3c61"
              stroke="#7dd3fc"
              strokeOpacity="0.5"
              strokeWidth="1"
            />

            {/* Forward Bow Mast */}
            <line
              x1="612"
              y1="210"
              x2="612"
              y2="174"
              stroke="#bae6fd"
              strokeOpacity="0.72"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <circle cx="612" cy="172" r="2.2" fill="#7dd3fc" />

            {/* 10 Crisp Level Shipping Containers */}
            {CONTAINERS.map((c) => (
              <LevelContainer key={c.label} c={c} />
            ))}

            {/* Sculpted Steel Cargo Ship Hull */}
            <path
              d="M36 220 H576 L588 292 H64 C48 272, 40 248, 36 220 Z"
              fill="url(#hullMainGrad)"
              stroke="#5cb8eb"
              strokeOpacity="0.62"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />
            <path
              d="M576 220 H654 C638 250, 622 276, 608 292 H588 L576 220 Z"
              fill="url(#hullBowGrad)"
              stroke="#7dd3fc"
              strokeOpacity="0.62"
              strokeWidth="1.2"
              strokeLinejoin="round"
            />

            {/* Bulkhead horizontal channel rails */}
            <line
              x1="82"
              y1="227"
              x2="570"
              y2="227"
              stroke="#7dd3fc"
              strokeOpacity="0.22"
              strokeWidth="1"
            />
            <line
              x1="84"
              y1="265"
              x2="572"
              y2="265"
              stroke="#7dd3fc"
              strokeOpacity="0.24"
              strokeWidth="1.1"
            />

            {/* Classic crimson cargo waterline stripe */}
            <path
              d="M52 276 H616"
              stroke="#e11d48"
              strokeOpacity="0.62"
              strokeWidth="2.4"
            />
            <path
              d="M56 280 H613"
              stroke="#38bdf8"
              strokeOpacity="0.45"
              strokeWidth="1.2"
            />

            {/* 3 Inset Core Architecture Foundation Plates with Corner Rivets */}
            {[
              { x: 96, w: 138, label: "SOLID Principles" },
              { x: 256, w: 138, label: "Design Patterns" },
              { x: 416, w: 142, label: "Clean Architecture" },
            ].map((p) => (
              <g key={p.label}>
                <rect
                  x={p.x}
                  y={232}
                  width={p.w}
                  height={28}
                  rx="4"
                  fill="#04182b"
                  fillOpacity="0.92"
                  stroke="#5cb8eb"
                  strokeOpacity="0.58"
                  strokeWidth="1"
                />
                <circle cx={p.x + 5.5} cy={237.5} r="1.25" fill="#7dd3fc" fillOpacity="0.5" />
                <circle cx={p.x + p.w - 5.5} cy={237.5} r="1.25" fill="#7dd3fc" fillOpacity="0.5" />
                <circle cx={p.x + 5.5} cy={254.5} r="1.25" fill="#7dd3fc" fillOpacity="0.5" />
                <circle cx={p.x + p.w - 5.5} cy={254.5} r="1.25" fill="#7dd3fc" fillOpacity="0.5" />

                <text
                  x={p.x + p.w / 2}
                  y={246.5}
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fill="#e0f2fe"
                  fontSize="10.2"
                  fontWeight="700"
                  letterSpacing="0.015em"
                >
                  {p.label}
                </text>
              </g>
            ))}

            {/* Raised Vertical Steel Bulkhead Seam Dividers */}
            {[245, 405].map((dx) => (
              <g key={dx}>
                <line
                  x1={dx + 1.8}
                  y1={227}
                  x2={dx + 1.8}
                  y2={273}
                  stroke="#020c17"
                  strokeOpacity="0.7"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <line
                  x1={dx}
                  y1={227}
                  x2={dx}
                  y2={273}
                  stroke="#5cb8eb"
                  strokeOpacity="0.72"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                />
                <line
                  x1={dx - 0.5}
                  y1={229}
                  x2={dx - 0.5}
                  y2={262}
                  stroke="#e0f2fe"
                  strokeOpacity="0.32"
                  strokeWidth="0.9"
                />
              </g>
            ))}

            {/* Bow Hawsepipe Hole */}
            <ellipse
              cx="608"
              cy="241"
              rx="5.4"
              ry="3.8"
              fill="#031220"
              stroke="#7dd3fc"
              strokeOpacity="0.75"
              strokeWidth="1.2"
            />

            {/* Scroll-Driven Long Anchor Chain + Heavy Steel Anchor reaching deep into the 2nd section */}
            <g clipPath="url(#hawsepipeClip)">
              <motion.g style={{ y: anchorLiftY }}>
                {CHAIN_LINKS.map((idx) => (
                  <ellipse
                    key={idx}
                    cx="608"
                    cy={246 + idx * 6.5}
                    rx={idx % 2 === 0 ? 2.5 : 1.5}
                    ry="3.8"
                    fill="none"
                    stroke={idx < 16 ? "#9fd4f4" : "#0e476e"}
                    strokeWidth="1.6"
                  />
                ))}

                {/* Heavy Steel Anchor resting clearly deep in the white 2nd section at rest */}
                <g transform="translate(0, 362)">
                  <circle
                    cx="608"
                    cy="260"
                    r="4.2"
                    fill="none"
                    stroke="#0e476e"
                    strokeWidth="2.2"
                  />
                  <line
                    x1="595"
                    y1="268"
                    x2="621"
                    y2="268"
                    stroke="url(#anchorMetal)"
                    strokeWidth="3.4"
                    strokeLinecap="round"
                  />
                  <line
                    x1="608"
                    y1="264"
                    x2="608"
                    y2="294"
                    stroke="url(#anchorMetal)"
                    strokeWidth="3.6"
                    strokeLinecap="round"
                  />
                  <path
                    d="M589 283 C592 299, 608 303, 608 294 C608 303, 624 299, 627 283"
                    fill="none"
                    stroke="url(#anchorMetal)"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <polygon points="586,284 590,275 595,283" fill="#0e476e" />
                  <polygon points="630,284 626,275 621,283" fill="#0e476e" />
                  <circle cx="608" cy="296" r="1.6" fill="#7dd3fc" />
                </g>
              </motion.g>
            </g>
          </motion.g>
        </motion.g>

        {/* 3) Integrated Foreground Ocean Waves with smooth left/right edge fade */}
        <g mask="url(#waveEdgeFade)">
          <motion.g
            animate={isInView ? { x: [14, -14, 14] } : { x: 0 }}
            transition={
              isInView
                ? { duration: 6, repeat: Infinity, ease: "easeInOut" }
                : { duration: 0.2 }
            }
          >
            <path
              d="M-40 282 C70 270, 160 294, 260 281 C360 268, 460 294, 560 280 C630 270, 685 288, 740 278 V342 H-40 Z"
              fill="url(#shipWaveGrad)"
            />
            <path
              d="M-40 282 C70 270, 160 294, 260 281 C360 268, 460 294, 560 280 C630 270, 685 288, 740 278"
              stroke="url(#crestGlow)"
              strokeWidth="2.2"
              strokeLinecap="round"
              fill="none"
            />
          </motion.g>

          <motion.g
            animate={isInView ? { x: [-12, 12, -12] } : { x: 0 }}
            transition={
              isInView
                ? { duration: 4.8, repeat: Infinity, ease: "easeInOut" }
                : { duration: 0.2 }
            }
          >
            <path
              d="M-10 302 C120 292, 240 310, 360 298 C480 286, 595 308, 710 296"
              stroke="url(#crestGlow)"
              strokeOpacity="0.45"
              strokeWidth="1.5"
              strokeLinecap="round"
              fill="none"
            />
            {/* Bow spray splashes near the right-facing bow */}
            <circle cx="628" cy="276" r="2" fill="#e0f2fe" opacity="0.65" />
            <circle cx="640" cy="269" r="1.4" fill="#bae6fd" opacity="0.5" />
            <circle cx="618" cy="284" r="1.6" fill="#7dd3fc" opacity="0.55" />
          </motion.g>
        </g>
      </svg>
    </div>
  );
}
