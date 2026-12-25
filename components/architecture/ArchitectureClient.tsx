"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import CargoShipHeroArt from "@/components/architecture/CargoShipHeroArt";
import CargoStackSection from "@/components/architecture/CargoStackSection";
import SolidPrinciplesSection from "@/components/architecture/SolidPrinciplesSection";
import WatertightHullSection from "@/components/architecture/WatertightHullSection";
import OwaspChecklistSection from "@/components/architecture/OwaspChecklistSection";
import LoadLineSection from "@/components/architecture/LoadLineSection";

function SoftCloud({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 62"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M36 52 H148 C164 52, 174 42, 172 30 C170 20, 160 14, 149 16 C144 6, 130 2, 118 8 C108 1, 92 2, 82 10 C68 6, 52 14, 48 26 C34 25, 22 33, 22 42 C22 48, 28 52, 36 52 Z"
        fill="#ffffff"
      />
    </svg>
  );
}

export default function ArchitectureClient() {
  const heroRef = useRef<HTMLElement>(null);
  const isHeroInView = useInView(heroRef, { amount: 0.1 });

  return (
    <main className="w-full overflow-x-clip bg-[#f4f8fc] text-[#062035]">
      {/* 1. Bright Ocean Daylight Hero — crisp sky, slow drifting clouds & cargo ship */}
      <section
        ref={heroRef}
        className="relative z-20 isolate w-full pt-24 pb-10 sm:pt-28 sm:pb-12 text-[#062035]"
      >
        {/* Clipped airy sky-blue ocean backdrop with seamless wavy bottom edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden bg-[#dcf0fc]"
        >
          {/* Soft upper sunlit wash */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "linear-gradient(180deg, #e7f6fe 0%, #dcf0fc 58%, #d2eaf9 100%)",
            }}
          />

          {/* Slow, calm drifting clouds (lightweight GPU transforms) */}
          <motion.div
            animate={isHeroInView ? { x: [0, 38, 0] } : { x: 0 }}
            transition={
              isHeroInView
                ? { duration: 28, repeat: Infinity, ease: "easeInOut" }
                : { duration: 0.2 }
            }
            className="pointer-events-none absolute left-[6%] top-[14%] w-[150px] sm:w-[190px] opacity-80 will-change-transform"
          >
            <SoftCloud className="h-auto w-full" />
          </motion.div>

          <motion.div
            animate={isHeroInView ? { x: [0, -32, 0] } : { x: 0 }}
            transition={
              isHeroInView
                ? { duration: 34, repeat: Infinity, ease: "easeInOut" }
                : { duration: 0.2 }
            }
            className="pointer-events-none absolute left-[44%] top-[8%] w-[130px] sm:w-[168px] opacity-75 will-change-transform"
          >
            <SoftCloud className="h-auto w-full" />
          </motion.div>

          <motion.div
            animate={isHeroInView ? { x: [0, 28, 0] } : { x: 0 }}
            transition={
              isHeroInView
                ? { duration: 38, repeat: Infinity, ease: "easeInOut" }
                : { duration: 0.2 }
            }
            className="pointer-events-none absolute right-[6%] top-[17%] w-[160px] sm:w-[210px] opacity-82 will-change-transform"
          >
            <SoftCloud className="h-auto w-full" />
          </motion.div>

          {/* Soft sky-blue sea horizon band spanning the full Hero width (calm & static) */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[126px] sm:h-[148px]">
            <svg
              viewBox="0 0 1440 96"
              preserveAspectRatio="none"
              className="block h-full w-full"
            >
              <path
                d="M0 14 C320 4, 680 22, 1060 12 C1260 6, 1360 14, 1440 10 V96 H0 Z"
                fill="#a3d5f2"
              />
              <path
                d="M0 32 C340 44, 700 22, 1040 34 C1260 42, 1360 28, 1440 32 V96 H0 Z"
                fill="#b4ddf6"
                fillOpacity="0.65"
              />
            </svg>
          </div>

          {/* Seamless curved wave transition blending Hero sea into CargoStackSection sky */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 52"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 bottom-[-1px] z-10 h-[32px] w-full sm:h-[44px]"
          >
            <path
              d="M0 24 C260 46, 560 4, 880 28 C1160 48, 1320 14, 1440 22 V52 H0 Z"
              fill="#c9e1f2"
            />
          </svg>
        </div>

        <div className="relative z-20 mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-4">
            {/* Left Copy Column */}
            <div className="lg:col-span-5 text-left">
              <h1 className="max-w-xl text-[2.25rem] sm:text-[2.85rem] lg:text-[3.3rem] font-extrabold leading-[1.04] tracking-[-0.035em] text-[#062035]">
                How I build and secure{" "}
                <span className="relative inline-block text-[#12669e]">
                  my backends.
                  <svg
                    viewBox="0 0 240 16"
                    fill="none"
                    aria-hidden="true"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute -bottom-2 left-0 h-[12px] w-full"
                  >
                    <motion.path
                      d="M4 11 Q120 1, 236 10"
                      stroke="#5ba9d8"
                      strokeWidth="4.5"
                      strokeLinecap="round"
                      initial={{ pathLength: 0, opacity: 0 }}
                      animate={{ pathLength: 1, opacity: 1 }}
                      transition={{ duration: 0.75, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </svg>
                </span>
              </h1>

              <p className="mt-4 max-w-md text-[14.5px] sm:text-[15.5px] leading-[1.65] text-[#3a5c76]">
                The tools, structure, and habits behind every system I ship,
                from API to database.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#stack"
                  className="inline-flex items-center gap-2 rounded-full bg-[#062035] px-5.5 py-2.5 text-[13.5px] font-bold text-white shadow-[0_10px_24px_rgba(6,32,53,0.16)] transition-colors hover:bg-[#0e476e]"
                >
                  <span>Explore the cargo</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#principles"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5.5 py-2.5 text-[13.5px] font-bold text-[#062035] shadow-[0_6px_18px_rgba(6,32,53,0.07)] transition-colors hover:bg-[#f0f7fc]"
                >
                  <span>Engineering Principles</span>
                </a>
              </div>
            </div>

            {/* Right Sleek Level Cargo Ship — grounded cleanly on the ocean surface */}
            <div className="lg:col-span-7">
              <CargoShipHeroArt />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive "What's in the cargo." Tech Stack + Synced Pill Filter Bar */}
      <CargoStackSection />

      {/* 3. Interactive "SOLID principles, one per box." */}
      <SolidPrinciplesSection />

      {/* 3. Option C Minimal Dry-Dock Cutaway — Watertight Compartments */}
      <WatertightHullSection />

      {/* 4. Interactive OWASP Top 10 Checklist synced to Spring Boot Layers */}
      <OwaspChecklistSection />

      {/* 5. Plimsoll Load Line Standards (flows straight into persistent FooterSection) */}
      <LoadLineSection />
    </main>
  );
}
