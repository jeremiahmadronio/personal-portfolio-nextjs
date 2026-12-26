"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, ArrowRight, Check } from "lucide-react";
import { PROJECTS, PROJECT_TYPES, type ProjectType } from "@/lib/projects";
import PortHarborBackdrop from "@/components/projects/PortHarborBackdrop";

const IS_FREELANCE_MODE =
  process.env.NEXT_PUBLIC_PORTFOLIO_MODE?.toLowerCase() === "freelance";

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
        className="relative isolate w-full overflow-hidden pt-28 pb-16 sm:pt-30 sm:pb-20 lg:min-h-[640px] flex items-center"
        style={{
          backgroundImage:
            "linear-gradient(180deg, #b8e0f8 0%, #cbe7f8 46%, #e4f3fc 100%)",
        }}
      >
        <PortHarborBackdrop />

        <div className="relative z-10 mx-auto max-w-[1280px] px-6 sm:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
            {/* Left Copy Column */}
            <div className="lg:col-span-5 lg:pb-4">
              <h1 className="text-[2.65rem] sm:text-[3.55rem] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#062035]">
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
                {IS_FREELANCE_MODE
                  ? "Web apps, dashboards, and internal tools built for real teams and businesses. Open any project to see what it does and how it works."
                  : "Full-stack web systems designed, built, and secured end to end. Open any project to see the architecture, database schema, and key decisions."}
              </p>

              <ul className="mt-6 flex flex-col gap-2.5 text-[14.5px] font-medium text-[#062035]/88">
                <li className="flex items-center gap-2.5">
                  <Check
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-[#0e6ca8] stroke-[2.5]"
                  />
                  <span>
                    {IS_FREELANCE_MODE
                      ? "Simple, fast interfaces built around how your team actually works"
                      : "Clean layered architecture, RBAC, and normalized PostgreSQL schemas"}
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <Check
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-[#0e6ca8] stroke-[2.5]"
                  />
                  <span>
                    {IS_FREELANCE_MODE
                      ? "Some client builds and fixes are kept private under NDA"
                      : "Built to solve real operational and civic workflows"}
                  </span>
                </li>
              </ul>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href={
                    process.env.NEXT_PUBLIC_SHOW_CONTACT?.toLowerCase() !== "false"
                      ? "/contact"
                      : "/services"
                  }
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#062035] px-6 py-3 text-[14px] font-bold text-white shadow-[0_10px_24px_rgba(6,32,53,0.2)] transition-colors hover:bg-[#0e476e]"
                >
                  <span>
                    {process.env.NEXT_PUBLIC_SHOW_CONTACT?.toLowerCase() !== "false"
                      ? "Talk to me"
                      : "View services"}
                  </span>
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
            <div className="relative lg:col-span-7 flex items-end justify-center lg:justify-start lg:pl-2 lg:pr-24 pt-6 lg:pt-28 pb-4">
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
                  {/* Clean minimal hoist cables + flat spreader bar connecting to the simplified crane trolley */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 560 155"
                    fill="none"
                    className="pointer-events-none hidden lg:block absolute left-1/2 -top-[27%] -z-10 w-[78%] -translate-x-1/2 h-auto"
                    style={{ transform: "translateZ(-180px)" }}
                  >
                    <line x1="254" y1="28" x2="254" y2="88" stroke="#0e476e" strokeWidth="2.4" strokeLinecap="round" />
                    <line x1="306" y1="28" x2="306" y2="88" stroke="#0e476e" strokeWidth="2.4" strokeLinecap="round" />
                    <rect x="198" y="88" width="164" height="10" rx="3.5" fill="#062035" />
                    <rect x="214" y="91" width="28" height="4" rx="2" fill="#89c2e6" />
                    <rect x="318" y="91" width="28" height="4" rx="2" fill="#89c2e6" />
                    <line x1="208" y1="98" x2="112" y2="155" stroke="#0e476e" strokeWidth="2.2" />
                    <line x1="352" y1="98" x2="448" y2="155" stroke="#0e476e" strokeWidth="2.2" />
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

        {/* Single Clean Harbor Waterline Wave into Crisp White Projects Section */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -bottom-px z-10 leading-none"
        >
          <svg
            viewBox="0 0 1440 52"
            preserveAspectRatio="none"
            className="block h-[32px] sm:h-[44px] w-full"
          >
            <path
              d="M0 30 C360 12, 740 46, 1100 24 C1280 14, 1380 28, 1440 22 V52 H0 Z"
              fill="#ffffff"
            />
          </svg>
        </div>
      </section>

      {/* 2. Clean Blueprint Grid + Split Horizontal Ocean Project Cards */}
      <section
        id="work"
        className="relative scroll-mt-24 w-full overflow-hidden bg-white pt-10 pb-24 sm:pt-14 sm:pb-28"
      >
        {/* Subtle 52px blueprint grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(14,71,110,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(14,71,110,0.04) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1120px] px-6 sm:px-10">
          {/* Unified Clean Category Tab Bar matching Architecture */}
          <div className="flex justify-center pb-9">
            <div
              role="tablist"
              aria-label="Filter projects by category"
              className="inline-flex flex-wrap items-center justify-center gap-1 rounded-full border border-[#d6e2ed] bg-white p-1.5 shadow-[0_6px_18px_rgba(6,32,53,0.05)]"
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
                    className={`relative inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-[12.5px] sm:text-[13.5px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${isSelected
                      ? "text-white"
                      : "text-[#062035]/65 hover:text-[#062035]"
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
                        className="absolute inset-0 rounded-full bg-[#062035]"
                      />
                    )}
                    <span className="relative z-10">{f.label}</span>
                    <span
                      className={`relative z-10 inline-flex min-w-[20px] items-center justify-center rounded-full px-1.5 py-0.5 text-[10.5px] font-extrabold leading-none ${isSelected
                        ? "bg-[#89c2e6] text-[#062035]"
                        : "bg-[#eaf1f7] text-[#062035]/70"
                        }`}
                    >
                      {f.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Crisp Split Horizontal Project Cards */}
          <div className="flex flex-col gap-6 sm:gap-7">
            <AnimatePresence mode="popLayout">
              {visibleProjects.length > 0 ? (
                visibleProjects.map((project, idx) => {
                  const themes = [
                    {
                      leftBg: "bg-[#0d4d77]",
                      rightBg: "bg-[#062035]",
                      badge: "bg-[#89c2e6] text-[#062035]",
                      year: "text-white/75",
                      title: "text-white hover:text-[#b7e2fa]",
                      sub: "text-white/76",
                      tag: "bg-white/10 text-white/90 border-white/15",
                      btn: "bg-white text-[#062035] hover:bg-[#dceefb]",
                    },
                    {
                      leftBg: "bg-[#bfe4f9]",
                      rightBg: "bg-[#89c2e6]",
                      badge: "bg-[#062035] text-white",
                      year: "text-[#062035]/75",
                      title: "text-[#062035] hover:text-[#0e476e]",
                      sub: "text-[#062035]/78",
                      tag: "bg-white/45 text-[#062035] border-white/60",
                      btn: "bg-[#062035] text-white hover:bg-[#0e476e]",
                    },
                    {
                      leftBg: "bg-[#89c2e6]",
                      rightBg: "bg-[#0e476e]",
                      badge: "bg-[#c5e5f8] text-[#062035]",
                      year: "text-white/75",
                      title: "text-white hover:text-[#c5e5f8]",
                      sub: "text-white/78",
                      tag: "bg-white/12 text-white/92 border-white/18",
                      btn: "bg-white text-[#062035] hover:bg-[#dceefb]",
                    },
                  ];
                  const t = themes[idx % themes.length];

                  return (
                    <motion.article
                      key={project.slug}
                      layout
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
                      className="group grid grid-cols-1 overflow-hidden rounded-[2rem] shadow-[0_18px_44px_rgba(6,32,53,0.10)] transition-transform duration-300 hover:-translate-y-1 md:grid-cols-12"
                    >
                      {/* Left Mockup Panel */}
                      <Link
                        href={`/projects/${project.slug}`}
                        className={`relative block aspect-[16/10] w-full overflow-hidden p-5 sm:p-8 md:col-span-5 md:aspect-auto md:min-h-[270px] ${t.leftBg}`}
                      >
                        <Image
                          src={project.mockup}
                          alt={`${project.title} mockup`}
                          fill
                          sizes="(max-width: 768px) 92vw, 460px"
                          className="object-contain p-2 sm:p-3 scale-[1.12] transition-transform duration-300 group-hover:scale-[1.16]"
                          style={{
                            filter:
                              "drop-shadow(0 16px 26px rgba(3, 18, 32, 0.26))",
                          }}
                        />
                      </Link>

                      {/* Right Content Panel */}
                      <div
                        className={`flex flex-col justify-center p-7 sm:p-10 md:col-span-7 ${t.rightBg}`}
                      >
                        <div className="flex flex-wrap items-center gap-3">
                          <span
                            className={`rounded-full px-3.5 py-1 text-[11.5px] font-extrabold ${t.badge}`}
                          >
                            {project.projectType}
                          </span>
                          <span className={`text-[12.5px] font-bold ${t.year}`}>
                            {project.year}
                          </span>
                        </div>

                        <h3 className="mt-4 text-[1.6rem] sm:text-[1.95rem] font-extrabold leading-[1.12] tracking-[-0.03em]">
                          <Link
                            href={`/projects/${project.slug}`}
                            className={`transition-colors ${t.title}`}
                          >
                            {project.title}
                          </Link>
                        </h3>

                        <p
                          className={`mt-2.5 max-w-lg text-[14.5px] leading-[1.62] ${t.sub}`}
                        >
                          {project.tagline}
                        </p>

                        {/* Stack Pills */}
                        <div className="mt-5 flex flex-wrap items-center gap-2">
                          {project.stack.slice(0, 4).map((tech) => (
                            <span
                              key={tech.name}
                              className={`rounded-full border px-3 py-1 text-[11.5px] font-semibold ${t.tag}`}
                            >
                              {tech.name}
                            </span>
                          ))}
                        </div>

                        {/* CTA Button */}
                        <div className="mt-6">
                          <Link
                            href={`/projects/${project.slug}`}
                            className={`group/btn inline-flex items-center gap-2 rounded-full px-5.5 py-2.5 text-[13.5px] font-extrabold transition-colors ${t.btn}`}
                          >
                            <span>View Details</span>
                            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover/btn:translate-x-0.5" />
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
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="col-span-full flex flex-col items-center justify-center rounded-[2rem] border border-dashed border-[#c7d8e8] bg-[#f7fbfe] px-6 py-16 text-center"
                >
                  <h3 className="text-[1.25rem] font-extrabold tracking-[-0.02em] text-[#062035]">
                    Coming soon
                  </h3>
                  <p className="mt-1.5 text-[13.5px] text-[#062035]/58">
                    {filter}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </main>
  );
}
