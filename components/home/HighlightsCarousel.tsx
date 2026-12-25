"use client";

import { useRef } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

const HIGHLIGHTS = [
  {
    tag: "Hackathon",
    quote:
      "Built and pitched eScholar with Team Fakebitz, finishing among the Top 30 Finalist Teams out of 106 competing teams and over 1,500 individual registrants.",
    title: "eGovPH Hackathon 2026",
    sub: "DICT Philippines · Sep 2026",
    initial: "E",
    href: "/about/certifications/egovph-hackathon-2026",
  },
  {
    tag: "Project Demo",
    quote:
      "Presented SerbisyoKo directly to Barangay Ugong officials to streamline multi-department document requests and resident workflows.",
    title: "SerbisyoKo System Walkthrough",
    sub: "Barangay Ugong · 2026",
    initial: "S",
    href: "/projects/serbisyoko",
  },
  {
    tag: "Security",
    quote:
      "Completed all 12 modules from basic cyber attacks to web application penetration testing and passed the official EC-Council E|HE examination.",
    title: "Ethical Hacking Essentials",
    sub: "EC-Council · Dec 2026",
    initial: "C",
    href: "/about/certifications/ethical-hacking-essentials",
  },
  {
    tag: "Cloud",
    quote:
      "Completed 20 hours of guided AWS Academy modules and hands-on lab tasks covering compute, storage, networking, and IAM security basics.",
    title: "AWS Cloud Foundations",
    sub: "AWS Academy · Dec 2026",
    initial: "A",
    href: "/about/certifications/aws-academy-cloud-foundations",
  },
  {
    tag: "ERP",
    quote:
      "Hands-on enterprise system training across SD, MM, PP, FI, and CO modules of SAP S/4HANA using Global Bike through STI College.",
    title: "SAP S/4HANA (Global Bike)",
    sub: "SAP University Alliances · Jun 2025",
    initial: "S",
    href: "/about/certifications/sap-s4hana",
  },
];

export default function HighlightsCarousel() {
  const trackRef = useRef<HTMLDivElement | null>(null);

  const scrollTrack = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const step = el.firstElementChild
      ? (el.firstElementChild as HTMLElement).offsetWidth + 20
      : 340;
    if (direction === 1 && el.scrollLeft + el.clientWidth >= el.scrollWidth - 10) {
      el.scrollTo({ left: 0, behavior: "smooth" });
    } else if (direction === -1 && el.scrollLeft <= 10) {
      el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
    } else {
      el.scrollBy({ left: step * direction, behavior: "smooth" });
    }
  };

  return (
    <section className="relative w-full overflow-hidden bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1060px] px-6 sm:px-10">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-[2rem] sm:text-[2.45rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#062035]">
              Highlights &amp; milestones
            </h2>
            <p className="mt-2 text-[14px] text-[#062035]/60">
              Verified achievements, demos, and hands-on training.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => scrollTrack(-1)}
              aria-label="Previous highlight"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#e5ebf1] text-[#062035] transition-colors hover:bg-[#062035] hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollTrack(1)}
              aria-label="Next highlight"
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#e5ebf1] text-[#062035] transition-colors hover:bg-[#062035] hover:text-white"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Peeking card carousel matching screenshot */}
        <div
          ref={trackRef}
          className="mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {HIGHLIGHTS.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              className="group flex w-[84%] shrink-0 snap-start flex-col justify-between rounded-[1.75rem] bg-[#f3f7fa] p-6 sm:w-[46%] lg:w-[31.8%] transition-all duration-200 hover:-translate-y-1 hover:bg-[#eaf2f8]"
            >
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0e6ca8]">
                  {item.tag}
                </span>
                <p className="mt-3 text-[14px] leading-[1.65] text-[#062035]/78">
                  {item.quote}
                </p>
              </div>

              <div className="mt-6 flex items-center gap-3">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#062035] text-[13px] font-extrabold text-[#89c2e6]">
                  {item.initial}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[13.5px] font-extrabold text-[#062035] transition-colors group-hover:text-[#0e476e]">
                    {item.title}
                  </p>
                  <p className="truncate text-[12px] text-[#062035]/58">
                    {item.sub}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
