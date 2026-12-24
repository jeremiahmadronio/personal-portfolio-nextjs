/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { type ProjectCaseStudy } from "@/lib/projects";

export default function ProjectDetailClient({
  project,
  nextProject,
}: {
  project: ProjectCaseStudy;
  nextProject: ProjectCaseStudy;
}) {
  return (
    <main className="relative w-full overflow-x-clip bg-white text-[#062035]">
      {/* 1. Case Study Header + AT A GLANCE Card */}
      <section className="relative isolate w-full pt-28 pb-10 sm:pt-36 sm:pb-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[420px]"
          style={{
            background:
              "radial-gradient(ellipse 65% 65% at 15% 0%, rgba(183, 223, 247, 0.35) 0%, rgba(255, 255, 255, 0) 70%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1160px] px-6 sm:px-10">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 rounded-full border border-[#d6e2ed] bg-white px-4 py-1.5 text-[13px] font-bold text-[#062035] shadow-[0_4px_12px_rgba(6,32,53,0.04)] transition-colors hover:bg-[#f4f8fc]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>All projects</span>
          </Link>

          <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left Heading + Key Stat Highlight */}
            <div className="lg:col-span-7">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#0e6ca8]">
                Case Study
              </p>
              <h1 className="mt-2.5 text-[2.4rem] sm:text-[3.25rem] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#062035]">
                {project.title}
              </h1>
              <p className="mt-4 max-w-xl text-[15.5px] sm:text-[16.5px] leading-[1.68] text-[#062035]/72">
                {project.tagline}
              </p>

              {/* Key Metric Tile (#062035 with #89c2e6 Ocean Accent) */}
              <div className="mt-8 inline-flex max-w-[260px] flex-col rounded-2xl bg-[#062035] px-6 py-5 text-white shadow-[0_14px_30px_rgba(6,32,53,0.16)]">
                <span className="text-[2.15rem] font-extrabold leading-none tracking-[-0.03em] text-[#89c2e6]">
                  {project.statValue}
                </span>
                <span className="mt-2 text-[13px] leading-[1.45] text-white/80">
                  {project.statLabel}
                </span>
              </div>
            </div>

            {/* Right: AT A GLANCE Card */}
            <aside className="lg:col-span-5 lg:pl-8">
              <div className="rounded-3xl border border-[#dce6f0] bg-white p-6 sm:p-7 shadow-[0_18px_46px_rgba(6,32,53,0.06)]">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#062035]/50">
                  At a glance
                </p>

                <dl className="mt-4 divide-y divide-[#e8eff6] text-[14px]">
                  <div className="flex items-center justify-between py-3.5">
                    <dt className="font-medium text-[#062035]/60">Status</dt>
                    <dd className="font-extrabold text-[#062035]">
                      {project.status}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between py-3.5">
                    <dt className="font-medium text-[#062035]/60">Year</dt>
                    <dd className="font-extrabold text-[#062035]">
                      {project.year}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between py-3.5">
                    <dt className="font-medium text-[#062035]/60">Category</dt>
                    <dd className="font-extrabold text-[#062035]">
                      {project.category}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between py-3.5">
                    <dt className="font-medium text-[#062035]/60">Stack</dt>
                    <dd>
                      <Link
                        href="/architecture#stack"
                        className="font-bold text-[#0e6ca8] underline decoration-[#0e6ca8]/35 underline-offset-4 hover:text-[#062035]"
                      >
                        Full Architecture
                      </Link>
                    </dd>
                  </div>
                </dl>

                {/* Colored Devicon Tech Badges */}
                <div className="mt-4 flex flex-wrap items-center gap-2 pt-2">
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
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* 2. Large Device Mockup Showcase */}
      <section className="mx-auto max-w-[1160px] px-6 sm:px-10 py-4 sm:py-6">
        <div
          style={{ backgroundImage: project.cardBg }}
          className="relative aspect-[16/9] w-full overflow-hidden rounded-[2rem] border border-[#062035]/10 shadow-[0_28px_70px_rgba(6,32,53,0.16)]"
        >
          <Image
            src={project.mockup}
            alt={`${project.title} full showcase`}
            fill
            priority
            sizes="(max-width: 1200px) 95vw, 1100px"
            className="object-contain p-6 sm:p-12"
          />
        </div>
      </section>

      {/* 3. Editorial Case Study Rows (01 / 02 / 03) */}
      <section className="relative mx-auto max-w-[1160px] px-6 sm:px-10 pt-10 pb-28 sm:pt-14 sm:pb-36">
        <div className="divide-y divide-[#d8e3ee]">
          {/* 01 The challenge */}
          <div className="grid grid-cols-1 gap-4 py-10 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-4">
              <span className="text-[11.5px] font-extrabold tracking-[0.14em] text-[#0e6ca8]">
                01
              </span>
              <h2 className="mt-1 text-[1.6rem] sm:text-[1.85rem] font-extrabold tracking-[-0.025em] text-[#062035]">
                The challenge
              </h2>
            </div>
            <p className="md:col-span-8 text-[15.5px] sm:text-[16.5px] leading-[1.72] text-[#062035]/78 max-w-2xl">
              {project.challenge}
            </p>
          </div>

          {/* 02 The approach */}
          <div className="grid grid-cols-1 gap-4 py-10 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-4">
              <span className="text-[11.5px] font-extrabold tracking-[0.14em] text-[#0e6ca8]">
                02
              </span>
              <h2 className="mt-1 text-[1.6rem] sm:text-[1.85rem] font-extrabold tracking-[-0.025em] text-[#062035]">
                The approach
              </h2>
            </div>
            <p className="md:col-span-8 text-[15.5px] sm:text-[16.5px] leading-[1.72] text-[#062035]/78 max-w-2xl">
              {project.approach}
            </p>
          </div>

          {/* 03 Key features */}
          <div className="grid grid-cols-1 gap-4 py-10 md:grid-cols-12 md:gap-8">
            <div className="md:col-span-4">
              <span className="text-[11.5px] font-extrabold tracking-[0.14em] text-[#0e6ca8]">
                03
              </span>
              <h2 className="mt-1 text-[1.6rem] sm:text-[1.85rem] font-extrabold tracking-[-0.025em] text-[#062035]">
                Key features
              </h2>
            </div>
            <ul className="md:col-span-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {project.features.map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-2.5 text-[15px] leading-[1.55] text-[#062035]/85"
                >
                  <span className="mt-1 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-[#062035] text-white">
                    <Check className="h-2.5 w-2.5 stroke-[3]" />
                  </span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Next Project Navigation */}
        <div className="mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-[#d8e3ee] pt-8">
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
