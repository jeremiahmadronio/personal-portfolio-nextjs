"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { ArrowRight, Check, Copy } from "lucide-react";

const CONTACT_EMAIL = "hello@jeremiah.dev";

const TRUST_ITEMS = [
  "Free consultation",
  "No obligation",
  "Reply within 24 hours",
];

type RecentProject = {
  id: string;
  title: string;
  description: string;
  href: string;
  surface: string;
  accent: string;
  accentSoft: string;
  code: string;
};

const RECENT_PROJECTS: RecentProject[] = [
  {
    id: "authgate",
    title: "AuthGate IAM",
    description:
      "Multi-tenant identity gateway built with Spring Boot, PKCE token rotation, fine-grained RBAC policies, and tamper-evident audit trails.",
    href: "#projects",
    surface: "#e6f4fd",
    accent: "#0e476e",
    accentSoft: "#89c2e6",
    code: "OAUTH2",
  },
  {
    id: "payflow",
    title: "PayFlow Ledger",
    description:
      "Idempotent payment orchestration and double-entry ledger engine with webhook signature verification and real-time settlement alerts.",
    href: "#projects",
    surface: "#e8eefc",
    accent: "#1e40af",
    accentSoft: "#93c5fd",
    code: "LEDGER",
  },
  {
    id: "clinicops",
    title: "ClinicOps Portal",
    description:
      "Encrypted patient scheduling and clinical records platform featuring role-scoped access controls and automated compliance exports.",
    href: "#projects",
    surface: "#e3f7f0",
    accent: "#0f766e",
    accentSoft: "#6ee7b7",
    code: "CLINIC",
  },
  {
    id: "pulseapi",
    title: "PulseAPI Monitor",
    description:
      "Distributed API observability and security posture dashboard tracking p95 latency, anomaly spikes, and OWASP header checks.",
    href: "#projects",
    surface: "#e9eff9",
    accent: "#062035",
    accentSoft: "#7dd3fc",
    code: "METRICS",
  },
  {
    id: "orderhub",
    title: "OrderHub Engine",
    description:
      "High-throughput order fulfillment and inventory sync service designed for multi-warehouse e-commerce teams under peak load.",
    href: "#projects",
    surface: "#edf4fa",
    accent: "#0369a1",
    accentSoft: "#93c5fd",
    code: "ORDERS",
  },
];

/** Clean miniature laptop + phone product shot matching editorial portfolio cards */
function MiniDevicePreview({ project }: { project: RecentProject }) {
  return (
    <div
      className="relative flex h-[116px] w-full sm:h-[118px] sm:w-[132px] shrink-0 items-center justify-center overflow-hidden rounded-2xl"
      style={{ backgroundColor: project.surface }}
    >
      {/* Miniature Desktop Window */}
      <div className="relative -ml-3 h-[74px] w-[96px] rounded-[7px] border border-[#062035]/15 bg-white p-1.5 shadow-[0_6px_16px_rgba(6,32,53,0.12)]">
        {/* Window top bar */}
        <div className="flex items-center gap-1 border-b border-slate-100 pb-1">
          <span className="h-1 w-1 rounded-full bg-slate-300" />
          <span className="h-1 w-1 rounded-full bg-slate-300" />
          <span className="ml-auto text-[5px] font-bold tracking-wider text-slate-400">
            {project.code}
          </span>
        </div>

        {/* Clean mini dashboard layout */}
        <div className="mt-1.5 grid grid-cols-12 gap-1">
          <div className="col-span-5 space-y-1">
            <div
              className="h-2.5 w-full rounded-[3px]"
              style={{ backgroundColor: project.accent }}
            />
            <div className="h-1.5 w-4/5 rounded-full bg-slate-200" />
            <div className="h-1.5 w-3/5 rounded-full bg-slate-100" />
          </div>
          <div className="col-span-7 flex items-end gap-0.5 rounded-[4px] bg-slate-50 p-1 h-[36px]">
            {[42, 68, 52, 84, 64, 92].map((h, i) => (
              <span
                key={i}
                className="flex-1 rounded-t-[2px]"
                style={{
                  height: `${h}%`,
                  backgroundColor:
                    i >= 4 ? project.accent : project.accentSoft,
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Overlapping Miniature Mobile Screen */}
      <div className="absolute right-2.5 bottom-3 h-[56px] w-[32px] rounded-[6px] border-[1.5px] border-[#062035]/80 bg-white p-1 shadow-[0_8px_18px_rgba(6,32,53,0.18)]">
        <div className="mx-auto h-0.5 w-3 rounded-full bg-slate-300" />
        <div
          className="mt-1.5 h-3.5 w-full rounded-[3px]"
          style={{ backgroundColor: project.accentSoft }}
        />
        <div className="mt-1 space-y-1">
          <div className="h-1 w-full rounded-full bg-slate-200" />
          <div className="h-1 w-3/4 rounded-full bg-slate-200" />
          <div
            className="mt-1.5 h-2 w-full rounded-[2px]"
            style={{ backgroundColor: project.accent }}
          />
        </div>
      </div>
    </div>
  );
}

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.1 });
  const [activeIndex, setActiveIndex] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isInView) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % RECENT_PROJECTS.length);
    }, 5200);
    return () => clearInterval(timer);
  }, [isInView]);

  const currentProject = RECENT_PROJECTS[activeIndex];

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

            {/* Right Column — Crisp Right-Aligned "RECENTLY SHIPPED" Card */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 lg:flex lg:justify-end"
            >
              <div className="w-full max-w-[500px] rounded-[24px] bg-white p-6 sm:p-7 text-[#062035] shadow-[0_24px_60px_rgba(2,12,24,0.38)]">
                {/* Eyebrow */}
                <p className="text-[11px] font-bold uppercase tracking-[0.13em] text-[#0e476e]">
                  Recently Shipped
                </p>

                {/* Animated Project Slide */}
                <div className="mt-4 min-h-[146px] sm:min-h-[136px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentProject.id}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="flex flex-col sm:flex-row items-start gap-5"
                    >
                      <MiniDevicePreview project={currentProject} />

                      <div className="flex-1 min-w-0">
                        <h3 className="text-[18px] sm:text-[19px] font-bold tracking-[-0.02em] text-[#062035]">
                          {currentProject.title}
                        </h3>

                        <p className="mt-1.5 text-[13.5px] leading-[1.6] text-[#062035]/65">
                          {currentProject.description}
                        </p>

                        <a
                          href={currentProject.href}
                          className="group mt-3 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#0e476e] transition-colors hover:text-[#062035]"
                        >
                          <span>Read the case study</span>
                          <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                        </a>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Pagination Dots */}
                <div className="mt-5 flex items-center gap-1.5">
                  {RECENT_PROJECTS.map((project, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <button
                        key={project.id}
                        type="button"
                        onClick={() => setActiveIndex(idx)}
                        aria-label={`Show ${project.title}`}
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
