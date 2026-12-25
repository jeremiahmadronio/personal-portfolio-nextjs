"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { PROJECTS } from "@/lib/projects";

export default function FeaturedProjectsSlider() {
  const [index, setIndex] = useState(0);
  const project = PROJECTS[index];

  const handlePrev = () => {
    setIndex((prev) => (prev <= 0 ? PROJECTS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setIndex((prev) => (prev >= PROJECTS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section className="relative w-full overflow-hidden bg-[#e5ebf1] py-16 sm:py-22">
      {/* Subtle 52px blueprint square grid matching About & Blog */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(14,71,110,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(14,71,110,0.05) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 16%, black 84%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 16%, black 84%, transparent 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1060px] px-6 sm:px-10">
        <div className="text-center">
          <h2 className="text-[2rem] sm:text-[2.45rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#062035]">
            What I&apos;ve built
          </h2>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={project.slug}
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -18 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 grid grid-cols-1 items-center gap-7 rounded-[2rem] bg-white p-5 sm:p-7 shadow-[0_18px_46px_rgba(6,32,53,0.07)] lg:grid-cols-12"
          >
            {/* Left Mockup Frame */}
            <div
              style={{ backgroundImage: project.cardBg }}
              className="relative aspect-[16/10] w-full overflow-hidden rounded-[1.5rem] lg:col-span-6"
            >
              <Image
                src={project.mockup}
                alt={project.title}
                fill
                sizes="(max-width: 1024px) 92vw, 480px"
                className="object-contain p-4 sm:p-6"
              />
            </div>

            {/* Right Clean Details */}
            <div className="flex flex-col justify-between px-1 sm:px-2 lg:col-span-6">
              <div>
                <h3 className="text-[1.55rem] sm:text-[1.85rem] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#062035]">
                  {project.title}
                </h3>
                <p className="mt-3 text-[14.5px] sm:text-[15px] leading-[1.65] text-[#062035]/68">
                  {project.tagline}
                </p>

                <dl className="mt-6 divide-y divide-[#e8eff6] text-[13.5px]">
                  <div className="flex items-center justify-between gap-4 py-2.5">
                    <dt className="font-medium text-[#062035]/58">Type</dt>
                    <dd className="font-bold text-[#062035]">
                      {project.category}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-2.5">
                    <dt className="font-medium text-[#062035]/58">Status</dt>
                    <dd className="font-bold text-[#062035]">
                      {project.status}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-2.5">
                    <dt className="font-medium text-[#062035]/58">
                      Built with
                    </dt>
                    <dd className="text-right font-bold text-[#062035]">
                      {project.stack
                        .slice(0, 3)
                        .map((s) => s.name)
                        .join(", ")}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="mt-5">
                <Link
                  href={`/projects/${project.slug}`}
                  className="group inline-flex items-center gap-1.5 border-b border-[#062035]/35 pb-0.5 text-[13.5px] font-bold text-[#062035] transition-colors hover:border-[#0e476e] hover:text-[#0e476e]"
                >
                  <span>View project</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Clean Centered Pagination */}
        <div className="mt-7 flex items-center justify-center gap-4">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous project"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-white text-[#062035] shadow-[0_6px_16px_rgba(6,32,53,0.08)] transition-colors hover:bg-[#062035] hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <span className="text-[13px] font-bold text-[#062035]/70">
            {index + 1} of {PROJECTS.length}
          </span>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next project"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#062035] text-white shadow-[0_6px_16px_rgba(6,32,53,0.16)] transition-colors hover:bg-[#0e476e]"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
