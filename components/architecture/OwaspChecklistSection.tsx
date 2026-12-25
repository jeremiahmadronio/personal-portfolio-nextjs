"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";

const CRAB_TIPS = [
  "Never trust client input!",
  "Check auth on every call",
  "Pinch that SQL injection",
  "Pick a risk to inspect",
];

type LayerId = "controller" | "dto" | "service" | "repository" | "model";
type FilterId = "all" | LayerId;

interface OwaspItem {
  code: string;
  shortLabel: string;
  title: string;
  risk: string;
  fix: string;
  layers: LayerId[];
}

const LAYERS: { id: LayerId; label: string }[] = [
  { id: "controller", label: "Controller" },
  { id: "dto", label: "DTO" },
  { id: "service", label: "Service" },
  { id: "repository", label: "Repository" },
  { id: "model", label: "Model" },
];

const FILTERS: { id: FilterId; label: string }[] = [
  { id: "all", label: "All 10" },
  ...LAYERS,
];

const OWASP_ITEMS: OwaspItem[] = [
  {
    code: "A01",
    shortLabel: "Access Control",
    title: "Broken Access Control",
    risk: "Users reaching endpoints or records that belong to someone else.",
    fix: "Enforce role and ownership checks on every endpoint with least-privilege access rules, never relying on hidden UI buttons.",
    layers: ["controller", "service"],
  },
  {
    code: "A02",
    shortLabel: "Cryptography",
    title: "Cryptographic Failures",
    risk: "Sensitive data exposed in transit, logs, or weak storage.",
    fix: "Use HTTPS everywhere, hash passwords with BCrypt, and keep secrets and signing keys strictly in environment variables.",
    layers: ["service", "dto", "model"],
  },
  {
    code: "A03",
    shortLabel: "Injection",
    title: "Injection",
    risk: "Untrusted input executed as database queries or commands.",
    fix: "Use parameterized queries via Spring Data JPA, validate request inputs strictly, and avoid building SQL strings by hand.",
    layers: ["dto", "repository"],
  },
  {
    code: "A04",
    shortLabel: "Insecure Design",
    title: "Insecure Design",
    risk: "Missing security checks or broken workflows built into the flow.",
    fix: "Plan permissions, rate limits, and clear error states before coding, separating rules into testable service methods.",
    layers: ["service", "controller"],
  },
  {
    code: "A05",
    shortLabel: "Misconfiguration",
    title: "Security Misconfiguration",
    risk: "Debug endpoints, wide-open CORS, or default settings left on.",
    fix: "Lock down CORS origins, disable stack traces in responses, and review production configs before every deployment.",
    layers: ["controller"],
  },
  {
    code: "A06",
    shortLabel: "Dependencies",
    title: "Vulnerable Components",
    risk: "Outdated libraries carrying publicly known security flaws.",
    fix: "Keep Java, Spring Boot, and npm dependencies pinned and updated regularly, auditing packages during builds.",
    layers: ["service", "repository"],
  },
  {
    code: "A07",
    shortLabel: "Authentication",
    title: "Authentication Failures",
    risk: "Weak passwords, stolen sessions, or unverified tokens.",
    fix: "Verify short-lived JWTs on every request, rotate credentials safely, and limit repeated failed login attempts.",
    layers: ["controller", "service"],
  },
  {
    code: "A08",
    shortLabel: "Data Integrity",
    title: "Software & Data Integrity",
    risk: "Tampered payloads, bad migrations, or partial database writes.",
    fix: "Validate incoming schemas with DTOs, run atomic database transactions, and version schema changes with Flyway.",
    layers: ["dto", "repository", "model"],
  },
  {
    code: "A09",
    shortLabel: "Logging",
    title: "Logging & Monitoring",
    risk: "Suspicious activity going unnoticed or secrets leaking into logs.",
    fix: "Record auth events and server errors with clear request IDs while masking passwords, tokens, and personal data.",
    layers: ["controller", "service"],
  },
  {
    code: "A10",
    shortLabel: "SSRF",
    title: "Server-Side Request Forgery",
    risk: "Attackers tricking the server into calling internal URLs.",
    fix: "Allowlist external domains, reject unexpected URL schemes, and block requests pointing to private network addresses.",
    layers: ["dto", "service"],
  },
];

export default function OwaspChecklistSection() {
  const [filter, setFilter] = useState<FilterId>("all");
  const [selectedCode, setSelectedCode] = useState<string>("A01");
  const [crabTipIndex, setCrabTipIndex] = useState(0);
  const [crabHop, setCrabHop] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.12 });

  useEffect(() => {
    const id = window.setInterval(() => {
      setCrabTipIndex((prev) => (prev + 1) % CRAB_TIPS.length);
    }, 4600);
    return () => window.clearInterval(id);
  }, []);

  const handleCrabClick = () => {
    setCrabHop((c) => c + 1);
    setCrabTipIndex((prev) => (prev + 1) % CRAB_TIPS.length);
  };

  const visibleItems =
    filter === "all"
      ? OWASP_ITEMS
      : OWASP_ITEMS.filter((item) => item.layers.includes(filter));

  const activeIndex = Math.max(
    0,
    visibleItems.findIndex((item) => item.code === selectedCode)
  );
  const activeItem = visibleItems[activeIndex] ?? visibleItems[0];

  const handleFilterChange = (next: FilterId) => {
    setFilter(next);
    const nextList =
      next === "all"
        ? OWASP_ITEMS
        : OWASP_ITEMS.filter((item) => item.layers.includes(next));
    if (nextList.length > 0 && !nextList.some((i) => i.code === selectedCode)) {
      setSelectedCode(nextList[0].code);
    }
  };

  const handleStep = (dir: -1 | 1) => {
    const nextIdx =
      (activeIndex + dir + visibleItems.length) % visibleItems.length;
    setSelectedCode(visibleItems[nextIdx].code);
  };

  return (
    <section
      ref={sectionRef}
      id="security"
      className="relative overflow-hidden scroll-mt-24 w-full bg-white pt-8 pb-16 sm:pt-12 sm:pb-20 text-[#062035]"
    >
      {/* Subtle barely-there square grid (matches nautical chart grid across /architecture) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(6,32,53,0.032) 1px, transparent 1px), linear-gradient(to bottom, rgba(6,32,53,0.032) 1px, transparent 1px)",
          backgroundSize: "44px 44px",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)",
        }}
      />

      {/* Subtle Ambient Ocean Glow & Soft Floating Bubbles (zero text distraction!) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 42% 48% at 82% 42%, rgba(137, 194, 230, 0.16) 0%, rgba(255, 255, 255, 0) 72%)",
        }}
      />
      {isInView && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden z-0"
        >
          {[
            { left: "6%", bottom: "16%", size: 7, dur: 9.5, delay: 0.2 },
            { left: "9%", bottom: "32%", size: 5, dur: 11, delay: 2.1 },
            { left: "88%", bottom: "20%", size: 6, dur: 10, delay: 0.8 },
            { left: "92%", bottom: "38%", size: 8, dur: 11.4, delay: 2.6 },
            { left: "95%", bottom: "14%", size: 5, dur: 9.2, delay: 3.4 },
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
                opacity: [0, 0.5, 0],
              }}
              transition={{
                duration: b.dur,
                delay: b.delay,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="absolute rounded-full border border-[#62a9d6]/50 bg-[#b7dff7]/25"
            />
          ))}
        </div>
      )}

      <div className="relative z-10 mx-auto max-w-[1160px] px-5 sm:px-8">
        {/* Centered Solid-Navy Heading with one-time scroll reveal */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="text-[2rem] sm:text-[2.65rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#062035]">
            Ten common risks,
            <br className="hidden sm:block" />{" "}
            <span className="text-[#12669e]">and how I prevent each one.</span>
          </h2>
          <p className="mt-3 text-[14.5px] sm:text-[15.5px] text-[#062035]/65">
            My working OWASP Top 10 checklist, mapped to the layer that handles
            each fix.
          </p>
        </motion.div>

      {/* Clean Centered Layer Filter Pills */}
      <div className="mt-5 flex justify-center">
        <div
          role="tablist"
          aria-label="Filter OWASP checklist by architecture layer"
          className="inline-flex flex-wrap items-center justify-center gap-1.5 rounded-full border border-[#dce6f0] bg-[#f4f8fc] p-1.5"
        >
          {FILTERS.map((f) => {
            const isSelected = f.id === filter;
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => handleFilterChange(f.id)}
                className={`relative rounded-full px-4 py-1.5 text-[13px] font-bold transition-colors whitespace-nowrap cursor-pointer ${isSelected
                  ? "text-white"
                  : "text-[#062035]/70 hover:text-[#062035]"
                  }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="owasp-filter-pill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-[#062035]"
                  />
                )}
                <span className="relative z-10">{f.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Clean 2-Column Checklist + Detail Panel */}
      <div className="relative mt-7 grid grid-cols-1 lg:grid-cols-12">
        <motion.span
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none absolute inset-x-0 top-0 h-px origin-left bg-[#d8e3ee]"
        />
        {/* Playful Interactive Atlantic Blue Crab resting ON the upper-right divider line */}
        <div className="hidden lg:block absolute right-3 bottom-full -mb-[1px] z-20 select-none">
            <AnimatePresence mode="wait">
              <motion.div
                key={crabTipIndex}
                initial={{ opacity: 0, x: 6, scale: 0.94 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -4, scale: 0.94 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="pointer-events-none absolute right-[136px] top-[14px] whitespace-nowrap rounded-full border border-[#b5dbf2] bg-white px-3.5 py-1.5 text-[11px] font-bold text-[#0b3b5c] shadow-[0_8px_18px_rgba(14,71,110,0.10)]"
              >
                {CRAB_TIPS[crabTipIndex]}
                <span
                  aria-hidden="true"
                  className="absolute -right-[5px] top-1/2 h-2.5 w-2.5 -translate-y-1/2 rotate-45 border-r border-t border-[#b5dbf2] bg-white"
                />
              </motion.div>
            </AnimatePresence>

            <motion.button
              type="button"
              onClick={handleCrabClick}
              aria-label="Playful blue crab mascot"
              animate={crabHop > 0 ? { y: [0, -10, 0] } : { y: 0 }}
              transition={{ duration: 0.34, ease: "easeOut" }}
              whileHover={{ y: -4, rotate: [-2.5, 2.5, 0] }}
              whileTap={{ scale: 0.94 }}
              className="block cursor-pointer focus:outline-none"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 180 86"
                fill="none"
                className="w-[138px] h-auto"
              >
                {/* Subtle ground contact shadow directly on the divider line */}
                <ellipse cx="90" cy="83" rx="68" ry="3.2" fill="#062035" fillOpacity="0.11" />

                {/* Tapered Walking Legs (left 3 + right 3, sharp dactyl tips planted right at y=83) */}
                <g fill="url(#crabLegGrad)" stroke="#072c47" strokeWidth="0.9" strokeLinejoin="round">
                  {/* Left rear leg (flattened swimmer style) */}
                  <path d="M62 60 L44 63 L31 74 L27 83 L33 77 L46 68 L63 65 Z" />
                  {/* Left middle leg */}
                  <path d="M58 55 L34 55 L19 67 L12 83 L17 75 L35 61 L59 60 Z" />
                  {/* Left front leg */}
                  <path d="M55 49 L29 45 L14 55 L5 74 L11 66 L30 51 L56 54 Z" />

                  {/* Right rear leg */}
                  <path d="M118 60 L136 63 L149 74 L153 83 L147 77 L134 68 L117 65 Z" />
                  {/* Right middle leg */}
                  <path d="M122 55 L146 55 L161 67 L168 83 L163 75 L145 61 L121 60 Z" />
                  {/* Right front leg */}
                  <path d="M125 49 L151 45 L166 55 L175 74 L169 66 L150 51 L124 54 Z" />
                </g>

                {/* Realistic Articulated Chelipeds (Pincer Claws resting low & natural) */}
                {/* Left arm + heavy pincer */}
                <path
                  d="M58 44 C46 42, 34 38, 28 44 C26 46, 26 51, 30 54 C36 56, 42 52, 46 49 L59 50 Z"
                  fill="url(#crabClawGrad)"
                  stroke="#072c47"
                  strokeWidth="1"
                  strokeLinejoin="round"
                />
                {/* Left pincer palm + curved movable upper claw */}
                <path
                  d="M29 48 C18 46, 12 52, 16 58 C20 62, 28 60, 34 55 Z"
                  fill="url(#crabClawGrad)"
                  stroke="#072c47"
                  strokeWidth="1"
                />
                <path
                  d="M29 47 C22 41, 14 42, 12 49 C18 47, 23 48, 27 51 Z"
                  fill="#55a8d9"
                  stroke="#072c47"
                  strokeWidth="0.9"
                />

                {/* Right arm + heavy pincer */}
                <path
                  d="M122 44 C134 42, 146 38, 152 44 C154 46, 154 51, 150 54 C144 56, 138 52, 134 49 L121 50 Z"
                  fill="url(#crabClawGrad)"
                  stroke="#072c47"
                  strokeWidth="1"
                  strokeLinejoin="round"
                />
                {/* Right pincer palm + curved movable upper claw */}
                <path
                  d="M151 48 C162 46, 168 52, 164 58 C160 62, 152 60, 146 55 Z"
                  fill="url(#crabClawGrad)"
                  stroke="#072c47"
                  strokeWidth="1"
                />
                <path
                  d="M151 47 C158 41, 166 42, 168 49 C162 47, 157 48, 153 51 Z"
                  fill="#55a8d9"
                  stroke="#072c47"
                  strokeWidth="0.9"
                />

                {/* Short Sturdy Eyestalks tucked into orbital notches */}
                <line x1="78" y1="36" x2="75" y2="28" stroke="#08304d" strokeWidth="2.8" strokeLinecap="round" />
                <line x1="102" y1="36" x2="105" y2="28" stroke="#08304d" strokeWidth="2.8" strokeLinecap="round" />
                <circle cx="75" cy="27" r="2.7" fill="#062035" />
                <circle cx="75.8" cy="26.1" r="0.9" fill="#ffffff" />
                <circle cx="105" cy="27" r="2.7" fill="#062035" />
                <circle cx="105.8" cy="26.1" r="0.9" fill="#ffffff" />

                {/* Wide Serrated Carapace (True Coastal Blue Crab Silhouette) */}
                <path
                  d="M44 48 L50 43 L54 41 L58 37 L65 36 L71 33 L78 33 L84 35 L90 34 L96 35 L102 33 L109 33 L115 36 L122 37 L126 41 L130 43 L136 48 L128 54 C122 66, 108 72, 90 72 C72 72, 58 66, 52 54 Z"
                  fill="url(#crabShellGrad)"
                  stroke="#072c47"
                  strokeWidth="1.25"
                  strokeLinejoin="round"
                />

                {/* Realistic Dorsal Shell Ridges, H-Groove & Specular Highlights */}
                <ellipse cx="83" cy="44" rx="21" ry="6.5" fill="#ffffff" fillOpacity="0.18" />
                <ellipse cx="98" cy="46" rx="10" ry="3.5" fill="#bae6fd" fillOpacity="0.16" />
                <path d="M74 52 Q90 59 106 52" stroke="#06243b" strokeWidth="1.2" strokeOpacity="0.48" strokeLinecap="round" />
                <path d="M79 44 Q90 48 101 44" stroke="#06243b" strokeWidth="1" strokeOpacity="0.34" strokeLinecap="round" />
                <path d="M64 49 Q72 52 75 59" stroke="#06243b" strokeWidth="1" strokeOpacity="0.3" strokeLinecap="round" />
                <path d="M116 49 Q108 52 105 59" stroke="#06243b" strokeWidth="1" strokeOpacity="0.3" strokeLinecap="round" />
                {/* Mottled coastal shell speckles */}
                <circle cx="72" cy="56" r="1.4" fill="#bae6fd" fillOpacity="0.35" />
                <circle cx="80" cy="61" r="1.1" fill="#bae6fd" fillOpacity="0.28" />
                <circle cx="101" cy="60" r="1.2" fill="#bae6fd" fillOpacity="0.32" />
                <circle cx="110" cy="55" r="1.5" fill="#bae6fd" fillOpacity="0.3" />
                <circle cx="90" cy="64" r="1" fill="#062035" fillOpacity="0.32" />

                <defs>
                  <linearGradient id="crabShellGrad" x1="90" y1="32" x2="90" y2="72" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#48a3d8" />
                    <stop offset="46%" stopColor="#1c6896" />
                    <stop offset="86%" stopColor="#0d4266" />
                    <stop offset="100%" stopColor="#072c45" />
                  </linearGradient>
                  <linearGradient id="crabClawGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#6ab9e6" />
                    <stop offset="55%" stopColor="#2172a3" />
                    <stop offset="100%" stopColor="#0c3f61" />
                  </linearGradient>
                  <linearGradient id="crabLegGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#2b82b5" />
                    <stop offset="100%" stopColor="#08304a" />
                  </linearGradient>
                </defs>
              </svg>
            </motion.button>
          </div>

      {/* Left: Clean Solid-Pill Index List (no vertical side bar) */}
      <div className="lg:col-span-4 lg:border-r border-[#d8e3ee] lg:pr-6 pt-5">
        <ul className="flex flex-col gap-1">
          {OWASP_ITEMS.map((item) => {
            const matches =
              filter === "all" || item.layers.includes(filter);
            const isActive = item.code === activeItem.code;
            return (
              <li key={item.code}>
                <button
                  type="button"
                  disabled={!matches}
                  onClick={() => setSelectedCode(item.code)}
                  className={`group flex w-full items-center gap-3.5 rounded-full py-2.5 px-4 text-left transition-colors ${!matches
                    ? "opacity-30 cursor-not-allowed"
                    : isActive
                      ? "bg-[#062035] text-white cursor-pointer"
                      : "text-[#062035]/80 hover:bg-[#f0f6fb] cursor-pointer"
                    }`}
                >
                  <span
                    className={`w-8 shrink-0 text-[12px] font-extrabold tracking-[0.04em] ${isActive ? "text-[#89c2e6]" : "text-[#062035]/50"
                      }`}
                  >
                    {item.code}
                  </span>
                  <span
                    className={`text-[14px] truncate ${isActive
                      ? "font-bold text-white"
                      : "font-semibold text-[#062035]/80 group-hover:text-[#062035]"
                      }`}
                  >
                    {item.shortLabel}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Right: Crisp Readable Detail Column */}
      <div className="relative z-10 lg:col-span-8 lg:pl-12 pt-6 lg:pt-7 flex flex-col justify-between">
        {/* Counter + Clean Circular Arrows */}
        <div className="flex items-center justify-between gap-4">
          <span className="text-[13px] font-semibold text-[#062035]/65">
            {activeIndex + 1} of {visibleItems.length}
            {filter !== "all"
              ? ` in ${LAYERS.find((l) => l.id === filter)?.label}`
              : " OWASP checks"}
          </span>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleStep(-1)}
              aria-label="Previous OWASP item"
              className="relative z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#c9d7e5] bg-white text-[#062035] transition-colors hover:border-[#062035] hover:bg-[#062035] hover:text-white cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => handleStep(1)}
              aria-label="Next OWASP item"
              className="relative z-20 flex h-9 w-9 items-center justify-center rounded-full border border-[#c9d7e5] bg-white text-[#062035] transition-colors hover:border-[#062035] hover:bg-[#062035] hover:text-white cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Active OWASP Entry */}
        <div className="relative my-auto py-8 sm:py-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeItem.code}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="text-[12.5px] font-extrabold uppercase tracking-[0.14em] text-[#0e6ca8]">
                {activeItem.code}
              </span>
              <h3 className="mt-1.5 text-[1.85rem] sm:text-[2.25rem] font-extrabold tracking-[-0.03em] leading-[1.12] text-[#062035]">
                {activeItem.title}
              </h3>

              <div className="mt-7 grid grid-cols-1 gap-7 sm:grid-cols-2 border-t border-[#d8e3ee] pt-6">
                <div>
                  <span className="block text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#062035]/60">
                    The risk
                  </span>
                  <p className="mt-2 text-[15px] leading-[1.65] text-[#062035]/85">
                    {activeItem.risk}
                  </p>
                </div>

                <div>
                  <span className="block text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0e6ca8]">
                    How I prevent it
                  </span>
                  <p className="mt-2 text-[15px] font-medium leading-[1.65] text-[#062035]">
                    {activeItem.fix}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Rounded Pill Layer Tags matching Home ServicesSection */}
        <div className="border-t border-[#d8e3ee] pt-5">
          <span className="block text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#062035]/60 mb-3">
            Handled in layers
          </span>
          <div className="flex flex-wrap items-center gap-2">
            {LAYERS.map((layer) => {
              const covered = activeItem.layers.includes(layer.id);
              return (
                <span
                  key={layer.id}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[12.5px] font-bold transition-colors ${covered
                    ? "border-[#062035] bg-[#062035] text-white"
                    : "border-[#dce6f0] bg-white text-[#062035]/40"
                    }`}
                >
                  {covered && <Check className="h-3.5 w-3.5 stroke-[2.8]" />}
                  <span>{layer.label}</span>
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </div>
      </div>

      {/* Single Clean Ocean Wave Divider into Load Line Section (#95cbf0) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-px leading-none"
      >
        <svg
          viewBox="0 0 1440 44"
          preserveAspectRatio="none"
          className="block h-[24px] sm:h-[32px] w-full"
        >
          <path
            d="M0 22 C360 12, 740 32, 1120 18 C1280 12, 1380 22, 1440 18 V44 H0 Z"
            fill="#95cbf0"
          />
        </svg>
      </div>
    </section>
  );
}
