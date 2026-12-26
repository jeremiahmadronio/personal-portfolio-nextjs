"use client";

import { useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useInView } from "framer-motion";
import { ArrowUp, Mail } from "lucide-react";
import FooterSharkCanvas from "@/components/FooterSharkCanvas";

const IS_FREELANCE_MODE =
  process.env.NEXT_PUBLIC_PORTFOLIO_MODE?.toLowerCase() === "freelance";

const SHOW_CONTACT =
  process.env.NEXT_PUBLIC_SHOW_CONTACT?.toLowerCase() !== "false";

const SERVICES_LINKS = IS_FREELANCE_MODE
  ? [
      { label: "Custom Web Apps", href: "/services#services-list" },
      { label: "Bug Fixes & APIs", href: "/services#services-list" },
      { label: "Security & Data", href: "/services#services-list" },
      { label: "SEO & Deployment", href: "/services#services-list" },
    ]
  : [
      { label: "Backend & APIs", href: "/services#services-list" },
      { label: "App Security", href: "/services#services-list" },
      { label: "Database Design", href: "/services#services-list" },
      { label: "Testing & Deploy", href: "/services#services-list" },
    ];

const EXPLORE_LINKS = [
  { label: "Projects", href: "/projects" },
  { label: "Certifications", href: "/about#certifications" },
  { label: "Gallery", href: "/about#gallery" },
  { label: "Architecture", href: "/architecture" },
  { label: "Blog", href: "/blog" },
];

const CONNECT_LINKS = SHOW_CONTACT
  ? [
      {
        label: "jeremiahmadronio2003@gmail.com",
        href: "mailto:jeremiahmadronio2003@gmail.com",
        external: false,
      },
      {
        label: "GitHub",
        href: "https://github.com/jeremiahmadronio",
        external: true,
      },
      {
        label: "LinkedIn",
        href: "https://www.linkedin.com/in/jeremiah-madronio/",
        external: true,
      },
      {
        label: IS_FREELANCE_MODE ? "Start a project" : "Get in touch",
        href: "/contact",
        external: false,
      },
    ]
  : [
      {
        label: "SerbisyoKo",
        href: "/projects/serbisyoko",
        external: false,
      },
      {
        label: "Jonbrix POS",
        href: "/projects/jonbrix",
        external: false,
      },
      {
        label: "eScholar",
        href: "/projects/escholar",
        external: false,
      },
      {
        label: "GitHub",
        href: "https://github.com/jeremiahmadronio",
        external: true,
      },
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
  const pathname = usePathname();
  const topWaveBg =
    pathname === "/architecture"
      ? "bg-[#87c1e9]"
      : pathname === "/services"
        ? "bg-white"
        : "bg-[#062035]";

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      ref={footerRef}
      className="relative w-full overflow-hidden bg-[#031524] text-white"
    >
      {/* Subtle deep-ocean contour transition into Footer (#031524) */}
      <div
        aria-hidden="true"
        className={`pointer-events-none w-full overflow-hidden ${topWaveBg} leading-none -mb-px`}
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

      {/* Top Footer Info Row — Compact Balanced 12-Column Grid */}
      <div className="relative z-20 mx-auto w-full max-w-[1380px] px-6 sm:px-10 lg:px-12 pt-12 sm:pt-14 pb-2 sm:pb-3">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-6 items-start">
          {/* Left Tagline + Circular Social Icons */}
          <div className="lg:col-span-4 max-w-sm">
            <h3 className="text-[22px] sm:text-[25px] font-extrabold leading-[1.22] tracking-[-0.025em] text-white">
              Systems and web apps,
              <br />
              engineered and built by one
              <br />
              person.
            </h3>

            <div className="mt-6 flex items-center gap-3">
              {SHOW_CONTACT && (
                <a
                  href="mailto:jeremiahmadronio2003@gmail.com"
                  aria-label="Email Jeremiah"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#10456c] text-white/90 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#196399] hover:text-white"
                >
                  <Mail className="h-[17px] w-[17px]" />
                </a>
              )}
              <a
                href="https://github.com/jeremiahmadronio"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#10456c] text-white/90 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#196399] hover:text-white"
              >
                <GithubIcon />
              </a>
              {SHOW_CONTACT && (
                <a
                  href="https://www.linkedin.com/in/jeremiah-madronio/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#10456c] text-white/90 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#196399] hover:text-white"
                >
                  <LinkedinIcon />
                </a>
              )}
            </div>
          </div>

          {/* Cleanly aligned 3 equal link columns + Back-to-top button */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-x-8 gap-y-9 items-start">
            <div>
              <p className="text-[13.5px] font-bold tracking-[-0.01em] text-white">
                Explore
              </p>
              <ul className="mt-4 space-y-2.5 text-[13.5px] font-medium text-white/62">
                {EXPLORE_LINKS.map((item) => (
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
                Services
              </p>
              <ul className="mt-4 space-y-2.5 text-[13.5px] font-medium text-white/62">
                {SERVICES_LINKS.map((item) => (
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
                {SHOW_CONTACT ? "Connect" : "Highlights"}
              </p>
              <ul className="mt-4 space-y-2.5 text-[13.5px] font-medium text-white/62">
                {CONNECT_LINKS.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noreferrer" : undefined}
                      className="transition-colors hover:text-white break-words"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Large circular ArrowUp button aligned cleanly on the right edge */}
          <div className="lg:col-span-1 flex lg:justify-end">
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              title="Back to top"
              className="group flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-white/[0.07] text-white transition-all duration-200 hover:-translate-y-1 hover:border-[#89c2e6]/70 hover:bg-white/[0.14] hover:text-[#89c2e6] active:scale-95 cursor-pointer"
            >
              <ArrowUp className="h-5 w-5 transition-transform duration-200 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Giant Underwater "Jeremiah" Wordmark + Swaying Kelp + Swimming Shark */}
      <div className="relative mt-1 w-full select-none overflow-hidden pt-0">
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
            className="block font-extrabold leading-[0.86] tracking-[-0.045em] text-[#0b3e64]"
            style={{ fontSize: "clamp(3.8rem, 13.2vw, 11.2rem)" }}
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
          className="pointer-events-none absolute bottom-0 left-[2%] sm:left-[3%] z-20 h-[84px] sm:h-[120px] md:h-[145px] w-auto origin-bottom"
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
          className="pointer-events-none absolute bottom-0 right-[2%] sm:right-[3%] z-20 h-[84px] sm:h-[120px] md:h-[148px] w-auto origin-bottom"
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

      {/* Bottom Seabed Wave Edge with Reef Corals, Seashells & Perched Ocean Crab */}
      <div className="relative z-30 -mt-3 sm:-mt-5 w-full leading-none">
        {/* Lightweight Seabed Corals, Shells & Little Crab resting along the ocean floor */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-20 mx-auto max-w-[1440px] h-16 sm:h-20"
        >
          {/* Left Branching Reef Coral + Scallop Shell */}
          <svg
            viewBox="0 0 180 76"
            fill="none"
            className="absolute bottom-1 left-[11%] sm:left-[13%] h-12 sm:h-16 w-auto"
          >
            {/* Staghorn coral */}
            <path
              d="M36 74 V42 M36 56 C26 52, 20 44, 18 32 M25 46 C22 38, 25 28, 30 22 M36 46 C44 38, 50 28, 48 16 M43 34 C52 30, 58 24, 62 16 M36 42 C34 30, 36 20, 40 12"
              stroke="#1b6fa8"
              strokeWidth="4.2"
              strokeLinecap="round"
            />
            <path
              d="M36 74 V42 M36 56 C26 52, 20 44, 18 32 M36 46 C44 38, 50 28, 48 16"
              stroke="#5cb8eb"
              strokeOpacity="0.45"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            {/* Scallop seashell beside coral */}
            <path
              d="M116 70 C108 70, 102 64, 103 57 C104 51, 110 47, 116 47 C122 47, 128 51, 129 57 C130 64, 124 70, 116 70 Z"
              fill="#5eb5e6"
            />
            <path
              d="M116 69 V49 M114 69 L109 51 M118 69 L123 51 M112 68 L105 56 M120 68 L127 56"
              stroke="#072238"
              strokeOpacity="0.45"
              strokeWidth="1.1"
              strokeLinecap="round"
            />
            <ellipse cx="116" cy="70.5" rx="7" ry="2.2" fill="#9fd4f4" />
          </svg>

          {/* Center-Left Little Scuttling Seabed Crab */}
          <motion.svg
            viewBox="0 0 64 42"
            fill="none"
            animate={isInView ? { x: [0, 8, 0, -6, 0] } : { x: 0 }}
            transition={
              isInView
                ? { duration: 10, repeat: Infinity, ease: "easeInOut" }
                : { duration: 0.2 }
            }
            className="absolute bottom-2 left-[34%] sm:left-[37%] h-7 sm:h-9 w-auto"
          >
            {/* Walking legs */}
            <g stroke="#2a86bf" strokeWidth="2.2" strokeLinecap="round">
              <path d="M18 26 L10 24 L6 31" />
              <path d="M19 30 L11 32 L8 38" />
              <path d="M46 26 L54 24 L58 31" />
              <path d="M45 30 L53 32 L56 38" />
            </g>
            {/* Raised claws */}
            <path
              d="M21 22 L14 15 C10 12, 9 7, 13 5 C15 8, 17 9, 19 9 C18 12, 19 15, 21 22 Z"
              fill="#5cb8eb"
            />
            <path
              d="M43 22 L50 15 C54 12, 55 7, 51 5 C49 8, 47 9, 45 9 C46 12, 45 15, 43 22 Z"
              fill="#5cb8eb"
            />
            {/* Shell body */}
            <ellipse cx="32" cy="27" rx="14" ry="9" fill="#389bd6" />
            <ellipse cx="32" cy="25" rx="9" ry="4" fill="#89c2e6" opacity="0.55" />
            {/* Eyes */}
            <circle cx="26.5" cy="18.5" r="2.2" fill="#e0f2fe" />
            <circle cx="26.8" cy="18.5" r="1.1" fill="#041524" />
            <circle cx="37.5" cy="18.5" r="2.2" fill="#e0f2fe" />
            <circle cx="37.2" cy="18.5" r="1.1" fill="#041524" />
          </motion.svg>

          {/* Right Spiral Shell + Fan Coral Cluster */}
          <svg
            viewBox="0 0 200 80"
            fill="none"
            className="absolute bottom-1 right-[11%] sm:right-[14%] h-12 sm:h-16 w-auto"
          >
            {/* Conch / Spiral Shell */}
            <path
              d="M28 68 C32 58, 44 52, 58 55 C66 57, 70 63, 66 68 C62 72, 44 73, 28 68 Z"
              fill="#7cc7f0"
            />
            <path
              d="M40 66 C43 60, 48 56, 54 57 M49 69 C52 63, 56 59, 61 60"
              stroke="#072238"
              strokeOpacity="0.45"
              strokeWidth="1.2"
              strokeLinecap="round"
            />
            {/* Branching Coral */}
            <path
              d="M138 76 V42 M138 54 C126 48, 120 38, 118 24 M126 42 C122 32, 126 22, 132 16 M138 46 C148 38, 156 28, 154 14 M147 34 C156 30, 164 24, 168 18 M138 40 C138 28, 141 18, 145 10"
              stroke="#145d8f"
              strokeWidth="4.4"
              strokeLinecap="round"
            />
            <path
              d="M138 76 V42 M138 54 C126 48, 120 38, 118 24 M138 46 C148 38, 156 28, 154 14"
              stroke="#7dd3fc"
              strokeOpacity="0.4"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
            {/* Small secondary pebble coral */}
            <ellipse cx="102" cy="70" rx="12" ry="6" fill="#0f4770" />
            <ellipse cx="106" cy="69" rx="7" ry="3.5" fill="#2a86bf" opacity="0.5" />
          </svg>
        </div>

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
