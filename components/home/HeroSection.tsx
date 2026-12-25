"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const AVATAR_SRC = "/asset/profile.jpg";

type PortfolioMode = "work" | "freelance";

const HERO_COPY: Record<
  PortfolioMode,
  {
    badge: string;
    line2Prefix: string;
    rotatingWords: readonly string[];
    line3Prefix: string;
    underlined: string;
    subheadline: string;
  }
> = {
  work: {
    badge: "Software Engineer",
    line2Prefix: "I build",
    rotatingWords: ["web apps", "backend systems", "custom software"],
    line3Prefix: "people can",
    underlined: "rely on",
    subheadline:
      "I work across the full stack, writing clean backend code and simple interfaces that are easy to maintain.",
  },
  freelance: {
    badge: "Full-Stack Developer",
    line2Prefix: "I",
    rotatingWords: [
      "build web apps",
      "create internal tools",
      "fix broken features",
      "upgrade slow systems",
    ],
    line3Prefix: "so your team can",
    underlined: "move faster",
    subheadline:
      "Whether you need a new app from scratch or someone to fix a buggy system, I write clean code you can rely on.",
  },
};

const ACTIVE_MODE: PortfolioMode =
  process.env.NEXT_PUBLIC_PORTFOLIO_MODE?.toLowerCase() === "freelance"
    ? "freelance"
    : "work";

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.15 });
  const [wordIndex, setWordIndex] = useState(0);
  const copy = HERO_COPY[ACTIVE_MODE];
  const rotatingWords = copy.rotatingWords;

  useEffect(() => {
    if (!isInView) return;
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % rotatingWords.length);
    }, 2600);
    return () => clearInterval(interval);
  }, [isInView, rotatingWords.length]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative isolate flex min-h-[70vh] sm:min-h-[76vh] w-full flex-col items-center justify-center overflow-hidden bg-[#e3f3fc] px-5 pt-28 pb-24 sm:px-8 sm:pt-32 sm:pb-28 text-[#062035]"
    >
      {/* Bright Ocean Daylight Sky Wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, #e8f6fe 0%, #dff2fc 62%, #d4ecfa 100%)",
        }}
      />

      {/* Subtle 52px Blueprint Grid matching About, Architecture & Projects */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(14,71,110,0.042) 1px, transparent 1px), linear-gradient(to bottom, rgba(14,71,110,0.042) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
        }}
      />

      {/* Soft static coastal clouds */}
      <svg
        viewBox="0 0 180 62"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute left-[3%] top-[14%] hidden w-[170px] opacity-90 sm:block"
      >
        <path
          d="M36 52 H148 C164 52, 174 42, 172 30 C170 20, 160 14, 149 16 C144 6, 130 2, 118 8 C108 1, 92 2, 82 10 C68 6, 52 14, 48 26 C34 25, 22 33, 22 42 C22 48, 28 52, 36 52 Z"
          fill="#ffffff"
        />
      </svg>
      <svg
        viewBox="0 0 180 62"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute right-[4%] top-[12%] hidden w-[155px] opacity-85 sm:block"
      >
        <path
          d="M36 52 H148 C164 52, 174 42, 172 30 C170 20, 160 14, 149 16 C144 6, 130 2, 118 8 C108 1, 92 2, 82 10 C68 6, 52 14, 48 26 C34 25, 22 33, 22 42 C22 48, 28 52, 36 52 Z"
          fill="#ffffff"
        />
      </svg>

      {/* Two subtle distant seagull silhouettes on the right */}
      <svg
        viewBox="0 0 88 32"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute right-[13%] top-[27%] hidden w-[74px] opacity-55 md:block"
      >
        <path
          d="M6 15 Q16 5, 26 14 Q36 5, 46 15"
          stroke="#4c7a9c"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          d="M52 24 Q60 17, 68 23 Q76 17, 84 24"
          stroke="#4c7a9c"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>

      {/* Main Centered Hero Copy */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center text-center">
        {/* Eyebrow pill badge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 inline-flex items-center rounded-full border border-[#d6e7f4] bg-white px-5 py-1.5 shadow-[0_6px_16px_rgba(6,32,53,0.05)]"
        >
          <span className="text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.22em] text-[#062035]">
            {copy.badge}
          </span>
        </motion.div>

        {/* Main kinetic headline */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="w-full text-[2.15rem] sm:text-[3.3rem] lg:text-[4.2rem] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#062035]"
        >
          {/* Line 1 */}
          <span className="flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-4 gap-y-2">
            <span>Hi, I&apos;m</span>
            <motion.span
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{
                delay: 0.14,
                type: "spring",
                stiffness: 260,
                damping: 22,
              }}
              className="relative inline-flex h-12 w-12 sm:h-[4.1rem] sm:w-[4.1rem] shrink-0 items-center justify-center overflow-hidden rounded-full border-[3px] border-white bg-[#e5ebf1] shadow-[0_8px_22px_rgba(6,32,53,0.14)]"
            >
              <Image
                src={AVATAR_SRC}
                alt="Jeremiah"
                fill
                sizes="(max-width: 640px) 48px, 66px"
                className="object-cover object-top"
                priority
              />
            </motion.span>
            <span>Jeremiah.</span>
          </span>

          {/* Line 2 — prefix stays locked in place while rotating phrases expand cleanly to the right */}
          <span className="mt-1 flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-4 gap-y-1">
            <span className="shrink-0">{copy.line2Prefix}</span>
            <span className="relative inline-grid h-[1.18em] items-center overflow-hidden text-left text-[#185178]">
              {rotatingWords.map((word) => (
                <span
                  key={word}
                  aria-hidden="true"
                  className="invisible col-start-1 row-start-1 whitespace-nowrap select-none"
                >
                  {word}
                </span>
              ))}
              <AnimatePresence mode="wait">
                <motion.span
                  key={rotatingWords[wordIndex]}
                  initial={{ y: "80%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  exit={{ y: "-80%", opacity: 0 }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  className="col-start-1 row-start-1 whitespace-nowrap text-left"
                >
                  {rotatingWords[wordIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </span>

          {/* Line 3 */}
          <span className="mt-1 flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-4 gap-y-2">
            <span>{copy.line3Prefix}</span>
            <span className="whitespace-nowrap">
              <span className="relative inline-block">
                <span className="relative z-10">{copy.underlined}</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 280 18"
                  fill="none"
                  preserveAspectRatio="none"
                  className="pointer-events-none absolute -bottom-1.5 sm:-bottom-2 left-0 h-3 sm:h-4 w-full"
                >
                  <motion.path
                    d="M4 13C72 3 198 2 276 11"
                    stroke="#5da9d6"
                    strokeWidth="5.5"
                    strokeLinecap="round"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{
                      duration: 0.85,
                      delay: 0.45,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  />
                </svg>
              </span>
              <span>.</span>
            </span>
          </span>
        </motion.h1>

        {/* Crisp balanced subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-xl text-balance text-[15px] sm:text-[16.5px] leading-[1.6] text-[#3b5d76]"
        >
          {copy.subheadline}
        </motion.p>

        {/* Solid dark navy pill CTA with subtle occasional playful nudge */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 sm:mt-9"
        >
          <motion.div
            animate={
              isInView
                ? {
                    rotate: [0, -2.5, 2.5, -1.5, 1.5, 0],
                    scale: [1, 1.035, 1.035, 1.015, 1.015, 1],
                  }
                : { rotate: 0, scale: 1 }
            }
            transition={{
              duration: 0.75,
              repeat: Infinity,
              repeatDelay: 3.8,
              ease: "easeInOut",
            }}
            whileHover={{ scale: 1.05, y: -2, rotate: 0 }}
            whileTap={{ scale: 0.96 }}
            className="inline-block will-change-transform"
          >
            <Link
              href="/projects"
              className="inline-flex items-center justify-center rounded-full bg-[#062035] px-9 py-3.5 text-[14.5px] sm:text-[15px] font-bold text-white shadow-[0_10px_24px_rgba(6,32,53,0.2)] transition-colors hover:bg-[#0e476e] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5da9d6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#dff2fc]"
            >
              View projects
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Soft hazy distant coastal hills across the horizon (matching /about & /projects palette) */}
      <svg
        viewBox="0 0 1440 200"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-[32px] z-[1] h-[110px] w-full sm:h-[145px]"
      >
        {/* Distant hazy ridge spanning gently across left and right */}
        <path
          d="M0 118 C140 76, 260 98, 390 120 C520 142, 680 156, 840 146 C1000 136, 1160 88, 1300 78 C1365 74, 1410 84, 1440 94 V200 H0 Z"
          fill="#a9d1e0"
          fillOpacity="0.42"
        />
        {/* Closer soft coastal hills framing left sailboat and right lighthouse */}
        <path
          d="M0 148 C95 112, 195 130, 300 152 C380 168, 440 178, 520 200 H0 Z"
          fill="#78adc0"
          fillOpacity="0.32"
        />
        <path
          d="M960 200 C1080 164, 1180 126, 1295 114 C1355 108, 1405 118, 1440 126 V200 Z"
          fill="#78adc0"
          fillOpacity="0.34"
        />
      </svg>

      {/* Left Sailboat Illustration gently bobbing in the water */}
      <motion.svg
        viewBox="0 0 180 185"
        fill="none"
        aria-hidden="true"
        animate={isInView ? { y: [0, -2.5, 0, 1.5, 0], rotate: [-0.6, 0.5, -0.6] } : { y: 0, rotate: 0 }}
        transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute left-[4%] bottom-[38px] z-[5] hidden w-[132px] origin-bottom select-none sm:block md:left-[7%] md:w-[155px] will-change-transform"
      >
        {/* Mast & Pennant */}
        <line x1="88" y1="22" x2="88" y2="146" stroke="#062035" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M88 22 L112 29 L88 35 Z" fill="#5da9d6" />

        {/* Left dark navy jib sail */}
        <path d="M83 38 L34 134 L83 128 Z" fill="#0d3b5c" />

        {/* Right crisp white & sky-blue mainsail */}
        <path d="M93 32 L144 126 L93 132 Z" fill="#ffffff" />
        <path d="M93 92 L126 94 L144 126 L93 132 Z" fill="#9cd2f1" />

        {/* Curved navy hull with crisp light-blue waterline trim */}
        <path
          d="M20 144 C48 138, 128 136, 160 132 C156 154, 144 168, 124 170 H44 C28 170, 22 158, 20 144 Z"
          fill="#062035"
        />
        <path
          d="M24 152 C56 146, 122 145, 156 141"
          stroke="#5da9d6"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </motion.svg>

      {/* Right Lighthouse Perched on a Rocky Islet IN the sea */}
      <svg
        viewBox="0 0 180 230"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute right-[4%] bottom-[34px] z-[5] hidden w-[132px] select-none sm:block md:right-[7%] md:w-[156px]"
      >
        {/* Subtle glowing lantern beacon aura */}
        <motion.circle
          cx="90"
          cy="56"
          r="22"
          fill="#8ad4f5"
          animate={isInView ? { opacity: [0.16, 0.34, 0.16], scale: [0.95, 1.08, 0.95] } : { opacity: 0.22 }}
          transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "90px 56px" }}
        />

        {/* Lightning rod & dome roof */}
        <line x1="90" y1="12" x2="90" y2="26" stroke="#062035" strokeWidth="2.8" strokeLinecap="round" />
        <path d="M74 44 C74 30, 106 30, 106 44 Z" fill="#0d3b5c" />
        <rect x="70" y="42" width="40" height="4" rx="2" fill="#062035" />

        {/* Lantern room (glowing sky-blue glass) */}
        <rect x="75" y="46" width="30" height="20" fill="#bce6fc" />
        <line x1="82" y1="46" x2="82" y2="66" stroke="#062035" strokeWidth="1.8" />
        <line x1="98" y1="46" x2="98" y2="66" stroke="#062035" strokeWidth="1.8" />
        <circle cx="90" cy="56" r="6" fill="#ffffff" />

        {/* Gallery walkway ledge */}
        <rect x="66" y="66" width="48" height="5" rx="2" fill="#062035" />

        {/* Keeper's small side cottage */}
        <rect x="114" y="152" width="34" height="32" fill="#ffffff" />
        <path d="M108 154 L131 138 L154 154 Z" fill="#0d3b5c" />
        <rect x="128" y="162" width="7" height="9" rx="1" fill="#062035" />

        {/* Tapered striped lighthouse tower */}
        <path d="M74 71 H106 L120 186 H60 Z" fill="#ffffff" />
        {/* Top navy stripe */}
        <path d="M73 84 H107 L110 108 H70 Z" fill="#0d3b5c" />
        {/* Middle navy stripe */}
        <path d="M67 132 H113 L116 156 H64 Z" fill="#0d3b5c" />
        {/* Small window in upper middle */}
        <rect x="86" y="114" width="8" height="12" rx="4" fill="#062035" />
        {/* Arched doorway at base */}
        <path d="M82 186 V171 C82 165, 98 165, 98 171 V186 Z" fill="#062035" />

        {/* Dark navy rocky islet sitting solidly IN the wave */}
        <path
          d="M20 202 C28 182, 54 174, 88 174 C122 174, 150 184, 160 202 L168 220 H12 Z"
          fill="#0d3b5c"
        />
        <path
          d="M36 196 C52 182, 74 178, 92 180 C114 182, 134 190, 146 202"
          stroke="#4c88b0"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeOpacity="0.45"
        />
      </svg>

      {/* Bottom Ocean Waves blending seamlessly into ServicesSection */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 96"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 -bottom-px z-10 h-[58px] w-full sm:h-[76px]"
      >
        {/* Back pale sky-blue swell */}
        <path
          d="M0 30 C280 12, 600 44, 920 24 C1180 8, 1340 22, 1440 16 V96 H0 Z"
          fill="#bfe5fa"
        />
        {/* Front soft sky-blue wave lapping across sailboat hull & lighthouse rock */}
        <path
          d="M0 44 C320 62, 680 28, 1020 48 C1220 58, 1360 40, 1440 44 V96 H0 Z"
          fill="#9fd4f2"
          fillOpacity="0.88"
        />
        {/* Clean crisp white transition wave into ServicesSection */}
        <path
          d="M0 78 C360 88, 760 68, 1140 82 C1290 88, 1380 76, 1440 78 V96 H0 Z"
          fill="#ffffff"
        />
      </svg>
    </section>
  );
}
