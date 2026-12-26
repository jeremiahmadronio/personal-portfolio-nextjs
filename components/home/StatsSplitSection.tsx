import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PROJECTS } from "@/lib/projects";
import { CERTIFICATIONS } from "@/lib/certifications";

const IS_FREELANCE_MODE =
  process.env.NEXT_PUBLIC_PORTFOLIO_MODE?.toLowerCase() === "freelance";

const SHOW_CONTACT =
  process.env.NEXT_PUBLIC_SHOW_CONTACT?.toLowerCase() !== "false";

export default function StatsSplitSection() {
  const workStats = [
    {
      value: String(PROJECTS.length),
      label: "Projects",
      sub: "Shown end to end",
      featured: true,
    },
    {
      value: String(CERTIFICATIONS.length),
      label: "Certifications",
      sub: "Security, cloud, Java & SAP",
      featured: false,
    },
    {
      value: "6+",
      label: "Core tools",
      sub: "Java, Spring, React & SQL",
      featured: false,
    },
    {
      value: "1",
      label: "Full-stack dev",
      sub: "From schema to live UI",
      featured: false,
    },
  ];

  const freelanceStats = [
    {
      value: "25+",
      label: "Problems solved",
      sub: "Fixes, scripts & client gigs",
      featured: true,
    },
    {
      value: "5+",
      label: "Projects shipped",
      sub: "Some under NDA (non-disclosure agreement)",
      featured: false,
    },
    {
      value: String(CERTIFICATIONS.length),
      label: "Certifications",
      sub: "Security, cloud, Java & SAP",
      featured: false,
    },
    {
      value: "10+",
      label: "Tools used",
      sub: "React, Python, WordPress & more",
      featured: false,
    },
  ];

  const stats = IS_FREELANCE_MODE ? freelanceStats : workStats;

  return (
    <section className="relative w-full overflow-hidden bg-white py-16 sm:py-22">
      {/* Subtle 52px blueprint square grid matching About & Blog */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(14,71,110,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(14,71,110,0.04) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 16%, black 84%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 16%, black 84%, transparent 100%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1060px] px-6 sm:px-10">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy */}
          <div className="lg:col-span-6">
            <h2 className="text-[2.1rem] sm:text-[2.65rem] font-extrabold leading-[1.08] tracking-[-0.035em] text-[#062035]">
              {IS_FREELANCE_MODE ? (
                <>
                  Ready to help,
                  <br />
                  big build or quick fix.
                </>
              ) : (
                <>
                  Built with care,
                  <br />
                  from database to UI.
                </>
              )}
            </h2>
            <p className="mt-4 max-w-md text-[15.5px] leading-[1.68] text-[#062035]/68">
              {IS_FREELANCE_MODE
                ? "Whether you need a web app from scratch, a bug tracked down, or a slow feature cleaned up, I keep things clear and get it done."
                : "I like building software that's easy to read, well protected, and simple for the next person on the team to work on."}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href={SHOW_CONTACT ? "/contact" : "/services"}
                className="group inline-flex items-center gap-2 rounded-full bg-[#062035] px-6 py-3 text-[13.5px] font-bold text-white transition-colors hover:bg-[#0e476e]"
              >
                <span>
                  {SHOW_CONTACT
                    ? IS_FREELANCE_MODE
                      ? "Start a project"
                      : "Get in touch"
                    : "View services"}
                </span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center rounded-full bg-[#e5ebf1] px-6 py-3 text-[13.5px] font-bold text-[#062035] transition-colors hover:bg-[#d6e2ed]"
              >
                About me
              </Link>
            </div>
          </div>

          {/* Right 2x2 Stat Bento Grid */}
          <div className="grid grid-cols-2 gap-4 lg:col-span-6">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className={`flex flex-col justify-between rounded-[1.75rem] p-6 sm:p-7 transition-transform duration-200 hover:-translate-y-0.5 ${
                  stat.featured
                    ? "bg-[#062035] text-white"
                    : "bg-[#f3f7fa] text-[#062035]"
                }`}
              >
                <span
                  className={`text-[2.2rem] sm:text-[2.6rem] font-extrabold leading-none tracking-[-0.035em] ${
                    stat.featured ? "text-[#89c2e6]" : "text-[#062035]"
                  }`}
                >
                  {stat.value}
                </span>
                <div className="mt-7">
                  <p
                    className={`text-[14px] font-extrabold ${
                      stat.featured ? "text-white" : "text-[#062035]"
                    }`}
                  >
                    {stat.label}
                  </p>
                  <p
                    className={`mt-0.5 text-[12.5px] leading-[1.45] ${
                      stat.featured ? "text-white/70" : "text-[#062035]/58"
                    }`}
                  >
                    {stat.sub}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
