"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const STANDARDS = [
  {
    code: "ISO/IEC 27001 & 27002",
    subtitle: "Information security controls",
    body: "Used as a practical guide for access control, authentication (JWT/RBAC), and secure coding across every backend module.",
  },
  {
    code: "OWASP Top 10",
    subtitle: "Working application security checklist",
    body: "My working checklist for input validation, SQL injection prevention, authentication, and broken access control.",
  },
];

export default function LoadLineSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.2 });

  return (
    <section
      ref={sectionRef}
      id="principles"
      className="relative overflow-hidden scroll-mt-24 w-full bg-gradient-to-b from-[#95cbf0] via-[#8fc6ec] to-[#87c1e9] pt-14 pb-16 sm:pt-18 sm:pb-20 text-[#062035]"
    >
      {/* Ultra-subtle nautical chart grid matching screenshot */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(6,32,53,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(6,32,53,0.035) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
        }}
      />

      {/* Subtle Ambient Silhouetted Species (Turtle, Jellyfish, Manta Ray, Fish) & Bubbles (paused off-screen!) */}
      {isInView && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden z-0"
        >
          {/* Delicate translucent jellyfish (upper-left) */}
          <motion.svg
            viewBox="0 0 46 68"
            fill="none"
            animate={{ y: [0, -14, 4, -10, 0], x: [0, 6, -4, 4, 0] }}
            transition={{ duration: 13, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-[22%] left-[4%] h-14 w-auto opacity-[0.16]"
          >
            <path d="M8 26 C8 12, 38 12, 38 26 Q32 22 23 26 Q14 22 8 26 Z" fill="#062035" />
            <path d="M14 26 Q12 40 16 56" stroke="#062035" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M23 26 Q25 44 21 62" stroke="#062035" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M32 26 Q34 40 30 58" stroke="#062035" strokeWidth="1.1" strokeLinecap="round" />
          </motion.svg>

          {/* Calm Sea Turtle silhouette gliding lazily across upper-left -> right */}
          <motion.svg
            viewBox="0 0 72 42"
            fill="none"
            initial={{ x: "-10vw", y: 0 }}
            animate={{ x: "106vw", y: [0, -8, 6, -6, 0] }}
            transition={{
              x: { duration: 42, repeat: Infinity, ease: "linear" },
              y: { duration: 8.5, repeat: Infinity, ease: "easeInOut" },
            }}
            className="absolute top-[28%] left-0 h-9 sm:h-10 w-auto opacity-[0.14]"
          >
            <motion.path
              style={{ transformOrigin: "44px 16px" }}
              animate={{ rotate: [-10, 12, -10] }}
              transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
              d="M44 16 C52 6, 62 4, 60 12 C56 16, 49 18, 44 16 Z"
              fill="#062035"
            />
            <path d="M44 26 C52 36, 62 38, 60 30 C56 26, 49 24, 44 26 Z" fill="#062035" />
            <path d="M22 17 C16 12, 10 12, 12 18 Z" fill="#062035" />
            <path d="M22 25 C16 30, 10 30, 12 24 Z" fill="#062035" />
            <ellipse cx="62" cy="21" rx="7" ry="4.5" fill="#062035" />
            <ellipse cx="36" cy="21" rx="18" ry="12" fill="#062035" />
          </motion.svg>

          {/* Graceful Manta Ray / Stingray silhouette gliding right -> left in lower zone */}
          <motion.svg
            viewBox="0 0 110 56"
            fill="none"
            initial={{ x: "108vw", y: 0 }}
            animate={{ x: "-12vw", y: [0, 8, -10, 6, 0] }}
            transition={{
              x: { duration: 46, delay: 2, repeat: Infinity, ease: "linear" },
              y: { duration: 9, repeat: Infinity, ease: "easeInOut" },
            }}
            className="absolute bottom-[14%] left-0 h-11 sm:h-13 w-auto -scale-x-100 opacity-[0.14]"
          >
            <path d="M24 28 Q12 30 2 28" stroke="#062035" strokeWidth="1.8" strokeLinecap="round" />
            <path
              d="M22 28 C34 24, 48 6, 72 4 C66 16, 68 24, 92 28 C68 32, 66 40, 72 52 C48 50, 34 32, 22 28 Z"
              fill="#062035"
            />
          </motion.svg>

          {/* 4 Tiny Calm Fish Silhouettes */}
          {[
            { top: "52%", startX: "-6vw", endX: "106vw", dur: 30, delay: 0, h: "h-3", flip: false },
            { top: "46%", startX: "106vw", endX: "-8vw", dur: 36, delay: 3, h: "h-2.5", flip: true },
            { top: "66%", startX: "-8vw", endX: "108vw", dur: 34, delay: 1.5, h: "h-2.5", flip: false },
            { top: "60%", startX: "106vw", endX: "-8vw", dur: 38, delay: 5, h: "h-2", flip: true },
          ].map((f, i) => (
            <motion.svg
              key={i}
              viewBox="0 0 48 22"
              fill="none"
              initial={{ x: f.startX, y: 0 }}
              animate={{ x: f.endX, y: [0, -5, 4, 0] }}
              transition={{
                x: { duration: f.dur, delay: f.delay, repeat: Infinity, ease: "linear" },
                y: { duration: 6, repeat: Infinity, ease: "easeInOut" },
              }}
              className={`absolute left-0 ${f.h} w-auto opacity-[0.16] ${
                f.flip ? "-scale-x-100" : ""
              }`}
              style={{ top: f.top }}
            >
              <path d="M12 11 L2 4 L6 11 L2 18 Z" fill="#062035" />
              <path d="M11 11 C19 3, 36 3, 46 11 C36 19, 19 19, 11 11 Z" fill="#062035" />
            </motion.svg>
          ))}

          {/* Rising Bubbles along left & right edges */}
          {[
            { left: "5%", bottom: "14%", size: 7, dur: 10, delay: 0 },
            { left: "9%", bottom: "32%", size: 5, dur: 11.5, delay: 2.2 },
            { left: "14%", bottom: "20%", size: 6, dur: 9.8, delay: 1.4 },
            { left: "87%", bottom: "16%", size: 6, dur: 10.6, delay: 0.6 },
            { left: "91%", bottom: "30%", size: 8, dur: 11.8, delay: 2.8 },
            { left: "95%", bottom: "12%", size: 5, dur: 9.4, delay: 3.6 },
          ].map((b, i) => (
            <motion.span
              key={i}
              style={{
                left: b.left,
                bottom: b.bottom,
                width: b.size,
                height: b.size,
              }}
              initial={{ y: 0, opacity: 0 }}
              animate={{
                y: [0, -140, -260],
                x: [0, i % 2 === 0 ? 7 : -7, i % 2 === 0 ? -4 : 4],
                opacity: [0, 0.52, 0],
              }}
              transition={{
                duration: b.dur,
                delay: b.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute rounded-full border border-white/65 bg-white/25"
            />
          ))}
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-[1060px] px-6 sm:px-10">
        {/* Centered Header */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="text-[2rem] sm:text-[2.75rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#062035]">
            The load line I build to.
          </h2>
          <p className="mt-3 text-[14.5px] sm:text-[15.5px] leading-[1.6] text-[#062035]/78">
            Ships carry a mark showing how deep they can safely sit. These two
            standards are mine.
          </p>
        </motion.div>

        {/* Left Animated Plimsoll Load Line Mark + Right 2 Clean Standards */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: Plimsoll Mark with crisp SVG draw-in + subtle waterline tide pulse */}
          <div className="lg:col-span-5 flex flex-col items-center lg:items-start text-center lg:text-left">
            <div className="relative">
              <svg
                viewBox="0 0 260 112"
                fill="none"
                aria-label="Maritime Plimsoll load line mark"
                className="w-[210px] sm:w-[240px] h-auto select-none"
              >
                {/* Circle bisected by horizontal load line (smooth draw-in!) */}
                <motion.circle
                  cx="62"
                  cy="56"
                  r="42"
                  stroke="#062035"
                  strokeWidth="5.5"
                  initial={{ pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                />
                <motion.line
                  x1="8"
                  y1="56"
                  x2="116"
                  y2="56"
                  stroke="#062035"
                  strokeWidth="5.5"
                  strokeLinecap="square"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{
                    duration: 0.55,
                    delay: 0.35,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                />

                {/* E-shaped seasonal load line ladder */}
                <g stroke="#062035" strokeWidth="5.5" strokeLinecap="square">
                  <motion.line
                    x1="164"
                    y1="16"
                    x2="164"
                    y2="96"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ duration: 0.5, delay: 0.45 }}
                  />
                  {[16, 56, 96].map((y, idx) => (
                    <motion.line
                      key={y}
                      x1="164"
                      y1={y}
                      x2="210"
                      y2={y}
                      initial={{ pathLength: 0 }}
                      whileInView={{ pathLength: 1 }}
                      viewport={{ once: true, amount: 0.5 }}
                      transition={{ duration: 0.35, delay: 0.65 + idx * 0.1 }}
                    />
                  ))}
                </g>

                {/* Subtle gentle white waterline glint gliding across the Plimsoll line */}
                {isInView && (
                  <motion.line
                    x1="12"
                    y1="56"
                    x2="44"
                    y2="56"
                    stroke="#ffffff"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    animate={{ x: [0, 72, 0], opacity: [0, 0.65, 0] }}
                    transition={{
                      duration: 4.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  />
                )}
              </svg>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.45, delay: 0.25 }}
              className="mt-6 max-w-xs text-[13.5px] sm:text-[14px] leading-[1.6] text-[#062035]/78"
            >
              I align my practice with them as practical engineering guidance,
              with no claimed certifications or formal audits.
            </motion.p>
          </div>

          {/* Right: 2 Clean Staggered Hairline-Separated Standards */}
          <div className="lg:col-span-7 flex flex-col">
            {STANDARDS.map((item, idx) => (
              <motion.div
                key={item.code}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.14,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="border-t border-[#062035]/28 pt-5 pb-8"
              >
                <h3 className="text-[1.25rem] sm:text-[1.4rem] font-extrabold tracking-[-0.02em] text-[#062035]">
                  {item.code}
                </h3>
                <p className="mt-1 text-[13px] font-bold text-[#062035]/85">
                  {item.subtitle}
                </p>
                <p className="mt-3 max-w-lg text-[14.5px] leading-[1.65] text-[#062035]/82">
                  {item.body}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
