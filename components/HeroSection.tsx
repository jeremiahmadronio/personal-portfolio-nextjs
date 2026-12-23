"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import Image from "next/image";

const AVATAR_SRC = "/asset/profile.jpg";
const ROTATING_WORDS = ["websites", "dashboards", "web apps", "systems"];

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.15 });
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const interval = setInterval(() => {
      setWordIndex((prev) => (prev + 1) % ROTATING_WORDS.length);
    }, 2600);
    return () => clearInterval(interval);
  }, [isInView]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-[68vh] sm:min-h-[72vh] w-full flex-col items-center justify-center overflow-hidden rounded-b-[2.25rem] sm:rounded-b-[2.75rem] bg-[#062035] px-5 pt-24 pb-14 sm:px-8 sm:pt-28 sm:pb-16 text-white"
    >
      {/* Clean subtle dot texture (no muddy gradient banding) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255, 255, 255, 0.9) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center text-center">
        {/* Eyebrow pill badge (clean, no dot) */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mb-7 inline-flex items-center rounded-full border border-white/15 bg-white/[0.05] px-5 py-1.5"
        >
          <span className="text-[10.5px] sm:text-[11px] font-semibold uppercase tracking-[0.22em] text-white/90">
            Software Engineer
          </span>
        </motion.div>

        {/* Main kinetic headline */}
        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="w-full text-[2.1rem] sm:text-[3.25rem] lg:text-[4.15rem] font-extrabold leading-[1.16] tracking-[-0.02em] text-white"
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
              className="relative inline-flex h-12 w-12 sm:h-[4rem] sm:w-[4rem] shrink-0 items-center justify-center overflow-hidden rounded-full border-[2.5px] border-[#89c2e6] bg-[#e5ebf1]"
            >
              <Image
                src={AVATAR_SRC}
                alt="Jeremiah"
                fill
                sizes="(max-width: 640px) 48px, 64px"
                className="object-cover object-top"
                priority
              />
            </motion.span>
            <span>Jeremiah.</span>
          </span>

          {/* Line 2 */}
          <span className="mt-1 flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-4 gap-y-1">
            <span>I build</span>
            <span className="relative inline-flex h-[1.18em] items-center justify-center overflow-hidden text-[#89c2e6]">
              <AnimatePresence mode="wait">
                <motion.span
                  key={ROTATING_WORDS[wordIndex]}
                  initial={{ y: "80%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  exit={{ y: "-80%", opacity: 0 }}
                  transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block"
                >
                  {ROTATING_WORDS[wordIndex]}
                </motion.span>
              </AnimatePresence>
            </span>
          </span>

          {/* Line 3 */}
          <span className="mt-1 flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-4 gap-y-2">
            <span>that help</span>
            <span className="relative inline-block">
              <span className="relative z-10">businesses</span>
              <svg
                aria-hidden="true"
                viewBox="0 0 280 18"
                fill="none"
                preserveAspectRatio="none"
                className="pointer-events-none absolute -bottom-1.5 sm:-bottom-2 left-0 h-3 sm:h-4 w-full"
              >
                <motion.path
                  d="M4 13C72 3 198 2 276 11"
                  stroke="#89c2e6"
                  strokeWidth="5"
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
            <span>grow.</span>
          </span>
        </motion.h1>

        {/* Crisp balanced subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-xl text-balance text-[15px] sm:text-[16.5px] leading-[1.6] text-white/75"
        >
          I design clean interfaces and engineer fast, reliable web software.
        </motion.p>

        {/* Crisp white pill CTA */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 sm:mt-9"
        >
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center justify-center rounded-full bg-white px-9 py-3.5 text-[14.5px] sm:text-[15px] font-bold text-[#062035] shadow-[0_8px_24px_rgba(0,0,0,0.18)] transition-colors hover:bg-[#e5ebf1] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#89c2e6] focus-visible:ring-offset-2 focus-visible:ring-offset-[#062035]"
          >
            Let&apos;s talk
          </motion.a>
        </motion.div>
      </div>

      {/* Subtle architectural edge accents to balance widescreen space */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden xl:block absolute left-10 top-1/2 -translate-y-1/2 h-40 w-px bg-gradient-to-b from-transparent via-white/15 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none hidden xl:block absolute right-10 top-1/2 -translate-y-1/2 h-40 w-px bg-gradient-to-b from-transparent via-white/15 to-transparent"
      />
    </section>
  );
}
