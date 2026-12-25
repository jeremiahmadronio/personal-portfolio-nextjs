"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface SolidItem {
  letter: string;
  code: string;
  title: string;
  summary: string;
  exampleLabel: string;
  example: string;
  snippet: string;
  bg: string;
  rail: string;
  casting: string;
  border: string;
  text: string;
  muted: string;
  rib: string;
  badgeBg: string;
  parcelBg: string;
}

const SOLID_ITEMS: SolidItem[] = [
  {
    letter: "S",
    code: "01",
    title: "Single Responsibility",
    summary:
      "Each class has one job, so there is only one reason to change it.",
    exampleLabel: "In a layered backend",
    example:
      "The controller only takes the request and returns the reply. The ordering rules live in the service.",
    snippet: `class OrderController {
  OrderReply create(OrderRequest request) {
    return service.placeOrder(request);
  }
}`,
    bg: "#07253e",
    rail: "#041626",
    casting: "#020e19",
    border: "#10456f",
    text: "#ffffff",
    muted: "rgba(219,239,252,0.88)",
    rib: "rgba(137,194,230,0.09)",
    badgeBg: "rgba(255,255,255,0.12)",
    parcelBg: "#d8c6ae",
  },
  {
    letter: "O",
    code: "02",
    title: "Open / Closed",
    summary:
      "Code should be open for extension, without modifying existing code that already works.",
    exampleLabel: "Adding a new rule",
    example:
      "A new discount or review rule implements the same interface instead of editing old if/else chains.",
    snippet: `interface DiscountRule {
  BigDecimal apply(BigDecimal total);
}

class PromoDiscount implements DiscountRule {
  public BigDecimal apply(BigDecimal total) { ... }
}`,
    bg: "#0d4872",
    rail: "#08314f",
    casting: "#051f33",
    border: "#1c6ba3",
    text: "#ffffff",
    muted: "rgba(224,242,254,0.92)",
    rib: "rgba(255,255,255,0.075)",
    badgeBg: "rgba(255,255,255,0.14)",
    parcelBg: "#deceba",
  },
  {
    letter: "L",
    code: "03",
    title: "Liskov Substitution",
    summary:
      "Any subtype should work anywhere its parent type is expected, without breaking caller assumptions.",
    exampleLabel: "Swapping providers safely",
    example:
      "Local and cloud file stores satisfy the same contract so tests and production behave alike.",
    snippet: `interface FileStorage {
  String save(MultipartFile file);
}

// Both S3Storage and LocalStorage work here
storage.save(uploadedDocument);`,
    bg: "#1b6ca1",
    rail: "#12507a",
    casting: "#0b3654",
    border: "#368ec7",
    text: "#ffffff",
    muted: "rgba(235,247,255,0.95)",
    rib: "rgba(255,255,255,0.08)",
    badgeBg: "rgba(255,255,255,0.16)",
    parcelBg: "#e2d4c2",
  },
  {
    letter: "I",
    code: "04",
    title: "Interface Segregation",
    summary:
      "Small, focused interfaces beat one giant contract. Classes only depend on methods they use.",
    exampleLabel: "Separating role capabilities",
    example:
      "Read-only lookup methods stay split from admin approval actions so permissions stay narrow.",
    snippet: `interface ScholarshipReader {
  Optional<Scholarship> findById(Long id);
}

interface ScholarshipApprover {
  void approve(Long id, Long reviewerId);
}`,
    bg: "#7ec0e6",
    rail: "#5aa3cf",
    casting: "#357299",
    border: "#4e97c4",
    text: "#062035",
    muted: "rgba(6,32,53,0.86)",
    rib: "rgba(6,32,53,0.055)",
    badgeBg: "rgba(6,32,53,0.09)",
    parcelBg: "#eadfcf",
  },
  {
    letter: "D",
    code: "05",
    title: "Dependency Inversion",
    summary:
      "High-level business logic depends on abstractions, not concrete database drivers or SDKs.",
    exampleLabel: "Spring constructor injection",
    example:
      "Services ask for a repository interface, making unit tests fast with Mockito and no live DB.",
    snippet: `class InventoryService {
  private final StockRepository stock;

  InventoryService(StockRepository stock) {
    this.stock = stock;
  }
}`,
    bg: "#cce7f8",
    rail: "#a4cfeb",
    casting: "#6c9fc2",
    border: "#8dc2e3",
    text: "#062035",
    muted: "rgba(6,32,53,0.84)",
    rib: "rgba(6,32,53,0.05)",
    badgeBg: "rgba(6,32,53,0.08)",
    parcelBg: "#efe5d7",
  },
];

export default function SolidPrinciplesSection() {
  const [openIndex, setOpenIndex] = useState(0);
  const activeItem = SOLID_ITEMS[openIndex];
  const trolleyLeftPct = `${(openIndex + 0.5) * 20}%`;

  return (
    <section
      id="solid"
      className="relative w-full overflow-hidden bg-gradient-to-b from-white via-[#f2f9fe] to-[#d5ebf9] pt-4 sm:pt-6"
    >
      {/* Subtle 52px nautical blueprint grid matching What's in the cargo. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(6,32,53,0.032) 1px, transparent 1px), linear-gradient(to bottom, rgba(6,32,53,0.032) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 18%, black 85%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 18%, black 85%, transparent 100%)",
        }}
      />

      {/* Harbor Pier & Port Gantry Crane Silhouette (LEFT Side — grounded into the ocean band) */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute left-0 bottom-[260px] z-0 w-[250px] xl:w-[300px] select-none opacity-[0.65]"
      >
        <svg viewBox="0 0 320 260" fill="none" className="w-full h-auto -scale-x-100">
          <g stroke="#5a89a8" strokeWidth="3.5" strokeLinecap="square" strokeLinejoin="miter">
            <line x1="210" y1="226" x2="226" y2="96" />
            <line x1="274" y1="226" x2="258" y2="96" />
            <line x1="226" y1="96" x2="242" y2="54" strokeWidth="2.8" />
            <line x1="258" y1="96" x2="242" y2="54" strokeWidth="2.8" />
            <line x1="215" y1="184" x2="269" y2="184" strokeWidth="2.2" />
            <line x1="220" y1="142" x2="264" y2="142" strokeWidth="2.2" />
            <line x1="216" y1="184" x2="264" y2="142" strokeWidth="1.4" />
            <line x1="268" y1="184" x2="220" y2="142" strokeWidth="1.4" />
            <line x1="76" y1="96" x2="310" y2="96" strokeWidth="4.2" />
            <line x1="92" y1="88" x2="296" y2="88" strokeWidth="1.5" opacity="0.65" />
            <line x1="242" y1="54" x2="108" y2="96" strokeWidth="1.3" opacity="0.7" />
            <line x1="242" y1="54" x2="176" y2="96" strokeWidth="1.2" opacity="0.6" />
            <line x1="242" y1="54" x2="298" y2="96" strokeWidth="1.3" opacity="0.7" />
            <line x1="128" y1="96" x2="128" y2="132" strokeWidth="1.2" opacity="0.65" />
            <line x1="118" y1="132" x2="138" y2="132" strokeWidth="2.8" opacity="0.75" />
          </g>
          {/* Top crane beacon light */}
          <circle cx="242" cy="52" r="7" fill="#7dd3fc" fillOpacity="0.4" />
          <circle cx="242" cy="52" r="3" fill="#5bb2e6" />
          {/* Operator cab */}
          <rect x="224" y="102" width="36" height="10" rx="1.5" fill="#75a3bf" />
          {/* Stacked port yard containers */}
          <rect x="256" y="206" width="58" height="20" rx="1.5" fill="#9cc0d6" />
          <rect x="268" y="186" width="46" height="20" rx="1.5" fill="#b4d0e2" />
          {/* Pier Deck & Support Pilings */}
          <rect x="138" y="224" width="182" height="10" rx="2" fill="#6f9cb8" />
          <rect x="150" y="234" width="8" height="28" fill="#5a89a8" />
          <rect x="184" y="234" width="8" height="28" fill="#5a89a8" />
          <rect x="218" y="234" width="8" height="28" fill="#5a89a8" />
          <rect x="252" y="234" width="8" height="28" fill="#5a89a8" />
          <rect x="286" y="234" width="8" height="28" fill="#5a89a8" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-[1080px] px-6 sm:px-10">
        {/* Heading with one-time scroll reveal */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <h2 className="text-[2rem] sm:text-[2.65rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#062035]">
            SOLID principles,{" "}
            <span className="text-[#12669e]">one per box.</span>
          </h2>
          <p className="mx-auto mt-3 max-w-md text-[14.5px] sm:text-[15.5px] leading-[1.6] text-[#062035]/65">
            Five rules that keep my backend code easy to change. Pick a box to
            open it.
          </p>
        </motion.div>

        {/* Gantry Crane + 5 Realistic Steel Cargo Boxes + Miniature Hull */}
        <div className="relative mx-auto mt-8 max-w-[940px]">
          {/* Overhead Gantry Crane Rail & Support Posts sinking cleanly into the water (Desktop) */}
          <div aria-hidden="true" className="relative hidden md:block">
            <div className="absolute -left-5 top-0 h-[310px] w-[10px] rounded-t-sm bg-[#9ccbe8]" />
            <div className="absolute -right-5 top-0 h-[310px] w-[10px] rounded-t-sm bg-[#9ccbe8]" />
            <motion.div
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative -mx-7 h-[12px] origin-center rounded-full bg-[#062035] shadow-[0_6px_14px_rgba(6,32,53,0.14)]"
            />

            {/* Sliding Trolley + Hoist Hook gliding smoothly over active box */}
            <div className="relative h-[54px] w-full">
              <motion.div
                animate={{ left: trolleyLeftPct }}
                transition={{ type: "spring", stiffness: 210, damping: 24, mass: 0.7 }}
                className="absolute top-0 flex -translate-x-1/2 flex-col items-center"
              >
                <div className="h-[14px] w-[42px] rounded-b-lg bg-[#062035]" />
                <div className="h-[22px] w-[2px] bg-[#0e476e]" />
                <div className="h-[9px] w-[34px] rounded-full bg-[#2f8bc4]" />
              </motion.div>
            </div>
          </div>

          {/* 5 Interactive Steel Shipping Containers — clean glitch-free 2D sliding doors */}
          <div className="relative z-10 grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-5 md:gap-2.5">
            {SOLID_ITEMS.map((item, idx) => {
              const isOpen = idx === openIndex;
              return (
                <button
                  key={item.letter}
                  type="button"
                  onClick={() => setOpenIndex(idx)}
                  aria-pressed={isOpen}
                  className={`group relative h-[178px] cursor-pointer overflow-visible rounded-[6px] border text-left shadow-[0_12px_26px_rgba(6,32,53,0.11)] transition-transform duration-200 hover:-translate-y-0.5 focus:outline-none md:h-[186px] ${isOpen ? "z-30" : "z-10"
                    }`}
                  style={{
                    backgroundColor: "#041a2e",
                    borderColor: item.border,
                  }}
                >
                  {/* Dark recessed interior cavity */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-[5px] shadow-[inset_0_18px_32px_rgba(0,0,0,0.58)]"
                  />

                  {/* Crisp intact Cardboard Parcel inside — in its own 2D layer so 3D doors can NEVER slice it */}
                  <div className="pointer-events-none absolute inset-x-0 bottom-[14px] z-10 flex justify-center">
                    <motion.div
                      initial={false}
                      animate={{
                        scale: isOpen ? 1 : 0.9,
                        y: isOpen ? 0 : 12,
                        opacity: isOpen ? 1 : 0,
                      }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      style={{ backgroundColor: item.parcelBg }}
                      className="relative flex h-[126px] w-[124px] flex-col items-center justify-center rounded-[4px] border border-[#b59d7e]/50 shadow-[0_8px_18px_rgba(0,0,0,0.34),inset_0_-8px_0_rgba(6,32,53,0.08)]"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute top-0 h-[18px] w-[22px] bg-white/65"
                      />
                      <span
                        aria-hidden="true"
                        className="absolute top-[18px] h-px w-full bg-[#9e876a]/25"
                      />
                      <span className="text-[2.6rem] font-extrabold leading-none tracking-[-0.03em] text-[#062035]">
                        {item.letter}
                      </span>
                    </motion.div>
                  </div>

                  {/* Separate 3D perspective layer strictly for the outward-swinging double steel doors */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-20"
                    style={{ perspective: "900px" }}
                  >
                    <motion.div
                      initial={false}
                      animate={{ rotateY: isOpen ? -122 : 0 }}
                      transition={{ type: "spring", stiffness: 170, damping: 20, mass: 0.7 }}
                      style={{
                        backgroundColor: item.bg,
                        transformOrigin: "left center",
                        backgroundImage: `repeating-linear-gradient(90deg, ${item.rib} 0px, ${item.rib} 3px, transparent 3px, transparent 10px)`,
                      }}
                      className="absolute inset-y-0 left-0 w-1/2 rounded-l-[5px] border-r border-black/20 shadow-[2px_0_8px_rgba(0,0,0,0.14)]"
                    />
                    <motion.div
                      initial={false}
                      animate={{ rotateY: isOpen ? 122 : 0 }}
                      transition={{ type: "spring", stiffness: 170, damping: 20, mass: 0.7 }}
                      style={{
                        backgroundColor: item.bg,
                        transformOrigin: "right center",
                        backgroundImage: `repeating-linear-gradient(90deg, ${item.rib} 0px, ${item.rib} 3px, transparent 3px, transparent 10px)`,
                      }}
                      className="absolute inset-y-0 right-0 w-1/2 rounded-r-[5px] border-l border-black/20 shadow-[-2px_0_8px_rgba(0,0,0,0.14)]"
                    />
                  </div>

                  {/* Top & bottom steel frame rails */}
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: item.rail }}
                    className="pointer-events-none absolute inset-x-0 top-0 z-30 h-[7px]"
                  />
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: item.rail }}
                    className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-[7px]"
                  />

                  {/* 4 Metallic Corner Castings */}
                  {["left-0 top-0", "right-0 top-0", "left-0 bottom-0", "right-0 bottom-0"].map((pos) => (
                    <span
                      key={pos}
                      aria-hidden="true"
                      style={{ backgroundColor: item.casting }}
                      className={`pointer-events-none absolute z-30 h-[9px] w-[9px] ${pos}`}
                    />
                  ))}

                  {/* Clean high-contrast Closed Door Label */}
                  <motion.div
                    initial={false}
                    animate={{ opacity: isOpen ? 0 : 1 }}
                    transition={{ duration: isOpen ? 0.1 : 0.2, delay: isOpen ? 0 : 0.14 }}
                    className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-between px-3 py-4 text-center"
                  >
                    <span
                      style={{ color: item.muted }}
                      className="text-[9.5px] font-bold uppercase tracking-[0.14em] opacity-80"
                    >
                      BOX {item.code}
                    </span>

                    <div className="flex flex-col items-center">
                      <span
                        style={{ color: item.text }}
                        className="text-[2.65rem] font-extrabold leading-none tracking-[-0.03em]"
                      >
                        {item.letter}
                      </span>
                      <span
                        style={{ color: item.muted }}
                        className="mt-2.5 max-w-[140px] text-[12px] font-bold leading-[1.28]"
                      >
                        {item.title}
                      </span>
                    </div>

                    <span
                      style={{ backgroundColor: item.badgeBg, color: item.text }}
                      className="rounded-full px-2.5 py-0.5 text-[9.5px] font-bold tracking-[0.02em] opacity-85 transition-opacity group-hover:opacity-100"
                    >
                      Open
                    </span>
                  </motion.div>
                </button>
              );
            })}
          </div>

          {/* Sleek Miniature Hull Base + Fully Visible Right White Bridge */}
          <div aria-hidden="true" className="relative -mt-[2px] hidden items-end md:flex lg:w-[calc(100%+72px)]">
            <div className="relative -ml-[44px] -mr-[1px] h-[34px] w-[62px] shrink-0">
              <svg viewBox="0 0 62 34" fill="none" className="h-full w-full">
                <line x1="20" y1="-22" x2="20" y2="6" stroke="#89c2e6" strokeWidth="1.8" />
                <circle cx="20" cy="-22" r="2.8" fill="#5da9d9" />
                <polygon points="0,4 62,4 62,34 18,34" fill="#0b3a5e" />
                <ellipse cx="28" cy="18" rx="4.5" ry="2.8" fill="#04182a" stroke="#7ec2ea" strokeWidth="1.1" />
              </svg>
            </div>
            <div className="h-[30px] flex-1 border-t-[4px] border-[#389bd6] bg-[#062035]" />
            <div
              className="relative h-[30px] w-[68px] shrink-0 border-t-[4px] border-[#389bd6] bg-[#062035]"
              style={{ clipPath: "polygon(0 0, 100% 0, 82% 100%, 0 100%)" }}
            />
            <svg
              viewBox="0 0 64 76"
              fill="none"
              className="pointer-events-none absolute right-[8px] bottom-[28px] z-20 h-[68px] w-[58px]"
            >
              <line x1="32" y1="2" x2="32" y2="20" stroke="#4a8db8" strokeWidth="2" strokeLinecap="round" />
              <circle cx="32" cy="2" r="2.2" fill="#2d8ec7" />
              <rect x="18" y="20" width="28" height="16" rx="2" fill="#eef6fc" stroke="#b9d9ee" strokeWidth="1" />
              <rect x="22" y="25" width="20" height="5" rx="1.2" fill="#062035" />
              <rect x="6" y="36" width="52" height="40" rx="3" fill="#ffffff" stroke="#c8e1f2" strokeWidth="1" />
              <rect x="13" y="45" width="9" height="6" rx="1" fill="#062035" />
              <rect x="27" y="45" width="9" height="6" rx="1" fill="#5aa8d9" />
              <rect x="41" y="45" width="9" height="6" rx="1" fill="#062035" />
              <rect x="13" y="57" width="9" height="6" rx="1" fill="#062035" />
              <rect x="27" y="57" width="9" height="6" rx="1" fill="#062035" />
              <rect x="41" y="57" width="9" height="6" rx="1" fill="#062035" />
            </svg>
          </div>

          {/* Active Principle Detail Card sitting inside a clean light-blue water band */}
        </div>
      </div>

      {/* Wavy ocean crest blending seamlessly into the sky-blue band under the SOLID ship */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 42"
        preserveAspectRatio="none"
        className="pointer-events-none relative z-10 -mt-5 block h-[28px] w-full sm:h-[36px]"
      >
        <path
          d="M0 18 C240 2, 520 34, 820 16 C1100 0, 1300 28, 1440 16 V42 H0 Z"
          fill="#bce5fa"
        />
      </svg>

      {/* Sky-blue ocean band housing the white 2-column principle + code card */}
      <div className="relative z-10 -mt-[1px] w-full bg-[#bce5fa] pt-6 pb-20 sm:pt-8 sm:pb-24">
        <div className="mx-auto max-w-[980px] px-6 sm:px-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeItem.letter}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 items-start gap-8 rounded-[2rem] bg-white p-7 sm:p-10 shadow-[0_18px_44px_rgba(6,32,53,0.08)] md:grid-cols-12 md:gap-10"
            >
              {/* Left: Title + crisp definition */}
              <div className="md:col-span-5">
                <h3 className="text-[1.65rem] sm:text-[1.95rem] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#062035]">
                  {activeItem.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.65] text-[#062035]/78">
                  {activeItem.summary}
                </p>
              </div>

              {/* Right: Practical note + clean sky-blue code block */}
              <div className="md:col-span-7">
                <p className="text-[13.5px] font-extrabold text-[#12669e]">
                  {activeItem.exampleLabel}
                </p>
                <p className="mt-1.5 text-[14px] leading-[1.6] text-[#062035]/68">
                  {activeItem.example}
                </p>

                <pre className="mt-4 overflow-x-auto rounded-2xl bg-[#ecf6fc] p-5 text-[12.5px] sm:text-[13px] leading-[1.65] font-mono text-[#0c3554]">
                  <code>{activeItem.snippet}</code>
                </pre>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Deep ocean transition blending cleanly into the next dark navy section */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 44"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-[28px] w-full sm:h-[36px]"
      >
        <path
          d="M0 18 C320 4, 680 34, 1080 14 C1260 6, 1360 20, 1440 12 V44 H0 Z"
          fill="#f2f8fc"
        />
      </svg>
    </section>
  );
}
