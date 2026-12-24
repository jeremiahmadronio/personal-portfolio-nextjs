"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const BUBBLES = [
  { left: "2.5%", bottom: "10%", size: 18, dur: 10.5, delay: 0 },
  { left: "7%", bottom: "34%", size: 12, dur: 11.8, delay: 1.8 },
  { left: "12%", bottom: "6%", size: 22, dur: 12.2, delay: 0.7 },
  { left: "26%", bottom: "14%", size: 13, dur: 11.4, delay: 3.1 },
  { left: "48%", bottom: "10%", size: 16, dur: 10.8, delay: 0.4 },
  { left: "68%", bottom: "12%", size: 14, dur: 11.6, delay: 1.6 },
  { left: "82%", bottom: "6%", size: 20, dur: 12, delay: 0.5 },
  { left: "88%", bottom: "32%", size: 13, dur: 10.6, delay: 2.2 },
  { left: "93%", bottom: "14%", size: 22, dur: 11.2, delay: 0.9 },
  { left: "95%", bottom: "56%", size: 11, dur: 11, delay: 2.5 },
];

function RealisticSharkSilhouette({
  active,
  idSuffix,
  facing = "right",
  className,
}: {
  active: boolean;
  idSuffix: string;
  facing?: "left" | "right";
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 360 120"
      fill="none"
      className={`${facing === "left" ? "-scale-x-100" : ""} ${className ?? ""}`}
    >
      <defs>
        <linearGradient id={`shBody${idSuffix}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3f7fa8" stopOpacity="0.62" />
          <stop offset="45%" stopColor="#164a70" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#08243a" stopOpacity="0.58" />
        </linearGradient>
        <linearGradient id={`shRim${idSuffix}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#89c2e6" stopOpacity="0" />
          <stop offset="45%" stopColor="#b7dff7" stopOpacity="0.55" />
          <stop offset="85%" stopColor="#89c2e6" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#89c2e6" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Powerfully sweeping crescent caudal tail fin */}
      <motion.g
        animate={active ? { rotate: [-7.5, 7.5, -7.5], skewY: [-1.8, 1.8, -1.8] } : {}}
        transition={{ duration: 1.9, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "82px 62px" }}
      >
        <path
          d="M90 60 C68 54, 48 34, 24 14 C34 38, 42 52, 48 62 C36 74, 28 90, 22 108 C46 92, 68 72, 90 66 Z"
          fill={`url(#shBody${idSuffix})`}
        />
        <path
          d="M84 58 C66 50, 48 32, 26 16"
          stroke={`url(#shRim${idSuffix})`}
          strokeWidth="1.6"
        />
      </motion.g>

      {/* Rear adipose / second dorsal & anal fins */}
      <path d="M126 52 L114 38 L106 54 Z" fill="#124063" fillOpacity="0.65" />
      <path d="M130 70 L118 84 L110 70 Z" fill="#0d314d" fillOpacity="0.6" />

      {/* Prominent razor-sharp first dorsal fin */}
      <path
        d="M196 46 C204 28, 218 14, 234 6 C228 24, 230 38, 242 46 Z"
        fill={`url(#shBody${idSuffix})`}
      />
      <path
        d="M198 44 C206 28, 218 16, 232 8"
        stroke={`url(#shRim${idSuffix})`}
        strokeWidth="1.5"
      />

      {/* Sleek muscular torpedo body with pointed Great White snout */}
      <path
        d="M84 58 C126 48, 182 40, 242 42 C286 44, 326 52, 352 60 C338 66, 314 70, 294 72 C258 76, 184 78, 128 70 C106 68, 92 66, 84 64 Z"
        fill={`url(#shBody${idSuffix})`}
      />

      {/* Pale counter-shaded underbelly */}
      <path
        d="M114 68 C166 76, 246 77, 304 71 C324 69, 342 64, 348 61 C318 65, 256 69, 198 67 C156 66, 130 65, 114 68 Z"
        fill="#a8d8f5"
        fillOpacity="0.16"
      />

      {/* Faint sunlit caustic rim highlight along spine */}
      <path
        d="M96 57 C146 47, 206 42, 266 44 C302 46, 330 52, 348 59"
        stroke={`url(#shRim${idSuffix})`}
        strokeWidth="1.8"
        strokeLinecap="round"
      />

      {/* Sharp angled pectoral wing fin */}
      <motion.path
        d="M242 66 C230 82, 212 100, 188 112 C210 98, 224 84, 260 72 Z"
        fill="#0d3554"
        fillOpacity="0.72"
        animate={active ? { rotate: [-2.2, 2.2, -2.2] } : {}}
        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "242px 66px" }}
      />

      {/* Five sharp gill slits */}
      <g stroke="#041524" strokeOpacity="0.65" strokeWidth="1.4" strokeLinecap="round">
        <path d="M266 52 C264 56, 264 60, 266 64" />
        <path d="M273 52 C271 56, 271 60, 273 64" />
        <path d="M280 52 C278 56, 278 60, 280 64" />
        <path d="M287 53 C285 57, 285 60, 287 64" />
        <path d="M294 54 C292 57, 292 60, 294 63" />
      </g>

      {/* Menacing dark jaw line & eye */}
      <path
        d="M308 66 C320 67, 332 65, 340 62"
        stroke="#031320"
        strokeOpacity="0.65"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="322" cy="56" r="2.2" fill="#03111c" fillOpacity="0.88" />
    </svg>
  );
}

export default function DeepWaterAmbient() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { amount: 0.05 });

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden"
    >
      {/* Subtle nautical depth grid fading seamlessly beneath the waterline */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(137,194,230,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(137,194,230,0.045) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 12%, black 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 12%, black 100%)",
        }}
      />

      {/* Soft static overhead sunlight caustic shafts (zero animated blur for 60fps) */}
      <div
        className="absolute left-1/2 -top-12 h-[420px] w-[1200px] -translate-x-1/2 opacity-45"
        style={{
          background:
            "conic-gradient(from 180deg at 50% 0%, transparent 0deg, rgba(137,194,230,0.16) 10deg, transparent 22deg, rgba(137,194,230,0.12) 34deg, transparent 48deg, rgba(160,218,248,0.14) 60deg, transparent 74deg, rgba(137,194,230,0.1) 86deg, transparent 100deg)",
        }}
      />

      {/* Sleek Apex Shark #1 clearly visible patrolling the upper open lane */}
      <motion.div
        animate={
          isInView
            ? { x: ["-10vw", "102vw"], y: [0, -8, 4, -6, 0] }
            : { x: "6vw" }
        }
        transition={{
          x: { duration: 24, repeat: Infinity, ease: "linear" },
          y: { duration: 7.5, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute top-[6%] left-0 w-[250px] sm:w-[310px] opacity-92 will-change-transform"
      >
        <RealisticSharkSilhouette active={isInView} idSuffix="A" facing="right" />
      </motion.div>

      {/* Aggressive Shark #2 clearly visible cruising right-to-left along the lower lane */}
      <motion.div
        animate={
          isInView
            ? { x: ["88vw", "-24vw"], y: [0, 8, -6, 6, 0] }
            : { x: "72vw" }
        }
        transition={{
          x: { duration: 28, repeat: Infinity, ease: "linear" },
          y: { duration: 8.5, repeat: Infinity, ease: "easeInOut" },
        }}
        className="absolute bottom-[4%] left-0 w-[230px] sm:w-[290px] opacity-86 will-change-transform"
      >
        <RealisticSharkSilhouette active={isInView} idSuffix="B" facing="left" />
      </motion.div>

      {/* Lightweight glossy rising underwater bubbles (transform + opacity only) */}
      {BUBBLES.map((b, i) => (
        <motion.span
          key={i}
          animate={
            isInView
              ? {
                  y: [0, -140],
                  opacity: [0, 0.78, 0],
                }
              : { opacity: 0 }
          }
          transition={{
            duration: b.dur,
            delay: b.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            left: b.left,
            bottom: b.bottom,
            width: b.size,
            height: b.size,
            background:
              "radial-gradient(circle at 32% 28%, rgba(255,255,255,0.94) 0%, rgba(155,212,245,0.48) 46%, rgba(14,71,110,0.22) 100%)",
          }}
          className="absolute rounded-full will-change-transform"
        />
      ))}
    </div>
  );
}
