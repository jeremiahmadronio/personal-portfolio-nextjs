"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useInView, useScroll } from "framer-motion";
import {
  ArrowRight,
  Database,
  Layers,
  Lock,
  Server,
} from "lucide-react";
import CargoShipHeroArt from "@/components/architecture/CargoShipHeroArt";
import HeroRainCanvas from "@/components/architecture/HeroRainCanvas";
import CargoStackSection from "@/components/architecture/CargoStackSection";
import WatertightHullSection from "@/components/architecture/WatertightHullSection";
import OwaspChecklistSection from "@/components/architecture/OwaspChecklistSection";

const PRINCIPLES = [
  {
    icon: Lock,
    title: "Security is architecture, not a patch",
    body: "Authentication, authorization, input validation, and least-privilege database access are designed on day one — never bolted on before launch.",
  },
  {
    icon: Layers,
    title: "Simple boundaries beat over-engineering",
    body: "Start with a clean modular monolith and crisp domain boundaries before splitting into microservices. Every abstraction has to earn its keep.",
  },
  {
    icon: Database,
    title: "Data integrity first",
    body: "Constraints, transactions, foreign keys, and idempotency keys belong in the database and service layer so bad state is impossible to persist.",
  },
  {
    icon: Server,
    title: "Observable in production",
    body: "Structured JSON logs, correlation IDs, health probes, and clear error contracts make debugging production incidents fast and calm.",
  },
];

export default function ArchitectureClient() {
  const heroRef = useRef<HTMLElement>(null);
  const isHeroInView = useInView(heroRef, { amount: 0.1 });
  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  return (
    <main className="w-full overflow-x-clip bg-[#f4f8fc] text-[#062035]">
      {/* 1. Compact Deep Ocean Hero — backdrop clips rain/waves; ship anchor hangs into Cargo Stack */}
      <section
        ref={heroRef}
        className="relative z-20 isolate w-full pt-24 pb-10 sm:pt-28 sm:pb-12 text-white"
      >
        {/* Clipped rounded navy ocean backdrop */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-b-[2.25rem] sm:rounded-b-[2.75rem] bg-[#062035]"
        >
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 72% 48% at 68% 8%, rgba(56, 189, 248, 0.18) 0%, rgba(14, 116, 174, 0.08) 44%, rgba(6, 32, 53, 0) 76%)",
            }}
          />
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage:
                "radial-gradient(rgba(255, 255, 255, 0.9) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />

          <HeroRainCanvas />

          {/* Continuous subtle sea floor horizon band spanning the full Hero width */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-16 sm:h-20 bg-gradient-to-t from-[#04182b] via-[#072640]/85 to-transparent">
            <motion.svg
              viewBox="0 0 1440 48"
              preserveAspectRatio="none"
              animate={isHeroInView ? { x: [-20, 20, -20] } : { x: 0 }}
              transition={
                isHeroInView
                  ? { duration: 10, repeat: Infinity, ease: "easeInOut" }
                  : { duration: 0.2 }
              }
              className="block h-full w-[108%] -ml-[4%]"
            >
              <path
                d="M0 18 C240 4, 480 34, 720 18 C960 2, 1200 32, 1440 16 V48 H0 Z"
                fill="#0a3354"
                fillOpacity="0.45"
              />
            </motion.svg>

            {/* 3 subtle, lightweight ocean fish gliding calmly below the ship waterline */}
            {isHeroInView && (
              <>
                <motion.svg
                  viewBox="0 0 48 22"
                  fill="none"
                  aria-hidden="true"
                  initial={{ x: "-8vw", y: 0 }}
                  animate={{ x: "108vw", y: [0, -3, 1, -2, 0] }}
                  transition={{
                    x: { duration: 22, repeat: Infinity, ease: "linear" },
                    y: { duration: 4.2, repeat: Infinity, ease: "easeInOut" },
                  }}
                  className="pointer-events-none absolute bottom-4 left-0 h-3.5 sm:h-4 w-auto opacity-55"
                >
                  <path d="M12 11 L2 4 L6 11 L2 18 Z" fill="#1e6fa3" />
                  <path d="M11 11 C19 3, 36 3, 46 11 C36 19, 19 19, 11 11 Z" fill="#4aa7de" />
                  <path d="M13 11 C21 15, 35 16, 44 11 C35 19, 20 18, 13 11 Z" fill="#bae6fd" opacity="0.65" />
                  <circle cx="38" cy="9.5" r="1.3" fill="#041524" />
                </motion.svg>

                <motion.svg
                  viewBox="0 0 48 22"
                  fill="none"
                  aria-hidden="true"
                  initial={{ x: "22vw", y: 0 }}
                  animate={{ x: "108vw", y: [0, 2.5, -1.5, 0] }}
                  transition={{
                    x: { duration: 28, delay: 1.5, repeat: Infinity, ease: "linear" },
                    y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
                  }}
                  className="pointer-events-none absolute bottom-8 left-0 h-2.5 sm:h-3 w-auto opacity-45"
                >
                  <path d="M12 11 L2 4 L6 11 L2 18 Z" fill="#175c8a" />
                  <path d="M11 11 C19 3, 36 3, 46 11 C36 19, 19 19, 11 11 Z" fill="#3b96cc" />
                  <circle cx="38" cy="9.5" r="1.2" fill="#041524" />
                </motion.svg>

                <motion.svg
                  viewBox="0 0 48 22"
                  fill="none"
                  aria-hidden="true"
                  initial={{ x: "108vw", y: 0 }}
                  animate={{ x: "-10vw", y: [0, -2.5, 2, 0] }}
                  transition={{
                    x: { duration: 25, delay: 4, repeat: Infinity, ease: "linear" },
                    y: { duration: 4.6, repeat: Infinity, ease: "easeInOut" },
                  }}
                  className="pointer-events-none absolute bottom-6 left-0 h-3 sm:h-3.5 w-auto -scale-x-100 opacity-50"
                >
                  <path d="M12 11 L2 4 L6 11 L2 18 Z" fill="#1e6fa3" />
                  <path d="M11 11 C19 3, 36 3, 46 11 C36 19, 19 19, 11 11 Z" fill="#5eb8eb" />
                  <path d="M13 11 C21 15, 35 16, 44 11 C35 19, 20 18, 13 11 Z" fill="#e0f2fe" opacity="0.6" />
                  <circle cx="38" cy="9.5" r="1.3" fill="#041524" />
                </motion.svg>
              </>
            )}
          </div>
        </div>

        <div className="relative z-20 mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-4">
            {/* Left Copy Column */}
            <div className="lg:col-span-5 text-left">
              <span className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#89c2e6]">
                Tech Stack &amp; Architecture
              </span>

              <h1 className="mt-4 max-w-xl text-[2.15rem] sm:text-[2.75rem] lg:text-[3.15rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-white">
                How I design, secure, and ship{" "}
                <span className="text-[#89c2e6]">production backends.</span>
              </h1>

              <p className="mt-4 max-w-md text-[14px] sm:text-[15.5px] leading-[1.65] text-white/75">
                From Java &amp; Spring Boot service boundaries to OWASP-hardened
                authentication, relational schema tuning, and containerized
                deployments — here is the exact stack behind every system I
                build.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#stack"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[13.5px] font-bold text-[#062035] transition-colors hover:bg-[#e5ebf1]"
                >
                  <span>Explore the cargo</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#principles"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-5 py-2.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-white/10"
                >
                  <span>Engineering Principles</span>
                </a>
              </div>
            </div>

            {/* Right Sleek Level Cargo Ship — anchor reaches into #stack, lifts & sails on scroll */}
            <div className="lg:col-span-7">
              <CargoShipHeroArt scrollProgress={heroScrollProgress} />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive "What's in the cargo." Tech Stack + Synced Pill Filter Bar */}
      <CargoStackSection />

      {/* 3. Option C Minimal Dry-Dock Cutaway — Watertight Compartments */}
      <WatertightHullSection />

      {/* 4. Interactive OWASP Top 10 Checklist synced to Spring Boot Layers */}
      <OwaspChecklistSection />

      {/* 5. Engineering Principles + CTA */}
      <section
        id="principles"
        className="scroll-mt-24 w-full bg-[#062035] py-16 sm:py-22 text-white"
      >
        <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#89c2e6]">
                Engineering Principles
              </p>
              <h2 className="mt-2 text-[1.85rem] sm:text-[2.45rem] font-extrabold leading-[1.12] tracking-[-0.03em] text-white">
                Built for the engineers who maintain it next.
              </h2>
            </div>

            <Link
              href="/contact"
              className="group inline-flex items-center gap-2.5 self-start rounded-full bg-[#89c2e6] px-6 py-3 text-[14px] font-extrabold text-[#062035] transition-colors hover:bg-[#9fd1f0]"
            >
              <span>Discuss your architecture</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {PRINCIPLES.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
                >
                  <Icon className="h-5 w-5 text-[#89c2e6]" />
                  <h3 className="mt-3.5 text-[17px] font-bold tracking-[-0.015em] text-white">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.65] text-white/70">
                    {p.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
