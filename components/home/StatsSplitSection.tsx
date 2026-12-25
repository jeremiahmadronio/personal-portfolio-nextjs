import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PROJECTS } from "@/lib/projects";
import { CERTIFICATIONS } from "@/lib/certifications";

export default function StatsSplitSection() {
  const stats = [
    {
      value: String(PROJECTS.length),
      label: "Projects",
      sub: "Built and shown in full",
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
      label: "Engineer",
      sub: "From schema to live UI",
      featured: false,
    },
  ];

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
              Designed, built,
              <br />
              and secured.
            </h2>
            <p className="mt-4 max-w-md text-[15.5px] leading-[1.68] text-[#062035]/68">
              I focus on clear backend structure, practical application
              security, and clean interfaces so real web systems stay simple to
              use and easy to maintain.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-[#062035] px-6 py-3 text-[13.5px] font-bold text-white transition-colors hover:bg-[#0e476e]"
              >
                <span>Start a project</span>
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
