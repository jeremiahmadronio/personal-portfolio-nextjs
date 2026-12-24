"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { ArrowRight, Check, Copy } from "lucide-react";
import ContactTurtlesCanvas from "@/components/home/ContactTurtlesCanvas";

const CONTACT_EMAIL = "jeremiahmadronio2003@gmail.com";

const TRUST_ITEMS = [
  "Free consultation",
  "No obligation",
  "Reply within 24 hours",
];

type ProjectSlide = {
  kind: "project";
  id: string;
  title: string;
  description: string;
  href: string;
  image: string;
};

type TestimonialSlide = {
  kind: "testimonial";
  id: string;
  quote: string;
  author: string;
  role: string;
  initial: string;
};

type ShowcaseSlide = ProjectSlide | TestimonialSlide;

const SHOWCASE_SLIDES: ShowcaseSlide[] = [
  {
    kind: "project",
    id: "jonbrix-project",
    title: "Jonbrix POS & Inventory",
    description:
      "Inventory management and POS platform with demand forecasting, powered by Java Spring Boot, Spring Security, JWT, RBAC, PostgreSQL, and React TypeScript.",
    href: "#projects",
    image: "/projects/jonbrix-mockup.png",
  },
  {
    kind: "testimonial",
    id: "jonbrix-review",
    quote:
      "Jeremiah completely modernized how we run our shop. Our POS checkout is fast, stock alerts are always accurate, and the demand forecasting helps us restock before fast-moving parts run out.",
    author: "Shop Owner",
    role: "Jonbrix Motorcycle Parts & Accessories",
    initial: "J",
  },
  {
    kind: "project",
    id: "barangay-project",
    title: "SerbisyoKo — Barangay Ugong",
    description:
      "Full-operation barangay system across 6 departments with multi-tier RBAC aligned with ISO/IEC 27001.",
    href: "#projects",
    image: "/projects/serbisyoko-v2.png",
  },
  {
    kind: "testimonial",
    id: "barangay-review",
    quote:
      "Bringing all 6 barangay departments into one secure system saved our staff hours every week. The role-based access and audit logs gave us full confidence when handling sensitive records.",
    author: "Barangay Operations Staff",
    role: "Barangay Ugong, Valenzuela City",
    initial: "B",
  },
  {
    kind: "project",
    id: "escholar-project",
    title: "eScholar (eGov Hackathon 2026)",
    description:
      "Multi-role scholarship platform connecting admins, providers, and applicants — proposed MVP for eGov Hackathon 2026 using Java Spring Boot, PostgreSQL & React TypeScript.",
    href: "#projects",
    image: "/projects/escholar-mockup.png",
  },
  {
    kind: "testimonial",
    id: "escholar-review",
    quote:
      "Working with Jeremiah on our eGov Hackathon 2026 MVP was seamless. He architected the Spring Boot backend, JWT auth, and multi-role workflows cleanly while keeping everything fast and demo-ready.",
    author: "Product Lead",
    role: "eScholar · eGov Hackathon 2026",
    initial: "E",
  },
];

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.1 });
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isInView) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SHOWCASE_SLIDES.length);
    }, 5600);
    return () => clearInterval(timer);
  }, [isInView]);

  const currentSlide = SHOWCASE_SLIDES[activeIndex];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${CONTACT_EMAIL}`;
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative scroll-mt-12 w-full overflow-hidden text-white"
    >
      {/* Seamless white-to-deep-ocean rolling wave transition */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative z-10 w-full overflow-hidden bg-white leading-none -mb-px"
      >
        <svg
          viewBox="0 0 1440 64"
          preserveAspectRatio="none"
          className="block h-10 sm:h-14 w-full"
        >
          <path
            d="M0 44 C320 14, 620 58, 960 28 C1180 10, 1340 40, 1440 26 V64 H0 Z"
            fill="#062035"
          />
        </svg>
      </div>

      {/* Deep Ocean Full-Bleed Body */}
      <div className="relative w-full bg-[#062035] pt-14 pb-20 sm:pt-18 sm:pb-24 overflow-hidden">
        {/* Matching subtle dot-grid texture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255, 255, 255, 0.9) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        {/* Lightweight 2 Sea Turtles & rising bubbles (strictly paused off-screen, 30fps cap) */}
        <ContactTurtlesCanvas />

        <div className="relative z-10 mx-auto w-full max-w-[1320px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
            {/* Left Column */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 text-left"
            >
              <h2 className="text-[2.3rem] sm:text-[2.95rem] lg:text-[3.25rem] font-extrabold leading-[1.06] tracking-[-0.03em] text-white">
                Have something to build?
              </h2>

              <p className="mt-4 max-w-[460px] text-[14.5px] sm:text-[15.5px] leading-[1.65] text-white/72">
                Tell me what it should do and roughly when. I will reply within
                24 hours with an honest take and a clear plan.
              </p>

              {/* Primary CTA: Get a free consultation */}
              <div className="mt-7">
                <motion.a
                  href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                    "Free Consultation Request"
                  )}`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="group inline-flex items-center gap-3.5 rounded-full bg-[#89c2e6] pl-6 pr-2.5 py-2.5 text-[14.5px] sm:text-[15px] font-extrabold text-[#062035] shadow-[0_10px_28px_rgba(137,194,230,0.26)] transition-colors hover:bg-[#9fd1f0]"
                >
                  <span>Get a free consultation</span>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#062035] transition-transform duration-200 group-hover:translate-x-0.5">
                    <ArrowRight className="h-4 w-4 stroke-[2.5]" />
                  </span>
                </motion.a>
              </div>

              {/* Trust checklist */}
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-[13px] font-medium text-white/80">
                {TRUST_ITEMS.map((item) => (
                  <span key={item} className="inline-flex items-center gap-2">
                    <span className="flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-white/14 text-white">
                      <Check className="h-2.5 w-2.5 stroke-[3]" />
                    </span>
                    <span>{item}</span>
                  </span>
                ))}
              </div>

              {/* Clean borderless email row with subtle inline copy */}
              <div className="mt-6 max-w-[440px] border-t border-white/12 pt-5">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.14em] text-white/45">
                  Or email me directly
                </p>
                <div className="mt-1.5 flex items-center gap-3">
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="text-[16px] font-bold tracking-[-0.01em] text-white underline decoration-[#89c2e6]/45 underline-offset-4 transition-colors hover:text-[#89c2e6] hover:decoration-[#89c2e6]"
                  >
                    {CONTACT_EMAIL}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex items-center gap-1 text-[12px] font-medium text-white/50 transition-colors hover:text-white cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-400" />
                        <span className="text-emerald-400">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Right Column — Crisp Right-Aligned Mixed "RECENTLY SHIPPED" & "FROM A CLIENT" Card */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 lg:flex lg:justify-end"
            >
              <div className="w-full max-w-[500px] rounded-[24px] bg-white p-6 sm:p-7 text-[#062035] shadow-[0_24px_60px_rgba(2,12,24,0.38)]">
                {/* Animated Slide (Alternates between Recently Shipped & From a Client) */}
                <div className="min-h-[188px] sm:min-h-[178px]">
                  <AnimatePresence mode="wait">
                    {currentSlide.kind === "project" ? (
                      <motion.div
                        key={currentSlide.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <p className="text-[11px] font-bold uppercase tracking-[0.13em] text-[#0e476e]">
                          Recently Shipped
                        </p>

                        <div className="mt-4 flex flex-col sm:flex-row items-start gap-5">
                          <div className="relative h-[116px] w-full sm:h-[118px] sm:w-[132px] shrink-0 overflow-hidden rounded-2xl border border-[#062035]/10 bg-gradient-to-br from-[#f4f9fe] via-[#e4f2fc] to-[#d0e9fa]">
                            <div className="relative h-full w-full">
                              <Image
                                src={currentSlide.image}
                                alt={currentSlide.title}
                                fill
                                sizes="132px"
                                className="object-contain scale-[1.08]"
                              />
                            </div>
                          </div>

                          <div className="flex-1 min-w-0">
                            <h3 className="text-[18px] sm:text-[19px] font-bold tracking-[-0.02em] text-[#062035]">
                              {currentSlide.title}
                            </h3>

                            <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#062035]/65">
                              {currentSlide.description}
                            </p>

                            <a
                              href={currentSlide.href}
                              className="group mt-3 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#0e476e] transition-colors hover:text-[#062035]"
                            >
                              <span>Read the case study</span>
                              <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                            </a>
                          </div>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.div
                        key={currentSlide.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      >
                        <p className="text-[11px] font-bold uppercase tracking-[0.13em] text-[#0e476e]">
                          From a Client
                        </p>

                        <div className="mt-4 flex items-start gap-3">
                          <span
                            aria-hidden="true"
                            className="shrink-0 font-serif text-[2.4rem] leading-[0.8] font-bold text-[#0e476e]"
                          >
                            &ldquo;
                          </span>
                          <p className="text-[14px] sm:text-[14.5px] leading-[1.65] text-[#062035]/80">
                            {currentSlide.quote}
                          </p>
                        </div>

                        <div className="mt-5 flex items-center gap-3 pl-6">
                          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#0e476e] text-[13px] font-bold text-white">
                            {currentSlide.initial}
                          </span>
                          <div className="min-w-0">
                            <p className="text-[13.5px] font-bold leading-tight text-[#062035]">
                              {currentSlide.author}
                            </p>
                            <p className="mt-0.5 truncate text-[12px] font-medium text-[#062035]/55">
                              {currentSlide.role}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Pagination Dots */}
                <div className="mt-5 flex items-center gap-1.5">
                  {SHOWCASE_SLIDES.map((slide, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={slide.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={
                          slide.kind === "project"
                            ? `Show ${slide.title}`
                            : `Show review from ${slide.author}`
                        }
                        className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                          isActive
                            ? "w-6 bg-[#0e476e]"
                            : "w-1.5 bg-[#062035]/15 hover:bg-[#062035]/35"
                        }`}
                      />
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
