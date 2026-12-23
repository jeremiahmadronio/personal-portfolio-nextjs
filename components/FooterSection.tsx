"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { Mail } from "lucide-react";
import FooterSharkCanvas from "@/components/FooterSharkCanvas";

const ARCHITECTURE_LINKS = [
  { label: "Backend & APIs", href: "/architecture#stack" },
  { label: "App Security", href: "/architecture#blueprints" },
  { label: "System Design", href: "/architecture#blueprints" },
  { label: "Cloud & DevOps", href: "/architecture#stack" },
];

const PAGE_LINKS = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

const CONNECT_LINKS = [
  { label: "hello@jeremiah.dev", href: "mailto:hello@jeremiah.dev", external: false },
  { label: "GitHub", href: "https://github.com", external: true },
  { label: "LinkedIn", href: "https://linkedin.com", external: true },
  { label: "Free consultation", href: "/contact", external: false },
];

const FOOTER_BUBBLES = [
  { left: "18%", top: "64%", size: 9, dur: 5.4, delay: 0.2 },
  { left: "34%", top: "24%", size: 10, dur: 6.2, delay: 1.1 },
  { left: "56%", top: "18%", size: 7, dur: 5.0, delay: 0.6 },
  { left: "70%", top: "8%", size: 9, dur: 6.5, delay: 1.8 },
  { left: "93%", top: "18%", size: 12, dur: 5.8, delay: 0.4 },
];

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-[18px] w-[18px]" aria-hidden="true">
      <path
        d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M9 18c-4.51 2-5-2-7-2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-[17px] w-[17px]" aria-hidden="true">
      <path
        d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect
        x="2"
        y="9"
        width="4"
        height="12"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="4" cy="4" r="2" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

export default function FooterSection() {
  const footerRef = useRef<HTMLElement>(null);
  const isInView = useInView(footerRef, { amount: 0.15 });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      ref={footerRef}
      className="relative w-full overflow-hidden bg-[#031524] text-white"
    >
      {/* Subtle deep-ocean contour transition from Contact (#062035 -> #031524) */}
      <div
        aria-hidden="true"
        className="pointer-events-none w-full overflow-hidden bg-[#062035] leading-none -mb-px"
      >
        <svg
          viewBox="0 0 1440 44"
          preserveAspectRatio="none"
          className="block h-7 sm:h-10 w-full"
        >
          <path
            d="M0 24 C360 4, 720 40, 1080 18 C1260 8, 1360 22, 1440 16 V44 H0 Z"
            fill="#031524"
          />
        </svg>
      </div>

      {/* Top Footer Info Row — Balanced 12-Column Grid */}
      <div className="relative z-20 mx-auto w-full max-w-[1380px] px-6 sm:px-10 lg:px-12 pt-14 sm:pt-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-8">
          {/* Left Tagline + Circular Social Icons */}
          <div className="md:col-span-5 max-w-sm">
            <h3 className="text-[22px] sm:text-[26px] font-extrabold leading-[1.22] tracking-[-0.025em] text-white">
              Systems and web apps,
              <br />
              engineered and built by one
              <br />
              person.
            </h3>

            <div className="mt-6 flex items-center gap-3">
              <a
                href="mailto:hello@jeremiah.dev"
                aria-label="Email Jeremiah"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#10456c] text-white/90 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#196399] hover:text-white"
              >
                <Mail className="h-[17px] w-[17px]" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#10456c] text-white/90 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#196399] hover:text-white"
              >
                <GithubIcon />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#10456c] text-white/90 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#196399] hover:text-white"
              >
                <LinkedinIcon />
              </a>
            </div>
          </div>

          {/* Evenly distributed link columns across the remaining width */}
          <div className="md:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-8 sm:gap-10">
            <div>
              <p className="text-[13.5px] font-bold tracking-[-0.01em] text-white">
                Architecture
              </p>
              <ul className="mt-4 space-y-2.5 text-[13.5px] font-medium text-white/60">
                {ARCHITECTURE_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[13.5px] font-bold tracking-[-0.01em] text-white">
                Pages
              </p>
              <ul className="mt-4 space-y-2.5 text-[13.5px] font-medium text-white/60">
                {PAGE_LINKS.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="transition-colors hover:text-white"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[13.5px] font-bold tracking-[-0.01em] text-white">
                Connect
              </p>
              <ul className="mt-4 space-y-2.5 text-[13.5px] font-medium text-white/60">
                {CONNECT_LINKS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noreferrer" : undefined}
                      className="transition-colors hover:text-white"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Borderless Seahorse "Back to the surface" button floating above the wordmark */}
      <div className="relative z-30 mt-5 sm:mt-7 flex justify-center px-4">
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to the surface"
          className="group inline-flex flex-col items-center gap-2 text-white/80 transition-colors duration-200 hover:text-[#89c2e6] cursor-pointer"
        >
          <motion.div
            animate={isInView ? { y: [0, -5, 0] } : { y: 0 }}
            transition={
              isInView
                ? { duration: 3.4, repeat: Infinity, ease: "easeInOut" }
                : { duration: 0.2 }
            }
            className="transition-transform duration-300 ease-out group-hover:-translate-y-2"
          >
            <svg
              viewBox="0 0 64 96"
              fill="none"
              aria-hidden="true"
              className="h-16 w-12 sm:h-[72px] sm:w-[52px]"
            >
              <defs>
                <linearGradient id="seahorseBody" x1="22" y1="8" x2="36" y2="88" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#9fd4f4" />
                  <stop offset="48%" stopColor="#38bdf8" />
                  <stop offset="100%" stopColor="#0e476e" />
                </linearGradient>
                <linearGradient id="seahorseBelly" x1="36" y1="26" x2="28" y2="66" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#e0f2fe" />
                  <stop offset="100%" stopColor="#7dd3fc" />
                </linearGradient>
              </defs>

              {/* Delicate fluttering dorsal fin on back */}
              <motion.path
                animate={isInView ? { scaleX: [1, 0.72, 1] } : { scaleX: 1 }}
                transition={
                  isInView
                    ? { duration: 0.9, repeat: Infinity, ease: "easeInOut" }
                    : { duration: 0.2 }
                }
                style={{ transformOrigin: "20px 44px" }}
                d="M21 37 C12 35, 9 41, 10 47 C11 52, 16 54, 21 51 Z"
                fill="#7dd3fc"
                fillOpacity="0.65"
                stroke="#bae6fd"
                strokeWidth="0.9"
              />

              {/* Coronet crown spikes on head */}
              <path
                d="M28 11 L26 6 L31 9 L34 5 L36 10 L40 8 L38 13"
                fill="#7dd3fc"
                stroke="#bae6fd"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Main Seahorse Silhouette: head, snout, arched neck, belly, coiled prehensile tail */}
              <path
                d="M37 12
                   C42 13, 44 17, 45 20
                   L54 21.5
                   C56 22, 56 24.5, 54 25
                   L44 26
                   C42 29, 39 30, 38 33
                   C45 38, 46 49, 40 57
                   C36 62, 30 66, 29 73
                   C28 79, 32 85, 38 84
                   C43 83, 45 78, 42 74
                   C40 71, 36 72, 36 75
                   C36 77, 38 78, 39 77
                   C38 79, 35 79, 34 76
                   C32 72, 35 67, 40 69
                   C47 71, 49 81, 43 87
                   C36 93, 24 89, 22 79
                   C20 71, 24 63, 22 55
                   C19 47, 19 38, 25 32
                   C28 29, 26 25, 25 22
                   C24 16, 29 10, 37 12 Z"
                fill="url(#seahorseBody)"
                stroke="#bae6fd"
                strokeOpacity="0.55"
                strokeWidth="1"
                strokeLinejoin="round"
              />

              {/* Luminous belly highlight */}
              <path
                d="M36 34 C42 39, 43 48, 38 55 C35 59, 31 61, 30 64 C33 56, 36 47, 33 37 Z"
                fill="url(#seahorseBelly)"
                fillOpacity="0.55"
              />

              {/* Segmented bony armor rings along torso & tail */}
              <g stroke="#e0f2fe" strokeOpacity="0.45" strokeWidth="1" strokeLinecap="round">
                <path d="M25 36 Q32 37 39 36" />
                <path d="M22 42 Q32 43 42 42" />
                <path d="M22 48 Q31 49 41 48" />
                <path d="M23 54 Q30 55 38 54" />
                <path d="M24 60 Q29 61 34 60" />
                <path d="M24 66 Q28 67 31 66" />
              </g>

              {/* Small pectoral fin behind cheek */}
              <path
                d="M31 24 C27 23, 26 26, 28 28 C30 29, 32 27, 31 24 Z"
                fill="#bae6fd"
                fillOpacity="0.7"
              />

              {/* Expressive Eye with white glint */}
              <circle cx="38.5" cy="18.5" r="2.6" fill="#041524" />
              <circle cx="38.5" cy="18.5" r="2.6" stroke="#bae6fd" strokeWidth="0.7" />
              <circle cx="39.3" cy="17.7" r="0.85" fill="#ffffff" />

              {/* Tiny rising bubbles near snout */}
              <circle cx="55" cy="14" r="1.6" stroke="#bae6fd" strokeOpacity="0.65" strokeWidth="0.9" />
              <circle cx="52" cy="8" r="1.1" stroke="#bae6fd" strokeOpacity="0.45" strokeWidth="0.8" />
            </svg>
          </motion.div>

          <span className="text-[11.5px] sm:text-[12.5px] font-semibold tracking-[0.16em] uppercase">
            Back to the surface
          </span>
        </button>
      </div>

      {/* Giant Underwater "Jeremiah" Wordmark + Swaying Kelp + Swimming Fish */}
      <div className="relative mt-4 sm:mt-5 w-full select-none overflow-hidden pt-4">
        {/* Subtle floating hollow bubbles (only animated while footer is in view) */}
        {isInView &&
          FOOTER_BUBBLES.map((b, i) => (
            <motion.span
              key={i}
              aria-hidden="true"
              animate={{ y: [0, -14, 0], opacity: [0.35, 0.7, 0.35] }}
              transition={{
                duration: b.dur,
                delay: b.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              style={{
                left: b.left,
                top: b.top,
                width: b.size,
                height: b.size,
              }}
              className="pointer-events-none absolute z-20 rounded-full border border-[#89c2e6]/35"
            />
          ))}

        {/* Giant Edge-to-Edge Wordmark */}
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-2 text-center">
          <span
            aria-hidden="true"
            className="block font-extrabold leading-[0.84] tracking-[-0.045em] text-[#0b3e64]"
            style={{ fontSize: "clamp(5.2rem, 19.2vw, 17.5rem)" }}
          >
            Jeremiah
          </span>
        </div>

        {/* Left Swaying Kelp Cluster */}
        <motion.svg
          aria-hidden="true"
          viewBox="0 0 160 190"
          fill="none"
          animate={isInView ? { rotate: [-1.5, 2, -1.5] } : { rotate: 0 }}
          transition={
            isInView
              ? { duration: 6.5, repeat: Infinity, ease: "easeInOut" }
              : { duration: 0.2 }
          }
          className="pointer-events-none absolute bottom-0 left-[2%] sm:left-[3%] z-20 h-[120px] sm:h-[175px] md:h-[215px] w-auto origin-bottom"
        >
          <path
            d="M28 190 C18 145, 34 115, 22 68 C16 44, 24 22, 32 10 C38 30, 32 54, 42 82 C52 112, 38 148, 48 190 Z"
            fill="#115382"
          />
          <path
            d="M54 190 C44 150, 62 110, 52 54 C48 34, 56 18, 64 8 C70 30, 64 62, 74 96 C82 128, 66 156, 74 190 Z"
            fill="#0d436b"
          />
          <path
            d="M92 190 C84 162, 98 142, 90 112 C86 98, 92 86, 98 78 C102 96, 98 116, 106 138 C112 158, 102 174, 106 190 Z"
            fill="#69b6e6"
            opacity="0.88"
          />
          <path
            d="M112 190 C108 168, 120 150, 116 122 C114 110, 118 100, 124 94 C128 110, 122 128, 128 150 C132 168, 124 178, 126 190 Z"
            fill="#8ec9ee"
            opacity="0.82"
          />
        </motion.svg>

        {/* Center-Right Small Kelp Tuft */}
        <motion.svg
          aria-hidden="true"
          viewBox="0 0 70 90"
          fill="none"
          animate={isInView ? { rotate: [1.5, -2, 1.5] } : { rotate: 0 }}
          transition={
            isInView
              ? { duration: 5.8, repeat: Infinity, ease: "easeInOut" }
              : { duration: 0.2 }
          }
          className="pointer-events-none absolute bottom-0 left-[55%] z-20 h-[62px] sm:h-[82px] w-auto origin-bottom"
        >
          <path
            d="M18 90 C12 68, 22 48, 14 22 C18 32, 26 48, 26 68 C26 78, 24 84, 26 90 Z"
            fill="#155d8f"
          />
          <path
            d="M34 90 C30 62, 42 40, 36 10 C42 26, 46 48, 44 68 C42 78, 42 84, 42 90 Z"
            fill="#1c6da3"
          />
          <path
            d="M48 90 C46 72, 56 56, 52 34 C58 46, 58 64, 56 78 C55 84, 54 88, 54 90 Z"
            fill="#155d8f"
          />
        </motion.svg>

        {/* Far-Right Swaying Kelp Cluster */}
        <motion.svg
          aria-hidden="true"
          viewBox="0 0 170 200"
          fill="none"
          animate={isInView ? { rotate: [1.2, -1.8, 1.2] } : { rotate: 0 }}
          transition={
            isInView
              ? { duration: 7.0, repeat: Infinity, ease: "easeInOut" }
              : { duration: 0.2 }
          }
          className="pointer-events-none absolute bottom-0 right-[2%] sm:right-[3%] z-20 h-[120px] sm:h-[180px] md:h-[220px] w-auto origin-bottom"
        >
          <path
            d="M30 200 C24 170, 36 146, 26 116 C22 102, 28 90, 34 84 C38 102, 34 122, 42 146 C48 168, 40 184, 44 200 Z"
            fill="#7bc1ec"
            opacity="0.88"
          />
          <path
            d="M52 200 C48 176, 60 156, 54 128 C52 116, 56 106, 62 100 C66 116, 62 136, 68 158 C72 176, 64 188, 66 200 Z"
            fill="#9fd4f4"
            opacity="0.82"
          />
          <path
            d="M104 200 C94 156, 112 116, 100 58 C96 36, 104 18, 114 8 C120 32, 114 66, 124 102 C132 136, 118 168, 124 200 Z"
            fill="#115382"
          />
          <path
            d="M134 200 C128 162, 144 126, 136 74 C132 54, 140 36, 148 26 C154 48, 148 80, 156 114 C162 146, 150 174, 154 200 Z"
            fill="#0d436b"
          />
        </motion.svg>

        {/* Realistic 16-segment IK Canvas Shark (Pating) + schooling pilot fish */}
        <FooterSharkCanvas />
      </div>

      {/* Bottom Seabed Wave Edge (clean final edge at the bottom of the page) */}
      <div className="relative z-30 -mt-3 sm:-mt-5 w-full leading-none">
        <svg
          viewBox="0 0 1440 42"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="block h-6 sm:h-9 w-full"
        >
          <path
            d="M0 18 C280 0, 560 36, 880 16 C1140 0, 1320 26, 1440 14 V42 H0 Z"
            fill="#072238"
          />
        </svg>
      </div>
    </footer>
  );
}
