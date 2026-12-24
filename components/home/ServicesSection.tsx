"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Plus } from "lucide-react";
import ServicesKoiCanvas from "@/components/home/ServicesKoiCanvas";

interface ServiceItem {
  id: string;
  number: string;
  title: string;
  description: string;
  tags: string[];
  isDark: boolean;
  bgClass: string;
  textClass: string;
  subTextClass: string;
  numberClass: string;
  tagClass: string;
  buttonClass: string;
}

const SERVICES: ServiceItem[] = [
  {
    id: "backend",
    number: "01",
    title: "Backend & APIs",
    description:
      "Scalable RESTful services, clean layered architecture, and resilient business logic engineered with Java and Spring Boot.",
    tags: ["Java", "Spring Boot", "REST API"],
    isDark: true,
    bgClass: "bg-[#062035]",
    textClass: "text-white",
    subTextClass: "text-white/78",
    numberClass: "text-[#89c2e6]",
    tagClass: "border-white/20 bg-white/[0.06] text-white/90",
    buttonClass:
      "bg-white text-[#062035] hover:bg-[#e5ebf1] shadow-[0_8px_20px_rgba(0,0,0,0.2)]",
  },
  {
    id: "appsec",
    number: "02",
    title: "Application Security",
    description:
      "Secure-by-design backends hardened against OWASP Top 10 risks, with Spring Security, JWT/OAuth2, and strict RBAC.",
    tags: ["AppSec", "Spring Security", "OWASP"],
    isDark: false,
    bgClass: "bg-[#89c2e6]",
    textClass: "text-[#062035]",
    subTextClass: "text-[#062035]/80",
    numberClass: "text-[#062035]/70",
    tagClass: "border-[#062035]/20 bg-[#062035]/[0.07] text-[#062035]",
    buttonClass: "bg-[#062035] text-white hover:bg-[#0e476e]",
  },
  {
    id: "architecture",
    number: "03",
    title: "Data & System Design",
    description:
      "Well-modeled relational databases, query tuning, and clean service boundaries built to handle real production load.",
    tags: ["PostgreSQL", "JPA / Hibernate", "Microservices"],
    isDark: true,
    bgClass: "bg-[#0e476e]",
    textClass: "text-white",
    subTextClass: "text-white/80",
    numberClass: "text-[#89c2e6]",
    tagClass: "border-white/20 bg-white/[0.08] text-white/90",
    buttonClass: "bg-white text-[#062035] hover:bg-[#e5ebf1]",
  },
  {
    id: "deployment",
    number: "04",
    title: "Cloud & Reliability",
    description:
      "Containerized deployments, automated CI/CD pipelines, and structured logging that keep services observable and dependable.",
    tags: ["Docker", "CI/CD", "Linux"],
    isDark: false,
    bgClass: "bg-[#e5ebf1]",
    textClass: "text-[#062035]",
    subTextClass: "text-[#062035]/75",
    numberClass: "text-[#0e476e]",
    tagClass: "border-[#062035]/15 bg-white/80 text-[#062035]",
    buttonClass: "bg-[#062035] text-white hover:bg-[#0e476e]",
  },
];

export default function ServicesSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  return (
    <section
      id="architecture"
      className="scroll-mt-8 w-full bg-white px-5 pt-14 pb-10 sm:px-8 sm:pt-18 sm:pb-12 lg:pt-20 lg:pb-12"
    >
      <div className="mx-auto w-full max-w-[1120px]">
        <motion.h2
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto mb-8 sm:mb-11 max-w-2xl text-center text-[1.75rem] sm:text-[2.35rem] lg:text-[2.75rem] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#062035]"
        >
          Engineered for reliability,
          <br />
          secured from API to production.
        </motion.h2>

        <div
          ref={containerRef}
          className="relative flex flex-col lg:flex-row gap-3.5 sm:gap-4 lg:h-[385px] xl:h-[405px]"
        >
          {/* Realistic top-down swimming koi fish across the accordion cards */}
          <ServicesKoiCanvas
            containerRef={containerRef}
            cardRefs={cardRefs}
            activeIndex={activeIndex}
            isDarkCard={SERVICES[activeIndex].isDark}
          />

          {SERVICES.map((service, idx) => {
            const isActive = activeIndex === idx;

            return (
              <motion.div
                key={service.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                layout
                transition={{
                  layout: { type: "spring", stiffness: 250, damping: 28 },
                }}
                onClick={() => {
                  if (!isActive) setActiveIndex(idx);
                }}
                role="button"
                tabIndex={0}
                aria-expanded={isActive}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveIndex(idx);
                  }
                }}
                className={`relative overflow-hidden rounded-[26px] sm:rounded-[30px] transition-colors ${
                  service.bgClass
                } ${service.textClass} ${
                  isActive
                    ? "flex-1 lg:flex-[5.2] cursor-default p-6 sm:p-8 lg:p-10 min-h-[340px] lg:min-h-0"
                    : "lg:flex-[1] cursor-pointer p-5 sm:p-6 lg:py-8 lg:px-4 flex lg:flex-col items-center justify-between min-h-[68px] lg:min-h-0 hover:brightness-95"
                }`}
              >
                <AnimatePresence mode="wait" initial={false}>
                  {isActive ? (
                    <motion.div
                      key="expanded"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="relative z-10 flex h-full max-w-md flex-col justify-between"
                    >
                      <div>
                        <span
                          className={`block text-xs font-bold tracking-[0.16em] ${service.numberClass}`}
                        >
                          {service.number}
                        </span>
                        <h3 className="mt-2.5 text-[1.75rem] sm:text-[2.25rem] font-extrabold tracking-[-0.03em] leading-[1.08]">
                          {service.title}
                        </h3>
                        <p
                          className={`mt-3.5 text-[14.5px] sm:text-[15.5px] leading-[1.6] ${service.subTextClass}`}
                        >
                          {service.description}
                        </p>

                        {/* Tech stack pills */}
                        <div className="mt-5 flex flex-wrap gap-2">
                          {service.tags.map((tag) => (
                            <span
                              key={tag}
                              className={`inline-flex items-center rounded-full border px-3.5 py-1 text-xs font-semibold ${service.tagClass}`}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="mt-7 lg:mt-0">
                        <Link
                          href="/architecture"
                          onClick={(e) => e.stopPropagation()}
                          className={`group inline-flex items-center gap-2 rounded-full px-6 py-2.5 sm:py-3 text-[13.5px] sm:text-[14px] font-bold transition-transform duration-200 hover:scale-[1.03] active:scale-[0.97] ${service.buttonClass}`}
                        >
                          <span>Explore architecture</span>
                          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                        </Link>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="collapsed"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="flex w-full h-full flex-row lg:flex-col items-center justify-between"
                    >
                      <span className="order-2 lg:order-1 flex h-7 w-7 items-center justify-center">
                        <Plus className="h-5 w-5 stroke-[2]" />
                      </span>
                      <span className="order-1 lg:order-2 text-[1.15rem] sm:text-[1.25rem] lg:text-[1.55rem] font-extrabold tracking-[-0.025em] whitespace-nowrap lg:[writing-mode:vertical-rl] lg:rotate-180 lg:pb-1">
                        {service.title}
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
