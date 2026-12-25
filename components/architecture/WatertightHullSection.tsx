"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Braces,
  Cog,
  Database,
  FileCode2,
  GitBranch,
  Route,
} from "lucide-react";

type CompartmentId = "controller" | "dto" | "service" | "repository" | "model";

interface Compartment {
  id: CompartmentId;
  code: string;
  label: string;
  shortDesc: string;
  whyItMatters: string;
  waterLevel: string;
}

const COMPARTMENTS: Compartment[] = [
  {
    id: "controller",
    code: "L01",
    label: "Controller",
    shortDesc: "Receives user requests and sends back the right response.",
    whyItMatters:
      "Keeps HTTP routing and input validation separate from business logic, so endpoints stay easy to read and change.",
    waterLevel: "58%",
  },
  {
    id: "dto",
    code: "L02",
    label: "DTO",
    shortDesc:
      "Controls what data goes in and out to keep internal records private.",
    whyItMatters:
      "Prevents exposing password hashes, internal IDs, or unused database fields directly to the client.",
    waterLevel: "60%",
  },
  {
    id: "service",
    code: "L03",
    label: "Service",
    shortDesc: "Holds the main rules and decides how each action should work.",
    whyItMatters:
      "Centralizes transactions and role checks in one testable place, regardless of which endpoint calls it.",
    waterLevel: "58%",
  },
  {
    id: "repository",
    code: "L04",
    label: "Repository",
    shortDesc: "Reads and saves data to and from the database safely.",
    whyItMatters:
      "Uses parameterized queries and clear data contracts so database changes stay isolated to one layer.",
    waterLevel: "60%",
  },
  {
    id: "model",
    code: "L05",
    label: "Model",
    shortDesc:
      "Represents the structure of your data as stored in the database.",
    whyItMatters:
      "Enforces clean table relationships and constraints so records stay consistent across the entire system.",
    waterLevel: "56%",
  },
];

function CompartmentGlyph({
  id,
  active,
}: {
  id: CompartmentId;
  active: boolean;
}) {
  const color = active ? "#12669e" : "#062035";
  switch (id) {
    case "controller":
      return (
        <div
          className={`relative flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full border border-dashed ${active ? "border-[#12669e]/70" : "border-[#062035]/40"
            }`}
        >
          <div
            className={`flex h-10 w-10 sm:h-12 sm:w-12 items-center justify-center rounded-full border ${active
                ? "border-[#12669e] bg-[#e6f5fd]"
                : "border-[#062035]/65 bg-white"
              }`}
          >
            <Route className="h-5 w-5" style={{ color }} />
          </div>
        </div>
      );
    case "dto":
      return (
        <div className="relative flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center">
          <Braces
            className="h-11 w-11 sm:h-12 sm:w-12 stroke-[1.9]"
            style={{ color }}
          />
        </div>
      );
    case "service":
      return (
        <div className="relative flex items-center justify-center">
          <Cog
            className="h-10 w-10 sm:h-11 sm:w-11 stroke-[1.6]"
            style={{ color }}
          />
          <Cog
            className="h-6 w-6 -ml-2 -mt-5 opacity-75 stroke-[1.6]"
            style={{ color }}
          />
        </div>
      );
    case "repository":
      return (
        <div className="relative flex items-center gap-1.5">
          <FileCode2
            className="h-8 w-8 sm:h-9 sm:w-9 stroke-[1.6]"
            style={{ color }}
          />
          <GitBranch
            className="h-5 w-5 opacity-80 stroke-[1.6]"
            style={{ color }}
          />
        </div>
      );
    case "model":
      return (
        <div className="relative flex items-center gap-1.5">
          <Database
            className="h-8 w-8 sm:h-9 sm:w-9 stroke-[1.6]"
            style={{ color }}
          />
          <span
            className={`h-[1px] w-3 border-t border-dashed ${active ? "border-[#12669e]" : "border-[#062035]/55"
              }`}
          />
          <Database
            className="h-8 w-8 sm:h-9 sm:w-9 stroke-[1.6]"
            style={{ color }}
          />
        </div>
      );
  }
}

export default function WatertightHullSection() {
  const [floodedId, setFloodedId] = useState<CompartmentId>("dto");
  const activeComp =
    COMPARTMENTS.find((c) => c.id === floodedId) ?? COMPARTMENTS[1];

  return (
    <section
      id="principles"
      className="relative w-full overflow-hidden bg-[#f2f8fc] pt-6 pb-16 sm:pt-8 sm:pb-20 text-[#062035]"
    >
      {/* Crisp subtle 52px blueprint grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(14,71,110,0.048) 1px, transparent 1px), linear-gradient(to bottom, rgba(14,71,110,0.048) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1160px] px-6 sm:px-10">
        {/* Top Editorial Header Row with one-time scroll reveal */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12"
        >
          <div className="lg:col-span-7">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#12669e]">
              Layered Architecture (N-Tier)
            </p>
            <h2 className="mt-3 text-[2.2rem] sm:text-[2.9rem] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#062035]">
              One breach should
              <br />
              <span className="text-[#12669e]">never sink the ship.</span>
            </h2>
          </div>

          <p className="max-w-sm text-[14.5px] sm:text-[15px] leading-[1.62] text-[#062035]/70 lg:col-span-5 lg:justify-self-end">
            Each project is split into clear layers, from handling HTTP requests
            down to database queries, keeping code easy to read, test, and scale.
          </p>
        </motion.div>

        {/* Light Blueprint Cutaway Ship + Client Pier */}
        <div className="mt-6 flex flex-col items-stretch lg:flex-row lg:items-end">
          {/* LEFT: Client Pier Box + Linked Steel REST API Chain (Desktop) */}
          <div className="relative hidden shrink-0 items-end lg:flex">
            <div
              className="relative flex h-[138px] w-[108px] flex-col items-center justify-center border-[1.8px] border-[#062035] bg-white px-2 text-center shadow-[0_8px_20px_rgba(6,32,53,0.05)]"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(-45deg, rgba(14,71,110,0.045) 0px, rgba(14,71,110,0.045) 1.5px, transparent 1.5px, transparent 12px)",
              }}
            >
              {/* Overhanging concrete pier cap */}
              <div
                aria-hidden="true"
                className="absolute -top-[12px] -left-[2px] -right-[10px] h-[12px] border-[1.6px] border-[#062035] bg-white"
              />
              {/* Mooring bollard spool on top of pier cap */}
              <svg
                viewBox="0 0 36 30"
                fill="none"
                aria-hidden="true"
                className="absolute -top-[42px] right-[12px] h-[30px] w-[36px]"
              >
                {/* Wide rounded base */}
                <rect x="4" y="25" width="28" height="4" rx="1.5" fill="#ffffff" stroke="#062035" strokeWidth="1.5" />
                {/* Spool column */}
                <rect x="10" y="8" width="16" height="17" fill="#ffffff" stroke="#062035" strokeWidth="1.5" />
                <line x1="10" y1="13" x2="26" y2="13" stroke="#062035" strokeWidth="1" opacity="0.45" />
                <line x1="10" y1="17.5" x2="26" y2="17.5" stroke="#062035" strokeWidth="1" opacity="0.45" />
                <line x1="10" y1="21.5" x2="26" y2="21.5" stroke="#062035" strokeWidth="1" opacity="0.45" />
                {/* Wide rounded top cap */}
                <rect x="6" y="3" width="24" height="5.5" rx="2" fill="#e6f2fa" stroke="#062035" strokeWidth="1.5" />
              </svg>

              {/* Tiny double wave ripple on right wall of pier */}
              <svg
                viewBox="0 0 18 16"
                fill="none"
                aria-hidden="true"
                className="absolute -right-[19px] top-[52px] h-[14px] w-[16px]"
              >
                <path d="M1 5 Q5 2, 9 5 T17 5" stroke="#5ca7d6" strokeWidth="1.4" strokeLinecap="round" />
                <path d="M1 11 Q5 8, 9 11 T17 11" stroke="#5ca7d6" strokeWidth="1.4" strokeLinecap="round" />
              </svg>

              <span className="text-[13px] font-extrabold tracking-[0.06em] text-[#062035]">
                CLIENT
              </span>
              <span aria-hidden="true" className="my-1.5 h-[1.5px] w-12 bg-[#5aa7d6]" />
              <span className="text-[8.5px] font-bold uppercase tracking-[0.08em] text-[#062035]/65">
                React · Browser
              </span>
            </div>

            {/* REST API badge + real curved linked chain reaching right into bow hawsepipe */}
            <div className="relative h-[190px] w-[124px] shrink-0">
              <span className="absolute left-1/2 top-[2px] z-10 inline-flex -translate-x-1/2 items-center gap-1 rounded-md border border-[#062035]/80 bg-white px-2.5 py-1 text-[10px] font-extrabold tracking-[0.04em] text-[#062035] shadow-sm whitespace-nowrap">
                <span>⇄</span>
                <span>REST API</span>
              </span>
              <svg
                viewBox="0 0 160 72"
                fill="none"
                aria-hidden="true"
                className="pointer-events-none absolute -left-[12px] top-[24px] z-20 h-[72px] w-[170px] overflow-visible"
              >
                {/* Catenary interlocking steel chain links from pier (0,42) to bow hawsepipe (158,13) */}
                {[
                  { x: 6, y: 42, r: 8, fill: "#ffffff" },
                  { x: 17, y: 44, r: 6, fill: "#7dbfe6" },
                  { x: 28, y: 45, r: 2, fill: "#ffffff" },
                  { x: 39, y: 45, r: -1, fill: "#7dbfe6" },
                  { x: 51, y: 44, r: -4, fill: "#ffffff" },
                  { x: 62, y: 43, r: -7, fill: "#7dbfe6" },
                  { x: 74, y: 41, r: -10, fill: "#ffffff" },
                  { x: 85, y: 38, r: -13, fill: "#7dbfe6" },
                  { x: 96, y: 35, r: -16, fill: "#ffffff" },
                  { x: 108, y: 31, r: -18, fill: "#7dbfe6" },
                  { x: 119, y: 27, r: -20, fill: "#ffffff" },
                  { x: 131, y: 23, r: -22, fill: "#7dbfe6" },
                  { x: 142, y: 18, r: -24, fill: "#ffffff" },
                  { x: 153, y: 14, r: -24, fill: "#7dbfe6" },
                ].map((link, i) => (
                  <ellipse
                    key={i}
                    cx={link.x}
                    cy={link.y}
                    rx={i % 2 === 0 ? 6.2 : 4.2}
                    ry={i % 2 === 0 ? 2.8 : 2.3}
                    transform={`rotate(${link.r} ${link.x} ${link.y})`}
                    fill={link.fill}
                    stroke="#062035"
                    strokeWidth="1.4"
                  />
                ))}
              </svg>
            </div>
          </div>

          {/* RIGHT: Cutaway Ship Structure */}
          <div className="flex-1 min-w-0">
            {/* Upper deck railing + right white blueprint bridge */}
            <div className="flex items-end pl-0 sm:pl-[68px] md:pl-[82px]">
              <div className="hidden flex-1 flex-col sm:flex">
                <div className="flex h-[10px] items-end justify-between border-t-[1.5px] border-[#062035]/60 px-6">
                  {[0, 1, 2, 3, 4, 5, 6].map((p) => (
                    <span
                      key={p}
                      className="block h-full w-[1.2px] bg-[#062035]/45"
                    />
                  ))}
                </div>
                <div className="grid grid-cols-5 gap-3 px-1 pt-[2px]">
                  {[0, 1, 2, 3, 4].map((h) => (
                    <div
                      key={h}
                      className="h-[6px] rounded-t-[1px] border border-b-0 border-[#062035]/55 bg-[#dcecf7]"
                    />
                  ))}
                </div>
              </div>

              {/* Clean light blueprint superstructure / bridge */}
              <svg
                aria-hidden="true"
                viewBox="0 0 132 90"
                fill="none"
                className="hidden sm:block h-auto w-[108px] md:w-[122px] shrink-0 select-none"
              >
                <path
                  d="M84 42 L88 18 L112 18 L116 42 Z"
                  fill="#eaf4fb"
                  stroke="#062035"
                  strokeWidth="1.4"
                />
                <line x1="87" y1="24" x2="113" y2="24" stroke="#062035" strokeWidth="1" />
                <line x1="36" y1="24" x2="36" y2="4" stroke="#062035" strokeWidth="1.5" />
                <line x1="22" y1="11" x2="50" y2="11" stroke="#062035" strokeWidth="1.3" />
                <circle cx="36" cy="4" r="2.2" fill="#12669e" />
                <rect x="12" y="24" width="52" height="18" fill="#ffffff" stroke="#062035" strokeWidth="1.4" />
                {[18, 28, 38, 48].map((x) => (
                  <rect key={x} x={x} y="29" width="6" height="5" fill="#062035" fillOpacity="0.82" />
                ))}
                <rect x="8" y="42" width="112" height="48" fill="#ffffff" stroke="#062035" strokeWidth="1.4" />
                {[18, 32, 46, 60, 74, 88].map((x) => (
                  <g key={x}>
                    <rect x={x} y="48" width="6" height="5" fill="#ffffff" stroke="#062035" strokeWidth="1" />
                    <rect x={x} y="62" width="6" height="5" fill="#ffffff" stroke="#062035" strokeWidth="1" />
                    <rect x={x} y="76" width="6" height="5" fill="#ffffff" stroke="#062035" strokeWidth="1" />
                  </g>
                ))}
              </svg>
            </div>

            {/* Hull Row: Left Bulbous Bow + 5 Interactive Compartments + Right Stern */}
            <div className="relative flex items-stretch">
              {/* LEFT: Bulbous Bow with subtle dashed deck lines & tiny bow mast */}
              <div className="relative hidden sm:block self-stretch shrink-0 w-[68px] md:w-[82px] -mr-[1px] select-none">
                <svg
                  viewBox="0 0 24 38"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute right-[10px] -top-[38px] h-[38px] w-[24px]"
                >
                  <line x1="12" y1="8" x2="12" y2="38" stroke="#062035" strokeWidth="1.6" />
                  <line x1="6" y1="16" x2="18" y2="16" stroke="#062035" strokeWidth="1.4" />
                  <circle cx="12" cy="7" r="4.5" fill="#7dd3fc" fillOpacity="0.45" />
                  <circle cx="12" cy="7" r="2.2" fill="#12669e" />
                </svg>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 84 190"
                  preserveAspectRatio="none"
                  fill="none"
                  className="h-full w-full"
                >
                  <path
                    d="M4 1 L84 1 L84 189 L66 189 C26 189 22 168 22 150 C22 134 36 126 36 116 L4 1 Z"
                    fill="#ffffff"
                    stroke="#062035"
                    strokeWidth="1.7"
                    strokeLinejoin="round"
                  />
                  {/* Subtle dashed interior frame lines */}
                  <line x1="16" y1="16" x2="84" y2="16" stroke="#5aa7d6" strokeWidth="1.1" strokeDasharray="3.5 3.5" />
                  <line x1="36" y1="116" x2="84" y2="116" stroke="#5aa7d6" strokeWidth="1.1" strokeDasharray="3.5 3.5" />
                  <ellipse cx="32" cy="36" rx="6.5" ry="3.8" fill="#d9eefb" stroke="#062035" strokeWidth="1.5" />
                  <path d="M36 142 H44 M36 154 H42 M36 166 H44" stroke="#5aa7d6" strokeWidth="1.2" strokeOpacity="0.7" />
                </svg>
              </div>

              {/* CENTER: 5 Interactive Watertight Compartments */}
              <div className="relative flex-1 flex flex-col min-w-0">
                <div className="h-[5px] w-full border-y border-[#062035] bg-[#dcecf7]" />
                <div className="relative flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 border-b-[2px] border-[#062035] bg-white">
                  {COMPARTMENTS.map((comp, idx) => {
                    const isFlooded = comp.id === floodedId;
                    return (
                      <button
                        key={comp.id}
                        type="button"
                        onClick={() => setFloodedId(comp.id)}
                        aria-pressed={isFlooded}
                        className={`group relative flex min-h-[168px] sm:min-h-[184px] flex-col items-center justify-between overflow-hidden px-3 py-4 text-center transition-colors cursor-pointer ${idx > 0
                            ? "border-t sm:border-t-0 lg:border-l border-[#062035]/25"
                            : ""
                          } ${isFlooded
                            ? "bg-[#e9f5fd] ring-2 ring-inset ring-[#12669e]"
                            : "bg-white hover:bg-[#f6fbff]"
                          }`}
                      >
                        {/* 4 Subtle Corner Dots */}
                        {["top-2 left-2", "top-2 right-2", "bottom-2 left-2", "bottom-2 right-2"].map(
                          (pos) => (
                            <span
                              key={pos}
                              aria-hidden="true"
                              className={`pointer-events-none absolute ${pos} h-1.5 w-1.5 rounded-full ${isFlooded ? "bg-[#12669e]/75" : "bg-[#062035]/30"
                                }`}
                            />
                          ),
                        )}

                        {/* Soft Water Fill inside breached compartment */}
                        <motion.div
                          aria-hidden="true"
                          initial={false}
                          animate={{ height: isFlooded ? comp.waterLevel : "0%" }}
                          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                          className="pointer-events-none absolute inset-x-0 bottom-0"
                        >
                          <svg
                            viewBox="0 0 240 16"
                            preserveAspectRatio="none"
                            className={`absolute -top-[10px] left-0 h-[12px] w-full transition-opacity ${isFlooded ? "opacity-100" : "opacity-0"
                              }`}
                          >
                            <path
                              d="M0 8 C40 2, 80 14, 120 8 C160 2, 200 14, 240 8 V16 H0 Z"
                              fill="#b6dff7"
                            />
                            <path
                              d="M0 8 C40 2, 80 14, 120 8 C160 2, 200 14, 240 8"
                              stroke="#12669e"
                              strokeWidth="1.6"
                              fill="none"
                            />
                          </svg>
                          <div className="h-full w-full bg-[#b6dff7]/75" />
                        </motion.div>

                        <span
                          className={`relative z-10 text-[12px] font-extrabold uppercase tracking-[0.12em] whitespace-nowrap ${isFlooded ? "text-[#12669e]" : "text-[#062035]"
                            }`}
                        >
                          {comp.label}
                        </span>

                        <div className="relative z-10 my-auto pt-1 transition-transform duration-200 group-hover:scale-[1.04]">
                          <CompartmentGlyph id={comp.id} active={isFlooded} />
                        </div>

                        <span
                          className={`relative z-10 text-[10px] font-bold tracking-[0.04em] ${isFlooded ? "text-[#0b3d63]" : "text-[#062035]/45"
                            }`}
                        >
                          {isFlooded ? "Selected" : "Click to inspect"}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* RIGHT: Stern + Rudder + Propeller */}
              <svg
                aria-hidden="true"
                viewBox="0 0 82 190"
                preserveAspectRatio="none"
                fill="none"
                className="hidden sm:block self-stretch shrink-0 w-[62px] md:w-[80px] -ml-[1px] select-none"
              >
                <path
                  d="M0 1 L78 1 L78 46 L60 118 C54 134 40 142 20 142 L14 142 L14 189 L0 189 V1 Z"
                  fill="#ffffff"
                  stroke="#062035"
                  strokeWidth="1.7"
                  strokeLinejoin="round"
                />
                <path d="M0 189 H58" stroke="#062035" strokeWidth="1.8" />
                <line x1="52" y1="128" x2="52" y2="189" stroke="#062035" strokeWidth="1.5" />
                <rect x="47" y="140" width="12" height="46" rx="1.5" fill="#eaf4fb" stroke="#062035" strokeWidth="1.3" />
                <line x1="14" y1="162" x2="31" y2="162" stroke="#062035" strokeWidth="2.4" />
                <circle cx="31" cy="162" r="4" fill="#ffffff" stroke="#062035" strokeWidth="1.3" />
                <ellipse cx="31" cy="150" rx="3" ry="9" fill="#dcecf7" stroke="#062035" strokeWidth="1.1" />
                <ellipse cx="31" cy="174" rx="3" ry="9" fill="#dcecf7" stroke="#062035" strokeWidth="1.1" />
              </svg>
            </div>
          </div>
        </div>

        {/* Dynamic Status Caption */}
        <p className="mt-6 text-center text-[13.5px] font-semibold text-[#12669e]">
          {activeComp.label} is separated into its own layer, so changes here won&apos;t break the other four.
        </p>

        {/* Clean White Editorial Layer Card — Tabs at Top, Clear 2-Col Details Below */}
        <div className="mt-8 rounded-[1.75rem] border border-[#dce8f2] bg-white p-6 sm:p-8 shadow-[0_14px_34px_rgba(6,32,53,0.05)]">
          {/* Top row: Code + Title on left, clean layer switcher on right */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#12669e]">
                {activeComp.code}
              </p>
              <h3 className="mt-0.5 text-[1.65rem] sm:text-[1.95rem] font-extrabold tracking-[-0.03em] text-[#062035]">
                {activeComp.label}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-1.5 rounded-full border border-[#d6e4ef] bg-[#f4f9fd] p-1">
              {COMPARTMENTS.map((comp) => {
                const isActive = comp.id === floodedId;
                return (
                  <button
                    key={comp.id}
                    type="button"
                    onClick={() => setFloodedId(comp.id)}
                    className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[12px] font-bold transition-colors ${isActive
                        ? "bg-[#062035] text-white"
                        : "text-[#062035]/65 hover:text-[#12669e]"
                      }`}
                  >
                    {comp.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="relative mt-6 grid grid-cols-1 gap-6 pt-6 sm:grid-cols-2 sm:gap-10">
            <motion.span
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-0 top-0 h-px origin-left bg-[#e3edf5]"
            />
            <div>
              <p className="text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#062035]/50">
                What it does
              </p>
              <p className="mt-2 max-w-md text-[14.5px] leading-[1.62] text-[#062035]/75">
                {activeComp.shortDesc}
              </p>
            </div>

            <div>
              <p className="text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-[#12669e]">
                Why it matters
              </p>
              <p className="mt-2 max-w-md text-[14.5px] font-medium leading-[1.62] text-[#062035]/90">
                {activeComp.whyItMatters}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Smooth white wave transition into next section */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 44"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[30px] w-full sm:h-[38px]"
      >
        <path
          d="M0 18 C320 4, 680 34, 1080 14 C1260 6, 1360 18, 1440 12 V44 H0 Z"
          fill="#ffffff"
        />
      </svg>
    </section>
  );
}
