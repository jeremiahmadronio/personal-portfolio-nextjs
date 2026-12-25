"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const MESSAGES = [
  "Drop a rough idea!",
  "No full spec needed",
  "Let's build it clean",
  "Say hi anytime",
];

export default function ContactTurtleMascot() {
  const [msgIndex, setMsgIndex] = useState(0);
  const [showBubble, setShowBubble] = useState(false);
  const [hopCount, setHopCount] = useState(0);
  const [eyeOffset, setEyeOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const startTimer = window.setTimeout(() => {
      setShowBubble(true);
    }, 1000);

    const cycleTimer = window.setInterval(() => {
      setMsgIndex((prev) => (prev + 1) % MESSAGES.length);
      setShowBubble(true);
    }, 4400);

    return () => {
      window.clearTimeout(startTimer);
      window.clearInterval(cycleTimer);
    };
  }, []);

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const normX = (e.clientX / window.innerWidth - 0.5) * 2;
      const normY = (e.clientY / window.innerHeight - 0.5) * 2;
      setEyeOffset({
        x: Math.max(-2.1, Math.min(2.1, normX * 2.1)),
        y: Math.max(-1.6, Math.min(1.6, normY * 1.6)),
      });
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", handlePointerMove);
  }, []);

  const handleClick = () => {
    setHopCount((c) => c + 1);
    setMsgIndex((prev) => (prev + 1) % MESSAGES.length);
    setShowBubble(true);
  };

  return (
    <div className="pointer-events-auto absolute -top-[66px] right-8 z-30 hidden select-none sm:block">
      {/* Clean floating speech bubble positioned clearly to the left of the turtle */}
      <AnimatePresence mode="wait">
        {showBubble && (
          <motion.div
            key={msgIndex}
            initial={{ opacity: 0, x: 8, scale: 0.94 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -4, scale: 0.94 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none absolute right-[118px] top-[14px] whitespace-nowrap rounded-full border border-[#b5dbf2] bg-white px-3.5 py-1.5 text-[11.5px] font-bold text-[#0b3b5c] shadow-[0_8px_20px_rgba(14,71,110,0.10)]"
          >
            {MESSAGES[msgIndex]}
            <span
              aria-hidden="true"
              className="absolute -right-[5px] top-1/2 h-2.5 w-2.5 -translate-y-1/2 rotate-45 border-r border-t border-[#b5dbf2] bg-white"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Larger, richly detailed sea turtle perched over the top edge of the form card */}
      <motion.button
        type="button"
        onClick={handleClick}
        aria-label="Playful sea turtle mascot"
        animate={{ y: hopCount > 0 ? [0, -10, 0] : [0, -2.5, 0] }}
        transition={
          hopCount > 0
            ? { duration: 0.38, ease: "easeOut" }
            : { duration: 4.0, repeat: Infinity, ease: "easeInOut" }
        }
        whileHover={{ y: -5, rotate: [-1.5, 1.5, 0] }}
        whileTap={{ scale: 0.95 }}
        className="relative block h-[82px] w-[118px] cursor-pointer focus:outline-none"
      >
        <svg viewBox="0 0 132 90" fill="none" className="h-full w-full">
          <defs>
            <linearGradient id="turtleShellGrad" x1="66" y1="16" x2="66" y2="66" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1b6799" />
              <stop offset="55%" stopColor="#0e466d" />
              <stop offset="100%" stopColor="#072740" />
            </linearGradient>
            <linearGradient id="turtleHeadGrad" x1="66" y1="22" x2="66" y2="60" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#77c2ec" />
              <stop offset="60%" stopColor="#4399cf" />
              <stop offset="100%" stopColor="#2673a8" />
            </linearGradient>
            <linearGradient id="turtleFlipperGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4ca2d6" />
              <stop offset="100%" stopColor="#1c6191" />
            </linearGradient>
          </defs>

          {/* Soft contact shadows resting on the top white card edge */}
          <ellipse cx="31" cy="75" rx="18" ry="4" fill="#062035" fillOpacity="0.12" />
          <ellipse cx="101" cy="75" rx="18" ry="4" fill="#062035" fillOpacity="0.12" />
          <ellipse cx="66" cy="70" rx="34" ry="3.5" fill="#062035" fillOpacity="0.10" />

          {/* Detailed domed carapace shell */}
          <path
            d="M28 66 C26 24, 106 24, 104 66 Z"
            fill="url(#turtleShellGrad)"
            stroke="#062035"
            strokeWidth="1.6"
          />
          {/* Subtle pale rim edge along bottom of shell */}
          <path
            d="M29 62 C44 66, 88 66, 103 62"
            stroke="#89c2e6"
            strokeWidth="1.8"
            strokeOpacity="0.65"
            strokeLinecap="round"
          />
          {/* Hexagonal scute plates */}
          <path
            d="M52 34 L66 26 L80 34 L77 50 L55 50 Z"
            fill="#1f6ea3"
            stroke="#9cd2f1"
            strokeWidth="1.5"
            strokeOpacity="0.7"
            strokeLinejoin="round"
          />
          <path
            d="M36 48 L52 34 M96 48 L80 34 M34 59 L55 50 M98 59 L77 50 M66 26 V20"
            stroke="#9cd2f1"
            strokeWidth="1.35"
            strokeOpacity="0.58"
            strokeLinecap="round"
          />
          {/* Subtle shell specular sheen */}
          <path
            d="M44 33 C52 25, 72 22, 84 28"
            stroke="#dff3fd"
            strokeWidth="1.8"
            strokeOpacity="0.32"
            strokeLinecap="round"
          />

          {/* Sculpted turtle head */}
          <g>
            <ellipse
              cx="66"
              cy="48"
              rx="23"
              ry="19"
              fill="url(#turtleHeadGrad)"
              stroke="#0c3c60"
              strokeWidth="1.4"
            />
            {/* Crown highlight + gentle sea-turtle scale speckles */}
            <ellipse cx="66" cy="39" rx="14" ry="7.5" fill="#bce6fc" fillOpacity="0.4" />
            <circle cx="59" cy="34.5" r="1.4" fill="#1d6596" fillOpacity="0.35" />
            <circle cx="66" cy="32.5" r="1.7" fill="#1d6596" fillOpacity="0.35" />
            <circle cx="73" cy="34.5" r="1.4" fill="#1d6596" fillOpacity="0.35" />

            {/* Soft cheek glow */}
            <ellipse cx="50" cy="52.5" rx="4.2" ry="2.4" fill="#d2eeff" fillOpacity="0.72" />
            <ellipse cx="82" cy="52.5" rx="4.2" ry="2.4" fill="#d2eeff" fillOpacity="0.72" />

            {/* Tiny nostrils */}
            <circle cx="63.5" cy="50.5" r="0.95" fill="#0e4266" fillOpacity="0.65" />
            <circle cx="68.5" cy="50.5" r="0.95" fill="#0e4266" fillOpacity="0.65" />

            {/* Expressive cursor-tracking eyes with soft eyelids & dual catchlights */}
            <g>
              <circle cx="56" cy="45" r="5.6" fill="#ffffff" stroke="#0c3c60" strokeWidth="1" />
              <circle cx="76" cy="45" r="5.6" fill="#ffffff" stroke="#0c3c60" strokeWidth="1" />
              <circle cx={56 + eyeOffset.x} cy={45 + eyeOffset.y} r="3.1" fill="#062035" />
              <circle cx={76 + eyeOffset.x} cy={45 + eyeOffset.y} r="3.1" fill="#062035" />
              <circle cx={57.1 + eyeOffset.x} cy={43.7 + eyeOffset.y} r="1.15" fill="#ffffff" />
              <circle cx={77.1 + eyeOffset.x} cy={43.7 + eyeOffset.y} r="1.15" fill="#ffffff" />
              <circle cx={55 + eyeOffset.x} cy={46.2 + eyeOffset.y} r="0.55" fill="#89c2e6" />
              <circle cx={75 + eyeOffset.x} cy={46.2 + eyeOffset.y} r="0.55" fill="#89c2e6" />
              {/* Subtle soft brow curves */}
              <path d="M51 38.5 Q56 36.2, 61 38.5" stroke="#0f4972" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
              <path d="M71 38.5 Q76 36.2, 81 38.5" stroke="#0f4972" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
            </g>

            {/* Warm calm smile */}
            <path
              d="M60.5 55.5 Q66 60, 71.5 55.5"
              stroke="#062035"
              strokeWidth="2"
              strokeLinecap="round"
              fill="none"
            />
          </g>

          {/* Left sculpted front flipper resting over card edge */}
          <g>
            <path
              d="M42 61 C28 57, 15 62, 13 71 C12 76, 20 79, 30 76 C39 74, 46 69, 46 64 Z"
              fill="url(#turtleFlipperGrad)"
              stroke="#0c3c60"
              strokeWidth="1.3"
            />
            <ellipse cx="22" cy="69" rx="3.8" ry="2.2" transform="rotate(-14 22 69)" fill="#9fd3f2" fillOpacity="0.45" />
            <ellipse cx="32" cy="66" rx="2.6" ry="1.6" transform="rotate(-12 32 66)" fill="#9fd3f2" fillOpacity="0.38" />
          </g>

          {/* Right sculpted front flipper resting over card edge */}
          <g>
            <path
              d="M90 61 C104 57, 117 62, 119 71 C120 76, 112 79, 102 76 C93 74, 86 69, 86 64 Z"
              fill="url(#turtleFlipperGrad)"
              stroke="#0c3c60"
              strokeWidth="1.3"
            />
            <ellipse cx="110" cy="69" rx="3.8" ry="2.2" transform="rotate(14 110 69)" fill="#9fd3f2" fillOpacity="0.45" />
            <ellipse cx="100" cy="66" rx="2.6" ry="1.6" transform="rotate(12 100 66)" fill="#9fd3f2" fillOpacity="0.38" />
          </g>
        </svg>
      </motion.button>
    </div>
  );
}
