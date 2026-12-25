"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";

interface NavCrabProps {
  navRef: React.RefObject<HTMLUListElement | null>;
  itemRefs: React.RefObject<(HTMLLIElement | null)[]>;
  targetIndex: number;
}

export default function NavCrab({
  navRef,
  itemRefs,
  targetIndex,
}: NavCrabProps) {
  const [posX, setPosX] = useState<number | null>(null);

  useEffect(() => {
    const measure = () => {
      const navEl = navRef.current;
      const itemEl = itemRefs.current[targetIndex];
      if (!navEl || !itemEl) return;
      const navRect = navEl.getBoundingClientRect();
      const itemRect = itemEl.getBoundingClientRect();
      const center = itemRect.left - navRect.left + itemRect.width / 2;
      setPosX(center);
    };

    measure();
    window.addEventListener("resize", measure, { passive: true });
    return () => window.removeEventListener("resize", measure);
  }, [navRef, itemRefs, targetIndex]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 -top-[20px] h-[24px] overflow-visible"
    >
      {/* Lightweight GPU-composited Detailed Blue Crab (0% CPU idle, no line) */}
      {posX !== null && (
        <motion.div
          initial={{ x: posX - 23, opacity: 0 }}
          animate={{ x: posX - 23, opacity: 1 }}
          transition={{
            x: { type: "spring", stiffness: 420, damping: 32, mass: 0.5 },
            opacity: { duration: 0.16 },
          }}
          className="absolute bottom-[0px] left-0 h-[23px] w-[46px]"
        >
          <svg
            viewBox="0 0 180 86"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-full w-full overflow-visible"
          >
            <defs>
              <linearGradient
                id="navCrabShell"
                x1="90"
                y1="20"
                x2="90"
                y2="68"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#6ebce8" />
                <stop offset="40%" stopColor="#2275ad" />
                <stop offset="80%" stopColor="#0e4f7a" />
                <stop offset="100%" stopColor="#062842" />
              </linearGradient>
              <linearGradient
                id="navCrabClaw"
                x1="28"
                y1="22"
                x2="152"
                y2="52"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#7cc8f2" />
                <stop offset="50%" stopColor="#1e6fa3" />
                <stop offset="100%" stopColor="#083454" />
              </linearGradient>
              <linearGradient
                id="navCrabLeg"
                x1="0"
                y1="40"
                x2="0"
                y2="78"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#2f85bd" />
                <stop offset="100%" stopColor="#0a3959" />
              </linearGradient>
            </defs>

            {/* Subtle contact shadow right above active text */}
            <ellipse
              cx="90"
              cy="76"
              rx="48"
              ry="3.4"
              fill="#062035"
              opacity="0.14"
            />

            {/* 3 pairs of jointed segmented walking legs — LEFT */}
            <g stroke="#062035" strokeWidth="1.5" strokeLinejoin="round">
              <path
                d="M62 56 L42 58 L26 73 L32 74 L46 63 L64 60 Z"
                fill="url(#navCrabLeg)"
              />
              <path
                d="M58 51 L36 51 L18 69 L23 71 L40 56 L60 56 Z"
                fill="url(#navCrabLeg)"
              />
              <path
                d="M56 46 L32 43 L12 63 L17 66 L36 49 L58 51 Z"
                fill="url(#navCrabLeg)"
              />
            </g>

            {/* 3 pairs of jointed segmented walking legs — RIGHT */}
            <g stroke="#062035" strokeWidth="1.5" strokeLinejoin="round">
              <path
                d="M118 56 L138 58 L154 73 L148 74 L134 63 L116 60 Z"
                fill="url(#navCrabLeg)"
              />
              <path
                d="M122 51 L144 51 L162 69 L157 71 L140 56 L120 56 Z"
                fill="url(#navCrabLeg)"
              />
              <path
                d="M124 46 L148 43 L168 63 L163 66 L144 49 L122 51 Z"
                fill="url(#navCrabLeg)"
              />
            </g>

            {/* Left cheliped (arm + pincer + curved movable claw) */}
            <g stroke="#062035" strokeWidth="1.5" strokeLinejoin="round">
              <path
                d="M60 42 L43 34 L32 40 L36 48 L50 44 L60 48 Z"
                fill="url(#navCrabClaw)"
              />
              <path
                d="M38 36 C28 29, 17 34, 14 46 L21 47 C23 41, 29 40, 35 43 Z"
                fill="url(#navCrabClaw)"
              />
              <path
                d="M38 38 C30 37, 24 43, 22 50 C26 47, 32 46, 39 45 Z"
                fill="#5eb2e3"
              />
            </g>

            {/* Right cheliped (arm + pincer + curved movable claw) */}
            <g stroke="#062035" strokeWidth="1.5" strokeLinejoin="round">
              <path
                d="M120 42 L137 34 L148 40 L144 48 L130 44 L120 48 Z"
                fill="url(#navCrabClaw)"
              />
              <path
                d="M142 36 C152 29, 163 34, 166 46 L159 47 C157 41, 151 40, 145 43 Z"
                fill="url(#navCrabClaw)"
              />
              <path
                d="M142 38 C150 37, 156 43, 158 50 C154 47, 148 46, 141 45 Z"
                fill="#5eb2e3"
              />
            </g>

            {/* Eyestalks */}
            <path
              d="M78 28 L76 17"
              stroke="#062035"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <path
              d="M102 28 L104 17"
              stroke="#062035"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <circle
              cx="76"
              cy="16.5"
              r="4.2"
              fill="#176294"
              stroke="#062035"
              strokeWidth="1.4"
            />
            <circle
              cx="104"
              cy="16.5"
              r="4.2"
              fill="#176294"
              stroke="#062035"
              strokeWidth="1.4"
            />
            <circle cx="76" cy="16.5" r="2.1" fill="#062035" />
            <circle cx="104" cy="16.5" r="2.1" fill="#062035" />
            <circle cx="75.2" cy="15.6" r="0.8" fill="#ffffff" />
            <circle cx="103.2" cy="15.6" r="0.8" fill="#ffffff" />

            {/* Sculpted toothed blue-crab carapace */}
            <path
              d="M52 45
                 L58 40 L60 36 L66 34 L71 30 L78 30 L83 28 L90 29 L97 28 L102 30 L109 30 L114 34 L120 36 L122 40 L128 45
                 C124 59, 109 69, 90 69
                 C71 69, 56 59, 52 45 Z"
              fill="url(#navCrabShell)"
              stroke="#062035"
              strokeWidth="1.7"
              strokeLinejoin="round"
            />

            {/* Dorsal shell ridge, specular highlight & speckles */}
            <path
              d="M69 43 C78 37, 102 37, 111 43"
              stroke="#a8dcf8"
              strokeWidth="2.1"
              strokeLinecap="round"
              opacity="0.58"
            />
            <path
              d="M65 48 C76 54, 104 54, 115 48"
              stroke="#062035"
              strokeWidth="1.2"
              strokeLinecap="round"
              opacity="0.4"
            />
            <circle cx="77" cy="55" r="1.6" fill="#89c2e6" opacity="0.5" />
            <circle cx="103" cy="55" r="1.6" fill="#89c2e6" opacity="0.5" />
            <circle cx="90" cy="57" r="1.2" fill="#b8e2fa" opacity="0.5" />
          </svg>
        </motion.div>
      )}
    </div>
  );
}
