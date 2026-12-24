"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowRight, Check, Layers } from "lucide-react";
import { PROJECTS, PROJECT_TYPES, type ProjectType } from "@/lib/projects";
import PortHarborBackdrop from "@/components/projects/PortHarborBackdrop";
import DeepWaterAmbient from "@/components/projects/DeepWaterAmbient";

export default function ProjectsClient() {
  const [filter, setFilter] = useState<ProjectType>("Management System");
  const showcaseRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = showcaseRef.current;
    const stage = stageRef.current;
    if (!box || !stage) return;
    const r = box.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    stage.style.setProperty("--ry", `${x * 10}deg`);
    stage.style.setProperty("--rx", `${y * -8}deg`);
  };

  const handlePointerLeave = () => {
    const stage = stageRef.current;
    if (!stage) return;
    stage.style.removeProperty("--rx");
    stage.style.removeProperty("--ry");
  };

  const filters: { id: ProjectType; label: string; count: number }[] =
    PROJECT_TYPES.map((type) => ({
      id: type,
      label: type,
      count: PROJECTS.filter((p) => p.projectType === type).length,
    }));

  const visibleProjects = PROJECTS.filter((p) => p.projectType === filter);

  return (
    <main className="relative w-full overflow-x-clip bg-[#062035] text-[#062035]">
      {/* 1. Pale Sky-Blue Harbor Hero with Port Cranes & Pier (Sequel to Architecture Cargo) */}
      <section
        className="relative isolate w-full overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-18 lg:min-h-[650px] flex items-end"
        style={{
          backgroundImage:
            "linear-gradient(180deg, #b8e0f8 0%, #cbe7f8 46%, #e4f3fc 100%)",
        }}
      >
        <PortHarborBackdrop />

        <div className="relative z-10 mx-auto max-w-[1280px] px-6 sm:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
            {/* Left Copy Column */}
            <div className="lg:col-span-5 lg:pb-12">
              <span className="inline-flex items-center rounded-full border border-[#0e476e]/15 bg-white/80 px-4 py-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#0e476e] backdrop-blur-sm">
                Shipped to Port
              </span>

              <h1 className="mt-5 text-[2.65rem] sm:text-[3.55rem] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#062035]">
                Projects I&apos;ve{" "}
                <span className="relative inline-block text-[#0e476e]">
                  <span>built.</span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 180 18"
                    fill="none"
                    className="absolute -bottom-1.5 left-0 w-full h-3.5 overflow-visible"
                  >
                    <path
                      d="M3 12 C48 4, 128 3, 177 10"
                      stroke="#5aa8d8"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>

              <p className="mt-5 max-w-lg text-[15px] sm:text-[16px] leading-[1.68] text-[#062035]/78">
                From the cargo stack in Architecture to systems docked in real
                workflows. Open any project for how it was built and structured.
              </p>

              <ul className="mt-6 flex flex-col gap-3 text-[14.5px] font-medium text-[#062035]/90">
                <li className="flex items-center gap-2.5">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#062035] text-[#89c2e6]">
                    <Check className="h-3 w-3 stroke-[3]" />
                  </span>
                  <span>
                    Clean layered architecture, RBAC, and relational schemas
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#062035] text-[#89c2e6]">
                    <Check className="h-3 w-3 stroke-[3]" />
                  </span>
                  <span>
                    Built to solve real business and civic operational workflows
                  </span>
                </li>
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#062035] px-6 py-3 text-[14px] font-bold text-white shadow-[0_10px_24px_rgba(6,32,53,0.2)] transition-colors hover:bg-[#0e476e]"
                >
                  <span>Talk to me</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
                <a
                  href="#work"
                  className="group inline-flex items-center gap-2 rounded-full border border-[#062035]/15 bg-white/85 px-6 py-3 text-[14px] font-bold text-[#062035] backdrop-blur-sm transition-colors hover:bg-white"
                >
                  <span>Explore work</span>
                  <ArrowDown className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
                </a>
              </div>
            </div>

            {/* Right Interactive 3D Perspective Showcase suspended cleanly beneath the crane boom */}
            <div className="relative lg:col-span-7 flex items-end justify-center lg:justify-start lg:pl-2 lg:pr-24 pt-6 lg:pt-22 pb-4">
              <div
                ref={showcaseRef}
                onPointerMove={handlePointerMove}
                onPointerLeave={handlePointerLeave}
                className="relative w-full max-w-[575px] mx-auto lg:mx-0 aspect-[2/1.14] sm:aspect-[2/1.02]"
                style={{ perspective: "1600px" }}
              >
                <div
                  ref={stageRef}
                  className="absolute inset-0 transition-transform duration-250 ease-out motion-reduce:transition-none"
                  style={{
                    transformStyle: "preserve-3d",
                    transformOrigin: "50% -26%",
                    transform:
                      "rotateX(var(--rx, 0deg)) rotateY(var(--ry, 0deg))",
                  }}
                >
                  {/* Crane hoist cables + spreader bar connecting flush to the boom trolley strictly BEHIND all 3D screens */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 560 155"
                    fill="none"
                    className="pointer-events-none hidden lg:block absolute left-1/2 -top-[33%] -z-10 w-[78%] -translate-x-1/2 h-auto"
                    style={{ transform: "translateZ(-180px)" }}
                  >
                    {/* Twin taut wire hoist ropes stopping cleanly at the underside of the boom trolley */}
                    <line x1="252" y1="0" x2="252" y2="87" stroke="#062035" strokeWidth="2.4" />
                    <line x1="262" y1="0" x2="262" y2="87" stroke="#0e476e" strokeWidth="1.8" />
                    <line x1="298" y1="0" x2="298" y2="87" stroke="#0e476e" strokeWidth="1.8" />
                    <line x1="308" y1="0" x2="308" y2="87" stroke="#062035" strokeWidth="2.4" />

                    {/* Sheave pulley blocks */}
                    <rect x="244" y="83" width="26" height="11" rx="2.5" fill="#062035" />
                    <rect x="290" y="83" width="26" height="11" rx="2.5" fill="#062035" />

                    {/* Industrial spreader bar */}
                    <rect x="190" y="94" width="180" height="13" rx="3" fill="#062035" />
                    <rect x="200" y="97.5" width="32" height="6" rx="1.5" fill="#f0b44c" />
                    <rect x="244" y="97.5" width="30" height="6" rx="1.5" fill="#89c2e6" />
                    <rect x="286" y="97.5" width="30" height="6" rx="1.5" fill="#89c2e6" />
                    <rect x="328" y="97.5" width="32" height="6" rx="1.5" fill="#f0b44c" />

                    {/* Angled steel bridle sling cables ending cleanly behind the top edge of the bezels */}
                    <line x1="202" y1="107" x2="112" y2="155" stroke="#062035" strokeWidth="2.4" />
                    <line x1="358" y1="107" x2="448" y2="155" stroke="#062035" strokeWidth="2.4" />
                    <line x1="252" y1="107" x2="232" y2="155" stroke="#0e476e" strokeWidth="1.8" />
                    <line x1="308" y1="107" x2="328" y2="155" stroke="#0e476e" strokeWidth="1.8" />
                  </svg>

                  {/* Jonbrix (Left angled back) */}
                  <Link
                    href="/projects/jonbrix"
                    aria-label="Open Jonbrix project"
                    className="group absolute block cursor-pointer"
                    style={{
                      width: "54%",
                      left: "26%",
                      top: "27%",
                      transform:
                        "translate(-50%, -50%) translateZ(-40px) rotateY(30deg)",
                      filter: "drop-shadow(0 18px 18px rgb(8 20 45 / 0.25))",
                    }}
                  >
                    <Image
                      src="/projects/jonbrix-mockup.png"
                      alt="Jonbrix inventory and sales dashboard"
                      width={960}
                      height={600}
                      priority
                      sizes="(max-width: 1024px) 54vw, 420px"
                      className="w-full h-auto transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </Link>

                  {/* SerbisyoKo Barangay Ugong (Right angled back) */}
                  <Link
                    href="/projects/serbisyoko"
                    aria-label="Open SerbisyoKo project"
                    className="group absolute block cursor-pointer"
                    style={{
                      width: "54%",
                      left: "74%",
                      top: "27%",
                      transform:
                        "translate(-50%, -50%) translateZ(-40px) rotateY(-30deg)",
                      filter: "drop-shadow(0 18px 18px rgb(8 20 45 / 0.25))",
                    }}
                  >
                    <Image
                      src="/projects/serbisyoko-v2.png"
                      alt="Barangay Ugong portal and admin dashboard"
                      width={960}
                      height={600}
                      priority
                      sizes="(max-width: 1024px) 54vw, 420px"
                      className="w-full h-auto transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </Link>

                  {/* eScholar (Front center hero focus) */}
                  <Link
                    href="/projects/escholar"
                    aria-label="Open eScholar project"
                    className="group absolute block cursor-pointer"
                    style={{
                      width: "68%",
                      left: "50%",
                      top: "66%",
                      transform: "translate(-50%, -50%) translateZ(70px)",
                      filter: "drop-shadow(0 18px 18px rgb(8 20 45 / 0.25))",
                    }}
                  >
                    <Image
                      src="/projects/escholar-mockup.png"
                      alt="eScholar scholarship platform"
                      width={1100}
                      height={680}
                      priority
                      sizes="(max-width: 1024px) 68vw, 520px"
                      className="w-full h-auto transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Single Clean Harbor Waterline Wave into Deep Ocean Water (#062035) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -bottom-px z-10 leading-none"
        >
          <svg
            viewBox="0 0 1440 72"
            preserveAspectRatio="none"
            className="block h-[42px] sm:h-[58px] w-full"
          >
            <path
              d="M0 44 C360 18, 740 66, 1100 38 C1280 24, 1380 42, 1440 34 V72 H0 Z"
              fill="#062035"
            />
          </svg>
        </div>
      </section>

      {/* 2. Deep Ocean Water with Living Underwater Ambient & Harmonized Ocean Cards */}
      <section
        id="work"
        className="relative scroll-mt-24 w-full overflow-hidden pt-12 pb-24 sm:pt-16 sm:pb-28"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 65% 38% at 50% 10%, rgba(36, 122, 180, 0.28) 0%, rgba(6, 32, 53, 0) 70%), radial-gradient(ellipse 60% 42% at 15% 65%, rgba(16, 82, 126, 0.34) 0%, rgba(6, 32, 53, 0) 72%), radial-gradient(ellipse 55% 40% at 88% 78%, rgba(20, 96, 145, 0.32) 0%, rgba(6, 32, 53, 0) 70%), linear-gradient(180deg, #062035 0%, #082d4a 52%, #062035 100%)",
        }}
      >
        <DeepWaterAmbient />

        <div className="relative z-10 mx-auto max-w-[1180px] px-6 sm:px-10">
          {/* Clean Category Tab Bar */}
          <div className="pb-10">
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="flex flex-wrap items-center justify-center gap-2"
            >
              {filters.map((f) => {
                const isSelected = f.id === filter;
                return (
                  <button
                    key={f.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setFilter(f.id)}
                    className={`relative inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[13px] font-bold transition-colors whitespace-nowrap cursor-pointer ${
                      isSelected
                        ? "border-white text-[#062035]"
                        : "border-white/15 bg-white/[0.06] text-white/82 hover:border-white/30 hover:text-white"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="projects-category-pill"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 34,
                        }}
                        className="absolute inset-0 rounded-full bg-white"
                      />
                    )}
                    <span className="relative z-10">{f.label}</span>
                    <span
                      className={`relative z-10 inline-flex min-w-[20px] items-center justify-center rounded-full px-1.5 py-0.5 text-[10.5px] font-extrabold leading-none ${
                        isSelected
                          ? "bg-[#89c2e6] text-[#062035]"
                          : "bg-white/15 text-white/85"
                      }`}
                    >
                      {f.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Clean Compact 1-Card-Per-Row Horizontal Manifest List (Alternating Ocean Palette) */}
          <div className="flex flex-col gap-5 sm:gap-6">
            <AnimatePresence mode="popLayout">
              {visibleProjects.length > 0 ? (
                visibleProjects.map((project, idx) => {
                  const themes = [
                    {
                      bg: "bg-gradient-to-br from-[#ffffff] to-[#f1f6fb] ring-1 ring-white/90 hover:ring-[#89c2e6]",
                      title: "text-[#062035] hover:text-[#0e476e]",
                      sub: "text-[#062035]/72",
                      num: "text-[#0e6ca8]",
                      dot: "bg-[#062035]/20",
                      type: "text-[#062035]/68",
                      year: "bg-[#e8f2fa] text-[#0e476e]",
                      divider: "border-[#062035]/10",
                      tag: "border-[#d4e1ee] bg-white text-[#062035]/85",
                      extra: "border-[#d4e1ee] bg-[#e8f2fa] text-[#0e476e]",
                      btn: "bg-[#062035] text-white shadow-[0_8px_20px_rgba(6,32,53,0.18)] hover:bg-[#0e476e]",
                    },
                    {
                      bg: "bg-gradient-to-br from-[#bfe3f8] to-[#8ec9ee] ring-1 ring-white/75 hover:ring-white",
                      title: "text-[#062035] hover:text-[#0a3c61]",
                      sub: "text-[#062035]/80",
                      num: "text-[#0a3c61]",
                      dot: "bg-[#062035]/25",
                      type: "text-[#062035]/78",
                      year: "bg-white/55 text-[#062035]",
                      divider: "border-[#062035]/12",
                      tag: "border-white/55 bg-white/55 text-[#062035]",
                      extra: "border-white/55 bg-white/70 text-[#0a3c61]",
                      btn: "bg-[#062035] text-white shadow-[0_8px_20px_rgba(6,32,53,0.2)] hover:bg-[#0e476e]",
                    },
                    {
                      bg: "bg-gradient-to-br from-[#eaf2f8] to-[#d4e2ee] ring-1 ring-white/80 hover:ring-[#89c2e6]",
                      title: "text-[#062035] hover:text-[#0e476e]",
                      sub: "text-[#062035]/74",
                      num: "text-[#0e476e]",
                      dot: "bg-[#062035]/22",
                      type: "text-[#062035]/70",
                      year: "bg-white/85 text-[#0e476e]",
                      divider: "border-[#062035]/10",
                      tag: "border-[#062035]/10 bg-white/85 text-[#062035]",
                      extra: "border-[#062035]/10 bg-white/95 text-[#0e476e]",
                      btn: "bg-[#062035] text-white shadow-[0_8px_20px_rgba(6,32,53,0.18)] hover:bg-[#0e476e]",
                    },
                    {
                      bg: "bg-gradient-to-br from-[#d5f0f8] to-[#a9dded] ring-1 ring-white/75 hover:ring-white",
                      title: "text-[#062035] hover:text-[#0a3c61]",
                      sub: "text-[#062035]/78",
                      num: "text-[#0e5c78]",
                      dot: "bg-[#062035]/22",
                      type: "text-[#062035]/76",
                      year: "bg-white/60 text-[#062035]",
                      divider: "border-[#062035]/12",
                      tag: "border-white/60 bg-white/60 text-[#062035]",
                      extra: "border-white/60 bg-white/75 text-[#0e5c78]",
                      btn: "bg-[#062035] text-white shadow-[0_8px_20px_rgba(6,32,53,0.2)] hover:bg-[#0e476e]",
                    },
                  ];
                  const t = themes[idx % themes.length];

                  return (
                    <motion.article
                      key={project.slug}
                      layout
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className={`group relative grid grid-cols-1 items-center gap-6 overflow-hidden rounded-[1.75rem] p-5 sm:p-6 md:grid-cols-12 md:gap-8 shadow-[0_22px_50px_rgba(2,12,24,0.4)] transition-all duration-300 hover:-translate-y-1 ${t.bg}`}
                    >
                      {/* Left Floating Transparent Device Mockup */}
                      <Link
                        href={`/projects/${project.slug}`}
                        className="relative block aspect-[16/9.5] w-full overflow-hidden md:col-span-5"
                      >
                        <Image
                          src={project.mockup}
                          alt={`${project.title} mockup`}
                          fill
                          sizes="(max-width: 768px) 92vw, 440px"
                          className="object-contain p-1 transition-transform duration-300 group-hover:scale-[1.04]"
                          style={{
                            filter:
                              "drop-shadow(0 16px 24px rgba(3, 18, 32, 0.32))",
                          }}
                        />
                      </Link>

                      {/* Right Clean Aligned Details */}
                      <div className="flex flex-col md:col-span-7">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <div className="flex items-center gap-2.5 text-[12px] font-extrabold">
                            <span className={`tracking-[0.14em] ${t.num}`}>
                              0{idx + 1}
                            </span>
                            <span className={`h-1 w-1 rounded-full ${t.dot}`} />
                            <span className={`text-[11.5px] font-bold ${t.type}`}>
                              {project.projectType}
                            </span>
                          </div>
                          <span
                            className={`rounded-full px-3 py-1 text-[11px] font-bold ${t.year}`}
                          >
                            {project.year}
                          </span>
                        </div>

                        <h3 className="mt-3 text-[1.4rem] sm:text-[1.68rem] font-extrabold leading-[1.15] tracking-[-0.03em]">
                          <Link
                            href={`/projects/${project.slug}`}
                            className={`transition-colors ${t.title}`}
                          >
                            {project.title}
                          </Link>
                        </h3>

                        <p
                          className={`mt-2 line-clamp-2 max-w-xl text-[14px] leading-[1.62] ${t.sub}`}
                        >
                          {project.tagline}
                        </p>

                        {/* Bottom Bar: Stack Pills + Signature Pill CTA */}
                        <div
                          className={`mt-5 flex flex-wrap items-center justify-between gap-4 border-t pt-4 ${t.divider}`}
                        >
                          <div className="flex flex-wrap items-center gap-1.5">
                            {project.stack.slice(0, 4).map((tech) => (
                              <span
                                key={tech.name}
                                className={`rounded-full border px-3 py-1 text-[11.5px] font-semibold ${t.tag}`}
                              >
                                {tech.name}
                              </span>
                            ))}
                            {project.stack.length > 4 && (
                              <span
                                className={`rounded-full border px-2.5 py-1 text-[11px] font-bold ${t.extra}`}
                              >
                                +{project.stack.length - 4}
                              </span>
                            )}
                          </div>

                          <Link
                            href={`/projects/${project.slug}`}
                            className={`group/btn inline-flex shrink-0 items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-bold transition-colors ${t.btn}`}
                          >
                            <span>View project</span>
                            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/btn:translate-x-1" />
                          </Link>
                        </div>
                      </div>
                    </motion.article>
                  );
                })
              ) : (
                <motion.div
                  key={`empty-${filter}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="col-span-full flex flex-col items-center justify-center rounded-[2rem] border border-dashed border-[#c7d8e8] bg-[#f5f9fd] px-6 py-16 text-center"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e3f0fb] text-[#0e476e]">
                    <Layers className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-[1.15rem] font-extrabold tracking-[-0.02em] text-[#062035]">
                    No {filter} projects yet
                  </h3>
                  <p className="mt-1.5 max-w-sm text-[14px] leading-[1.6] text-[#062035]/65">
                    Projects in this category will appear here once they are
                    ready to display.
                  </p>
                  <button
                    type="button"
                    onClick={() => setFilter("Management System")}
                    className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#062035] px-5 py-2.5 text-[13px] font-bold text-white transition-colors hover:bg-[#0e476e] cursor-pointer"
                  >
                    <span>View Management Systems</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </main>
  );
}
