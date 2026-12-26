/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, FolderGit2, X, ZoomIn } from "lucide-react";
import DetailHeroLayout from "@/components/ui/DetailHeroLayout";
import UnderlineTabs, { type TabItem } from "@/components/ui/UnderlineTabs";
import {
  type ProjectArchitectureDiagram,
  type ProjectCaseStudy,
} from "@/lib/projects";

type DetailTab =
  | "overview"
  | "architecture"
  | "screenshots"
  | "demo"
  | "source"
  | "evaluation";

const BASE_TABS: TabItem<DetailTab>[] = [
  { id: "overview", label: "Overview" },
  { id: "architecture", label: "Architecture" },
  { id: "screenshots", label: "Screenshots" },
  { id: "demo", label: "Demo Video" },
  { id: "evaluation", label: "Evaluation" },
];

const ARCH_FLOW = [
  { step: "01", title: "Controller", desc: "Validates incoming requests and routes them cleanly." },
  { step: "02", title: "DTO", desc: "Controls request and response fields to protect internal records." },
  { step: "03", title: "Service", desc: "Runs business rules, transactions, and role checks." },
  { step: "04", title: "Repository", desc: "Reads and saves data safely via parameterized queries." },
];

export default function ProjectDetailClient({
  project,
  nextProject,
}: {
  project: ProjectCaseStudy;
  nextProject: ProjectCaseStudy;
}) {
  const [activeTab, setActiveTab] = useState<DetailTab>("overview");
  const [archView, setArchView] = useState<
    "layers" | "overview" | "usecase" | "erd"
  >("overview");
  const [erdIdx, setErdIdx] = useState(0);
  const [shotIdx, setShotIdx] = useState(0);
  const [zoomedDiagram, setZoomedDiagram] =
    useState<ProjectArchitectureDiagram | null>(null);
  const roles = project.roles ?? [];
  const diagrams = project.architectureDiagrams ?? [];
  const layerDiagramObj: ProjectArchitectureDiagram | undefined =
    project.layerDiagram
      ? {
          title: "Layered Architecture",
          subtitle:
            "Request flow across Security Filter, Controller, Service, Repository, DTO, and Model layers.",
          src: project.layerDiagram,
          group: "System",
        }
      : undefined;
  const overviewDiagram = diagrams.find((d) => d.src.includes("overview"));
  const useCaseDiagram = diagrams.find((d) => d.src.includes("use-case"));
  const erdDiagrams = diagrams.filter((d) => d.group === "Database");
  const currentDiagram =
    archView === "layers"
      ? layerDiagramObj
      : archView === "overview"
        ? overviewDiagram
        : archView === "usecase"
          ? useCaseDiagram
          : erdDiagrams[erdIdx] ?? erdDiagrams[0];
  const tabs: TabItem<DetailTab>[] = [
    BASE_TABS[0],
    ...(project.source ? [{ id: "source" as const, label: "Code & Stack" }] : []),
    ...BASE_TABS.slice(1, 4),
    ...(project.evaluationSummary ? [BASE_TABS[4]] : []),
  ];
  const screenshots =
    project.screenshots && project.screenshots.length > 0
      ? project.screenshots
      : [{ src: project.mockup, alt: `${project.title} full showcase` }];

  return (
    <main className="relative w-full overflow-x-clip bg-white text-[#062035]">
      {/* 1. Reusable Case Study Header with soft ocean sky wash & wave */}
      <DetailHeroLayout
        showSkyWave
        backHref="/projects"
        backLabel="All projects"
        title={project.title}
        description={project.tagline}
        glanceRows={[
          { label: "Status", value: project.status },
          {
            label: "Development",
            value: project.timeline ?? project.year,
          },
          {
            label: "Demo link",
            value: project.demoUrl ? (
              <a
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
                className="font-bold text-[#0e6ca8] underline decoration-[#0e6ca8]/35 underline-offset-4 hover:text-[#062035]"
              >
                Open demo ↗
              </a>
            ) : (
              <span className="font-semibold text-[#062035]/45">
                Coming soon
              </span>
            ),
          },
          {
            label: "Stack",
            value: (
              <Link
                href="/architecture#stack"
                className="font-bold text-[#0e6ca8] underline decoration-[#0e6ca8]/35 underline-offset-4 hover:text-[#062035]"
              >
                Full Architecture
              </Link>
            ),
          },
        ]}
        glanceFooter={
          <div className="flex flex-wrap items-center gap-2 pt-1">
            {project.stack.map((tech) => (
              <span
                key={tech.name}
                title={tech.name}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#e2eaf2] bg-[#f6f9fc]"
              >
                <img
                  src={tech.iconUrl}
                  alt={tech.name}
                  width={20}
                  height={20}
                  loading="lazy"
                  className="h-5 w-5 object-contain"
                />
              </span>
            ))}
          </div>
        }
      />

      {/* 2. Reusable Underline Tab Bar */}
      <section className="mx-auto max-w-[1160px] px-6 sm:px-10 pt-8 sm:pt-10">
        <UnderlineTabs
          tabs={tabs}
          activeTab={activeTab}
          onChange={setActiveTab}
          ariaLabel="Project details sections"
          layoutId="project-detail-active-tab"
        />
      </section>

      {/* 3. Tab Content — crisp pale ocean-ice band so white cards pop cleanly */}
      <div className="relative w-full bg-[#f4f8fc] border-t border-[#e2ebf3]">
        <section className="relative mx-auto max-w-[1160px] px-6 sm:px-10 pt-9 pb-24 sm:pt-11 sm:pb-32">
        <AnimatePresence mode="wait">
          {activeTab === "overview" && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-[780px] space-y-12"
            >
              {/* The Problem */}
              <div>
                <h2 className="text-[1.6rem] sm:text-[1.85rem] font-extrabold tracking-[-0.03em] text-[#062035]">
                  The Problem
                </h2>
                <p className="mt-4 text-[15.5px] sm:text-[16.5px] leading-[1.78] text-[#062035]/78">
                  {project.challenge}
                </p>
              </div>

              {/* The Solution */}
              <div>
                <h2 className="text-[1.6rem] sm:text-[1.85rem] font-extrabold tracking-[-0.03em] text-[#062035]">
                  The Solution
                </h2>
                <p className="mt-4 text-[15.5px] sm:text-[16.5px] leading-[1.78] text-[#062035]/78">
                  {project.approach}
                </p>

                <ul className="mt-7 grid grid-cols-1 gap-x-8 gap-y-4 border-t border-[#d8e3ee] pt-5 sm:grid-cols-2">
                  {project.features.map((feat, i) => (
                    <li
                      key={feat}
                      className="flex items-baseline gap-3 border-b border-[#e5edf5] pb-3.5 text-[14.5px] leading-[1.55] text-[#062035]/85"
                    >
                      <span className="shrink-0 text-[11px] font-extrabold tracking-[0.12em] text-[#12669e]">
                        0{i + 1}
                      </span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Who uses it — clean hairline table (auto-hidden if a new project omits roles) */}
              {roles.length > 0 && (
                <div>
                  <h2 className="text-[1.5rem] sm:text-[1.75rem] font-extrabold tracking-[-0.03em] text-[#062035]">
                    Who uses it
                  </h2>
                  <dl className="mt-5 divide-y divide-[#d8e3ee] border-t border-b border-[#d8e3ee] text-[14.5px]">
                    {roles.map((item) => (
                      <div
                        key={item.role}
                        className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:gap-4"
                      >
                        <dt className="font-extrabold text-[#062035] sm:col-span-4">
                          {item.role}
                        </dt>
                        <dd className="text-[#062035]/75 sm:col-span-8">
                          {item.desc}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}

              {/* Impact and Key Takeaways — soft sky-blue rounded card */}
              <div className="rounded-[1.75rem] bg-[#edf7fe] p-7 sm:p-9">
                <h2 className="text-[1.5rem] sm:text-[1.75rem] font-extrabold tracking-[-0.03em] text-[#062035]">
                  Impact and Key Takeaways
                </h2>
                <div className="mt-5 divide-y divide-[#cde2f1]">
                  <div className="py-4">
                    <p className="text-[14.5px] font-extrabold text-[#062035]">
                      Key outcome
                    </p>
                    <p className="mt-1.5 text-[14.5px] leading-[1.68] text-[#062035]/75">
                      {project.statLabel}. Putting core workflows in one system saves time and gives teams clear control over records.
                    </p>
                  </div>
                  <div className="py-4 pb-1">
                    <p className="text-[14.5px] font-extrabold text-[#062035]">
                      The lesson
                    </p>
                    <p className="mt-1.5 text-[14.5px] leading-[1.68] text-[#062035]/75">
                      Limiting access is half of the work. Keeping clean structure, validation, and traceable records handles the other half.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === "architecture" && (
            <motion.div
              key="architecture"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-8"
            >
              {/* Fallback 4-Layer Strip only for projects without diagram assets */}
              {!project.layerDiagram && diagrams.length === 0 && (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {ARCH_FLOW.map((layer) => (
                    <div
                      key={layer.step}
                      className="rounded-2xl bg-[#f3f7fa] p-5"
                    >
                      <span className="text-[11px] font-extrabold tracking-[0.14em] text-[#0e6ca8]">
                        {layer.step}
                      </span>
                      <h3 className="mt-1.5 text-[1.05rem] font-extrabold text-[#062035]">
                        {layer.title}
                      </h3>
                      <p className="mt-1 text-[13px] leading-[1.55] text-[#062035]/68">
                        {layer.desc}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Unified Diagram Viewer (Overview · Layers · Use Case · Database ERD carousel) */}
              {(layerDiagramObj || diagrams.length > 0) && currentDiagram && (
                <div className="space-y-4">
                  {/* Unified Clean Pill Tabs */}
                  <div className="flex flex-wrap items-center justify-center gap-3">
                    <div
                      role="tablist"
                      aria-label="Architecture diagram views"
                      className="inline-flex shrink-0 flex-wrap items-center gap-1 rounded-full bg-[#e5ebf1]/85 p-1"
                    >
                      {(
                        [
                          { id: "overview", label: "Overview", show: !!overviewDiagram },
                          { id: "layers", label: "Layers", show: !!layerDiagramObj },
                          { id: "usecase", label: "Use Case", show: !!useCaseDiagram },
                          { id: "erd", label: "Database (ERD)", show: erdDiagrams.length > 0 },
                        ] as const
                      )
                        .filter((t) => t.show)
                        .map((t) => {
                          const isSelected = archView === t.id;
                          return (
                            <button
                              key={t.id}
                              type="button"
                              role="tab"
                              aria-selected={isSelected}
                              onClick={() => setArchView(t.id)}
                              className={`cursor-pointer rounded-full px-4 py-1.5 text-[13px] font-bold transition-colors whitespace-nowrap ${
                                isSelected
                                  ? "bg-[#062035] text-white shadow-[0_4px_12px_rgba(6,32,53,0.16)]"
                                  : "text-[#062035]/70 hover:text-[#062035]"
                              }`}
                            >
                              {t.label}
                            </button>
                          );
                        })}
                    </div>
                  </div>

                  {/* Single Clean Elevated Card: Header on top, Diagram below */}
                  <div className="overflow-hidden rounded-[2rem] border border-[#d0e0ec] bg-white shadow-[0_20px_50px_rgba(6,32,53,0.09)]">
                    {/* Header bar on TOP */}
                    <div className="flex flex-col gap-3 border-b border-[#e5eef5] px-6 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
                      <div>
                        <div className="flex items-center gap-2.5">
                          <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0e6ca8]">
                            {currentDiagram.group}
                          </p>
                          {archView === "erd" && erdDiagrams.length > 1 && (
                            <span className="text-[11px] font-bold text-[#062035]/45">
                              {erdIdx + 1} / {erdDiagrams.length}
                            </span>
                          )}
                        </div>
                        <h3 className="mt-0.5 text-[16px] font-extrabold text-[#062035]">
                          {currentDiagram.title}
                        </h3>
                        <p className="mt-0.5 text-[13.5px] text-[#062035]/68">
                          {currentDiagram.subtitle}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setZoomedDiagram(currentDiagram)}
                        className="shrink-0 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#f3f7fa] px-4 py-2 text-[12.5px] font-bold text-[#062035] transition-colors hover:bg-[#e5ebf1]"
                      >
                        <ZoomIn className="h-3.5 w-3.5" />
                        <span>Full screen</span>
                      </button>
                    </div>

                    {/* Clean single-layer white canvas with side Prev / Next arrows */}
                    <div className="relative flex min-h-[320px] sm:min-h-[460px] w-full items-center justify-center bg-white">
                      {archView === "erd" && erdDiagrams.length > 1 && (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              setErdIdx(
                                (prev) =>
                                  (prev - 1 + erdDiagrams.length) % erdDiagrams.length
                              )
                            }
                            aria-label="Previous ERD diagram"
                            className="absolute left-3 sm:left-5 top-1/2 z-10 -translate-y-1/2 inline-flex h-10 w-10 sm:h-11 sm:w-11 cursor-pointer items-center justify-center rounded-full border border-[#d0e0ec] bg-white text-[#062035] shadow-[0_8px_20px_rgba(6,32,53,0.12)] transition-all hover:bg-[#062035] hover:text-white active:scale-95"
                          >
                            <ArrowLeft className="h-4.5 w-4.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setErdIdx((prev) => (prev + 1) % erdDiagrams.length)
                            }
                            aria-label="Next ERD diagram"
                            className="absolute right-3 sm:right-5 top-1/2 z-10 -translate-y-1/2 inline-flex h-10 w-10 sm:h-11 sm:w-11 cursor-pointer items-center justify-center rounded-full border border-[#d0e0ec] bg-white text-[#062035] shadow-[0_8px_20px_rgba(6,32,53,0.12)] transition-all hover:bg-[#062035] hover:text-white active:scale-95"
                          >
                            <ArrowRight className="h-4.5 w-4.5" />
                          </button>
                        </>
                      )}

                      <button
                        type="button"
                        onClick={() => setZoomedDiagram(currentDiagram)}
                        className="group flex h-full w-full cursor-zoom-in items-center justify-center px-14 py-6 sm:px-20 sm:py-8"
                      >
                        <AnimatePresence mode="wait">
                          <motion.img
                            key={currentDiagram.src}
                            src={currentDiagram.src}
                            alt={currentDiagram.title}
                            initial={{ opacity: 0, scale: 0.985 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.985 }}
                            transition={{ duration: 0.18 }}
                            className="max-h-[540px] w-full object-contain"
                          />
                        </AnimatePresence>
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {activeTab === "screenshots" && (
            <motion.div
              key="screenshots"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            >
              {(() => {
                const currentShot = screenshots[shotIdx] ?? screenshots[0];
                return (
                  <div className="overflow-hidden rounded-[2rem] border border-[#d0e0ec] bg-white shadow-[0_20px_50px_rgba(6,32,53,0.09)]">
                    {/* Header bar on top */}
                    <div className="flex flex-col gap-3 border-b border-[#e5eef5] px-6 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-7">
                      <div>
                        <div className="flex items-center gap-2.5">
                          <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0e6ca8]">
                            Screenshot
                          </p>
                          {screenshots.length > 1 && (
                            <span className="text-[11px] font-bold text-[#062035]/45">
                              {shotIdx + 1} / {screenshots.length}
                            </span>
                          )}
                        </div>
                        <h3 className="mt-0.5 text-[16px] font-extrabold text-[#062035]">
                          {currentShot.alt}
                        </h3>
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          setZoomedDiagram({
                            title: currentShot.alt,
                            subtitle: `${project.name} interface preview`,
                            src: currentShot.src,
                            group: "System",
                          })
                        }
                        className="shrink-0 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#f3f7fa] px-4 py-2 text-[12.5px] font-bold text-[#062035] transition-colors hover:bg-[#e5ebf1]"
                      >
                        <ZoomIn className="h-3.5 w-3.5" />
                        <span>Full screen</span>
                      </button>
                    </div>

                    {/* Clean single-stage image with side Prev / Next arrows */}
                    <div className="relative flex min-h-[300px] sm:min-h-[480px] w-full items-center justify-center bg-white">
                      {screenshots.length > 1 && (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              setShotIdx(
                                (prev) =>
                                  (prev - 1 + screenshots.length) %
                                  screenshots.length
                              )
                            }
                            aria-label="Previous screenshot"
                            className="absolute left-3 sm:left-5 top-1/2 z-10 -translate-y-1/2 inline-flex h-10 w-10 sm:h-11 sm:w-11 cursor-pointer items-center justify-center rounded-full border border-[#d0e0ec] bg-white text-[#062035] shadow-[0_8px_20px_rgba(6,32,53,0.12)] transition-all hover:bg-[#062035] hover:text-white active:scale-95"
                          >
                            <ArrowLeft className="h-4.5 w-4.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setShotIdx((prev) => (prev + 1) % screenshots.length)
                            }
                            aria-label="Next screenshot"
                            className="absolute right-3 sm:right-5 top-1/2 z-10 -translate-y-1/2 inline-flex h-10 w-10 sm:h-11 sm:w-11 cursor-pointer items-center justify-center rounded-full border border-[#d0e0ec] bg-white text-[#062035] shadow-[0_8px_20px_rgba(6,32,53,0.12)] transition-all hover:bg-[#062035] hover:text-white active:scale-95"
                          >
                            <ArrowRight className="h-4.5 w-4.5" />
                          </button>
                        </>
                      )}

                      <button
                        type="button"
                        onClick={() =>
                          setZoomedDiagram({
                            title: currentShot.alt,
                            subtitle: `${project.name} interface preview`,
                            src: currentShot.src,
                            group: "System",
                          })
                        }
                        className="group flex h-full w-full cursor-zoom-in items-center justify-center px-14 py-6 sm:px-18 sm:py-7"
                      >
                        <AnimatePresence mode="wait">
                          <motion.div
                            key={currentShot.src}
                            initial={{ opacity: 0, scale: 0.985 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.985 }}
                            transition={{ duration: 0.18 }}
                            className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#e2ebf3] bg-[#f8fbfd]"
                          >
                            <Image
                              src={currentShot.src}
                              alt={currentShot.alt}
                              fill
                              priority
                              sizes="(max-width: 1200px) 92vw, 1020px"
                              className="object-contain"
                            />
                          </motion.div>
                        </AnimatePresence>
                      </button>
                    </div>
                  </div>
                );
              })()}
            </motion.div>
          )}

          {activeTab === "demo" && (
            <motion.div
              key="demo"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-[1040px]"
            >
              <h2 className="text-[1.5rem] sm:text-[1.75rem] font-extrabold tracking-[-0.03em] text-[#062035]">
                Demo Video
              </h2>
              <p className="mt-2 text-[14.5px] leading-[1.65] text-[#062035]/68">
                A short walkthrough of {project.name} in action.
              </p>

              {project.videoUrl ? (
                <div className="mt-6 aspect-[16/9] w-full overflow-hidden rounded-[1.5rem] bg-white shadow-[0_20px_50px_rgba(6,32,53,0.12)]">
                  <iframe
                    src={project.videoUrl}
                    title={`${project.name} demo video`}
                    className="block h-full w-full scale-[1.015] border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : (
                <div className="mt-6 flex aspect-[16/9] w-full flex-col items-center justify-center rounded-[1.75rem] border border-dashed border-[#c7d8e8] bg-[#f7fbfe] px-6 text-center">
                  <p className="text-[1.1rem] font-extrabold tracking-[-0.02em] text-[#062035]">
                    Coming soon
                  </p>
                  <p className="mt-1 text-[13.5px] text-[#062035]/55">
                    Walkthrough video will be uploaded here.
                  </p>
                </div>
              )}
            </motion.div>
          )}

          {activeTab === "source" && project.source && (
            <motion.div
              key="source"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-12"
            >
              {/* Repositories */}
              <div>
                <h2 className="text-[1.5rem] sm:text-[1.75rem] font-extrabold tracking-[-0.03em] text-[#062035]">
                  Source Repositories
                </h2>
                <p className="mt-2 text-[14.5px] leading-[1.65] text-[#062035]/68">
                  Browse the codebase for both the frontend client and backend API.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {project.source.repos.map((repo, idx) => {
                    const isDark = idx === 0;
                    return (
                      <a
                        key={repo.url}
                        href={repo.url}
                        target="_blank"
                        rel="noreferrer"
                        className={`group flex flex-col justify-between rounded-[1.75rem] p-7 transition-all duration-200 hover:-translate-y-0.5 ${
                          isDark
                            ? "bg-[#062035] text-white shadow-[0_14px_34px_rgba(6,32,53,0.18)]"
                            : "border border-[#cddde9] bg-white text-[#062035] shadow-[0_10px_28px_rgba(6,32,53,0.06)] hover:border-[#b3cade]"
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-4">
                            <span
                              className={`inline-flex items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.16em] ${
                                isDark ? "text-[#89c2e6]" : "text-[#0e476e]"
                              }`}
                            >
                              <FolderGit2 className="h-4 w-4" />
                              GitHub
                            </span>
                            <ArrowUpRight
                              className={`h-5 w-5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                                isDark ? "text-[#89c2e6]" : "text-[#062035]/70"
                              }`}
                            />
                          </div>
                          <h3 className="mt-4 text-[1.25rem] font-extrabold tracking-[-0.02em]">
                            {repo.label}
                          </h3>
                          <p
                            className={`mt-2 text-[14px] leading-[1.6] ${
                              isDark ? "text-white/76" : "text-[#062035]/72"
                            }`}
                          >
                            {repo.description}
                          </p>
                        </div>
                        <p
                          className={`mt-5 text-[12.5px] font-semibold truncate ${
                            isDark ? "text-[#89c2e6]/90" : "text-[#0e6ca8]"
                          }`}
                        >
                          {repo.url.replace("https://", "")}
                        </p>
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* Tools & Tech Stack */}
              <div>
                <h2 className="text-[1.4rem] sm:text-[1.65rem] font-extrabold tracking-[-0.03em] text-[#062035]">
                  Tools &amp; Tech Stack
                </h2>
                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                  {project.source.toolGroups.map((group) => (
                    <div
                      key={group.group}
                      className="rounded-[1.5rem] border border-[#cddde9] bg-white p-6 shadow-[0_8px_24px_rgba(6,32,53,0.05)]"
                    >
                      <h3 className="text-[12.5px] font-extrabold uppercase tracking-[0.14em] text-[#0e6ca8]">
                        {group.group}
                      </h3>
                      <ul className="mt-3.5 space-y-2 text-[14px] font-semibold text-[#062035]/88">
                        {group.items.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              {/* Security Implemented — crisp white card with editorial hairline rows */}
              {project.source.security && project.source.security.length > 0 && (
                <div>
                  <h2 className="text-[1.4rem] sm:text-[1.65rem] font-extrabold tracking-[-0.03em] text-[#062035]">
                    Security Implemented
                  </h2>
                  <div className="mt-5 rounded-[1.75rem] border border-[#cddde9] bg-white px-6 sm:px-8 py-2 shadow-[0_10px_28px_rgba(6,32,53,0.05)]">
                    <dl className="divide-y divide-[#e2ebf3] text-[14.5px]">
                      {project.source.security.map((item) => (
                        <div
                          key={item.title}
                          className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:gap-6"
                        >
                          <dt className="font-extrabold text-[#062035] sm:col-span-4">
                            {item.title}
                          </dt>
                          <dd className="leading-[1.62] text-[#062035]/80 sm:col-span-8">
                            {item.detail}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              )}

              {/* Forecasting & Algorithms — clean, scannable, human tone */}
              {project.source.algorithms &&
                project.source.algorithms.length > 0 && (
                  <div>
                    <h2 className="text-[1.4rem] sm:text-[1.65rem] font-extrabold tracking-[-0.03em] text-[#062035]">
                      How Forecasting Works
                    </h2>
                    <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                      {project.source.algorithms.map((algo) => (
                        <article
                          key={algo.title}
                          className="flex flex-col rounded-[1.5rem] border border-[#cddde9] bg-white p-6 shadow-[0_8px_24px_rgba(6,32,53,0.05)]"
                        >
                          <h3 className="text-[1.05rem] font-extrabold leading-snug tracking-[-0.02em] text-[#062035]">
                            {algo.title}
                          </h3>
                          <p className="mt-2 text-[14px] leading-[1.62] text-[#062035]/80">
                            {algo.summary}
                          </p>
                          {algo.formula && (
                            <pre className="mt-3.5 overflow-x-auto rounded-xl bg-[#062035] px-4 py-2.5 text-[12px] leading-[1.6] text-[#bfe4f9] font-mono [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                              <code>{algo.formula}</code>
                            </pre>
                          )}
                          <ul className="mt-3.5 space-y-1.5 text-[13.5px] leading-[1.55] text-[#062035]/78">
                            {algo.details.map((detail) => (
                              <li key={detail} className="flex items-start gap-2.5">
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0e6ca8]"
                                />
                                <span>{detail}</span>
                              </li>
                            ))}
                          </ul>
                        </article>
                      ))}
                    </div>
                  </div>
                )}

              {/* Project Structure */}
              {project.source.structures &&
                project.source.structures.length > 0 && (
                  <div>
                    <h2 className="text-[1.4rem] sm:text-[1.65rem] font-extrabold tracking-[-0.03em] text-[#062035]">
                      Project Structure
                    </h2>
                    <div className="mt-5 grid grid-cols-1 gap-4 lg:grid-cols-2">
                      {project.source.structures.map((st) => (
                        <div
                          key={st.label}
                          className="min-w-0 overflow-hidden rounded-[1.75rem] bg-[#062035] text-white"
                        >
                          <div className="border-b border-white/10 px-6 py-3.5 text-[12px] font-extrabold uppercase tracking-[0.14em] text-[#89c2e6]">
                            {st.label}
                          </div>
                          <pre className="overflow-x-auto p-6 text-[12px] sm:text-[12.5px] leading-[1.7] text-white/86 font-mono [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                            <code>{st.tree}</code>
                          </pre>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
            </motion.div>
          )}

          {activeTab === "evaluation" && (
            <motion.div
              key="evaluation"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-[780px]"
            >
              <h2 className="text-[1.5rem] sm:text-[1.75rem] font-extrabold tracking-[-0.03em] text-[#062035]">
                Research Evaluation
              </h2>
              <p className="mt-2 text-[14.5px] leading-[1.65] text-[#062035]/68">
                Evaluation findings and summary metrics for {project.name}.
              </p>

              {project.evaluationSummary ? (
                <div className="mt-6 rounded-[1.75rem] border border-[#dce6f0] bg-[#f7fbfe] p-7 text-[15px] leading-[1.75] text-[#062035]/80">
                  {project.evaluationSummary}
                </div>
              ) : (
                <div className="mt-6 flex flex-col items-center justify-center rounded-[1.75rem] border border-dashed border-[#c7d8e8] bg-[#f7fbfe] px-6 py-16 text-center">
                  <p className="text-[1.1rem] font-extrabold tracking-[-0.02em] text-[#062035]">
                    Coming soon
                  </p>
                  <p className="mt-1 text-[13.5px] text-[#062035]/55">
                    Evaluation results and documentation will be added here.
                  </p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Next Project Navigation */}
        <div className="mt-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-[#d8e3ee] pt-8">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-[14px] font-bold text-[#062035]/70 transition-colors hover:text-[#062035]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to all projects</span>
          </Link>

          <Link
            href={`/projects/${nextProject.slug}`}
            className="group inline-flex items-center gap-3 rounded-full bg-[#062035] px-6 py-3 text-[14px] font-bold text-white shadow-[0_10px_24px_rgba(6,32,53,0.16)] transition-colors hover:bg-[#0e476e]"
          >
            <span>Next: {nextProject.name}</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
        </section>
      </div>

      {/* Single Clean Wave into persistent FooterSection (#062035) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-px leading-none"
      >
        <svg
          viewBox="0 0 1440 72"
          preserveAspectRatio="none"
          className="block h-[42px] sm:h-[58px] w-full"
        >
          <path
            d="M0 36 C340 6, 720 66, 1080 34 C1260 18, 1380 38, 1440 30 V72 H0 Z"
            fill="#062035"
          />
        </svg>
      </div>
      {/* Zoom Lightbox for Architecture & ERD Diagrams */}
      <AnimatePresence>
        {zoomedDiagram && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setZoomedDiagram(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#062035]/82 p-4 sm:p-8 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={zoomedDiagram.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-[1200px] flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-[0_30px_80px_rgba(0,0,0,0.45)]"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[#e5eef5] px-6 py-4">
                <div>
                  <h3 className="text-[1.05rem] font-extrabold text-[#062035]">
                    {zoomedDiagram.title}
                  </h3>
                  <p className="mt-0.5 text-[13px] text-[#062035]/66">
                    {zoomedDiagram.subtitle}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setZoomedDiagram(null)}
                  aria-label="Close diagram preview"
                  className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#e5ebf1] text-[#062035] transition-colors hover:bg-[#062035] hover:text-white"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>
              <div className="flex-1 overflow-auto bg-[#f7fbfe] p-4 sm:p-6">
                <img
                  src={zoomedDiagram.src}
                  alt={zoomedDiagram.title}
                  className="mx-auto max-h-[72vh] w-auto object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
