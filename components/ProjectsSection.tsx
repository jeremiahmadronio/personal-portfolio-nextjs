"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion, type PanInfo, useInView } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { ProjectMockup, type ProjectId } from "@/components/ProjectMockups";
import ProjectsJellyfishCanvas from "@/components/ProjectsJellyfishCanvas";

interface ProjectItem {
  id: ProjectId;
  tab: string;
  title: string;
  description: string;
  tags: string[];
}

const PROJECTS: ProjectItem[] = [
  {
    id: "authgate",
    tab: "AuthGate",
    title: "Zero-Trust Auth Service",
    description:
      "Centralized authentication and RBAC microservice with JWT rotation, refresh-token revocation, and full security audit trails.",
    tags: ["Java", "Spring Security", "JWT", "PostgreSQL"],
  },
  {
    id: "payflow",
    tab: "PayFlow",
    title: "Idempotent Ledger API",
    description:
      "Fault-tolerant transaction backend engineered to prevent double-charges with transactional locks and reliable webhook delivery.",
    tags: ["Spring Boot", "REST API", "PostgreSQL", "Docker"],
  },
  {
    id: "clinicops",
    tab: "ClinicOps",
    title: "Clinic Booking Platform",
    description:
      "End-to-end scheduling system pairing role-based doctor and patient portals with a clean, validated Spring Boot API.",
    tags: ["Next.js", "Spring Boot", "RBAC", "MySQL"],
  },
  {
    id: "pulseapi",
    tab: "PulseAPI",
    title: "API Threat & Rate Guard",
    description:
      "Application-layer defense gateway enforcing token-bucket rate limits, payload sanitization, and real-time OWASP anomaly alerts.",
    tags: ["AppSec", "OWASP", "Spring Filter", "Redis"],
  },
  {
    id: "orderhub",
    tab: "OrderHub",
    title: "Order & Inventory Engine",
    description:
      "Real-time inventory and POS platform featuring live stock KPIs, low-stock alerts, and high-concurrency order pipelines.",
    tags: ["Java", "Spring Boot", "TypeScript", "Docker"],
  },
];

function ScuttlingCrab({
  isMoving,
  active,
}: {
  isMoving: boolean;
  active: boolean;
}) {
  return (
    <motion.div
      animate={
        !active
          ? { y: 0, rotate: 0 }
          : isMoving
            ? { y: [0, -2.5, 0, -2, 0], rotate: [-5, 5, -5, 4, 0] }
            : { y: [0, -1, 0], rotate: [0, 1.5, -1.5, 0] }
      }
      transition={
        active
          ? {
              duration: isMoving ? 0.45 : 2.6,
              repeat: isMoving ? 1 : Infinity,
              ease: "easeInOut",
            }
          : { duration: 0.2 }
      }
      className="flex items-center justify-center"
    >
      <svg
        width="38"
        height="26"
        viewBox="0 0 64 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Scuttling Left Jointed Walking Legs + Back Swimming Paddle */}
        <motion.g
          animate={active ? { rotate: [-6, 8, -6] } : { rotate: 0 }}
          transition={
            active
              ? {
                  duration: isMoving ? 0.22 : 1.05,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
              : { duration: 0.2 }
          }
          style={{ transformOrigin: "19px 27px" }}
        >
          {/* Front walking leg */}
          <path
            d="M18 23.5L10 20.5L5.5 24L3.5 29"
            stroke="#0e476e"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Mid walking leg */}
          <path
            d="M17.5 27L9.5 27.5L5.5 32.5L4.5 37"
            stroke="#0e476e"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Rear walking leg */}
          <path
            d="M19.5 30.5L13 33.5L10.5 39"
            stroke="#0a3a5c"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Blue-swimmer paddle leg */}
          <path
            d="M22.5 32.5L18 37.5"
            stroke="#1b6fa8"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <ellipse
            cx="15.8"
            cy="39.5"
            rx="3.4"
            ry="1.8"
            transform="rotate(-32 15.8 39.5)"
            fill="#38bdf8"
          />
        </motion.g>

        {/* Scuttling Right Jointed Walking Legs + Back Swimming Paddle */}
        <motion.g
          animate={active ? { rotate: [6, -8, 6] } : { rotate: 0 }}
          transition={
            active
              ? {
                  duration: isMoving ? 0.22 : 1.05,
                  delay: 0.12,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
              : { duration: 0.2 }
          }
          style={{ transformOrigin: "45px 27px" }}
        >
          <path
            d="M46 23.5L54 20.5L58.5 24L60.5 29"
            stroke="#0e476e"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M46.5 27L54.5 27.5L58.5 32.5L59.5 37"
            stroke="#0e476e"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M44.5 30.5L51 33.5L53.5 39"
            stroke="#0a3a5c"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M41.5 32.5L46 37.5"
            stroke="#1b6fa8"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <ellipse
            cx="48.2"
            cy="39.5"
            rx="3.4"
            ry="1.8"
            transform="rotate(32 48.2 39.5)"
            fill="#38bdf8"
          />
        </motion.g>

        {/* Detailed Jointed Left Cheliped (Snapping Claw) */}
        <motion.g
          animate={active ? { rotate: [-11, 8, -11] } : { rotate: 0 }}
          transition={
            active
              ? {
                  duration: 1.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
              : { duration: 0.2 }
          }
          style={{ transformOrigin: "20px 20px" }}
        >
          {/* Upper arm segment */}
          <path
            d="M21 21L13.5 16.5L11.5 12.5"
            stroke="#15659e"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Outer fixed pincer */}
          <path
            d="M12.5 13.5C7 12.5 5 6.8 8.8 3.2C10.2 6.2 12 7.5 14.5 8.2C13.5 10.5 13.2 12 12.5 13.5Z"
            fill="url(#crabClaw)"
          />
          {/* Inner movable pincer */}
          <path
            d="M14.5 12.5C13.2 9.2 13.8 5.2 16.6 3.8C18.5 6.8 17.8 11 14.5 12.5Z"
            fill="#0e476e"
          />
          {/* Glossy claw highlight */}
          <path
            d="M8.5 8.5C8.5 6.8 9.2 5.4 10.2 4.6"
            stroke="#bae6fd"
            strokeOpacity="0.7"
            strokeWidth="0.9"
            strokeLinecap="round"
          />
        </motion.g>

        {/* Detailed Jointed Right Cheliped (Snapping Claw) */}
        <motion.g
          animate={active ? { rotate: [11, -8, 11] } : { rotate: 0 }}
          transition={
            active
              ? {
                  duration: 1.5,
                  delay: 0.35,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
              : { duration: 0.2 }
          }
          style={{ transformOrigin: "44px 20px" }}
        >
          <path
            d="M43 21L50.5 16.5L52.5 12.5"
            stroke="#15659e"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M51.5 13.5C57 12.5 59 6.8 55.2 3.2C53.8 6.2 52 7.5 49.5 8.2C50.5 10.5 50.8 12 51.5 13.5Z"
            fill="url(#crabClaw)"
          />
          <path
            d="M49.5 12.5C50.8 9.2 50.2 5.2 47.4 3.8C45.5 6.8 46.2 11 49.5 12.5Z"
            fill="#0e476e"
          />
          <path
            d="M55.5 8.5C55.5 6.8 54.8 5.4 53.8 4.6"
            stroke="#bae6fd"
            strokeOpacity="0.7"
            strokeWidth="0.9"
            strokeLinecap="round"
          />
        </motion.g>

        {/* Delicate Antennae */}
        <path
          d="M29 17.5C28 14.5 26.5 13.2 25 12.5M35 17.5C36 14.5 37.5 13.2 39 12.5"
          stroke="#1e62a0"
          strokeWidth="1"
          strokeLinecap="round"
        />

        {/* Perched Eye Stalks + Glossy Eyes */}
        <path
          d="M26.5 19L25 13.8M37.5 19L39 13.8"
          stroke="#062035"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <circle cx="24.6" cy="13" r="2.8" fill="#ffffff" />
        <circle cx="24.9" cy="13" r="1.85" fill="#062035" />
        <circle cx="25.5" cy="12.2" r="0.7" fill="#ffffff" />

        <circle cx="39.4" cy="13" r="2.8" fill="#ffffff" />
        <circle cx="39.1" cy="13" r="1.85" fill="#062035" />
        <circle cx="39.7" cy="12.2" r="0.7" fill="#ffffff" />

        {/* Sculpted Serrated Blue Swimmer Crab Carapace (with lateral points) */}
        <path
          d="M15.5 25.5L19 20.5C22.5 17.2 27 16.5 32 16.5C37 16.5 41.5 17.2 45 20.5L48.5 25.5L45 31C41.5 34.5 37 35.8 32 35.8C27 35.8 22.5 34.5 19 31L15.5 25.5Z"
          fill="url(#crabShell)"
        />

        {/* Carapace anatomical ridge markings & mottled spots */}
        <path
          d="M24 23.5C26.8 21.8 37.2 21.8 40 23.5"
          stroke="#e0f2fe"
          strokeOpacity="0.65"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <path
          d="M27.5 28.5C29.5 27.2 34.5 27.2 36.5 28.5"
          stroke="#062035"
          strokeOpacity="0.28"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        <circle cx="23.5" cy="27" r="1.3" fill="#bae6fd" fillOpacity="0.45" />
        <circle cx="40.5" cy="27" r="1.3" fill="#bae6fd" fillOpacity="0.45" />
        <circle cx="32" cy="24.5" r="1.5" fill="#ffffff" fillOpacity="0.35" />

        <defs>
          <linearGradient
            id="crabShell"
            x1="32"
            y1="16"
            x2="32"
            y2="36"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#5cc8fa" />
            <stop offset="0.45" stopColor="#1b6fa8" />
            <stop offset="1" stopColor="#062035" />
          </linearGradient>
          <linearGradient
            id="crabClaw"
            x1="12"
            y1="3"
            x2="12"
            y2="14"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#38bdf8" />
            <stop offset="1" stopColor="#0e476e" />
          </linearGradient>
        </defs>
      </svg>
    </motion.div>
  );
}

// Shortest circular signed offset in [-2, -1, 0, 1, 2]
function getCircularOffset(index: number, activeIndex: number, total: number) {
  let diff = index - activeIndex;
  const half = Math.floor(total / 2);
  if (diff > half) diff -= total;
  if (diff < -half) diff += total;
  return diff;
}

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.15 });
  const [[activeIdx, direction], setSlide] = useState<[number, number]>([0, 1]);
  const total = PROJECTS.length;
  const current = PROJECTS[activeIdx];

  const goTo = (nextIndex: number) => {
    if (nextIndex === activeIdx) return;
    const offset = getCircularOffset(nextIndex, activeIdx, total);
    setSlide([nextIndex, offset >= 0 ? 1 : -1]);
  };

  const goPrev = () => setSlide([(activeIdx - 1 + total) % total, -1]);
  const goNext = () => setSlide([(activeIdx + 1) % total, 1]);

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    if (info.offset.x < -55 || info.velocity.x < -300) {
      goNext();
    } else if (info.offset.x > 55 || info.velocity.x > 300) {
      goPrev();
    }
  };

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative scroll-mt-20 w-full bg-gradient-to-b from-[#b7dff7] via-[#9fd3f3] to-[#b2ddf6] pt-16 pb-14 sm:pt-20 sm:pb-16 overflow-hidden"
    >
      {/* Translucent pulsing jellyfish drifting calmly in the background margins */}
      <ProjectsJellyfishCanvas />

      {/* Top rolling ocean wave edge transitioning from white Services section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 z-0 overflow-hidden leading-none"
      >
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          className="block h-10 sm:h-14 w-full"
        >
          <path
            d="M0 0 H1440 V28 C1260 64, 1060 8, 860 36 C660 64, 460 12, 240 42 C120 56, 50 44, 0 32 Z"
            fill="#ffffff"
          />
          <path
            d="M0 32 C160 58, 360 18, 600 42 C840 66, 1080 18, 1320 44 C1380 50, 1415 48, 1440 42 V54 C1240 68, 1020 34, 780 56 C540 74, 280 34, 0 52 Z"
            fill="#88c4ec"
            opacity="0.78"
          />
        </svg>
      </div>

      {/* Bottom rolling ocean wave edge transitioning back to white */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 overflow-hidden leading-none"
      >
        <svg
          viewBox="0 0 1440 64"
          preserveAspectRatio="none"
          className="block h-10 sm:h-12 w-full"
        >
          <path
            d="M0 24 C220 56, 440 4, 720 30 C1000 56, 1240 12, 1440 34 V64 H0 Z"
            fill="#ffffff"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-[1140px] px-5 sm:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-xl text-center"
        >
          <h2 className="text-[1.75rem] sm:text-[2.25rem] lg:text-[2.6rem] font-extrabold tracking-[-0.03em] text-[#062035]">
            My latest work
          </h2>
          <p className="mt-1.5 text-[13.5px] sm:text-[15px] leading-[1.55] text-[#062035]/65 text-balance">
            Backend services, REST APIs, and security-first platforms built end
            to end.
          </p>
        </motion.div>

        {/* True 3D Coverflow Stage */}
        <div
          className="relative mt-6 sm:mt-7 flex items-center justify-center h-[290px] sm:h-[330px] lg:h-[348px]"
          style={{ perspective: "1300px" }}
        >
          {PROJECTS.map((project, idx) => {
            const offset = getCircularOffset(idx, activeIdx, total);
            const isCenter = offset === 0;
            const isAdjacent = Math.abs(offset) === 1;
            const isVisible = Math.abs(offset) <= 1;

            const xPos =
              offset === 0
                ? 0
                : offset === -1
                  ? -340
                  : offset === 1
                    ? 340
                    : offset * 480;
            const yPos = isCenter ? 0 : isAdjacent ? 12 : 28;
            const scale = isCenter ? 1 : isAdjacent ? 0.78 : 0.62;
            const rotateY = offset === 0 ? 0 : offset < 0 ? 22 : -22;
            const rotateZ = offset === 0 ? 0 : offset < 0 ? -2.5 : 2.5;
            const opacity = isCenter ? 1 : isAdjacent ? 0.72 : 0;
            const zIndex = isCenter ? 30 : isAdjacent ? 20 : 10;

            return (
              <motion.div
                key={project.id}
                onClick={() => {
                  if (!isCenter && isVisible) goTo(idx);
                }}
                drag={isCenter ? "x" : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.22}
                onDragEnd={isCenter ? handleDragEnd : undefined}
                animate={{
                  x: xPos,
                  y: yPos,
                  scale,
                  rotateY,
                  rotateZ,
                  opacity,
                }}
                whileHover={
                  isCenter
                    ? { y: -4 }
                    : isAdjacent
                      ? { scale: 0.82, opacity: 0.92 }
                      : undefined
                }
                transition={{
                  duration: 0.52,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{
                  zIndex,
                  transformStyle: "preserve-3d",
                  pointerEvents: isVisible ? "auto" : "none",
                }}
                className={`absolute w-[92%] max-w-[615px] h-[275px] sm:h-[315px] lg:h-[330px] rounded-[22px] sm:rounded-[26px] overflow-hidden will-change-transform [backface-visibility:hidden] shadow-[0_20px_50px_rgba(6,32,53,0.13)] ring-1 ring-[#062035]/10 ${
                  isCenter
                    ? "cursor-grab active:cursor-grabbing"
                    : "cursor-pointer"
                }`}
              >
                <div className="relative h-full w-full overflow-hidden">
                  <ProjectMockup id={project.id} />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Interactive Tab Strip with Scuttling Crab Indicator */}
        <div className="mx-auto mt-6 sm:mt-7 max-w-lg">
          <div className="relative flex flex-wrap items-center justify-center sm:justify-between border-b border-[#062035]/12 pb-4 gap-x-4 gap-y-2 overflow-visible">
            {PROJECTS.map((project, idx) => {
              const isActive = idx === activeIdx;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => goTo(idx)}
                  className={`relative px-2 py-0.5 text-[13px] sm:text-[14px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    isActive
                      ? "text-[#062035] font-bold"
                      : "text-[#062035]/50 hover:text-[#062035]/85"
                  }`}
                >
                  {project.tab}
                  {isActive && (
                    <motion.span
                      layoutId="work-tab-crab"
                      transition={{
                        type: "spring",
                        stiffness: 260,
                        damping: 24,
                      }}
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-[24px] left-1/2 -translate-x-1/2 flex items-center justify-center"
                    >
                      <ScuttlingCrab isMoving={false} active={isInView} />
                    </motion.span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Details + Clean Minimal Prev / Next Buttons */}
        <div className="mx-auto mt-7 flex max-w-2xl items-center justify-between gap-4 sm:gap-6">
          <motion.button
            type="button"
            onClick={goPrev}
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.94 }}
            aria-label="Previous project"
            className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full border border-white bg-white/90 text-[#062035] shadow-sm transition-colors hover:bg-white cursor-pointer"
          >
            <ChevronLeft className="h-4 w-4" />
          </motion.button>

          <div className="min-h-[96px] flex-1 text-center">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              >
                <h3 className="text-[1.2rem] sm:text-[1.4rem] font-extrabold tracking-[-0.025em] text-[#062035]">
                  {current.title}
                </h3>
                <p className="mx-auto mt-1.5 max-w-lg text-[13.5px] sm:text-[14.5px] font-medium leading-[1.6] text-[#062035]/75 text-balance">
                  {current.description}
                </p>
                <div className="mt-3 flex flex-wrap items-center justify-center gap-1.5">
                  {current.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-[#062035]/10 bg-white/95 px-3 py-0.5 text-[11px] font-semibold text-[#0e476e] shadow-xs"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <motion.button
            type="button"
            onClick={goNext}
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.94 }}
            aria-label="Next project"
            className="flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full border border-white bg-white/90 text-[#062035] shadow-sm transition-colors hover:bg-white cursor-pointer"
          >
            <ChevronRight className="h-4 w-4" />
          </motion.button>
        </div>

        {/* Bottom CTA Pills */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.97 }}
            className="group inline-flex items-center gap-2 rounded-full bg-[#062035] px-6 py-2.5 text-[13px] sm:text-[13.5px] font-bold text-white shadow-[0_8px_20px_rgba(6,32,53,0.16)] transition-colors hover:bg-[#0e476e]"
          >
            <span>Explore my work</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </motion.a>

          <motion.a
            href="#contact"
            whileHover={{ scale: 1.03, y: -1 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center justify-center rounded-full bg-white px-6 py-2.5 text-[13px] sm:text-[13.5px] font-bold text-[#062035] shadow-sm transition-colors hover:bg-white/80"
          >
            Start your project
          </motion.a>
        </div>
      </div>
    </section>
  );
}
