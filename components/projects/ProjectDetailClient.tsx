/* eslint-disable @next/next/no-img-element */
"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import DetailHeroLayout from "@/components/ui/DetailHeroLayout";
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
      {/* 1. Reusable Case Study Header + AT A GLANCE Card */}
      <DetailHeroLayout
        backHref="/projects"
        backLabel="All projects"
        eyebrow="Case Study"
        title={project.title}
        description={project.tagline}
        statValue={project.statValue}
        statLabel={project.statLabel}
        glanceRows={[
          { label: "Status", value: project.status },
          { label: "Year", value: project.year },
          { label: "Category", value: project.category },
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
