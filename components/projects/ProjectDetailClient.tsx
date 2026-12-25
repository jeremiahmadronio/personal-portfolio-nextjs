/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import DetailHeroLayout from "@/components/ui/DetailHeroLayout";
import UnderlineTabs, { type TabItem } from "@/components/ui/UnderlineTabs";
import { type ProjectCaseStudy } from "@/lib/projects";

type DetailTab =
  | "overview"
  | "architecture"
  | "screenshots"
  | "demo"
  | "evaluation";

const TABS: TabItem<DetailTab>[] = [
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
  const roles = project.roles ?? [];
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
          tabs={TABS}
          activeTab={activeTab}
          onChange={setActiveTab}
          ariaLabel="Project details sections"
          layoutId="project-detail-active-tab"
        />
      </section>

      {/* 3. Tab Content */}
      <section className="relative mx-auto max-w-[1160px] px-6 sm:px-10 pt-8 pb-24 sm:pt-10 sm:pb-32">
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

              {/* Tech Stack — clean horizontal hairline rows */}
              <div>
                <h2 className="text-[1.5rem] sm:text-[1.75rem] font-extrabold tracking-[-0.03em] text-[#062035]">
                  Tech Stack
                </h2>
                <dl className="mt-5 divide-y divide-[#d8e3ee] border-t border-b border-[#d8e3ee] text-[14.5px]">
                  <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:gap-4">
                    <dt className="font-extrabold text-[#062035] sm:col-span-4">
                      Backend
                    </dt>
                    <dd className="text-[#062035]/75 sm:col-span-8">
                      Java, Spring Boot, REST APIs
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:gap-4">
                    <dt className="font-extrabold text-[#062035] sm:col-span-4">
                      Database
                    </dt>
                    <dd className="text-[#062035]/75 sm:col-span-8">
                      PostgreSQL
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:gap-4">
                    <dt className="font-extrabold text-[#062035] sm:col-span-4">
                      Frontend
                    </dt>
                    <dd className="text-[#062035]/75 sm:col-span-8">
                      React, TypeScript
                    </dd>
                  </div>
                  <div className="grid grid-cols-1 gap-1 py-4 sm:grid-cols-12 sm:gap-4">
                    <dt className="font-extrabold text-[#062035] sm:col-span-4">
                      Security / Access
                    </dt>
                    <dd className="text-[#062035]/75 sm:col-span-8">
                      Role-based access control, Spring Security, JWT
                    </dd>
                  </div>
                </dl>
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
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {ARCH_FLOW.map((layer) => (
                  <div
                    key={layer.step}
                    className="rounded-2xl border border-[#dce6f0] bg-[#f7fbfe] p-6"
                  >
                    <span className="text-[11px] font-extrabold tracking-[0.14em] text-[#0e6ca8]">
                      {layer.step}
                    </span>
                    <h3 className="mt-2 text-[1.1rem] font-extrabold text-[#062035]">
                      {layer.title}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#062035]/70">
                      {layer.desc}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#dce6f0] bg-white p-6">
                <div className="flex flex-wrap items-center gap-2.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech.name}
                      className="inline-flex items-center gap-2 rounded-full border border-[#dce6f0] bg-[#f7fbfe] px-3.5 py-1.5 text-[13px] font-bold text-[#062035]"
                    >
                      <img
                        src={tech.iconUrl}
                        alt={tech.name}
                        width={16}
                        height={16}
                        loading="lazy"
                        className="h-4 w-4 object-contain"
                      />
                      <span>{tech.name}</span>
                    </span>
                  ))}
                </div>

                <Link
                  href="/architecture"
                  className="inline-flex items-center gap-1.5 text-[13.5px] font-bold text-[#0e6ca8] transition-colors hover:text-[#062035]"
                >
                  <span>Explore full architecture</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>
          )}

          {activeTab === "screenshots" && (
            <motion.div
              key="screenshots"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="space-y-6"
            >
              {screenshots.map((shot) => (
                <div
                  key={shot.src}
                  style={{ backgroundImage: project.cardBg }}
                  className="relative aspect-[16/9] w-full overflow-hidden rounded-[2rem] border border-[#062035]/10 shadow-[0_24px_60px_rgba(6,32,53,0.14)]"
                >
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    fill
                    priority
                    sizes="(max-width: 1200px) 95vw, 1100px"
                    className="object-contain p-6 sm:p-10"
                  />
                </div>
              ))}
            </motion.div>
          )}

          {activeTab === "demo" && (
            <motion.div
              key="demo"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-[820px]"
            >
              <h2 className="text-[1.5rem] sm:text-[1.75rem] font-extrabold tracking-[-0.03em] text-[#062035]">
                Demo Video
              </h2>
              <p className="mt-2 text-[14.5px] leading-[1.65] text-[#062035]/68">
                A short walkthrough of {project.name} in action.
              </p>

              {project.videoUrl ? (
                <div className="mt-6 aspect-[16/9] w-full overflow-hidden rounded-[1.75rem] border border-[#dce6f0] bg-[#062035] shadow-[0_20px_50px_rgba(6,32,53,0.12)]">
                  <iframe
                    src={project.videoUrl}
                    title={`${project.name} demo video`}
                    className="h-full w-full"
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
    </main>
  );
}
