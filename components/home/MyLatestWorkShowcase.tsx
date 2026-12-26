"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { PROJECTS } from "@/lib/projects";

const COL_A_COLORS = ["#062035", "#89c2e6", "#e5ebf1"];
const COL_B_COLORS = ["#e5ebf1", "#0e476e", "#89c2e6"];
const COL_C_COLORS = ["#0e476e", "#062035", "#e5ebf1"];

export default function MyLatestWorkShowcase() {
  const buildColumn = (offset: number, colors: string[], prefix: string) =>
    Array.from({ length: 3 }, (_, i) => ({
      project: PROJECTS[(i + offset) % PROJECTS.length],
      bg: colors[i % colors.length],
      id: `${prefix}-${i}`,
    }));

  const col1 = buildColumn(0, COL_A_COLORS, "c1");
  const col2 = buildColumn(1, COL_B_COLORS, "c2");
  const col3 = buildColumn(2, COL_C_COLORS, "c3");

  return (
    <section className="relative w-full overflow-hidden bg-white py-16 sm:py-20">
      <style>{`
        @keyframes latestWorkUp {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(0, -50%, 0); }
        }
        @keyframes latestWorkDown {
          0% { transform: translate3d(0, -50%, 0); }
          100% { transform: translate3d(0, 0, 0); }
        }
        .latest-col-up {
          animation: latestWorkUp 24s linear infinite;
          will-change: transform;
        }
        .latest-col-down {
          animation: latestWorkDown 28s linear infinite;
          will-change: transform;
        }
        .latest-col-up-fast {
          animation: latestWorkUp 22s linear infinite;
          will-change: transform;
        }
      `}</style>

      <div className="relative z-20 mx-auto max-w-[1160px] px-6 sm:px-10 text-center">
        <h2 className="text-[2.1rem] sm:text-[2.65rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#062035]">
          My latest work
        </h2>
        <p className="mx-auto mt-3 max-w-md text-[14.5px] sm:text-[15px] leading-[1.6] text-[#062035]/65">
          Full-stack web systems and dashboards, each designed and built end to
          end.
        </p>
      </div>

      {/* Tilted 3-column UP & DOWN continuous auto-scrolling mockup wall (non-clickable, pure GPU CSS) */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none relative mx-auto mt-8 h-[400px] w-full max-w-[1260px] overflow-hidden sm:h-[470px] lg:h-[520px]"
      >
        <div className="absolute inset-x-[-8%] top-[-14%] bottom-[-14%] grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6 -rotate-[7deg]">
          {/* Column 1 — drifts UP */}
          <div className="flex flex-col gap-4 sm:gap-6 latest-col-up">
            {[...col1, ...col1].map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                style={{ backgroundColor: item.bg }}
                className="relative block aspect-[16/10] w-full shrink-0 overflow-hidden rounded-[1.5rem] p-3 shadow-[0_16px_38px_rgba(6,32,53,0.14)]"
              >
                <div className="relative h-full w-full overflow-hidden rounded-xl">
                  <Image
                    src={item.project.mockup}
                    alt={item.project.title}
                    fill
                    sizes="(max-width: 640px) 46vw, 380px"
                    className="object-contain p-1"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Column 2 — drifts DOWN */}
          <div className="flex flex-col gap-4 sm:gap-6 latest-col-down">
            {[...col2, ...col2].map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                style={{ backgroundColor: item.bg }}
                className="relative block aspect-[16/10] w-full shrink-0 overflow-hidden rounded-[1.5rem] p-3 shadow-[0_16px_38px_rgba(6,32,53,0.14)]"
              >
                <div className="relative h-full w-full overflow-hidden rounded-xl">
                  <Image
                    src={item.project.mockup}
                    alt={item.project.title}
                    fill
                    sizes="(max-width: 640px) 46vw, 380px"
                    className="object-contain p-1"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Column 3 — drifts UP (tablet/desktop) */}
          <div className="hidden sm:flex flex-col gap-4 sm:gap-6 latest-col-up-fast">
            {[...col3, ...col3].map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                style={{ backgroundColor: item.bg }}
                className="relative block aspect-[16/10] w-full shrink-0 overflow-hidden rounded-[1.5rem] p-3 shadow-[0_16px_38px_rgba(6,32,53,0.14)]"
              >
                <div className="relative h-full w-full overflow-hidden rounded-xl">
                  <Image
                    src={item.project.mockup}
                    alt={item.project.title}
                    fill
                    sizes="380px"
                    className="object-contain p-1"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Soft white vignette fade masks on all 4 edges */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-24 bg-gradient-to-b from-white to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-24 bg-gradient-to-t from-white to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 sm:w-36 bg-gradient-to-r from-white to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 sm:w-36 bg-gradient-to-l from-white to-transparent"
        />
      </div>

      {/* Centered action buttons */}
      <div className="relative z-20 mt-6 flex flex-wrap items-center justify-center gap-3 px-6">
        <Link
          href="/projects"
          className="group inline-flex items-center gap-2 rounded-full bg-[#062035] px-6 py-3 text-[13.5px] font-bold text-white transition-colors hover:bg-[#0e476e]"
        >
          <span>Explore my work</span>
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </Link>
        <Link
          href={
            process.env.NEXT_PUBLIC_SHOW_CONTACT?.toLowerCase() !== "false"
              ? "/contact"
              : "/services"
          }
          className="inline-flex items-center rounded-full bg-[#e5ebf1] px-6 py-3 text-[13.5px] font-bold text-[#062035] transition-colors hover:bg-[#d6e2ed]"
        >
          {process.env.NEXT_PUBLIC_SHOW_CONTACT?.toLowerCase() !== "false"
            ? "Start a project"
            : "View services"}
        </Link>
      </div>
    </section>
  );
}
