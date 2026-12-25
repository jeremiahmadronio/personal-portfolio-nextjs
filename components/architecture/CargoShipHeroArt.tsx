"use client";

import { motion } from "framer-motion";

interface ContainerSpec {
  label: string;
  col: number; // 0..4
  row: number; // 0 = bottom, 1 = top
  frontTop: string;
  frontBottom: string;
  roof: string;
  side: string;
  textColor?: string;
}

const CONTAINERS: ContainerSpec[] = [
  // Bottom row (Core Backend, Data & Infra — matched to What's in the cargo. palette)
  {
    label: "Java",
    col: 0,
    row: 0,
    frontTop: "#0a2d4a",
    frontBottom: "#061d30",
    roof: "#1a5682",
    side: "#041422",
    textColor: "#f0f9ff",
  },
  {
    label: "Spring Boot",
    col: 1,
    row: 0,
    frontTop: "#115482",
    frontBottom: "#0c3c5e",
    roof: "#2b7cb3",
    side: "#082942",
    textColor: "#f0f9ff",
  },
  {
    label: "PostgreSQL",
    col: 2,
    row: 0,
    frontTop: "#89c9ee",
    frontBottom: "#67b0dc",
    roof: "#b7e1f7",
    side: "#4a8fb8",
    textColor: "#062035",
  },
  {
    label: "JWT · RBAC",
    col: 3,
    row: 0,
    frontTop: "#0e4a73",
    frontBottom: "#093352",
    roof: "#2773a6",
    side: "#062238",
    textColor: "#f0f9ff",
  },
  {
    label: "Docker",
    col: 4,
    row: 0,
    frontTop: "#dce6ef",
    frontBottom: "#c3d2df",
    roof: "#f0f5fa",
    side: "#9db1c2",
    textColor: "#062035",
  },
  // Top row (Frontend, Security & Tooling — matched to What's in the cargo. palette)
  {
    label: "React",
    col: 0,
    row: 1,
    frontTop: "#0e4a73",
    frontBottom: "#093352",
    roof: "#2a76a8",
    side: "#062238",
    textColor: "#f0f9ff",
  },
  {
    label: "TypeScript",
    col: 1,
    row: 1,
    frontTop: "#7ec2ea",
    frontBottom: "#5ca6d4",
    roof: "#a9daf5",
    side: "#4284ad",
    textColor: "#062035",
  },
  {
    label: "Tailwind CSS",
    col: 2,
    row: 1,
    frontTop: "#aad7f4",
    frontBottom: "#89c0e6",
    roof: "#cde8f9",
    side: "#689ec2",
    textColor: "#062035",
  },
  {
    label: "Spring Sec.",
    col: 3,
    row: 1,
    frontTop: "#08243b",
    frontBottom: "#051726",
    roof: "#174b73",
    side: "#03101b",
    textColor: "#f0f9ff",
  },
  {
    label: "Git",
    col: 4,
    row: 1,
    frontTop: "#d6e1eb",
    frontBottom: "#b9cad9",
    roof: "#ebf1f7",
    side: "#96aac0",
    textColor: "#062035",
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
        fill={c.textColor ?? "#f0f9ff"}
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
const CHAIN_LINKS = Array.from({ length: 12 }, (_, i) => i);

export default function CargoShipHeroArt() {
  return (
    <div className="relative w-full max-w-[900px] translate-y-10 sm:translate-y-12 lg:ml-auto lg:translate-x-10 lg:translate-y-12 lg:scale-[1.2] lg:origin-bottom-right select-none">
      <svg
        viewBox="0 0 700 340"
        fill="none"
        role="img"
        aria-label="Sleek level cargo ship carrying core backend stack and architecture principles"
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
            <stop offset="0%" stopColor="#14507a" />
            <stop offset="50%" stopColor="#09304d" />
            <stop offset="100%" stopColor="#062035" />
          </linearGradient>

          {/* Clip chain cleanly at the bow hawsepipe so links reel inside the ship when lifting */}
          <clipPath id="hawsepipeClip">
            <rect x="572" y="241" width="72" height="560" />
          </clipPath>
        </defs>

        {/* 2) Cargo Ship facing RIGHT — gently bobbing in place inside the ocean */}
        <g>
          <motion.g
            animate={{ y: [0, -4, 0, 2.5, 0], rotate: [-0.35, 0.45, -0.25, 0.25, -0.35] }}
            transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut" }}
            style={{ transformOrigin: "340px 270px" }}
            className="will-change-transform"
          >
            {/* Exhaust Funnel + Radar Mast */}
            <g>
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
                stroke="#0b3b5c"
                strokeWidth="1.9"
                strokeLinecap="round"
              />
              <line
                x1="80"
                y1="76"
                x2="104"
                y2="76"
                stroke="#0b3b5c"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
              <circle cx="92" cy="60" r="2.8" fill="#2d8ec7" />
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
              stroke="#0b3b5c"
              strokeWidth="1.7"
              strokeLinecap="round"
            />
            <circle cx="612" cy="172" r="2.4" fill="#2d8ec7" />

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

            {/* Clean ocean-blue waterline stripe */}
            <path
              d="M56 280 H613"
              stroke="#38bdf8"
              strokeOpacity="0.5"
              strokeWidth="1.4"
            />

            {/* 3 Inset Core Architecture Foundation Plates with Corner Rivets */}
            {[
              { x: 96, w: 138, label: "SOLID Principles" },
              { x: 256, w: 138, label: "Design Patterns" },
              { x: 416, w: 142, label: "Layered Architecture" },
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

            {/* Anchor Chain + Heavy Steel Anchor standing out cleanly on light ocean water */}
            <g clipPath="url(#hawsepipeClip)">
              <g>
                {CHAIN_LINKS.map((idx) => (
                  <ellipse
                    key={idx}
                    cx="608"
                    cy={246 + idx * 6.5}
                    rx={idx % 2 === 0 ? 2.5 : 1.5}
                    ry="3.8"
                    fill="none"
                    stroke="#0b3b5c"
                    strokeWidth="1.7"
                  />
                ))}

                {/* Heavy Steel Anchor connected straight to the last chain link (solid crisp strokes) */}
                <g transform="translate(0, 61)">
                  <circle
                    cx="608"
                    cy="260"
                    r="4.2"
                    fill="none"
                    stroke="#0b3b5c"
                    strokeWidth="2.4"
                  />
                  {/* Horizontal crossbar (stock) */}
                  <line
                    x1="595"
                    y1="268"
                    x2="621"
                    y2="268"
                    stroke="#062035"
                    strokeWidth="3.6"
                    strokeLinecap="round"
                  />
                  {/* Vertical shank */}
                  <line
                    x1="608"
                    y1="264"
                    x2="608"
                    y2="294"
                    stroke="#062035"
                    strokeWidth="3.8"
                    strokeLinecap="round"
                  />
                  {/* Curved flukes arm */}
                  <path
                    d="M589 283 C592 299, 608 303, 608 294 C608 303, 624 299, 627 283"
                    fill="none"
                    stroke="#0b3b5c"
                    strokeWidth="3.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <polygon points="586,284 590,275 595,283" fill="#062035" />
                  <polygon points="630,284 626,275 621,283" fill="#062035" />
                  <circle cx="608" cy="296" r="1.6" fill="#89c2e6" />
                </g>
              </g>
            </g>
          </motion.g>
        </g>

        {/* Soft foreground waterline swell cradling the bottom edge of the hull */}
        <motion.path
          d="M28 290 Q175 280, 340 290 Q505 298, 650 286 V340 H28 Z"
          fill="#a3d5f2"
          fillOpacity="0.48"
          animate={{ x: [-10, 10, -10] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* 3) Clean crisp white horizontal wake reflection bars matching daylight reference */}
        <g aria-hidden="true">
          <line x1="114" y1="306" x2="294" y2="306" stroke="#ffffff" strokeOpacity="0.88" strokeWidth="3.2" strokeLinecap="round" />
          <line x1="342" y1="306" x2="438" y2="306" stroke="#ffffff" strokeOpacity="0.82" strokeWidth="3" strokeLinecap="round" />
          <line x1="204" y1="319" x2="368" y2="319" stroke="#ffffff" strokeOpacity="0.72" strokeWidth="2.8" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
}
