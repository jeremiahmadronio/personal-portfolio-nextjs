"use client";

import { motion } from "framer-motion";

function RealisticJellyfish({ active }: { active: boolean }) {
  return (
    <motion.div
      animate={
        active
          ? {
              y: [0, -24, -12, -30, 0],
              x: [0, -8, -14, -5, 0],
              rotate: [-4, 2, -5, 3, -4],
            }
          : { y: 0, x: 0, rotate: -4 }
      }
      transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
      className="absolute right-[8%] top-[21%] w-[74px] xl:w-[88px]"
      style={{
        filter:
          "drop-shadow(0 10px 22px rgba(244, 114, 168, 0.34)) drop-shadow(0 2px 6px rgba(0, 12, 48, 0.45))",
      }}
    >
      <svg viewBox="0 0 112 168" fill="none" className="w-full h-auto">
        <defs>
          <radialGradient id="rjOuterBell" cx="42%" cy="28%" r="72%">
            <stop offset="0%" stopColor="#fff0f6" stopOpacity="0.96" />
            <stop offset="32%" stopColor="#ffadc9" stopOpacity="0.88" />
            <stop offset="68%" stopColor="#e85f99" stopOpacity="0.84" />
            <stop offset="100%" stopColor="#9d2f68" stopOpacity="0.8" />
          </radialGradient>
          <radialGradient id="rjInnerCore" cx="50%" cy="40%" r="55%">
            <stop offset="0%" stopColor="#ffdbe8" stopOpacity="0.72" />
            <stop offset="60%" stopColor="#db4e8c" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#7a2456" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="rjArm" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffbdd6" stopOpacity="0.88" />
            <stop offset="55%" stopColor="#e86ba0" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#b04a8c" stopOpacity="0.08" />
          </linearGradient>
        </defs>

        {/* Outer fine trailing filaments (independent phase 1) */}
        <motion.g
          animate={
            active ? { x: [-3, 3.5, -2.5, -3], skewX: [-2, 2.5, -2] } : {}
          }
          transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "56px 52px" }}
        >
          <path
            d="M22 52 C14 78, 28 102, 18 134 C14 148, 20 156, 16 164"
            stroke="url(#rjArm)"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M88 52 C96 76, 82 100, 92 128 C96 142, 90 152, 94 160"
            stroke="url(#rjArm)"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
          <path
            d="M32 54 C24 80, 38 106, 28 142"
            stroke="url(#rjArm)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M78 54 C84 78, 70 104, 78 138"
            stroke="url(#rjArm)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </motion.g>

        {/* Central ruffled oral arms (independent phase 2) */}
        <motion.g
          animate={
            active ? { x: [2.5, -3, 2, 2.5], scaleY: [0.97, 1.05, 0.97] } : {}
          }
          transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "56px 50px" }}
        >
          <path
            d="M44 50 C36 68, 52 84, 42 106 C36 120, 48 132, 40 150"
            stroke="#ffb5d2"
            strokeWidth="5.2"
            strokeLinecap="round"
            strokeOpacity="0.62"
          />
          <path
            d="M56 52 C64 70, 48 88, 58 112 C64 128, 52 142, 58 160"
            stroke="#f586b5"
            strokeWidth="5.8"
            strokeLinecap="round"
            strokeOpacity="0.68"
          />
          <path
            d="M68 50 C76 66, 62 84, 70 108 C76 122, 66 134, 72 148"
            stroke="#ffc4dc"
            strokeWidth="4.6"
            strokeLinecap="round"
            strokeOpacity="0.56"
          />
        </motion.g>

        {/* Propulsion-pulsing translucent bell */}
        <motion.g
          animate={
            active
              ? {
                  scaleX: [1, 1.11, 0.94, 0.98, 1],
                  scaleY: [1, 0.89, 1.07, 1.02, 1],
                }
              : { scaleX: 1, scaleY: 1 }
          }
          transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "56px 40px" }}
        >
          {/* Main dome */}
          <path
            d="M12 50 C10 14, 102 14, 100 50 C92 44, 82 54, 72 48 C62 54, 50 54, 40 48 C30 54, 20 44, 12 50 Z"
            fill="url(#rjOuterBell)"
            stroke="#ffdce9"
            strokeWidth="1.2"
          />
          {/* Inner glowing veil / gonads */}
          <ellipse cx="56" cy="39" rx="28" ry="15" fill="url(#rjInnerCore)" />
          <path
            d="M36 42 C38 26, 46 21, 56 20 C66 21, 74 26, 76 42"
            stroke="#ffffff"
            strokeOpacity="0.4"
            strokeWidth="1.3"
          />
          <path
            d="M46 44 C47 32, 51 27, 56 26 C61 27, 65 32, 66 44"
            stroke="#ffe8f1"
            strokeOpacity="0.32"
            strokeWidth="1.1"
          />
          {/* Rim fringe glow */}
          <path
            d="M15 49 C22 44, 31 52, 40 47 C50 52, 62 52, 72 47 C81 52, 90 44, 97 49"
            stroke="#fff0f6"
            strokeOpacity="0.58"
            strokeWidth="1.4"
          />
          {/* Wet specular sheen */}
          <ellipse
            cx="39"
            cy="26"
            rx="12"
            ry="4.8"
            transform="rotate(-19 39 26)"
            fill="#ffffff"
            fillOpacity="0.52"
          />
          <circle cx="52" cy="20" r="2.2" fill="#ffffff" fillOpacity="0.45" />
        </motion.g>
      </svg>
    </motion.div>
  );
}

function RealisticAngelfish({
  active,
  idSuffix,
  flip,
}: {
  active: boolean;
  idSuffix: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 92 68"
      fill="none"
      className={`w-full h-auto ${flip ? "-scale-x-100" : ""}`}
    >
      <defs>
        <linearGradient
          id={`afBody${idSuffix}`}
          x1="0"
          y1="0"
          x2="0.2"
          y2="1"
        >
          <stop offset="0%" stopColor="#f5e39e" />
          <stop offset="38%" stopColor="#e6c45a" />
          <stop offset="78%" stopColor="#c79e3b" />
          <stop offset="100%" stopColor="#8f6c28" />
        </linearGradient>
        <linearGradient id={`afTail${idSuffix}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#263147" />
          <stop offset="100%" stopColor="#1a2236" stopOpacity="0.72" />
        </linearGradient>
      </defs>

      {/* Wagging caudal tail fin */}
      <motion.g
        animate={active ? { rotate: [-9, 9, -9] } : { rotate: 0 }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "66px 34px" }}
      >
        <path
          d="M65 34 L86 19 C83 28, 83 40, 86 49 Z"
          fill={`url(#afTail${idSuffix})`}
        />
        <path
          d="M69 30 L82 24 M69 38 L82 44"
          stroke="#5672a0"
          strokeOpacity="0.35"
          strokeWidth="0.9"
        />
      </motion.g>

      {/* Long trailing dorsal & anal filaments */}
      <path
        d="M36 16 C48 4, 62 3, 76 10 C64 13, 56 17, 52 20 Z"
        fill="#1e273a"
      />
      <path
        d="M38 52 C49 62, 61 63, 73 56 C63 54, 55 50, 51 47 Z"
        fill="#1e273a"
      />

      {/* Shaded body */}
      <path
        d="M8 34 C19 18, 36 10, 50 11 C61 15, 67 25, 68 34 C67 43, 61 53, 50 57 C36 58, 19 50, 8 34 Z"
        fill={`url(#afBody${idSuffix})`}
      />

      {/* Velvety dark bands */}
      <path
        d="M24 20 C27 28, 27 40, 24 48 L31 51 C34 41, 34 27, 31 17 Z"
        fill="#182133"
      />
      <path
        d="M41 12 C46 25, 46 43, 41 56 L51 56 C56 43, 56 25, 51 12 Z"
        fill="#182133"
      />
      <path
        d="M59 17 C62 27, 62 41, 59 51 L65 44 C68 37, 68 31, 65 24 Z"
        fill="#182133"
        fillOpacity="0.9"
      />

      {/* Dorsal sheen & underbelly tint */}
      <path
        d="M14 29 C24 19, 39 14, 52 15"
        stroke="#fff6d6"
        strokeOpacity="0.52"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Fluttering translucent pectoral fin */}
      <motion.path
        d="M30 35 C36 33, 42 35, 44 41 C38 42, 33 40, 30 35 Z"
        fill="#dce8ff"
        fillOpacity="0.45"
        animate={active ? { rotate: [-12, 14, -12] } : { rotate: 0 }}
        transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "30px 35px" }}
      />

      {/* Realistic glossy eye */}
      <circle cx="19" cy="30" r="3.4" fill="#d9c079" />
      <circle cx="19" cy="30" r="2.3" fill="#0c1220" />
      <circle cx="18.1" cy="29.1" r="0.9" fill="#ffffff" />
    </svg>
  );
}

function RealisticClownfish({
  active,
  idSuffix,
  flip,
}: {
  active: boolean;
  idSuffix: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 78 44"
      fill="none"
      className={`w-full h-auto ${flip ? "-scale-x-100" : ""}`}
    >
      <defs>
        <linearGradient
          id={`cfBody${idSuffix}`}
          x1="0"
          y1="0"
          x2="0.1"
          y2="1"
        >
          <stop offset="0%" stopColor="#ff944d" />
          <stop offset="48%" stopColor="#f05a22" />
          <stop offset="100%" stopColor="#b83812" />
        </linearGradient>
      </defs>

      {/* Wagging tail fin with crisp dark outer edge */}
      <motion.g
        animate={active ? { rotate: [-11, 11, -11] } : { rotate: 0 }}
        transition={{ duration: 1.25, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "58px 22px" }}
      >
        <path
          d="M57 22 L73 10 C70 18, 70 26, 73 34 Z"
          fill="#eb5520"
          stroke="#1b1b26"
          strokeWidth="1.2"
          strokeOpacity="0.6"
        />
      </motion.g>

      {/* Dorsal & ventral fins */}
      <path
        d="M25 11 C32 4, 44 4, 51 12 Z"
        fill="#f26528"
        stroke="#1b1b26"
        strokeOpacity="0.55"
        strokeWidth="1"
      />
      <path
        d="M32 33 C37 39, 44 39, 49 32 Z"
        fill="#cf4618"
        stroke="#1b1b26"
        strokeOpacity="0.5"
        strokeWidth="0.9"
      />

      {/* Rounded body */}
      <path
        d="M6 22 C16 9, 40 6, 60 22 C40 38, 16 35, 6 22 Z"
        fill={`url(#cfBody${idSuffix})`}
      />

      {/* Shaded white saddle bands with thin dark outlines */}
      <path
        d="M23 12 C27 18, 27 26, 23 32 L29 33 C33 26, 33 18, 29 11 Z"
        fill="#f4f7fb"
        stroke="#1b1f2a"
        strokeOpacity="0.65"
        strokeWidth="1"
      />
      <path
        d="M44 12 C48 18, 48 26, 44 32 L49 30 C53 25, 53 19, 49 14 Z"
        fill="#eef3fa"
        stroke="#1b1f2a"
        strokeOpacity="0.65"
        strokeWidth="0.95"
      />

      {/* Specular body sheen */}
      <path
        d="M12 18 C22 11, 36 10, 48 13"
        stroke="#ffd6b8"
        strokeOpacity="0.55"
        strokeWidth="1.4"
        strokeLinecap="round"
      />

      {/* Fluttering side pectoral fin */}
      <motion.ellipse
        cx="31"
        cy="26"
        rx="6"
        ry="3.6"
        fill="#ff8744"
        stroke="#1b1b26"
        strokeOpacity="0.55"
        strokeWidth="0.9"
        animate={active ? { rotate: [-14, 16, -14] } : { rotate: 0 }}
        transition={{ duration: 1.05, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "26px 25px" }}
      />

      {/* Glossy eye */}
      <circle cx="16" cy="19.5" r="2.7" fill="#d99652" />
      <circle cx="16" cy="19.5" r="1.9" fill="#0d111d" />
      <circle cx="15.3" cy="18.8" r="0.75" fill="#ffffff" />
    </svg>
  );
}

function RealisticVioletFish({ active }: { active: boolean }) {
  return (
    <svg viewBox="0 0 76 48" fill="none" className="w-full h-auto">
      <defs>
        <linearGradient id="vfBody" x1="0" y1="0" x2="0.1" y2="1">
          <stop offset="0%" stopColor="#a794f2" />
          <stop offset="50%" stopColor="#7258c9" />
          <stop offset="100%" stopColor="#422f8f" />
        </linearGradient>
      </defs>

      {/* Wagging translucent tail */}
      <motion.g
        animate={active ? { rotate: [-10, 10, -10] } : { rotate: 0 }}
        transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "18px 24px" }}
      >
        <path
          d="M19 24 L4 11 C7 19, 7 29, 4 37 Z"
          fill="#8f78e6"
          fillOpacity="0.82"
        />
      </motion.g>

      {/* Shaded body */}
      <path
        d="M69 24 C57 8, 31 5, 16 24 C31 43, 57 40, 69 24 Z"
        fill="url(#vfBody)"
      />

      {/* Soft pearlescent horizontal stripes */}
      <path
        d="M25 16 H56"
        stroke="#ddd4ff"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeOpacity="0.58"
      />
      <path
        d="M21 24 H61"
        stroke="#ddd4ff"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeOpacity="0.62"
      />
      <path
        d="M25 32 H56"
        stroke="#c5b8f7"
        strokeWidth="2"
        strokeLinecap="round"
        strokeOpacity="0.5"
      />

      {/* Upper rim sheen */}
      <path
        d="M62 19 C50 10, 34 9, 23 15"
        stroke="#efeaff"
        strokeOpacity="0.48"
        strokeWidth="1.4"
        strokeLinecap="round"
      />

      {/* Pectoral fin */}
      <motion.path
        d="M44 27 C38 25, 34 27, 33 32 C38 33, 42 31, 44 27 Z"
        fill="#cabdff"
        fillOpacity="0.5"
        animate={active ? { rotate: [12, -14, 12] } : { rotate: 0 }}
        transition={{ duration: 1.15, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "44px 27px" }}
      />

      {/* Eye */}
      <circle cx="58" cy="21" r="3" fill="#b4a3f5" />
      <circle cx="58" cy="21" r="2.1" fill="#130e2b" />
      <circle cx="58.7" cy="20.2" r="0.8" fill="#ffffff" />
    </svg>
  );
}

export default function HeroReefLife({ active }: { active: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Glowing Translucent Pink Moon Jellyfish */}
      <RealisticJellyfish active={active} />

      {/* Clownfish #1 (upper mid open blue, natural pitch & arc) */}
      <motion.div
        animate={
          active
            ? {
                x: [0, -28, -42, -18, 0],
                y: [0, -8, 2, 7, 0],
                rotate: [0, -4, 3, 2, 0],
              }
            : { x: 0, y: 0, rotate: 0 }
        }
        transition={{ duration: 10.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[26%] top-[50%] w-[44px] xl:w-[50px]"
        style={{
          filter:
            "drop-shadow(0 8px 14px rgba(0, 14, 52, 0.48)) brightness(0.95)",
        }}
      >
        <RealisticClownfish active={active} idSuffix="1" />
      </motion.div>

      {/* Clownfish #2 (right mid open blue) */}
      <motion.div
        animate={
          active
            ? {
                x: [0, -18, -30, -10, 0],
                y: [0, 6, -4, 3, 0],
                rotate: [0, 3, -4, 1, 0],
              }
            : { x: 0, y: 0, rotate: 0 }
        }
        transition={{
          duration: 12.2,
          delay: 1.4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute right-[13%] top-[56%] w-[36px] xl:w-[40px]"
        style={{
          filter:
            "drop-shadow(0 6px 12px rgba(0, 14, 52, 0.45)) brightness(0.93)",
        }}
      >
        <RealisticClownfish active={active} idSuffix="2" />
      </motion.div>

      {/* Angelfish #1 */}
      <motion.div
        animate={
          active
            ? {
                x: [0, 22, 34, 12, 0],
                y: [0, -10, -2, 6, 0],
                rotate: [0, -3, 3, 2, 0],
              }
            : { x: 0, y: 0, rotate: 0 }
        }
        transition={{ duration: 12.8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-[31%] top-[62%] w-[52px] xl:w-[58px]"
        style={{
          filter:
            "drop-shadow(0 9px 16px rgba(0, 12, 48, 0.5)) brightness(0.94)",
        }}
      >
        <RealisticAngelfish active={active} idSuffix="1" flip />
      </motion.div>

      {/* Angelfish #2 (smaller companion) */}
      <motion.div
        animate={
          active
            ? {
                x: [0, 16, 26, 8, 0],
                y: [0, 7, -3, 4, 0],
                rotate: [0, 2.5, -3, 1, 0],
              }
            : { x: 0, y: 0, rotate: 0 }
        }
        transition={{
          duration: 13.6,
          delay: 0.9,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute right-[38%] top-[73%] w-[38px] xl:w-[44px]"
        style={{
          filter:
            "drop-shadow(0 7px 14px rgba(0, 12, 48, 0.46)) brightness(0.91)",
        }}
      >
        <RealisticAngelfish active={active} idSuffix="2" flip />
      </motion.div>

      {/* Violet striped reef fish */}
      <motion.div
        animate={
          active
            ? {
                x: [0, -20, -32, -12, 0],
                y: [0, -6, 3, 5, 0],
                rotate: [0, -3, 2.5, 2, 0],
              }
            : { x: 0, y: 0, rotate: 0 }
        }
        transition={{
          duration: 11.5,
          delay: 0.6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute right-[21%] top-[70%] w-[42px] xl:w-[48px]"
        style={{
          filter:
            "drop-shadow(0 8px 14px rgba(0, 12, 48, 0.48)) brightness(0.93)",
        }}
      >
        <RealisticVioletFish active={active} />
      </motion.div>
    </div>
  );
}
