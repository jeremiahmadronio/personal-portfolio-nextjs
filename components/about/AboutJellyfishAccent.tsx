"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CERTIFICATIONS } from "@/lib/certifications";

const JELLY_LINES = [
  `${CERTIFICATIONS.length} verified milestones!`,
  "Click any cert to zoom!",
  "Security, Cloud & Java.",
  "Always learning more!",
];

interface AboutJellyfishAccentProps {
  className?: string;
  message?: string | null;
  reactionKey?: number;
}

export default function AboutJellyfishAccent({
  className = "",
  message = null,
  reactionKey = 0,
}: AboutJellyfishAccentProps) {
  const containerRef = useRef<HTMLButtonElement | null>(null);
  const [pupil, setPupil] = useState({ x: 0, y: 0 });
  const [hopCount, setHopCount] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [bubbleText, setBubbleText] = useState<string | null>(JELLY_LINES[0]);
  const [lineIndex, setLineIndex] = useState(1);
  const hideTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showBubble = (text: string, duration = 3200) => {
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

  // Auto-cycle cute speech bubbles gently even without clicking
  useEffect(() => {
    const interval = setInterval(() => {
      setLineIndex((i) => {
        const nextLine = JELLY_LINES[i % JELLY_LINES.length];
        setBubbleText(nextLine);
        return i + 1;
      });
    }, 5100);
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
      const maxOffset = 1.3;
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
    const nextLine = JELLY_LINES[lineIndex % JELLY_LINES.length];
    setLineIndex((i) => i + 1);
    showBubble(nextLine, 2400);
  };

  return (
    <div className={`select-none ${className}`}>
      <div className="relative">
        {/* Speech bubble */}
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
              className="pointer-events-none absolute -top-9 right-0 z-30 whitespace-nowrap rounded-full border border-[#062035]/12 bg-white px-3.5 py-1.5 text-[12px] font-bold text-[#062035] shadow-[0_8px_20px_rgba(6,32,53,0.22)]"
            >
              {bubbleText}
              <span
                aria-hidden="true"
                className="absolute -bottom-1 right-8 h-2.5 w-2.5 rotate-45 border-b border-r border-[#062035]/12 bg-white"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Interactive jellyfish button */}
        <motion.button
          ref={containerRef}
          type="button"
          onClick={handleClick}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          aria-label="Interact with the jellyfish mascot"
          whileHover={{ y: -4, scale: 1.06 }}
          whileTap={{ scale: 0.9, y: 2 }}
          animate={
            hopCount > 0
              ? { y: [0, -10, 0], rotate: [0, -5, 4, 0] }
              : { y: [0, -5, 0] }
          }
          transition={
            hopCount > 0
              ? { duration: 0.48, ease: [0.22, 1, 0.36, 1] }
              : { duration: 3.6, repeat: Infinity, ease: "easeInOut" }
          }
          key={hopCount}
          className="relative block h-[72px] w-[72px] cursor-pointer rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#89c2e6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0e476e] sm:h-[78px] sm:w-[78px]"
        >
          <svg
            viewBox="0 0 92 92"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-full w-full overflow-visible"
          >
            <defs>
              <linearGradient
                id="jellyBellGrad"
                x1="46"
                y1="10"
                x2="46"
                y2="56"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#d9f2ff" />
                <stop offset="48%" stopColor="#89c2e6" />
                <stop offset="100%" stopColor="#3c8fc4" />
              </linearGradient>
            </defs>

            {/* Waving translucent tentacles */}
            <motion.g
              animate={{
                skewX: isHovered ? [-4, 4, -4] : [-2, 2, -2],
              }}
              transition={{
                duration: isHovered ? 1.5 : 2.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{ transformOrigin: "46px 52px" }}
            >
              <path
                d="M28 50 C24 62, 30 69, 25 79"
                stroke="#b7dff7"
                strokeWidth="2.8"
                strokeLinecap="round"
                opacity="0.82"
              />
              <path
                d="M39 52 C37 64, 43 72, 38 83"
                stroke="#e6f6ff"
                strokeWidth="3"
                strokeLinecap="round"
                opacity="0.9"
              />
              <path
                d="M53 52 C55 64, 49 72, 54 83"
                stroke="#e6f6ff"
                strokeWidth="3"
                strokeLinecap="round"
                opacity="0.9"
              />
              <path
                d="M64 50 C68 62, 62 69, 67 79"
                stroke="#b7dff7"
                strokeWidth="2.8"
                strokeLinecap="round"
                opacity="0.82"
              />
            </motion.g>

            {/* Translucent rounded jellyfish bell */}
            <path
              d="M17 47 C17 24, 30 12, 46 12 C62 12, 75 24, 75 47 C75 51, 70 54, 65 51 C61 48, 57 54, 52 51 C48 48, 44 48, 40 51 C35 54, 31 48, 27 51 C22 54, 17 51, 17 47 Z"
              fill="url(#jellyBellGrad)"
              stroke="#062035"
              strokeWidth="1.9"
              strokeLinejoin="round"
            />

            {/* Soft dome specular shine */}
            <path
              d="M30 25 C36 18, 49 17, 56 23"
              stroke="#ffffff"
              strokeWidth="2.4"
              strokeLinecap="round"
              opacity="0.72"
            />
            <circle cx="31" cy="33" r="1.8" fill="#ffffff" opacity="0.55" />
            <circle cx="60" cy="30" r="1.4" fill="#e6f6ff" opacity="0.5" />

            {/* Eyes with cursor tracking */}
            <g transform={`translate(${pupil.x}, ${pupil.y})`}>
              <circle cx="38.5" cy="37" r="3.2" fill="#062035" />
              <circle cx="53.5" cy="37" r="3.2" fill="#062035" />
              <circle cx="37.5" cy="35.8" r="1.05" fill="#ffffff" />
              <circle cx="52.5" cy="35.8" r="1.05" fill="#ffffff" />
            </g>

            {/* Blush dots on hover / reaction */}
            <circle
              cx="32"
              cy="41.5"
              r="2.4"
              fill="#e6f6ff"
              opacity={isHovered || bubbleText ? 0.78 : 0}
              style={{ transition: "opacity 200ms ease" }}
            />
            <circle
              cx="60"
              cy="41.5"
              r="2.4"
              fill="#e6f6ff"
              opacity={isHovered || bubbleText ? 0.78 : 0}
              style={{ transition: "opacity 200ms ease" }}
            />

            {/* Cute smile */}
            <path
              d={
                isHovered || bubbleText
                  ? "M41.5 42 Q46 47 50.5 42"
                  : "M42.5 42.5 Q46 45 49.5 42.5"
              }
              stroke="#062035"
              strokeWidth="1.5"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
        </motion.button>
      </div>
    </div>
  );
}
