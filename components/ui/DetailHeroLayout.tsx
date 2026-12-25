import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export interface DetailGlanceRow {
  label: string;
  value: React.ReactNode;
}

interface DetailHeroLayoutProps {
  backHref: string;
  backLabel: string;
  eyebrow?: string;
  title: string;
  description: string;
  statValue?: string;
  statLabel?: string;
  glanceTitle?: string;
  glanceRows: DetailGlanceRow[];
  glanceFooter?: React.ReactNode;
  glanceBadge?: React.ReactNode;
  leftFooter?: React.ReactNode;
  tabsSlot?: React.ReactNode;
  glanceVariant?: "light" | "ocean";
  showSkyWave?: boolean;
}

export default function DetailHeroLayout({
  backHref,
  backLabel,
  eyebrow,
  title,
  description,
  statValue,
  statLabel,
  glanceTitle = "At a glance",
  glanceRows,
  glanceFooter,
  glanceBadge,
  leftFooter,
  tabsSlot,
  glanceVariant = "light",
  showSkyWave = false,
}: DetailHeroLayoutProps) {
  const isOcean = glanceVariant === "ocean";
  return (
    <section
      className={`relative isolate w-full pt-28 sm:pt-32 ${
        showSkyWave ? "bg-[#e5ebf1] pb-4 sm:pb-6" : "pb-10 sm:pb-14"
      }`}
    >
      {showSkyWave ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(14,71,110,0.042) 1px, transparent 1px), linear-gradient(to bottom, rgba(14,71,110,0.042) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
            maskImage:
              "linear-gradient(to bottom, black 0%, black 75%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black 0%, black 75%, transparent 100%)",
          }}
        />
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[420px]"
          style={{
            background:
              "radial-gradient(ellipse 65% 65% at 15% 0%, rgba(183, 223, 247, 0.35) 0%, rgba(255, 255, 255, 0) 70%)",
          }}
        />
      )}

      <div className="relative z-10 mx-auto max-w-[1160px] px-6 sm:px-10">
        <Link
          href={backHref}
          className="inline-flex items-center gap-2 rounded-full border border-[#d6e2ed] bg-white px-4 py-1.5 text-[13px] font-bold text-[#062035] shadow-[0_4px_12px_rgba(6,32,53,0.04)] transition-colors hover:bg-[#f4f8fc]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>{backLabel}</span>
        </Link>

        <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Heading + Key Highlight Tile */}
          <div className="lg:col-span-7">
            {eyebrow && (
              <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#0e6ca8]">
                {eyebrow}
              </p>
            )}
            <h1
              className={`${
                eyebrow ? "mt-2.5" : ""
              } text-[2.4rem] sm:text-[3.25rem] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#062035]`}
            >
              {title}
            </h1>
            <p className="mt-4 max-w-xl text-[15.5px] sm:text-[16.5px] leading-[1.68] text-[#062035]/72">
              {description}
            </p>

            {statValue && (
              <div className="mt-8 inline-flex max-w-[260px] flex-col rounded-2xl bg-[#062035] px-6 py-5 text-white shadow-[0_14px_30px_rgba(6,32,53,0.16)]">
                <span className="text-[2.15rem] font-extrabold leading-none tracking-[-0.03em] text-[#89c2e6]">
                  {statValue}
                </span>
                {statLabel && (
                  <span className="mt-2 text-[13px] leading-[1.45] text-white/80">
                    {statLabel}
                  </span>
                )}
              </div>
            )}

            {leftFooter && <div className="mt-7">{leftFooter}</div>}
          </div>

          {/* Right: Reusable Summary Card */}
          <aside className="lg:col-span-5 lg:pl-8">
            <div
              className={
                isOcean
                  ? "relative rounded-[2rem] bg-[#0e476e] p-7 sm:p-8 text-white transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_24px_50px_rgba(14,71,110,0.28)]"
                  : "relative rounded-3xl border border-[#dce6f0] bg-white p-6 sm:p-7 text-[#062035] shadow-[0_18px_46px_rgba(6,32,53,0.06)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_24px_54px_rgba(6,32,53,0.1)]"
              }
            >
              {glanceBadge}
              <p
                className={`text-[11px] font-extrabold uppercase tracking-[0.18em] ${
                  isOcean ? "text-[#b7dff7]" : "text-[#062035]/50"
                }`}
              >
                {glanceTitle}
              </p>

              <dl
                className={`mt-4 divide-y text-[14px] ${
                  isOcean ? "divide-white/14" : "divide-[#e8eff6]"
                }`}
              >
                {glanceRows.map((row) => (
                  <div
                    key={row.label}
                    className={`flex items-center justify-between gap-4 py-3.5 rounded-lg transition-colors duration-150 ${
                      isOcean
                        ? "px-2.5 -mx-2.5 hover:bg-white/[0.08]"
                        : "px-2 -mx-2 hover:bg-[#f6fafd]"
                    }`}
                  >
                    <dt
                      className={`shrink-0 font-medium ${
                        isOcean ? "text-white/70" : "text-[#062035]/60"
                      }`}
                    >
                      {row.label}
                    </dt>
                    <dd
                      className={`text-right font-bold ${
                        isOcean ? "text-white" : "text-[#062035]"
                      }`}
                    >
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>

              {glanceFooter && <div className="mt-6">{glanceFooter}</div>}
            </div>
          </aside>
        </div>

        {tabsSlot && <div className="mt-10">{tabsSlot}</div>}
      </div>

      {showSkyWave && (
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 84"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-[-1px] -z-10 h-[76px] w-full sm:h-[96px]"
        >
          <path
            d="M0 32 C340 58, 720 6, 1100 38 C1280 52, 1380 28, 1440 30 V84 H0 Z"
            fill="#ffffff"
          />
        </svg>
      )}
    </section>
  );
}
