"use client";

import { useRef } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

const TESTIMONIALS = [
  {
    tag: "Hackathon Teammate",
    quote:
      "We only had a short time for the hackathon, so Jeremiah helped us plan the software and focus on the main MVP features first. That kept us on track and helped us finish a working app.",
    name: "Jon Rovhic Sohitado",
    role: "Teammate · eGovPH Hackathon",
    initial: "J",
  },
  {
    tag: "Client Project",
    quote:
      "Jeremiah really helped our business get our inventory and daily sales in order. He's easy to talk to, listens well, and suggests practical ideas we didn't even think of.",
    name: "Philip Dizon",
    role: "Client · Jonbrix",
    initial: "P",
  },
  {
    tag: "System Testing",
    quote:
      "Jeremiah helped us test our system before our defense. He carefully checked each flow, spotted bugs and errors we missed, and gave clear suggestions on how to fix them.",
    name: "Jaspher Mangalinog",
    role: "Capstone Group · System Tester",
    initial: "J",
  },
  {
    tag: "Mentorship",
    quote:
      "I already knew basic programming, but I had no idea how to connect the frontend, backend, and database. Jeremiah walked me through the dev basics until I could build full projects on my own.",
    name: "Kyle Fernandez",
    role: "Peer Developer · Mentee",
    initial: "K",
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
    if (
      direction === 1 &&
      el.scrollLeft + el.clientWidth >= el.scrollWidth - 10
    ) {
      el.scrollTo({ left: 0, behavior: "smooth" });
    } else if (direction === -1 && el.scrollLeft <= 10) {
      el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
    } else {
      el.scrollBy({ left: step * direction, behavior: "smooth" });
    }
  };

  return (
    <section className="relative w-full overflow-hidden bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1120px] px-6 sm:px-10">
        <div>
          <h2 className="text-[2rem] sm:text-[2.45rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#062035]">
            People I&apos;ve built with.
          </h2>
          <p className="mt-2 text-[14px] text-[#062035]/60">
            Real feedback from teammates, a business owner, a capstone group,
            and a fellow dev.
          </p>
        </div>

        {/* Relative wrapper with side-positioned prev/next arrow buttons */}
        <div className="relative mt-8">
          <button
            type="button"
            onClick={() => scrollTrack(-1)}
            aria-label="Previous testimonial"
            className="hidden sm:inline-flex absolute -left-5 lg:-left-12 top-1/2 -translate-y-1/2 z-20 h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#d6e4f0] bg-white/95 text-[#062035] shadow-[0_6px_18px_rgba(6,32,53,0.08)] transition-all hover:bg-[#062035] hover:text-white hover:border-[#062035]"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>

          <div
            ref={trackRef}
            className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 pr-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {TESTIMONIALS.map((item) => (
              <div
                key={item.name}
                className="flex w-[82%] shrink-0 snap-start flex-col justify-between rounded-[1.75rem] bg-[#f3f7fa] p-6 sm:w-[44%] lg:w-[29.8%] transition-all duration-200 hover:-translate-y-1 hover:bg-[#eaf2f8]"
              >
                <div>
                  <span className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#0e6ca8]">
                    {item.tag}
                  </span>
                  <p className="mt-3 text-[14px] leading-[1.65] text-[#062035]/78">
                    &ldquo;{item.quote}&rdquo;
                  </p>
                </div>

                <div className="mt-6 flex items-center gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#062035] text-[13px] font-extrabold text-[#89c2e6]">
                    {item.initial}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[13.5px] font-extrabold text-[#062035]">
                      {item.name}
                    </p>
                    <p className="truncate text-[12px] text-[#062035]/58">
                      {item.role}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollTrack(1)}
            aria-label="Next testimonial"
            className="hidden sm:inline-flex absolute -right-5 lg:-right-12 top-1/2 -translate-y-1/2 z-20 h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#d6e4f0] bg-white/95 text-[#062035] shadow-[0_6px_18px_rgba(6,32,53,0.08)] transition-all hover:bg-[#062035] hover:text-white hover:border-[#062035]"
          >
            <ArrowRight className="h-4 w-4" />
          </button>

          {/* Subtle right edge fade so the peeking card clearly invites scrolling */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white via-white/55 to-transparent"
          />
        </div>

        {/* Mobile arrow controls */}
        <div className="mt-4 flex justify-end gap-2 sm:hidden">
          <button
            type="button"
            onClick={() => scrollTrack(-1)}
            aria-label="Previous testimonial"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#d6e4f0] bg-white text-[#062035] transition-colors hover:bg-[#062035] hover:text-white"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollTrack(1)}
            aria-label="Next testimonial"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#d6e4f0] bg-white text-[#062035] transition-colors hover:bg-[#062035] hover:text-white"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
