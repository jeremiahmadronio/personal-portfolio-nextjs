"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import {
  Braces,
  Cog,
  Database,
  FileCode2,
  GitBranch,
  Monitor,
  Route,
} from "lucide-react";

type CompartmentId = "controller" | "dto" | "service" | "repository" | "model";

interface Compartment {
  id: CompartmentId;
  label: string;
  shortDesc: string;
  waterLevel: string;
}

const COMPARTMENTS: Compartment[] = [
  {
    id: "controller",
    label: "Controller",
    shortDesc: "Receives user requests and sends back the right response.",
    waterLevel: "58%",
  },
  {
    id: "dto",
    label: "DTO",
    shortDesc:
      "Controls what data goes in and out to keep internal records private.",
    waterLevel: "64%",
  },
  {
    id: "service",
    label: "Service",
    shortDesc: "Holds the main rules and decides how each action should work.",
    waterLevel: "60%",
  },
  {
    id: "repository",
    label: "Repository",
    shortDesc: "Reads and saves data to and from the database safely.",
    waterLevel: "62%",
  },
  {
    id: "model",
    label: "Model",
    shortDesc:
      "Represents the structure of your data as stored in the database.",
    waterLevel: "56%",
  },
];

function CompartmentGlyph({
  id,
  active,
}: {
  id: CompartmentId;
  active: boolean;
}) {
  const color = active ? "#7dd3fc" : "#b8dcf2";
  switch (id) {
    case "controller":
      return (
        <div className="relative flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full border border-dashed border-[#7ec2ea]/55">
          <div className="flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full border border-[#7ec2ea]/75 bg-[#072236]/80">
            <Route className="h-5 w-5 sm:h-5.5 sm:w-5.5" style={{ color }} />
          </div>
        </div>
      );
    case "dto":
      return (
        <div className="relative flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center">
          <Braces
            className="h-11 w-11 sm:h-13 sm:w-13 stroke-[1.9]"
            style={{ color }}
          />
        </div>
      );
    case "service":
      return (
        <div className="relative flex items-center justify-center">
          <Cog
            className="h-11 w-11 sm:h-12 sm:w-12 opacity-90 stroke-[1.6]"
            style={{ color }}
          />
          <Cog
            className="h-6 w-6 sm:h-7 sm:w-7 -ml-2 -mt-5 opacity-75 stroke-[1.6]"
            style={{ color }}
          />
        </div>
      );
    case "repository":
      return (
        <div className="relative flex items-center gap-1.5">
          <FileCode2
            className="h-8 w-8 sm:h-9 sm:w-9 stroke-[1.5]"
            style={{ color }}
          />
          <GitBranch
            className="h-5 w-5 sm:h-5.5 sm:w-5.5 opacity-80 stroke-[1.6]"
            style={{ color }}
          />
        </div>
      );
    case "model":
      return (
        <div className="relative flex items-center gap-1.5">
          <Database
            className="h-8 w-8 sm:h-9 sm:w-9 stroke-[1.5]"
            style={{ color }}
          />
          <span className="h-[1px] w-3 border-t border-dashed border-[#7ec2ea]/75" />
          <Database
            className="h-8 w-8 sm:h-9 sm:w-9 stroke-[1.5]"
            style={{ color }}
          />
        </div>
      );
  }
}

export default function WatertightHullSection() {
  const [floodedId, setFloodedId] = useState<CompartmentId>("dto");
  const sectionRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.12 });

  return (
    <div
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-gradient-to-b from-[#071f33] via-[#0a2942] to-[#061b2d] pt-14 pb-24 sm:pt-18 sm:pb-28 text-white"
    >
      {/* Dual-Scale Naval CAD Blueprint Grid (pure CSS, zero lag) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(145,204,239,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(145,204,239,0.045) 1px, transparent 1px), linear-gradient(to right, rgba(145,204,239,0.10) 1px, transparent 1px), linear-gradient(to bottom, rgba(145,204,239,0.10) 1px, transparent 1px)",
          backgroundSize: "16px 16px, 16px 16px, 80px 80px, 80px 80px",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)",
        }}
      />

      {/* Subtle Ambient Species (Manta Ray, Sea Turtle, Fish) & Rising Bubbles (paused strictly off-screen!) */}
      {isInView && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden z-0"
        >
          {/* Graceful Manta Ray gliding slowly through the middle backdrop */}
          <motion.svg
            viewBox="0 0 110 56"
            fill="none"
            initial={{ x: "-12vw", y: 0 }}
            animate={{ x: "108vw", y: [0, -14, 6, -8, 0] }}
            transition={{
              x: { duration: 42, repeat: Infinity, ease: "linear" },
              y: { duration: 9, repeat: Infinity, ease: "easeInOut" },
            }}
            className="absolute top-[22%] left-0 h-11 sm:h-13 w-auto opacity-[0.22]"
          >
            {/* Long whip tail */}
            <path d="M24 28 Q12 30 2 28" stroke="#68b6e6" strokeWidth="1.6" strokeLinecap="round" />
            {/* Sweeping pectoral wings */}
            <path
              d="M22 28 C34 24, 48 6, 72 4 C66 16, 68 24, 92 28 C68 32, 66 40, 72 52 C48 50, 34 32, 22 28 Z"
              fill="#195c8a"
              stroke="#7dd3fc"
              strokeWidth="0.9"
              strokeOpacity="0.45"
            />
            {/* Cephalic horns */}
            <path d="M90 24 C96 22, 102 22, 106 24" stroke="#7dd3fc" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M90 32 C96 34, 102 34, 106 32" stroke="#7dd3fc" strokeWidth="1.4" strokeLinecap="round" />
          </motion.svg>

          {/* Calm Sea Turtle gliding slowly right-to-left across the mid-lower zone */}
          <motion.svg
            viewBox="0 0 72 42"
            fill="none"
            initial={{ x: "108vw", y: 0 }}
            animate={{ x: "-10vw", y: [0, 10, -8, 6, 0] }}
            transition={{
              x: { duration: 38, delay: 3, repeat: Infinity, ease: "linear" },
              y: { duration: 8, repeat: Infinity, ease: "easeInOut" },
            }}
            className="absolute top-[60%] left-0 h-8 sm:h-9 w-auto -scale-x-100 opacity-[0.24]"
          >
            {/* Front & rear flippers */}
            <motion.path
              style={{ transformOrigin: "44px 16px" }}
              animate={{ rotate: [-10, 12, -10] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
              d="M44 16 C52 6, 62 4, 60 12 C56 16, 49 18, 44 16 Z"
              fill="#2a7fb5"
            />
            <path d="M44 26 C52 36, 62 38, 60 30 C56 26, 49 24, 44 26 Z" fill="#1e6491" />
            <path d="M22 17 C16 12, 10 12, 12 18 Z" fill="#1e6491" />
            <path d="M22 25 C16 30, 10 30, 12 24 Z" fill="#1e6491" />
            {/* Head */}
            <ellipse cx="62" cy="21" rx="7" ry="4.5" fill="#3a92c9" />
            {/* Dome shell */}
            <ellipse cx="36" cy="21" rx="18" ry="12" fill="#154c73" stroke="#7dd3fc" strokeWidth="0.9" strokeOpacity="0.45" />
            <ellipse cx="36" cy="21" rx="11" ry="7" fill="none" stroke="#9fd4f4" strokeWidth="0.7" strokeOpacity="0.35" />
          </motion.svg>

          {/* Fish 1 — calm lower-left to right */}
          <motion.svg
            viewBox="0 0 48 22"
            fill="none"
            initial={{ x: "-6vw", y: 0 }}
            animate={{ x: "106vw", y: [0, -4, 2, -2, 0] }}
            transition={{
              x: { duration: 28, repeat: Infinity, ease: "linear" },
              y: { duration: 5.5, repeat: Infinity, ease: "easeInOut" },
            }}
            className="absolute top-[70%] left-0 h-4 w-auto opacity-30"
          >
            <path d="M12 11 L2 4 L6 11 L2 18 Z" fill="#1e6fa3" />
            <path d="M11 11 C19 3, 36 3, 46 11 C36 19, 19 19, 11 11 Z" fill="#63b3e3" />
            <circle cx="38" cy="9.5" r="1.3" fill="#041524" />
          </motion.svg>

          {/* Fish 2 — smaller silhouette gliding right to left */}
          <motion.svg
            viewBox="0 0 48 22"
            fill="none"
            initial={{ x: "106vw", y: 0 }}
            animate={{ x: "-8vw", y: [0, 3, -2, 0] }}
            transition={{
              x: { duration: 34, delay: 2, repeat: Infinity, ease: "linear" },
              y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
            }}
            className="absolute top-[16%] left-0 h-3.5 w-auto -scale-x-100 opacity-28"
          >
            <path d="M12 11 L2 4 L6 11 L2 18 Z" fill="#165a87" />
            <path d="M11 11 C19 3, 36 3, 46 11 C36 19, 19 19, 11 11 Z" fill="#7dd3fc" />
            <circle cx="38" cy="9.5" r="1.2" fill="#041524" />
          </motion.svg>

          {/* Fish 3 — subtle lower glider */}
          <motion.svg
            viewBox="0 0 48 22"
            fill="none"
            initial={{ x: "30vw", y: 0 }}
            animate={{ x: "108vw", y: [0, -3, 1.5, 0] }}
            transition={{
              x: { duration: 36, delay: 4, repeat: Infinity, ease: "linear" },
              y: { duration: 5.2, repeat: Infinity, ease: "easeInOut" },
            }}
            className="absolute bottom-10 left-0 h-3.5 w-auto opacity-26"
          >
            <path d="M12 11 L2 4 L6 11 L2 18 Z" fill="#1c6494" />
            <path d="M11 11 C19 3, 36 3, 46 11 C36 19, 19 19, 11 11 Z" fill="#4fa6da" />
            <circle cx="38" cy="9.5" r="1.2" fill="#041524" />
          </motion.svg>

          {/* Delicate Translucent Blueprint Jellyfish drifting slowly */}
          <motion.svg
            viewBox="0 0 46 68"
            fill="none"
            initial={{ y: 0 }}
            animate={{ y: [0, -18, 4, -12, 0], x: [0, 8, -4, 6, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[28%] right-[6%] h-14 w-auto opacity-[0.26]"
          >
            <path d="M8 26 C8 12, 38 12, 38 26 Q32 22 23 26 Q14 22 8 26 Z" fill="#1e6fa3" stroke="#7dd3fc" strokeWidth="1" strokeOpacity="0.6" />
            <path d="M14 26 Q12 40 16 56" stroke="#7dd3fc" strokeWidth="1" strokeOpacity="0.55" strokeLinecap="round" />
            <path d="M23 26 Q25 44 21 62" stroke="#bae6fd" strokeWidth="1.1" strokeOpacity="0.55" strokeLinecap="round" />
            <path d="M32 26 Q34 40 30 58" stroke="#7dd3fc" strokeWidth="1" strokeOpacity="0.5" strokeLinecap="round" />
          </motion.svg>

          {/* Small School of 3 tiny gliding fish */}
          {[
            { top: "36%", dy: 0, dur: 26, delay: 0, h: "h-2.5" },
            { top: "39%", dy: 4, dur: 26, delay: 0.6, h: "h-2" },
            { top: "34%", dy: -3, dur: 26, delay: 1.2, h: "h-2" },
          ].map((f, idx) => (
            <motion.svg
              key={idx}
              viewBox="0 0 48 22"
              fill="none"
              initial={{ x: "-6vw", y: f.dy }}
              animate={{ x: "106vw", y: [f.dy, f.dy - 5, f.dy + 3, f.dy] }}
              transition={{
                x: { duration: f.dur, delay: f.delay, repeat: Infinity, ease: "linear" },
                y: { duration: 4.8, repeat: Infinity, ease: "easeInOut" },
              }}
              className={`absolute left-0 ${f.h} w-auto opacity-30`}
              style={{ top: f.top }}
            >
              <path d="M12 11 L2 4 L6 11 L2 18 Z" fill="#1e6fa3" />
              <path d="M11 11 C19 3, 36 3, 46 11 C36 19, 19 19, 11 11 Z" fill="#7dd3fc" />
              <circle cx="38" cy="9.5" r="1.2" fill="#041524" />
            </motion.svg>
          ))}

          {/* 26 Crisp Rising Bubbles spread evenly from bottom to top */}
          {[
            { left: "4%", bottom: "8%", size: 7, dur: 9.2, delay: 0.4 },
            { left: "7%", bottom: "28%", size: 5, dur: 11, delay: 1.8 },
            { left: "10%", bottom: "12%", size: 8, dur: 9.5, delay: 0 },
            { left: "13%", bottom: "40%", size: 5, dur: 11.5, delay: 3 },
            { left: "16%", bottom: "18%", size: 6, dur: 10, delay: 2.2 },
            { left: "20%", bottom: "6%", size: 9, dur: 10.6, delay: 4.2 },
            { left: "24%", bottom: "32%", size: 5, dur: 12, delay: 1.1 },
            { left: "28%", bottom: "14%", size: 7, dur: 9.8, delay: 2.7 },
            { left: "33%", bottom: "44%", size: 5, dur: 11.2, delay: 0.5 },
            { left: "37%", bottom: "20%", size: 6, dur: 10.4, delay: 3.4 },
            { left: "42%", bottom: "10%", size: 8, dur: 11.8, delay: 1.6 },
            { left: "46%", bottom: "36%", size: 5, dur: 10.5, delay: 4.1 },
            { left: "51%", bottom: "15%", size: 6, dur: 9.6, delay: 0.9 },
            { left: "56%", bottom: "26%", size: 7, dur: 12.2, delay: 2.8 },
            { left: "60%", bottom: "8%", size: 5, dur: 10.1, delay: 3.9 },
            { left: "64%", bottom: "38%", size: 6, dur: 9.4, delay: 0.7 },
            { left: "68%", bottom: "16%", size: 8, dur: 11.4, delay: 2.4 },
            { left: "72%", bottom: "42%", size: 5, dur: 11, delay: 3.5 },
            { left: "76%", bottom: "12%", size: 6, dur: 10.2, delay: 1.8 },
            { left: "80%", bottom: "30%", size: 7, dur: 9.7, delay: 4.4 },
            { left: "84%", bottom: "18%", size: 5, dur: 8.8, delay: 0.8 },
            { left: "87%", bottom: "6%", size: 9, dur: 11, delay: 2.6 },
            { left: "90%", bottom: "34%", size: 6, dur: 10.3, delay: 1.3 },
            { left: "93%", bottom: "14%", size: 5, dur: 10, delay: 4.5 },
            { left: "96%", bottom: "28%", size: 7, dur: 11.2, delay: 1.4 },
            { left: "98%", bottom: "44%", size: 4, dur: 9.5, delay: 3.1 },
          ].map((b, i) => (
            <motion.span
              key={i}
              style={{
                left: b.left,
                bottom: b.bottom,
                width: b.size,
                height: b.size,
              }}
              initial={{ y: 0, opacity: 0 }}
              animate={{
                y: [0, -180, -340],
                x: [0, i % 2 === 0 ? 10 : -10, i % 2 === 0 ? -6 : 6],
                opacity: [0, 0.62, 0],
              }}
              transition={{
                duration: b.dur,
                delay: b.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute rounded-full border border-[#bae6fd]/75 bg-[#7dd3fc]/20 shadow-[inset_-1px_-1px_2px_rgba(125,211,252,0.25),inset_1px_1px_2px_rgba(255,255,255,0.45)]"
            />
          ))}
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-[1260px] px-5 sm:px-8 lg:px-10">
        {/* Heading Row */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#7dd3fc]">
              Layered Architecture (N-Tier Architecture)
            </p>
            <h2 className="mt-2 max-w-xl text-[2rem] sm:text-[2.65rem] font-extrabold leading-[1.06] tracking-[-0.03em] text-white">
              One breach should{" "}
              <span className="text-[#89c2e6]">never sink the ship.</span>
            </h2>
          </div>
          <p className="max-w-sm text-[13.5px] sm:text-[14.5px] leading-[1.6] text-[#cfe5f5]/78">
            Each project is split into clear layers, from handling HTTP
            requests down to database queries, keeping the code easy to read,
            test, and scale.
          </p>
        </div>

        {/* Full Blueprint Engineering Schematic */}
        <div className="mt-10 sm:mt-12">
          <div className="flex flex-col lg:flex-row lg:items-end gap-0">
            {/* LEFT: CAD Quay Wall + Iron Bollard with Stenciled "CLIENT" Label (no floating laptop box!) */}
            <div className="hidden lg:flex shrink-0 flex-col items-start justify-end w-[118px] select-none">
              <svg viewBox="0 0 118 190" fill="none" className="w-full h-auto">
                {/* Mooring bollard cap & barrel */}
                <rect x="64" y="16" width="26" height="6" rx="2" fill="#0d3552" stroke="#9ad0f0" strokeWidth="1.2" />
                <rect x="68" y="22" width="18" height="22" fill="#0b2e47" stroke="#9ad0f0" strokeWidth="1.2" />
                <path d="M68 28 H86 M68 34 H86 M68 40 H86" stroke="#bae6fd" strokeWidth="1" strokeOpacity="0.6" />
                <rect x="60" y="44" width="34" height="5" fill="#0d3552" stroke="#9ad0f0" strokeWidth="1.1" />

                {/* Concrete Quay Wall Deck & Face */}
                <rect x="0" y="49" width="112" height="14" fill="#0d3552" stroke="#9ad0f0" strokeWidth="1.3" />
                <rect x="0" y="63" width="102" height="127" fill="#08243b" stroke="#9ad0f0" strokeWidth="1.2" />

                {/* Architectural diagonal concrete hatch */}
                <path
                  d="M0 84 L21 63 M0 112 L49 63 M0 140 L77 63 M0 168 L102 66 M6 190 L102 94 M34 190 L102 122 M62 190 L102 150"
                  stroke="#7ec2ea"
                  strokeWidth="0.7"
                  strokeOpacity="0.16"
                />

                {/* Clean Stenciled "CLIENT" Label printed directly on the dock wall */}
                <text
                  x="51"
                  y="118"
                  textAnchor="middle"
                  fill="#e0f2fe"
                  fontSize="13.5"
                  fontWeight="800"
                  letterSpacing="0.16em"
                >
                  CLIENT
                </text>
                <line x1="18" y1="126" x2="84" y2="126" stroke="#7dd3fc" strokeWidth="0.9" strokeOpacity="0.55" />
                <text
                  x="51"
                  y="140"
                  textAnchor="middle"
                  fill="#9ad0f0"
                  fontSize="6.8"
                  fontWeight="700"
                  letterSpacing="0.12em"
                  opacity="0.82"
                >
                  REACT · BROWSER
                </text>

                {/* Waterline ripples hitting the quay wall */}
                <path d="M102 102 C108 99, 114 105, 118 102" stroke="#7dd3fc" strokeWidth="1.1" strokeOpacity="0.55" />
                <path d="M102 110 C107 107, 113 113, 118 110" stroke="#7dd3fc" strokeWidth="0.9" strokeOpacity="0.35" />
              </svg>
            </div>

            {/* Steel Anchor Chain ("REST API") spanning cleanly between bollard & bow hawsepipe */}
            <div
              aria-hidden="true"
              className="hidden lg:flex relative w-[108px] shrink-0 flex-col items-center justify-end pb-[106px] z-20 select-none"
            >
              <span className="mb-2.5 rounded-[3px] border border-[#9ad0f0]/75 bg-[#072136] px-2.5 py-0.5 text-[9.5px] font-extrabold uppercase tracking-[0.14em] text-[#e0f2fe] shadow-[0_0_12px_rgba(56,189,248,0.18)] whitespace-nowrap">
                ⇄ REST API
              </span>
              <svg
                viewBox="0 0 116 48"
                fill="none"
                className="w-full h-auto overflow-visible"
              >
                {/* Alternating steel chain links sagging gently from Client bollard (-32, 34) to Bow hawsepipe (142, 6) */}
                {Array.from({ length: 17 }, (_, i) => {
                  const t = i / 16;
                  const x = -28 + t * 168;
                  const y = 34 - t * 28 + Math.sin(t * Math.PI) * 14;
                  const angle = -10 + Math.cos(t * Math.PI) * 14;
                  return (
                    <ellipse
                      key={i}
                      cx={x}
                      cy={y}
                      rx={i % 2 === 0 ? 5.2 : 3.6}
                      ry={i % 2 === 0 ? 2.6 : 1.7}
                      transform={`rotate(${angle} ${x} ${y})`}
                      fill="none"
                      stroke={i % 2 === 0 ? "#bae6fd" : "#7ec2ea"}
                      strokeWidth="1.8"
                    />
                  );
                })}
              </svg>
            </div>

            {/* Mobile Client Banner */}
            <div className="mb-4 flex lg:hidden items-center justify-between gap-3 rounded-[4px] border border-[#9ad0f0]/40 bg-[#08243b]/90 px-4 py-2.5">
              <div className="flex items-center gap-2.5">
                <Monitor className="h-4.5 w-4.5 text-[#bae6fd]" />
                <span className="text-[11.5px] font-bold uppercase tracking-[0.1em] text-white">
                  Client · React
                </span>
              </div>
              <span className="rounded-[2px] border border-[#9ad0f0]/45 bg-[#041827] px-2.5 py-0.5 text-[9.5px] font-extrabold uppercase tracking-[0.12em] text-[#bae6fd]">
                ⇄ REST API
              </span>
            </div>

            {/* RIGHT: Technical Wireframe Cargo Vessel */}
            <div className="flex-1 min-w-0">
              {/* Top Wireframe Deck Silhouette: Single Bow Mast + Empty Deck Hatch Line + Detailed Wireframe Bridge & Funnel */}
              <div className="relative flex items-end justify-between pl-8 sm:pl-14 pr-2 sm:pr-4">
                {/* Single Clean Vertical Bow Mast + Navigation Beacon */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 36 56"
                  fill="none"
                  className="hidden sm:block w-[32px] h-auto shrink-0 select-none"
                >
                  <line x1="18" y1="8" x2="18" y2="56" stroke="#9ad0f0" strokeWidth="1.6" />
                  <line x1="10" y1="18" x2="26" y2="18" stroke="#9ad0f0" strokeWidth="1.1" />
                  <circle cx="18" cy="6" r="2.5" fill="#bae6fd" />
                  <circle cx="18" cy="6" r="6" fill="#38bdf8" opacity="0.22" />
                </svg>

                {/* Open Blueprint Deck Guardrail + Hatch Coamings */}
                <div
                  aria-hidden="true"
                  className="hidden sm:flex flex-1 flex-col justify-end mx-4 pb-[1px] select-none"
                >
                  <div className="relative h-2.5 w-full border-t border-[#9ad0f0]/40 flex justify-between px-3">
                    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((p) => (
                      <span key={p} className="block h-full w-px bg-[#9ad0f0]/30" />
                    ))}
                  </div>
                  <div className="grid grid-cols-5 gap-3 px-1 pt-[2px]">
                    {[0, 1, 2, 3, 4].map((h) => (
                      <div
                        key={h}
                        className="h-[6px] rounded-t-[1px] border border-b-0 border-[#9ad0f0]/55 bg-[#0c314d]/75"
                      />
                    ))}
                  </div>
                </div>

                {/* Detailed Blueprint Wireframe Superstructure / Bridge + Funnel (RIGHT stern) */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 132 92"
                  fill="none"
                  className="hidden sm:block w-[112px] md:w-[128px] h-auto shrink-0 select-none"
                >
                  {/* Exhaust funnel (rear right) */}
                  <path
                    d="M84 42 L88 18 L112 18 L116 42 Z"
                    fill="#0a2b45"
                    stroke="#9ad0f0"
                    strokeWidth="1.2"
                  />
                  <line x1="87" y1="24" x2="113" y2="24" stroke="#7dd3fc" strokeWidth="1" strokeOpacity="0.7" />
                  <line x1="94" y1="18" x2="94" y2="10" stroke="#9ad0f0" strokeWidth="1.3" />
                  <line x1="106" y1="18" x2="106" y2="12" stroke="#9ad0f0" strokeWidth="1.1" />

                  {/* Radar mast */}
                  <line x1="36" y1="24" x2="36" y2="3" stroke="#9ad0f0" strokeWidth="1.4" />
                  <line x1="22" y1="11" x2="50" y2="11" stroke="#9ad0f0" strokeWidth="1.2" />
                  <circle cx="36" cy="3" r="2.2" fill="#bae6fd" />

                  {/* Upper wheelhouse wireframe */}
                  <rect x="12" y="24" width="52" height="18" fill="#0d3552" stroke="#9ad0f0" strokeWidth="1.2" />
                  {[18, 28, 38, 48].map((x) => (
                    <rect key={x} x={x} y="29" width="6" height="5" fill="#7dd3fc" fillOpacity="0.7" />
                  ))}

                  {/* Main accommodation deckhouse wireframe */}
                  <rect x="8" y="42" width="112" height="50" fill="#092942" stroke="#9ad0f0" strokeWidth="1.3" />
                  <line x1="8" y1="58" x2="120" y2="58" stroke="#9ad0f0" strokeWidth="0.9" strokeOpacity="0.6" />
                  <line x1="8" y1="74" x2="120" y2="74" stroke="#9ad0f0" strokeWidth="0.9" strokeOpacity="0.6" />
                  {[18, 32, 46, 60, 74, 88].map((x) => (
                    <g key={x}>
                      <rect x={x} y="47" width="6" height="5" stroke="#9ad0f0" strokeWidth="0.9" />
                      <rect x={x} y="63" width="6" height="5" stroke="#9ad0f0" strokeWidth="0.9" />
                      <rect x={x} y="79" width="6" height="5" stroke="#9ad0f0" strokeWidth="0.9" />
                    </g>
                  ))}
                  {/* Lifeboat davit detail on stern */}
                  <path d="M104 66 Q118 62 122 72 Q112 76 104 72 Z" fill="#0e3a5a" stroke="#9ad0f0" strokeWidth="1" />
                </svg>
              </div>

              {/* Hull Row: Left Blueprint Bulbous Bow + 5 Watertight Compartments + Right Stern/Rudder/Propeller */}
              <div className="relative flex items-stretch">
                {/* LEFT: Blueprint Cutaway Bulbous Bow + Hawsepipe (pixel-perfect height match!) */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 84 188"
                  preserveAspectRatio="none"
                  fill="none"
                  className="hidden sm:block self-stretch shrink-0 w-[68px] md:w-[84px] -mr-[1px] select-none"
                >
                  {/* Forecastle deck line */}
                  <path d="M4 1 L84 1 L84 187 L68 187 C28 187 24 166 24 150 C24 134 38 128 38 118 L4 1 Z" fill="#08243b" stroke="#9ad0f0" strokeWidth="1.4" strokeLinejoin="round" />
                  {/* Subtle inner hull bulkhead frame */}
                  <path d="M16 14 L84 14 M38 118 L84 118" stroke="#7ec2ea" strokeWidth="0.8" strokeOpacity="0.35" strokeDasharray="3 3" />
                  {/* Bow Hawsepipe (where REST API steel chain attaches) */}
                  <ellipse cx="34" cy="36" rx="7" ry="4" fill="#041524" stroke="#bae6fd" strokeWidth="1.3" />
                  {/* Draft depth ticks */}
                  <path d="M36 140 H44 M36 152 H42 M36 164 H44" stroke="#7ec2ea" strokeWidth="0.9" strokeOpacity="0.45" />
                </svg>

                {/* CENTER: 5 Interactive Watertight Blueprint Bulkheads */}
                <div className="relative flex-1 flex flex-col min-w-0">
                  <div className="h-[6px] w-full border-y border-[#9ad0f0]/75 bg-[#0e3959]" />
                  <div className="relative flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-b-[1.5px] border-[#9ad0f0]/80 bg-[#061d30]">
                    {COMPARTMENTS.map((comp, idx) => {
                      const isFlooded = comp.id === floodedId;
                      return (
                        <button
                          key={comp.id}
                          type="button"
                          onClick={() => setFloodedId(comp.id)}
                          aria-pressed={isFlooded}
                          className={`group relative flex min-h-[166px] sm:min-h-[180px] flex-col items-center justify-between overflow-hidden px-3 py-4 text-center transition-all cursor-pointer ${
                            idx > 0
                              ? "border-t sm:border-t-0 lg:border-l border-[#9ad0f0]/40"
                              : ""
                          } ${
                            isFlooded
                              ? "bg-[#082c47] ring-2 ring-inset ring-[#38bdf8] shadow-[inset_0_0_26px_rgba(56,189,248,0.22)]"
                              : "bg-[#061d30] hover:bg-[#08243b]"
                          }`}
                        >
                          {/* 4 Blueprint Corner Rivet Dots */}
                          {["top-2 left-2", "top-2 right-2", "bottom-2 left-2", "bottom-2 right-2"].map(
                            (pos) => (
                              <span
                                key={pos}
                                aria-hidden="true"
                                className={`pointer-events-none absolute ${pos} h-1 w-1 rounded-full ${
                                  isFlooded ? "bg-[#7dd3fc]/80" : "bg-[#9ad0f0]/30"
                                }`}
                              />
                            )
                          )}

                          {/* Wavy Rising Water Fill (ONLY floods clicked compartment!) */}
                          <motion.div
                            aria-hidden="true"
                            initial={false}
                            animate={{
                              height: isFlooded ? comp.waterLevel : "0%",
                            }}
                            transition={{
                              duration: 0.65,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="pointer-events-none absolute inset-x-0 bottom-0"
                          >
                            <svg
                              viewBox="0 0 240 20"
                              preserveAspectRatio="none"
                              className={`absolute -top-[14px] left-0 h-[16px] w-full transition-opacity ${
                                isFlooded ? "opacity-100" : "opacity-0"
                              }`}
                            >
                              <path
                                d="M0 10 C40 2, 80 18, 120 10 C160 2, 200 18, 240 10 V20 H0 Z"
                                fill="#1f7bb3"
                                fillOpacity="0.48"
                              />
                              <path
                                d="M0 10 C40 2, 80 18, 120 10 C160 2, 200 18, 240 10"
                                stroke="#7dd3fc"
                                strokeWidth="1.8"
                                fill="none"
                              />
                            </svg>
                            <div className="h-full w-full bg-gradient-to-t from-[#0d466d]/70 via-[#166294]/45 to-[#1f7bb3]/48" />
                          </motion.div>

                          {/* Technical Uppercase Layer Label */}
                          <span
                            className={`relative z-10 text-[12px] sm:text-[12.5px] font-extrabold uppercase tracking-[0.12em] transition-colors whitespace-nowrap ${
                              isFlooded
                                ? "text-[#7dd3fc] drop-shadow-[0_0_8px_rgba(125,211,252,0.45)]"
                                : "text-white/90 group-hover:text-white"
                            }`}
                          >
                            {comp.label}
                          </span>

                          {/* Wireframe Architectural Icon */}
                          <div className="relative z-10 my-auto pt-1 transition-transform duration-200 group-hover:scale-[1.04]">
                            <CompartmentGlyph id={comp.id} active={isFlooded} />
                          </div>

                          {/* Status Caption */}
                          <span
                            className={`relative z-10 text-[9px] font-bold uppercase tracking-[0.14em] transition-colors ${
                              isFlooded ? "text-[#bae6fd]" : "text-[#9ad0f0]/55"
                            }`}
                          >
                            {isFlooded ? "Isolated · Sealed" : "Sealed · Dry"}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* RIGHT: Blueprint Stern Assembly w/ Connected Skeg, Propeller Shaft & Rudder */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 82 188"
                  preserveAspectRatio="none"
                  fill="none"
                  className="hidden sm:block self-stretch shrink-0 w-[64px] md:w-[82px] -ml-[1px] select-none"
                >
                  {/* Transom stern hull + real lower propeller skeg flush with Model keel (y=187) */}
                  <path
                    d="M0 1 L78 1 L78 46 L60 118 C54 134 40 142 20 142 L14 142 L14 187 L0 187 V1 Z"
                    fill="#08243b"
                    stroke="#9ad0f0"
                    strokeWidth="1.4"
                    strokeLinejoin="round"
                  />
                  {/* Bottom keel bar extending under rudder */}
                  <path d="M0 187 H58" stroke="#9ad0f0" strokeWidth="1.8" />
                  {/* Rudder post connecting upper stern directly to keel */}
                  <line x1="52" y1="128" x2="52" y2="187" stroke="#9ad0f0" strokeWidth="1.4" />
                  {/* Rudder blade */}
                  <rect x="47" y="140" width="12" height="44" rx="1.5" fill="#0b304b" stroke="#9ad0f0" strokeWidth="1.2" />
                  {/* Horizontal propeller shaft coming straight out of hull skeg */}
                  <line x1="14" y1="162" x2="31" y2="162" stroke="#bae6fd" strokeWidth="2.4" />
                  {/* Propeller hub & blades */}
                  <circle cx="31" cy="162" r="4" fill="#0d3552" stroke="#bae6fd" strokeWidth="1.2" />
                  <ellipse cx="31" cy="150" rx="3" ry="9" fill="#0e3b5c" stroke="#9ad0f0" strokeWidth="1" />
                  <ellipse cx="31" cy="174" rx="3" ry="9" fill="#0e3b5c" stroke="#9ad0f0" strokeWidth="1" />
                </svg>
              </div>
            </div>
          </div>

          {/* Clean Editorial Layered Architecture (N-Tier Architecture) Reference */}
          <div className="mt-8 border-t border-[#9ad0f0]/20 pt-5">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#7dd3fc]">
              Layered Architecture (N-Tier Architecture)
            </p>
            <div className="mt-3.5 grid grid-cols-1 gap-x-12 gap-y-2.5 sm:grid-cols-2">
              {COMPARTMENTS.map((comp) => (
                <button
                  key={comp.id}
                  type="button"
                  onClick={() => setFloodedId(comp.id)}
                  className="group flex items-baseline gap-3 py-1 text-left cursor-pointer"
                >
                  <span className="w-[96px] shrink-0 text-[11.5px] font-extrabold uppercase tracking-[0.1em] text-white/92 transition-colors group-hover:text-[#7dd3fc]">
                    {comp.label}
                  </span>
                  <span className="text-[13px] leading-[1.45] text-[#cfe5f5]/78">
                    {comp.shortDesc}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Sweeping Layered Ocean Wave Divider into OWASP (#b7dff7) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 leading-none"
      >
        <svg
          viewBox="0 0 1440 110"
          preserveAspectRatio="none"
          className="block h-[64px] sm:h-[86px] w-full"
        >
          {/* Soft translucent mid-ocean wave crest */}
          <path
            d="M0 44 C260 8, 520 76, 820 42 C1100 10, 1290 62, 1440 34 V110 H0 Z"
            fill="#4e9ed1"
            fillOpacity="0.38"
          />
          {/* Secondary sky mist wave */}
          <path
            d="M0 64 C320 92, 640 28, 980 62 C1180 82, 1340 48, 1440 54 V110 H0 Z"
            fill="#8ec9ec"
            fillOpacity="0.62"
          />
          {/* Crisp foreground wave matching OWASP Ocean Sky Band (#b7dff7) */}
          <path
            d="M0 78 C360 106, 740 42, 1120 76 C1280 90, 1380 72, 1440 68 V110 H0 Z"
            fill="#b7dff7"
          />
        </svg>
      </div>
    </div>
  );
}
