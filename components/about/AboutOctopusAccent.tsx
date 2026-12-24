"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const DEFAULT_LINES = [
  "Hi! Click a tool below.",
  "Backend & AppSec vibes.",
  "Always building clean.",
  "Tap me again!",
];

interface AboutOctopusAccentProps {
  className?: string;
  message?: string | null;
  reactionKey?: number;
}

export default function AboutOctopusAccent({
  className = "",
  message = null,
  reactionKey = 0,
}: AboutOctopusAccentProps) {
  const containerRef = useRef<HTMLButtonElement | null>(null);
  const [pupil, setPupil] = useState({ x: 0, y: 0 });
  const [hopCount, setHopCount] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [bubbleText, setBubbleText] = useState<string | null>(DEFAULT_LINES[0]);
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
        const nextLine = DEFAULT_LINES[i % DEFAULT_LINES.length];
        setBubbleText(nextLine);
        return i + 1;
      });
    }, 4500);
    return () => clearInterval(interval);
  }, []);

  // React to external events (e.g. Copy email or clicking a stack pill)
  useEffect(() => {
    if (!message || reactionKey === 0) return;
    setHopCount((c) => c + 1);
    showBubble(message, 2500);
  }, [message, reactionKey]);

  // Subtle cursor eye-tracking (clamped so pupils stay nicely inside eyes)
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
      const maxOffset = 1.45;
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
    const nextLine = DEFAULT_LINES[lineIndex % DEFAULT_LINES.length];
    setLineIndex((i) => i + 1);
    showBubble(nextLine, 2400);
  };

  return (
    <div className={`select-none ${className}`}>
      <div className="relative">
        {/* Playful speech bubble */}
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
              className="pointer-events-none absolute -top-9 right-2 z-30 whitespace-nowrap rounded-full border border-[#062035]/12 bg-white px-3.5 py-1.5 text-[12px] font-bold text-[#062035] shadow-[0_8px_20px_rgba(6,32,53,0.14)]"
            >
              {bubbleText}
              <span
                aria-hidden="true"
                className="absolute -bottom-1 right-9 h-2.5 w-2.5 rotate-45 border-b border-r border-[#062035]/12 bg-white"
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Interactive mascot button */}
        <motion.button
          ref={containerRef}
          type="button"
          onClick={handleClick}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          aria-label="Interact with Ink the octopus mascot"
          whileHover={{ y: -2, scale: 1.03 }}
          whileTap={{ scale: 0.92, y: 2 }}
          animate={
            hopCount > 0
              ? { y: [0, -8, 0], rotate: [0, -3, 2, 0] }
              : { y: 0, rotate: 0 }
          }
          transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
          className="relative block h-[74px] w-[140px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0e476e] focus-visible:ring-offset-2 rounded-full sm:h-[82px] sm:w-[156px]"
          key={hopCount}
        >
          <svg
            viewBox="0 0 180 96"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="h-full w-full overflow-visible"
          >
            <defs>
              <linearGradient
                id="octoHeadGrad"
                x1="90"
                y1="14"
                x2="90"
                y2="68"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#5aa9da" />
                <stop offset="52%" stopColor="#176294" />
                <stop offset="100%" stopColor="#07314f" />
              </linearGradient>
              <linearGradient
                id="octoArmGrad"
                x1="36"
                y1="52"
                x2="144"
                y2="78"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#3c8fc4" />
                <stop offset="50%" stopColor="#0e4f7a" />
                <stop offset="100%" stopColor="#07314f" />
              </linearGradient>
              <linearGradient
                id="octoArmLight"
                x1="44"
                y1="48"
                x2="136"
                y2="70"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#6eb6e3" />
                <stop offset="100%" stopColor="#1e6fa3" />
              </linearGradient>
            </defs>

            {/* Soft contact shadow resting directly on the card's top edge (y=72) */}
            <ellipse
              cx="90"
              cy="72"
              rx="42"
              ry="3.6"
              fill="#062035"
              opacity="0.18"
            />

            {/* Outer side arms hugging flat along the card top edge */}
            <path
              d="M66 56 C56 60, 44 59, 36 66 C32 69.5, 34 74.5, 42 74 C48 73.5, 51 69, 57 68"
              stroke="#062035"
              strokeWidth="1.35"
              strokeLinecap="round"
              fill="url(#octoArmGrad)"
            />
            <path
              d="M114 56 C124 60, 136 59, 144 66 C148 69.5, 146 74.5, 138 74 C132 73.5, 129 69, 123 68"
              stroke="#062035"
              strokeWidth="1.35"
              strokeLinecap="round"
              fill="url(#octoArmGrad)"
            />

            {/* Animated breathing body + overhanging gripping tentacles */}
            <motion.g
              animate={{ y: isHovered ? -2 : [0, -1.6, 0] }}
              transition={
                isHovered
                  ? { duration: 0.25 }
                  : { duration: 3.8, repeat: Infinity, ease: "easeInOut" }
              }
            >
              {/* Mid arms gripping right onto the edge */}
              <path
                d="M68 58 C58 63, 50 69, 46 75 C44.5 77, 46 79.5, 50 78.5 C57 77, 63 69, 72 64"
                fill="url(#octoArmLight)"
                stroke="#062035"
                strokeWidth="1.35"
                strokeLinejoin="round"
              />
              <path
                d="M112 58 C122 63, 130 69, 134 75 C135.5 77, 134 79.5, 130 78.5 C123 77, 117 69, 108 64"
                fill="url(#octoArmLight)"
                stroke="#062035"
                strokeWidth="1.35"
                strokeLinejoin="round"
              />

              {/* Main rounded mantle / head */}
              <path
                d="M65 54 C62 34, 72 18, 90 18 C108 18, 118 34, 115 54 C114 60, 105 64, 90 64 C75 64, 66 60, 65 54 Z"
                fill="url(#octoHeadGrad)"
                stroke="#062035"
                strokeWidth="1.45"
              />

              {/* Glossy top highlight & subtle mantle spots */}
              <path
                d="M76 28 C82 22, 95 21, 102 27"
                stroke="#b8e2fa"
                strokeWidth="2.4"
                strokeLinecap="round"
                opacity="0.55"
              />
              <circle cx="77" cy="36" r="2" fill="#89c2e6" opacity="0.45" />
              <circle cx="104" cy="39" r="1.6" fill="#89c2e6" opacity="0.4" />
              <circle cx="98" cy="30" r="1.3" fill="#b8e2fa" opacity="0.45" />

              {/* Expressive eyes with subtle cursor tracking */}
              <g transform={`translate(${pupil.x}, ${pupil.y})`}>
                <circle cx="81.5" cy="46.5" r="3.4" fill="#062035" />
                <circle cx="98.5" cy="46.5" r="3.4" fill="#062035" />
                <circle cx="80.4" cy="45.2" r="1.1" fill="#ffffff" />
                <circle cx="97.4" cy="45.2" r="1.1" fill="#ffffff" />
              </g>

              {/* Soft blush dots when hovered or reacting */}
              <circle
                cx="75.5"
                cy="51"
                r="2.4"
                fill="#89c2e6"
                opacity={isHovered || bubbleText ? 0.55 : 0}
                style={{ transition: "opacity 200ms ease" }}
              />
              <circle
                cx="104.5"
                cy="51"
                r="2.4"
                fill="#89c2e6"
                opacity={isHovered || bubbleText ? 0.55 : 0}
                style={{ transition: "opacity 200ms ease" }}
              />

              {/* Tiny calm smile */}
              <path
                d={
                  isHovered || bubbleText
                    ? "M85.5 52 Q90 56.5 94.5 52"
                    : "M86.5 52.5 Q90 55 93.5 52.5"
                }
                stroke="#062035"
                strokeWidth="1.25"
                strokeLinecap="round"
                fill="none"
              />
            </motion.g>

            {/* Front pair of tentacles draped slightly OVER the card edge (y > 72) */}
            <path
              d="M79 61 C74 67, 70 76, 68 83 C67.2 86, 70.5 87.5, 73 84.5 C76 80.5, 78 73, 83 63"
              fill="url(#octoArmGrad)"
              stroke="#062035"
              strokeWidth="1.35"
              strokeLinejoin="round"
            />
            <path
              d="M101 61 C106 67, 110 76, 112 83 C112.8 86, 109.5 87.5, 107 84.5 C104 80.5, 102 73, 97 63"
              fill="url(#octoArmGrad)"
              stroke="#062035"
              strokeWidth="1.35"
              strokeLinejoin="round"
            />
            {/* Tiny suction-cup dots on the draped front arms */}
            <circle cx="71.5" cy="79" r="1.2" fill="#89c2e6" opacity="0.7" />
            <circle cx="108.5" cy="79" r="1.2" fill="#89c2e6" opacity="0.7" />

            {/* Two subtle rising micro-bubbles */}
            <motion.circle
              cx="132"
              cy="34"
              r="2.4"
              stroke="#5da7d6"
              strokeWidth="1.1"
              fill="#e6f4fc"
              animate={{
                y: isHovered ? [0, -10, 0] : [0, -6, 0],
                opacity: [0.65, 0.25, 0.65],
              }}
              transition={{
                duration: isHovered ? 1.8 : 4.2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            <motion.circle
              cx="140"
              cy="24"
              r="1.5"
              fill="#89c2e6"
              animate={{ y: [0, -5, 0], opacity: [0.55, 0.2, 0.55] }}
              transition={{
                duration: 3.4,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.6,
              }}
            />
          </svg>
        </motion.button>
      </div>
    </div>
  );
}
