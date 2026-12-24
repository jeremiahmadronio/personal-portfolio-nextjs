"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const STAR_LINES = [
  "Security baked in early!",
  "Simple steps, solid apps.",
  "Clean code saves time.",
  "Keep it easy to use!",
];

interface AboutStarfishAccentProps {
  className?: string;
  message?: string | null;
  reactionKey?: number;
}

export default function AboutStarfishAccent({
  className = "",
  message = null,
  reactionKey = 0,
}: AboutStarfishAccentProps) {
  const containerRef = useRef<HTMLButtonElement | null>(null);
  const [pupil, setPupil] = useState({ x: 0, y: 0 });
  const [hopCount, setHopCount] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [bubbleText, setBubbleText] = useState<string | null>(STAR_LINES[0]);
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
        const nextLine = STAR_LINES[i % STAR_LINES.length];
        setBubbleText(nextLine);
        return i + 1;
      });
    }, 4800);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!message || reactionKey === 0) return;
    setHopCount((c) => c + 1);
    showBubble(message, 2400);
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
    const nextLine = STAR_LINES[lineIndex % STAR_LINES.length];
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
              className="pointer-events-none absolute -top-9 right-0 z-30 whitespace-nowrap rounded-full border border-[#062035]/12 bg-white px-3.5 py-1.5 text-[12px] font-bold text-[#062035] shadow-[0_8px_20px_rgba(6,32,53,0.14)]"
            >
              {bubbleText}
              <span
                aria-hidden="true"
                className="absolute -bottom-1 right-8 h-2.5 w-2.5 rotate-45 border-b border-r border-[#062035]/12 bg-white"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Interactive starfish button */}
        <motion.button
          ref={containerRef}
          type="button"
          onClick={handleClick}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          aria-label="Interact with the starfish mascot"
          whileHover={{ y: -3, scale: 1.06, rotate: 6 }}
          whileTap={{ scale: 0.9, rotate: -6 }}
          animate={
            hopCount > 0
              ? { y: [0, -10, 0], rotate: [0, 14, -6, 0] }
              : { y: [0, -1.8, 0], rotate: [0, 1.8, 0] }
          }
          transition={
            hopCount > 0
              ? { duration: 0.48, ease: [0.22, 1, 0.36, 1] }
              : { duration: 4.4, repeat: Infinity, ease: "easeInOut" }
          }
          key={hopCount}
          className="relative block h-[72px] w-[76px] cursor-pointer rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0e476e] focus-visible:ring-offset-2 sm:h-[78px] sm:w-[82px]"
        >
          <svg
            viewBox="0 0 100 96"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-full w-full overflow-visible"
          >
            <defs>
              <linearGradient
                id="starBodyGrad"
                x1="50"
                y1="10"
                x2="50"
                y2="86"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#6eb8e6" />
                <stop offset="50%" stopColor="#1b6da3" />
                <stop offset="100%" stopColor="#083454" />
              </linearGradient>
              <radialGradient id="starCenterGlow" cx="50%" cy="42%" r="48%">
                <stop offset="0%" stopColor="#a7dbf8" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#1b6da3" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Soft contact shadow resting on top edge of card */}
            <ellipse
              cx="50"
              cy="84"
              rx="25"
              ry="3.4"
              fill="#062035"
              opacity="0.16"
            />

            {/* Plump rounded 5-point ocean starfish */}
            <path
              d="M50 10
                 C56 10, 60 28, 63 34
                 C70 36, 88 33, 91 39
                 C94 45, 76 53, 72 58
                 C73 65, 81 80, 75 84
                 C69 88, 56 72, 50 70
                 C44 72, 31 88, 25 84
                 C19 80, 27 65, 28 58
                 C24 53, 6 45, 9 39
                 C12 33, 30 36, 37 34
                 C40 28, 44 10, 50 10 Z"
              fill="url(#starBodyGrad)"
              stroke="#062035"
              strokeWidth="2.1"
              strokeLinejoin="round"
            />

            {/* Inner soft highlight */}
            <circle cx="50" cy="48" r="21" fill="url(#starCenterGlow)" />

            {/* Cute ocean star dots along the arms */}
            <circle cx="50" cy="22" r="2" fill="#a7dbf8" opacity="0.65" />
            <circle cx="50" cy="28" r="1.3" fill="#a7dbf8" opacity="0.55" />
            <circle cx="23" cy="42" r="1.9" fill="#a7dbf8" opacity="0.55" />
            <circle cx="77" cy="42" r="1.9" fill="#a7dbf8" opacity="0.55" />
            <circle cx="33" cy="70" r="1.8" fill="#89c2e6" opacity="0.5" />
            <circle cx="67" cy="70" r="1.8" fill="#89c2e6" opacity="0.5" />

            {/* Eyes with cursor tracking */}
            <g transform={`translate(${pupil.x}, ${pupil.y})`}>
              <circle cx="42" cy="47.5" r="3.8" fill="#062035" />
              <circle cx="58" cy="47.5" r="3.8" fill="#062035" />
              <circle cx="40.8" cy="46.1" r="1.25" fill="#ffffff" />
              <circle cx="56.8" cy="46.1" r="1.25" fill="#ffffff" />
            </g>

            {/* Rosy blush dots on hover / active */}
            <circle
              cx="35.5"
              cy="52.5"
              r="2.6"
              fill="#89c2e6"
              opacity={isHovered || bubbleText ? 0.65 : 0}
              style={{ transition: "opacity 200ms ease" }}
            />
            <circle
              cx="64.5"
              cy="52.5"
              r="2.6"
              fill="#89c2e6"
              opacity={isHovered || bubbleText ? 0.65 : 0}
              style={{ transition: "opacity 200ms ease" }}
            />

            {/* Tiny smile */}
            <path
              d={
                isHovered || bubbleText
                  ? "M45 53.5 Q50 58.5 55 53.5"
                  : "M46 54 Q50 57 54 54"
              }
              stroke="#062035"
              strokeWidth="1.6"
              strokeLinecap="round"
              fill="none"
            />
          </svg>
        </motion.button>
      </div>
    </div>
  );
}
