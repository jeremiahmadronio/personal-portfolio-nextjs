"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Copy, Mail } from "lucide-react";

const EMAIL = "jeremiahmadronio2003@gmail.com";

const MASCOT_MESSAGES = [
  "Got a project in mind?",
  "Replies within 24 hours!",
  "Tap me to peek next!",
  "Let's build something solid!",
];

const IS_FREELANCE_MODE =
  process.env.NEXT_PUBLIC_PORTFOLIO_MODE?.toLowerCase() === "freelance";

interface RotatingSlide {
  kind: "testimonial" | "project";
  eyebrow: string;
  quote: string;
  name: string;
  role: string;
  initial: string;
  href?: string;
  image?: string;
  thumbBg?: string;
}

const SLIDES: RotatingSlide[] = [
  {
    kind: "testimonial",
    eyebrow: "From a teammate",
    quote:
      "We only had a short time for the hackathon, so Jeremiah helped us plan the software and focus on the main MVP features first. That kept us on track and helped us finish a working app.",
    name: "Jon Rovhic Sohitado",
    role: "Teammate · eGovPH Hackathon",
    initial: "J",
  },
  {
    kind: "project",
    eyebrow: "Recently shipped",
    quote:
      "Full-operation barangay management system across 6 departments with multi-tier RBAC aligned with ISO/IEC 27001.",
    name: "SerbisyoKo",
    role: "Government Operations System",
    initial: "S",
    href: "/projects/serbisyoko",
    image: "/projects/serbisyoko-v2.png",
    thumbBg: "#0d3b5c",
  },
  {
    kind: "testimonial",
    eyebrow: "From a client",
    quote:
      "Jeremiah really helped our business get our inventory and daily sales in order. He's easy to talk to, listens well, and suggests practical ideas we didn't even think of.",
    name: "Philip Dizon",
    role: "Client · Jonbrix",
    initial: "P",
  },
  {
    kind: "project",
    eyebrow: "Recently shipped",
    quote:
      "Inventory and daily sales tracking system built for a local business to organize stock, orders, and reporting.",
    name: "Jonbrix POS",
    role: "Inventory & Sales System",
    initial: "J",
    href: "/projects/jonbrix",
    image: "/projects/jonbrix-mockup.png",
    thumbBg: "#dff2fc",
  },
  {
    kind: "testimonial",
    eyebrow: "System testing",
    quote:
      "Jeremiah helped us test our system before our defense. He carefully checked each flow, spotted bugs and errors we missed, and gave clear suggestions on how to fix them.",
    name: "Jaspher Mangalinog",
    role: "Capstone Group · System Tester",
    initial: "J",
  },
  {
    kind: "project",
    eyebrow: "Recently shipped",
    quote:
      "Online scholarship portal built and pitched with Team Fakebitz, finishing Top 30 Finalist at the eGovPH Hackathon 2026.",
    name: "eScholar",
    role: "Top 30 Finalist · eGovPH Hackathon",
    initial: "E",
    href: "/projects/escholar",
    image: "/projects/escholar-mockup.png",
    thumbBg: "#e5eff7",
  },
  {
    kind: "testimonial",
    eyebrow: "From a mentee",
    quote:
      "I already knew basic programming, but I had no idea how to connect the frontend, backend, and database. Jeremiah walked me through the dev basics until I could build full projects on my own.",
    name: "Kyle Fernandez",
    role: "Peer Developer · Mentee",
    initial: "K",
  },
];

export default function CleanContactCard() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [mascotIdx, setMascotIdx] = useState(0);
  const [copied, setCopied] = useState(false);
  const sealRef = useRef<SVGSVGElement>(null);
  const leftEyeRef = useRef<SVGGElement>(null);
  const rightEyeRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      const svg = sealRef.current;
      if (!svg) return;
      const rect = svg.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.42;
      const cy = rect.top + rect.height * 0.44;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy) || 1;
      const maxOffset = 2.0;
      const ox = (dx / dist) * Math.min(maxOffset, dist / 28);
      const oy = (dy / dist) * Math.min(maxOffset, dist / 28);
      const transform = `translate(${ox.toFixed(2)}px, ${oy.toFixed(2)}px)`;
      if (leftEyeRef.current) leftEyeRef.current.style.transform = transform;
      if (rightEyeRef.current) rightEyeRef.current.style.transform = transform;
    };
    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  useEffect(() => {
    const t = window.setInterval(() => {
      setMascotIdx((prev) => (prev + 1) % MASCOT_MESSAGES.length);
    }, 4500);
    return () => window.clearInterval(t);
  }, []);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % SLIDES.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [paused]);

  const handleMascotClick = () => {
    setMascotIdx((prev) => (prev + 1) % MASCOT_MESSAGES.length);
    setIndex((prev) => (prev + 1) % SLIDES.length);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback: ignore if clipboard is unavailable
    }
  };

  const current = SLIDES[index];
  const badges = IS_FREELANCE_MODE
    ? ["Free consultation", "No obligation", "Reply within 24 hours"]
    : ["Open to full-time", "Remote or hybrid", "Reply within 24 hours"];

  return (
    <section
      id="contact"
      className="relative w-full overflow-x-clip bg-white pt-24 pb-16 sm:pt-28 sm:pb-22"
    >
      <div className="relative mx-auto max-w-[1060px] px-6 sm:px-10">
        {/* Cute glossy Chibi Ocean Seal perched on the flat top-right edge of the dark navy card */}
        <div className="absolute -top-[98px] right-16 sm:right-24 z-30 flex flex-col items-end select-none">
          {/* Always-visible crisp white speech bubble */}
          <div className="relative mb-2 mr-4 rounded-full border border-[#dce8f2] bg-white px-4 py-1.5 shadow-[0_6px_18px_rgba(6,32,53,0.08)]">
            <AnimatePresence mode="wait">
              <motion.span
                key={mascotIdx}
                initial={{ opacity: 0, y: 3 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -3 }}
                transition={{ duration: 0.22 }}
                className="block whitespace-nowrap text-[12px] font-bold text-[#062035]"
              >
                {MASCOT_MESSAGES[mascotIdx]}
              </motion.span>
            </AnimatePresence>
            {/* Bubble tail pointing down toward seal */}
            <span
              aria-hidden="true"
              className="absolute -bottom-1 right-6 h-2.5 w-2.5 rotate-45 border-b border-r border-[#dce8f2] bg-white"
            />
          </div>

          <motion.button
            type="button"
            onClick={handleMascotClick}
            title="Tap me!"
            aria-label="Playful ocean seal mascot — tap to switch slide"
            animate={{ y: [0, -2.5, 0] }}
            transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
            whileHover={{ scale: 1.07, rotate: -2.5 }}
            whileTap={{ scale: 0.94, rotate: 3 }}
            className="cursor-pointer focus:outline-none will-change-transform"
          >
            <svg
              ref={sealRef}
              viewBox="0 0 92 64"
              fill="none"
              aria-hidden="true"
              className="h-[68px] w-[98px] drop-shadow-[0_4px_10px_rgba(6,32,53,0.18)]"
            >
              {/* Soft contact shadow on the card edge */}
              <ellipse
                cx="46"
                cy="57"
                rx="30"
                ry="4"
                fill="#062035"
                fillOpacity="0.18"
              />

              {/* Cute tail fluke tucked behind on the right */}
              <path
                d="M66 47 C74 42, 82 40, 84 44 C85 48, 79 52, 71 53 Z"
                fill="url(#sealBody)"
                stroke="#062035"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />

              {/* Glossy rounded seal body resting on the edge */}
              <path
                d="M18 46 C18 28, 30 14, 45 14 C60 14, 68 29, 73 43 C76 50, 72 56, 60 56 H28 C20 56, 18 52, 18 46 Z"
                fill="url(#sealBody)"
                stroke="#062035"
                strokeWidth="2.4"
                strokeLinejoin="round"
              />

              {/* Glossy top-left sheen matching Octopus/Starfish style */}
              <ellipse
                cx="39"
                cy="22"
                rx="9"
                ry="4"
                transform="rotate(-14 39 22)"
                fill="#dff4ff"
                fillOpacity="0.55"
              />
              <circle cx="54" cy="24" r="2.2" fill="#dff4ff" fillOpacity="0.45" />
              <circle cx="58" cy="29" r="1.4" fill="#dff4ff" fillOpacity="0.38" />

              {/* Soft pale belly */}
              <path
                d="M23 48 C25 41, 34 39, 44 39 C54 39, 61 43, 61 50 C61 54, 54 55, 42 55 C29 55, 22 53, 23 48 Z"
                fill="#cceafd"
                fillOpacity="0.65"
              />

              {/* Cute front flippers gripping the dark card rim */}
              <path
                d="M25 51 C21 51, 14 53, 12 57 C11 59, 18 60, 26 57 Z"
                fill="#1d5f8c"
                stroke="#062035"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />
              <path
                d="M44 51 C46 53, 52 57, 50 59 C48 61, 41 59, 39 54 Z"
                fill="#2972a3"
                stroke="#062035"
                strokeWidth="2.2"
                strokeLinejoin="round"
              />

              {/* Rosy sky-blue cheeks */}
              <circle cx="29" cy="34" r="3" fill="#89c2e6" fillOpacity="0.7" />
              <circle cx="48" cy="34" r="3" fill="#89c2e6" fillOpacity="0.7" />

              {/* Cute sparkling dark eyes tracking the user's cursor */}
              <g ref={leftEyeRef} style={{ transition: "transform 60ms linear" }}>
                <circle cx="32.5" cy="28.5" r="3.4" fill="#062035" />
                <circle cx="33.5" cy="27.2" r="1.25" fill="#ffffff" />
              </g>
              <g ref={rightEyeRef} style={{ transition: "transform 60ms linear" }}>
                <circle cx="45" cy="28.5" r="3.4" fill="#062035" />
                <circle cx="46" cy="27.2" r="1.25" fill="#ffffff" />
              </g>

              {/* Tiny cute nose & happy mouth */}
              <ellipse cx="38.8" cy="32.2" rx="2.3" ry="1.6" fill="#062035" />
              <path
                d="M35.5 35.5 Q38.8 38.2, 42 35.5"
                stroke="#062035"
                strokeWidth="2"
                strokeLinecap="round"
              />

              {/* Tiny whiskers */}
              <path
                d="M27 32.5 L22 31.8 M27 34.5 L22 35.2 M50 32.5 L55 31.8 M50 34.5 L55 35.2"
                stroke="#062035"
                strokeOpacity="0.65"
                strokeWidth="1.3"
                strokeLinecap="round"
              />

              <defs>
                <radialGradient id="sealBody" cx="38%" cy="28%" r="72%">
                  <stop offset="0%" stopColor="#6bb8e8" />
                  <stop offset="55%" stopColor="#2b75a8" />
                  <stop offset="100%" stopColor="#0f4166" />
                </radialGradient>
              </defs>
            </svg>
          </motion.button>
        </div>

        <div className="relative overflow-hidden rounded-[2.25rem] bg-[#062035] p-8 sm:p-12 shadow-[0_24px_60px_rgba(6,32,53,0.16)]">
          {/* Subtle dot grid texture */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.06]"
            style={{
              backgroundImage:
                "radial-gradient(rgba(137,194,230,0.9) 1px, transparent 1px)",
              backgroundSize: "22px 22px",
            }}
          />

          <div className="relative z-10 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Intro */}
            <div className="text-white lg:col-span-6">
              <div className="relative h-14 w-14 overflow-hidden rounded-full ring-2 ring-[#89c2e6]/70">
                <Image
                  src="/asset/profile-ocean.jpg"
                  alt="Jeremiah portrait"
                  fill
                  sizes="56px"
                  className="object-cover object-top"
                />
              </div>

              <h2 className="mt-6 text-[2rem] sm:text-[2.55rem] font-extrabold leading-[1.08] tracking-[-0.03em]">
                {IS_FREELANCE_MODE
                  ? "Have something to build?"
                  : "Let's work together."}
              </h2>
              <p className="mt-3.5 max-w-md text-[14.5px] sm:text-[15px] leading-[1.68] text-white/75">
                {IS_FREELANCE_MODE
                  ? "Tell me what it should do and roughly when. I'll reply within 24 hours with an honest take and a clear plan."
                  : "Looking for a full-stack or backend engineer? Send a quick message and I'll reply within 24 hours."}
              </p>

              <div className="mt-7">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-3 rounded-full bg-[#89c2e6] pl-6 pr-2 py-2 text-[14px] font-bold text-[#062035] transition-colors hover:bg-[#9fd4f4]"
                >
                  <span>
                    {IS_FREELANCE_MODE
                      ? "Get a free consultation"
                      : "Send a message"}
                  </span>
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#062035] transition-transform duration-200 group-hover:translate-x-0.5">
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </Link>
              </div>

              {/* Clean bare checkmarks (no heavy circle borders or dots) */}
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px] font-medium text-white/78">
                {badges.map((item) => (
                  <span key={item} className="inline-flex items-center gap-1.5">
                    <Check
                      aria-hidden="true"
                      className="h-3.5 w-3.5 shrink-0 text-[#89c2e6] stroke-[2.5]"
                    />
                    <span>{item}</span>
                  </span>
                ))}
              </div>

              {/* Clean direct email line with subtle one-click copy */}
              <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-white/12 pt-5">
                <a
                  href={`mailto:${EMAIL}`}
                  className="group inline-flex items-center gap-2.5 text-[14px] font-semibold text-white/95 transition-colors hover:text-[#89c2e6]"
                >
                  <Mail className="h-4 w-4 text-[#89c2e6]" />
                  <span className="border-b border-white/25 pb-0.5 transition-colors group-hover:border-[#89c2e6]">
                    {EMAIL}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-white/[0.08] px-2.5 py-1 text-[11px] font-semibold text-white/75 transition-colors hover:bg-white/[0.16] hover:text-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-3 w-3 text-[#89c2e6]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right Rotating Testimonials & Featured Projects Card */}
            <div
              className="lg:col-span-6"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
            >
              <div className="flex min-h-[296px] flex-col justify-between rounded-[1.85rem] bg-white p-7 sm:p-8 text-[#062035] shadow-[0_18px_40px_rgba(0,0,0,0.2)]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.name}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="flex flex-1 flex-col justify-between"
                  >
                    {current.kind === "project" ? (
                      <div>
                        <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0e6ca8]">
                          {current.eyebrow}
                        </span>

                        <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-5">
                          <div
                            style={{
                              backgroundColor: current.thumbBg ?? "#e5eff7",
                            }}
                            className="relative h-[112px] w-full shrink-0 overflow-hidden rounded-2xl sm:h-[118px] sm:w-[132px]"
                          >
                            <Image
                              src={
                                current.image ?? "/projects/serbisyoko-v2.png"
                              }
                              alt={current.name}
                              fill
                              sizes="(max-width: 640px) 100vw, 132px"
                              className="object-cover scale-[1.08]"
                            />
                          </div>

                          <div className="flex min-w-0 flex-1 flex-col justify-between">
                            <div>
                              <h3 className="text-[19px] font-extrabold leading-tight tracking-[-0.02em] text-[#062035]">
                                {current.name}
                              </h3>
                              <p className="mt-2 line-clamp-3 text-[13.5px] leading-[1.6] text-[#062035]/72">
                                {current.quote}
                              </p>
                            </div>

                            {current.href && (
                              <Link
                                href={current.href}
                                className="group mt-3.5 inline-flex w-fit items-center gap-1.5 text-[13px] font-bold text-[#0e6ca8] transition-colors hover:text-[#062035]"
                              >
                                <span>Read the case study</span>
                                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                              </Link>
                            )}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div>
                          <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0e6ca8]">
                            {current.eyebrow}
                          </span>

                          <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-[1.68] text-[#062035]/80">
                            <span className="mr-1 font-extrabold text-[#0e6ca8]">
                              &ldquo;
                            </span>
                            {current.quote}
                            <span className="ml-0.5 font-extrabold text-[#0e6ca8]">
                              &rdquo;
                            </span>
                          </p>
                        </div>

                        <div className="mt-6 flex items-center gap-3 min-w-0">
                          <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#062035] text-[14px] font-extrabold text-[#89c2e6]">
                            {current.initial}
                          </span>
                          <div className="min-w-0">
                            <p className="truncate text-[14px] font-extrabold text-[#062035]">
                              {current.name}
                            </p>
                            <p className="truncate text-[12px] text-[#062035]/58">
                              {current.role}
                            </p>
                          </div>
                        </div>
                      </>
                    )}
                  </motion.div>
                </AnimatePresence>

                {/* Interactive Pagination Dots */}
                <div className="mt-6 flex items-center gap-1.5">
                  {SLIDES.map((slide, idx) => {
                    const isActive = idx === index;
                    return (
                      <button
                        key={slide.name}
                        type="button"
                        onClick={() => setIndex(idx)}
                        aria-label={`Show slide ${idx + 1}: ${slide.name}`}
                        className={`h-2 cursor-pointer rounded-full transition-all duration-300 ${
                          isActive
                          ? "w-6 bg-[#0e6ca8]"
                          : "w-2 bg-[#d0deea] hover:bg-[#89c2e6]"
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
