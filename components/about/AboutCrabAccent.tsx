"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const CRAB_LINES = [
  "Verified credential!",
  "Tap the ID to copy it.",
  "12 modules completed.",
  "Earned & verified.",
];

interface AboutCrabAccentProps {
  className?: string;
  message?: string | null;
  reactionKey?: number;
}

export default function AboutCrabAccent({
  className = "",
  message = null,
  reactionKey = 0,
}: AboutCrabAccentProps) {
  const containerRef = useRef<HTMLButtonElement | null>(null);
  const [pupil, setPupil] = useState({ x: 0, y: 0 });
  const [hopCount, setHopCount] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [bubbleText, setBubbleText] = useState<string | null>(CRAB_LINES[0]);
  const [lineIndex, setLineIndex] = useState(1);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showBubble = (text: string, duration = 3000) => {
    setBubbleText(text);
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    hideTimerRef.current = setTimeout(() => {
      setBubbleText(null);
    }, duration);
  };

  useEffect(() => {
    return () => {
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    };
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setLineIndex((i) => {
        const nextLine = CRAB_LINES[i % CRAB_LINES.length];
        setBubbleText(nextLine);
        return i + 1;
      });
    }, 4600);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!message || reactionKey === 0) return;
    setHopCount((c) => c + 1);
    showBubble(message, 2500);
  }, [message, reactionKey]);

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;
      const dx = e.clientX - centerX;
      const dy = e.clientY - centerY;
      const dist = Math.hypot(dx, dy) || 1;
      const maxOffset = 0.85;
      const scale = Math.min(1, dist / 220);
      setPupil({
        x: (dx / dist) * maxOffset * scale,
        y: (dy / dist) * maxOffset * scale,
      });
    };

    window.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  const handleClick = () => {
    setHopCount((c) => c + 1);
    const nextLine = CRAB_LINES[lineIndex % CRAB_LINES.length];
    setLineIndex((i) => i + 1);
    showBubble(nextLine, 2600);
  };

  return (
    <div className={`select-none ${className}`}>
      <div className="relative">
        <AnimatePresence mode="wait">
          {bubbleText && (
            <motion.div
              key={`${bubbleText}-${hopCount}`}
              initial={{ opacity: 0, y: 6, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4, scale: 0.94 }}
              transition={{ type: "spring", stiffness: 420, damping: 26 }}
              role="status"
              aria-live="polite"
              className="pointer-events-none absolute -top-9 right-0 z-30 whitespace-nowrap rounded-full border border-[#062035]/12 bg-white px-3.5 py-1.5 text-[12px] font-bold text-[#062035] shadow-[0_8px_20px_rgba(6,32,53,0.14)]"
            >
              {bubbleText}
              <span
                aria-hidden="true"
                className="absolute -bottom-1 right-10 h-2.5 w-2.5 rotate-45 border-b border-r border-[#062035]/12 bg-white"
              />
            </motion.div>
          )}
        </AnimatePresence>

        <motion.button
          ref={containerRef}
          type="button"
          onClick={handleClick}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          aria-label="Interact with the blue crab mascot"
          whileHover={{ y: -2, scale: 1.03 }}
          whileTap={{ scale: 0.94, y: 1 }}
          animate={
            hopCount > 0
              ? { y: [0, -7, 0], x: [0, -3, 3, 0] }
              : { y: 0, x: 0 }
          }
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          key={hopCount}
          className="relative block h-[64px] w-[148px] cursor-pointer rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0e476e] focus-visible:ring-offset-2 sm:h-[70px] sm:w-[162px]"
        >
          <svg
            viewBox="0 0 210 86"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-full w-full overflow-visible"
          >
            <defs>
              <linearGradient id="rcCarapace" x1="105" y1="22" x2="105" y2="70" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#62b2e3" />
                <stop offset="38%" stopColor="#2275ad" />
                <stop offset="78%" stopColor="#0d4a74" />
                <stop offset="100%" stopColor="#062b46" />
              </linearGradient>
              <linearGradient id="rcClaw" x1="42" y1="24" x2="168" y2="54" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#6ebce8" />
                <stop offset="50%" stopColor="#1f70a6" />
                <stop offset="100%" stopColor="#093859" />
              </linearGradient>
              <linearGradient id="rcLeg" x1="0" y1="42" x2="0" y2="76" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#2e83ba" />
                <stop offset="100%" stopColor="#0b3e62" />
              </linearGradient>
            </defs>

            {/* Realistic soft ground shadow resting on card edge */}
            <ellipse cx="105" cy="76" rx="58" ry="3.2" fill="#062035" opacity="0.16" />

            {/* Jointed segmented walking legs (LEFT) */}
            <g stroke="#062035" strokeWidth="1.25" strokeLinejoin="round">
              {/* Rear leg */}
              <path d="M74 58 L54 60 L38 74 L43 74 L57 64 L76 62 Z" fill="url(#rcLeg)" />
              {/* Mid-rear leg */}
              <path d="M70 53 L48 53 L28 70 L32 72 L51 58 L72 58 Z" fill="url(#rcLeg)" />
              {/* Front-mid leg */}
              <path d="M68 48 L43 45 L22 64 L26 67 L46 51 L69 53 Z" fill="url(#rcLeg)" />
            </g>

            {/* Jointed segmented walking legs (RIGHT) */}
            <g stroke="#062035" strokeWidth="1.25" strokeLinejoin="round">
              {/* Rear leg */}
              <path d="M136 58 L156 60 L172 74 L167 74 L153 64 L134 62 Z" fill="url(#rcLeg)" />
              {/* Mid-rear leg */}
              <path d="M140 53 L162 53 L182 70 L178 72 L159 58 L138 58 Z" fill="url(#rcLeg)" />
              {/* Front-mid leg */}
              <path d="M142 48 L167 45 L188 64 L184 67 L164 51 L141 53 Z" fill="url(#rcLeg)" />
            </g>

            {/* Left Cheliped (Arm + Segmented Pincer Claw) */}
            <motion.g
              animate={{ rotate: isHovered ? [-3, 3, -3] : [0, -1.5, 0] }}
              transition={{ duration: isHovered ? 1.3 : 3.4, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "72px 44px" }}
            >
              <path
                d="M72 44 L55 36 L44 42 L48 50 L62 46 L72 50 Z"
                fill="url(#rcClaw)"
                stroke="#062035"
                strokeWidth="1.25"
                strokeLinejoin="round"
              />
              {/* Pincer body */}
              <path
                d="M50 38 C40 31, 29 36, 26 48 L33 49 C35 43, 41 42, 47 45 Z"
                fill="url(#rcClaw)"
                stroke="#062035"
                strokeWidth="1.25"
                strokeLinejoin="round"
              />
              {/* Curved upper dactyl */}
              <path
                d="M50 40 C42 39, 36 45, 34 52 C38 49, 44 48, 51 47 Z"
                fill="#59aee0"
                stroke="#062035"
                strokeWidth="1.15"
                strokeLinejoin="round"
              />
            </motion.g>

            {/* Right Cheliped (Arm + Segmented Pincer Claw) */}
            <motion.g
              animate={{ rotate: isHovered ? [3, -3, 3] : [0, 1.5, 0] }}
              transition={{ duration: isHovered ? 1.3 : 3.4, repeat: Infinity, ease: "easeInOut" }}
              style={{ transformOrigin: "138px 44px" }}
            >
              <path
                d="M138 44 L155 36 L166 42 L162 50 L148 46 L138 50 Z"
                fill="url(#rcClaw)"
                stroke="#062035"
                strokeWidth="1.25"
                strokeLinejoin="round"
              />
              <path
                d="M160 38 C170 31, 181 36, 184 48 L177 49 C175 43, 169 42, 163 45 Z"
                fill="url(#rcClaw)"
                stroke="#062035"
                strokeWidth="1.25"
                strokeLinejoin="round"
              />
              <path
                d="M160 40 C168 39, 174 45, 176 52 C172 49, 166 48, 159 47 Z"
                fill="#59aee0"
                stroke="#062035"
                strokeWidth="1.15"
                strokeLinejoin="round"
              />
            </motion.g>

            {/* Realistic eyestalks */}
            <path d="M92 29 L90 19" stroke="#062035" strokeWidth="2.8" strokeLinecap="round" />
            <path d="M118 29 L120 19" stroke="#062035" strokeWidth="2.8" strokeLinecap="round" />
            <circle cx="90" cy="18.5" r="3.4" fill="#176294" stroke="#062035" strokeWidth="1.2" />
            <circle cx="120" cy="18.5" r="3.4" fill="#176294" stroke="#062035" strokeWidth="1.2" />
            <g transform={`translate(${pupil.x}, ${pupil.y})`}>
              <circle cx="90" cy="18.5" r="1.9" fill="#062035" />
              <circle cx="120" cy="18.5" r="1.9" fill="#062035" />
              <circle cx="89.3" cy="17.8" r="0.65" fill="#ffffff" />
              <circle cx="119.3" cy="17.8" r="0.65" fill="#ffffff" />
            </g>

            {/* Sculpted toothed blue-crab carapace */}
            <path
              d="M66 46
                 L72 41 L74 37 L80 35 L85 31 L92 31 L97 29 L105 30 L113 29 L118 31 L125 31 L130 35 L136 37 L138 41 L144 46
                 C140 60, 125 70, 105 70
                 C85 70, 70 60, 66 46 Z"
              fill="url(#rcCarapace)"
              stroke="#062035"
              strokeWidth="1.45"
              strokeLinejoin="round"
            />

            {/* Dorsal shell contour ridge & specular sheen */}
            <path
              d="M84 44 C93 38, 117 38, 126 44"
              stroke="#9ad4f5"
              strokeWidth="1.8"
              strokeLinecap="round"
              opacity="0.52"
            />
            <path
              d="M80 48 C91 54, 119 54, 130 48"
              stroke="#062035"
              strokeWidth="1.1"
              strokeLinecap="round"
              opacity="0.4"
            />
            {/* Subtle shell pores / speckles */}
            <circle cx="92" cy="56" r="1.4" fill="#89c2e6" opacity="0.45" />
            <circle cx="118" cy="56" r="1.4" fill="#89c2e6" opacity="0.45" />
            <circle cx="98" cy="60" r="1.1" fill="#89c2e6" opacity="0.35" />
            <circle cx="112" cy="60" r="1.1" fill="#89c2e6" opacity="0.35" />
            <circle cx="105" cy="57" r="1" fill="#b8e2fa" opacity="0.45" />
          </svg>
        </motion.button>
      </div>
    </div>
  );
}
