"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useInView, useScroll } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Database,
  Layers,
  Lock,
  Server,
} from "lucide-react";
import CargoShipHeroArt from "@/components/architecture/CargoShipHeroArt";
import HeroRainCanvas from "@/components/architecture/HeroRainCanvas";

type BlueprintId = "auth" | "payments" | "apis";

interface BlueprintLayer {
  step: string;
  name: string;
  tech: string;
  detail: string;
}

interface Blueprint {
  id: BlueprintId;
  label: string;
  title: string;
  summary: string;
  layers: BlueprintLayer[];
  guarantees: string[];
}

const BLUEPRINTS: Blueprint[] = [
  {
    id: "auth",
    label: "Auth & API Gateway",
    title: "Zero-Trust Identity & Token Architecture",
    summary:
      "Hardened Spring Security gateway using short-lived asymmetric JWTs, rotating refresh tokens, and strict role/tenant scoping at every controller boundary.",
    layers: [
      {
        step: "01",
        name: "Edge & Rate Limiting",
        tech: "Nginx · Token Bucket · Security Headers",
        detail:
          "Filters malformed traffic, enforces TLS 1.3, CSP/HSTS headers, and per-IP/per-tenant request quotas before hitting the JVM.",
      },
      {
        step: "02",
        name: "Spring Security Filter Chain",
        tech: "OAuth2 / OIDC · PKCE · RS256 JWT",
        detail:
          "Stateless signature verification, token revocation lookup in Redis, and fine-grained method-level @PreAuthorize checks.",
      },
      {
        step: "03",
        name: "Domain & Audit Persistence",
        tech: "PostgreSQL · Flyway · Append-Only Audit Log",
        detail:
          "Normalized tenant isolation, parameterized JPA queries, and tamper-evident audit trails for every privileged action.",
      },
    ],
    guarantees: [
      "OWASP API Top 10 mitigated by default",
      "Zero plaintext secrets or long-lived session tokens",
      "Sub-15ms auth verification with Redis revocation cache",
    ],
  },
  {
    id: "payments",
    label: "Idempotent Payments",
    title: "Double-Entry Ledger & Webhook Resilience",
    summary:
      "Fault-tolerant transactional backend built to prevent duplicate charges, reconcile webhooks safely, and keep financial state auditable under retries.",
    layers: [
      {
        step: "01",
        name: "Idempotency & Signature Gate",
        tech: "HMAC-SHA256 · Idempotency-Key Header",
        detail:
          "Verifies webhook cryptographic signatures and deduplicates retried client requests before opening a database transaction.",
      },
      {
        step: "02",
        name: "Transactional Ledger Service",
        tech: "Spring Boot · Serializable / Row Locks",
        detail:
          "Records balanced debit/credit journal entries atomically so balances are always derivable and never drift under concurrency.",
      },
      {
        step: "03",
        name: "Outbox & Settlement Worker",
        tech: "Transactional Outbox · Structured Logs",
        detail:
          "Guarantees reliable downstream notifications and settlement sync without dual-write race conditions.",
      },
    ],
    guarantees: [
      "Zero duplicate transactions on network retry",
      "Full double-entry auditability per penny",
      "Dead-letter retry safety for failed provider webhooks",
    ],
  },
  {
    id: "apis",
    label: "Clean Backend Core",
    title: "Modular Layered Spring Boot Architecture",
    summary:
      "Maintainable, testable Java services organized around domain boundaries — avoiding bloated controllers and tightly coupled database entities.",
    layers: [
      {
        step: "01",
        name: "API Contract & Validation",
        tech: "OpenAPI 3 · Bean Validation · Versioned DTOs",
        detail:
          "Strict request/response DTO boundaries with ProblemDetail (RFC 7807) error contracts so database models never leak to clients.",
      },
      {
        step: "02",
        name: "Pure Domain & Use Cases",
        tech: "Java 21 Records · Service Layer · Unit Tests",
        detail:
          "Business invariants live in framework-light service classes with clear transaction boundaries and fast JUnit/Mockito coverage.",
      },
      {
        step: "03",
        name: "Optimized Data & Containers",
        tech: "PostgreSQL · Composite Indexes · Multi-Stage Docker",
        detail:
          "N+1-free JPA projections, EXPLAIN-verified indexes, HikariCP pool tuning, and slim non-root container images.",
      },
    ],
    guarantees: [
      "Clean separation between API DTOs and persistence entities",
      "Predictable p95 latency under high read/write concurrency",
      "Reproducible Docker & CI/CD deployments",
    ],
  },
];

type StackCategoryId =
  | "all"
  | "backend"
  | "frontend"
  | "security"
  | "data"
  | "devops";

const STACK_FILTERS: { id: StackCategoryId; label: string }[] = [
  { id: "all", label: "All" },
  { id: "backend", label: "Backend" },
  { id: "frontend", label: "Frontend" },
  { id: "security", label: "Security" },
  { id: "data", label: "Data" },
  { id: "devops", label: "DevOps & Tools" },
];

const STACK_ITEMS: {
  name: string;
  role: string;
  category: Exclude<StackCategoryId, "all">;
  categoryLabel: string;
}[] = [
  // Backend
  { name: "Java 21", role: "Primary Language", category: "backend", categoryLabel: "Backend" },
  { name: "Spring Boot 3", role: "Core Framework", category: "backend", categoryLabel: "Backend" },
  { name: "REST / OpenAPI", role: "API Design", category: "backend", categoryLabel: "Backend" },
  { name: "Spring Data JPA", role: "ORM & Projections", category: "backend", categoryLabel: "Backend" },
  { name: "JUnit 5 & Mockito", role: "Automated Testing", category: "backend", categoryLabel: "Backend" },
  // Frontend
  { name: "React", role: "UI Library", category: "frontend", categoryLabel: "Frontend" },
  { name: "Next.js", role: "Full-Stack Framework", category: "frontend", categoryLabel: "Frontend" },
  { name: "TypeScript", role: "Type-Safe Code", category: "frontend", categoryLabel: "Frontend" },
  { name: "Tailwind CSS", role: "Design Systems", category: "frontend", categoryLabel: "Frontend" },
  // Security
  { name: "Spring Security", role: "Auth Filter Chains", category: "security", categoryLabel: "Security" },
  { name: "OAuth2 / OIDC + PKCE", role: "Identity Flows", category: "security", categoryLabel: "Security" },
  { name: "JWT Rotation", role: "Stateless Auth", category: "security", categoryLabel: "Security" },
  { name: "RBAC / Tenant Isolation", role: "Access Control", category: "security", categoryLabel: "Security" },
  { name: "OWASP Top 10", role: "Threat Mitigation", category: "security", categoryLabel: "Security" },
  // Data
  { name: "PostgreSQL", role: "Primary RDBMS", category: "data", categoryLabel: "Data" },
  { name: "MySQL", role: "Relational Data", category: "data", categoryLabel: "Data" },
  { name: "Hibernate Tuning", role: "Query Optimization", category: "data", categoryLabel: "Data" },
  { name: "Flyway Migrations", role: "Schema Versioning", category: "data", categoryLabel: "Data" },
  { name: "Redis", role: "Caching & Revocation", category: "data", categoryLabel: "Data" },
  // DevOps & Tools
  { name: "Docker", role: "Multi-Stage Builds", category: "devops", categoryLabel: "DevOps & Tools" },
  { name: "Git & GitHub Actions", role: "Version Control / CI", category: "devops", categoryLabel: "DevOps & Tools" },
  { name: "Linux & Nginx", role: "Reverse Proxy / TLS", category: "devops", categoryLabel: "DevOps & Tools" },
  { name: "Maven & Gradle", role: "Build Tooling", category: "devops", categoryLabel: "DevOps & Tools" },
  { name: "Postman", role: "API Testing", category: "devops", categoryLabel: "DevOps & Tools" },
];

const PRINCIPLES = [
  {
    icon: Lock,
    title: "Security is architecture, not a patch",
    body: "Authentication, authorization, input validation, and least-privilege database access are designed on day one — never bolted on before launch.",
  },
  {
    icon: Layers,
    title: "Simple boundaries beat over-engineering",
    body: "Start with a clean modular monolith and crisp domain boundaries before splitting into microservices. Every abstraction has to earn its keep.",
  },
  {
    icon: Database,
    title: "Data integrity first",
    body: "Constraints, transactions, foreign keys, and idempotency keys belong in the database and service layer so bad state is impossible to persist.",
  },
  {
    icon: Server,
    title: "Observable in production",
    body: "Structured JSON logs, correlation IDs, health probes, and clear error contracts make debugging production incidents fast and calm.",
  },
];

export default function ArchitectureClient() {
  const heroRef = useRef<HTMLElement>(null);
  const isHeroInView = useInView(heroRef, { amount: 0.1 });
  const { scrollYProgress: heroScrollProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const [activeBlueprint, setActiveBlueprint] = useState<BlueprintId>("auth");
  const [activeStack, setActiveStack] = useState<StackCategoryId>("all");
  const current =
    BLUEPRINTS.find((b) => b.id === activeBlueprint) ?? BLUEPRINTS[0];
  const filteredStack =
    activeStack === "all"
      ? STACK_ITEMS
      : STACK_ITEMS.filter((item) => item.category === activeStack);

  return (
    <main className="w-full overflow-x-clip bg-white text-[#062035]">
      {/* 1. Compact Deep Ocean Hero — backdrop clips rain/waves; ship anchor hangs into section 2 */}
      <section
        ref={heroRef}
        className="relative z-20 isolate w-full pt-24 pb-10 sm:pt-28 sm:pb-12 text-white"
      >
        {/* Clipped rounded navy ocean backdrop (keeps rain, dots, glow, and bottom wave crisp) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden rounded-b-[2.25rem] sm:rounded-b-[2.75rem] bg-[#062035]"
        >
          {/* Subtle stormy ocean sky ambiance */}
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse 72% 48% at 68% 8%, rgba(56, 189, 248, 0.18) 0%, rgba(14, 116, 174, 0.08) 44%, rgba(6, 32, 53, 0) 76%)",
            }}
          />
          <div
            className="pointer-events-none absolute inset-0 opacity-[0.035]"
            style={{
              backgroundImage:
                "radial-gradient(rgba(255, 255, 255, 0.9) 1px, transparent 1px)",
              backgroundSize: "28px 28px",
            }}
          />

          {/* Calm Realistic Fine Rain Canvas (auto-pauses off-screen) */}
          <HeroRainCanvas />

          {/* Continuous subtle sea floor horizon band spanning the full Hero width */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-16 sm:h-20 bg-gradient-to-t from-[#04182b] via-[#072640]/85 to-transparent">
            <motion.svg
              viewBox="0 0 1440 48"
              preserveAspectRatio="none"
              animate={isHeroInView ? { x: [-20, 20, -20] } : { x: 0 }}
              transition={
                isHeroInView
                  ? { duration: 10, repeat: Infinity, ease: "easeInOut" }
                  : { duration: 0.2 }
              }
              className="block h-full w-[108%] -ml-[4%]"
            >
              <path
                d="M0 18 C240 4, 480 34, 720 18 C960 2, 1200 32, 1440 16 V48 H0 Z"
                fill="#0a3354"
                fillOpacity="0.45"
              />
            </motion.svg>

            {/* 3 subtle, lightweight ocean fish gliding calmly below the ship waterline */}
            {isHeroInView && (
              <>
                <motion.svg
                  viewBox="0 0 48 22"
                  fill="none"
                  aria-hidden="true"
                  initial={{ x: "-8vw", y: 0 }}
                  animate={{ x: "108vw", y: [0, -3, 1, -2, 0] }}
                  transition={{
                    x: { duration: 22, repeat: Infinity, ease: "linear" },
                    y: { duration: 4.2, repeat: Infinity, ease: "easeInOut" },
                  }}
                  className="pointer-events-none absolute bottom-4 left-0 h-3.5 sm:h-4 w-auto opacity-55"
                >
                  <path d="M12 11 L2 4 L6 11 L2 18 Z" fill="#1e6fa3" />
                  <path d="M11 11 C19 3, 36 3, 46 11 C36 19, 19 19, 11 11 Z" fill="#4aa7de" />
                  <path d="M13 11 C21 15, 35 16, 44 11 C35 19, 20 18, 13 11 Z" fill="#bae6fd" opacity="0.65" />
                  <circle cx="38" cy="9.5" r="1.3" fill="#041524" />
                </motion.svg>

                <motion.svg
                  viewBox="0 0 48 22"
                  fill="none"
                  aria-hidden="true"
                  initial={{ x: "22vw", y: 0 }}
                  animate={{ x: "108vw", y: [0, 2.5, -1.5, 0] }}
                  transition={{
                    x: { duration: 28, delay: 1.5, repeat: Infinity, ease: "linear" },
                    y: { duration: 5, repeat: Infinity, ease: "easeInOut" },
                  }}
                  className="pointer-events-none absolute bottom-8 left-0 h-2.5 sm:h-3 w-auto opacity-45"
                >
                  <path d="M12 11 L2 4 L6 11 L2 18 Z" fill="#175c8a" />
                  <path d="M11 11 C19 3, 36 3, 46 11 C36 19, 19 19, 11 11 Z" fill="#3b96cc" />
                  <circle cx="38" cy="9.5" r="1.2" fill="#041524" />
                </motion.svg>

                <motion.svg
                  viewBox="0 0 48 22"
                  fill="none"
                  aria-hidden="true"
                  initial={{ x: "108vw", y: 0 }}
                  animate={{ x: "-10vw", y: [0, -2.5, 2, 0] }}
                  transition={{
                    x: { duration: 25, delay: 4, repeat: Infinity, ease: "linear" },
                    y: { duration: 4.6, repeat: Infinity, ease: "easeInOut" },
                  }}
                  className="pointer-events-none absolute bottom-6 left-0 h-3 sm:h-3.5 w-auto -scale-x-100 opacity-50"
                >
                  <path d="M12 11 L2 4 L6 11 L2 18 Z" fill="#1e6fa3" />
                  <path d="M11 11 C19 3, 36 3, 46 11 C36 19, 19 19, 11 11 Z" fill="#5eb8eb" />
                  <path d="M13 11 C21 15, 35 16, 44 11 C35 19, 20 18, 13 11 Z" fill="#e0f2fe" opacity="0.6" />
                  <circle cx="38" cy="9.5" r="1.3" fill="#041524" />
                </motion.svg>
              </>
            )}
          </div>
        </div>

        <div className="relative z-20 mx-auto max-w-[1320px] px-6 sm:px-10 lg:px-14">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-4">
            {/* Left Copy Column */}
            <div className="lg:col-span-5 text-left">
              <span className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#89c2e6]">
                Tech Stack &amp; Architecture
              </span>

              <h1 className="mt-4 max-w-xl text-[2.15rem] sm:text-[2.75rem] lg:text-[3.15rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-white">
                How I design, secure, and ship{" "}
                <span className="text-[#89c2e6]">production backends.</span>
              </h1>

              <p className="mt-4 max-w-md text-[14px] sm:text-[15.5px] leading-[1.65] text-white/75">
                From Java &amp; Spring Boot service boundaries to OWASP-hardened
                authentication, relational schema tuning, and containerized
                deployments — here is the exact stack behind every system I
                build.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#blueprints"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-[13.5px] font-bold text-[#062035] transition-colors hover:bg-[#e5ebf1]"
                >
                  <span>Architecture Blueprints</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#stack"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.05] px-5 py-2.5 text-[13.5px] font-semibold text-white transition-colors hover:bg-white/10"
                >
                  <span>Full Tech Stack</span>
                </a>
              </div>
            </div>

            {/* Right Sleek Level Cargo Ship — anchor reaches into #blueprints, lifts & sails on scroll */}
            <div className="lg:col-span-7">
              <CargoShipHeroArt scrollProgress={heroScrollProgress} />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Interactive Architecture Blueprints */}
      <section
        id="blueprints"
        className="scroll-mt-24 w-full bg-white py-16 sm:py-22"
      >
        <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#0e476e]">
                System Blueprints
              </p>
              <h2 className="mt-2 text-[1.85rem] sm:text-[2.45rem] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#062035]">
                Request-to-database architecture patterns.
              </h2>
            </div>

            {/* Interactive Blueprint Tabs */}
            <div className="inline-flex flex-wrap gap-1.5 rounded-2xl bg-[#eef3f8] p-1.5">
              {BLUEPRINTS.map((bp) => {
                const isActive = bp.id === activeBlueprint;
                return (
                  <button
                    key={bp.id}
                    type="button"
                    onClick={() => setActiveBlueprint(bp.id)}
                    className={`rounded-xl px-4 py-2 text-[13px] font-bold transition-all cursor-pointer ${
                      isActive
                        ? "bg-[#062035] text-white shadow-sm"
                        : "text-[#062035]/70 hover:text-[#062035]"
                    }`}
                  >
                    {bp.label}
                  </button>
                );
              })}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="mt-8 rounded-[28px] border border-[#e5ebf1] bg-[#f8fbfe] p-6 sm:p-8 lg:p-10"
            >
              <div className="max-w-2xl">
                <h3 className="text-[1.4rem] sm:text-[1.7rem] font-extrabold tracking-[-0.025em] text-[#062035]">
                  {current.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] sm:text-[15.5px] leading-[1.65] text-[#062035]/72">
                  {current.summary}
                </p>
              </div>

              {/* 3-Stage Request Flow */}
              <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-3">
                {current.layers.map((layer) => (
                  <div
                    key={layer.step}
                    className="relative flex flex-col justify-between rounded-2xl border border-[#dce6f0] bg-white p-6 shadow-[0_8px_24px_rgba(6,32,53,0.04)]"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[#062035] text-[11px] font-extrabold text-[#89c2e6]">
                          {layer.step}
                        </span>
                        <span className="text-[11px] font-bold text-[#0e476e]">
                          {layer.tech}
                        </span>
                      </div>
                      <h4 className="mt-4 text-[17px] font-extrabold tracking-[-0.02em] text-[#062035]">
                        {layer.name}
                      </h4>
                      <p className="mt-2 text-[13.5px] leading-[1.62] text-[#062035]/70">
                        {layer.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Architectural Guarantees */}
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2.5 border-t border-[#e2ebf3] pt-6">
                {current.guarantees.map((g) => (
                  <span
                    key={g}
                    className="inline-flex items-center gap-2 text-[13px] font-semibold text-[#062035]/85"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0e476e]" />
                    <span>{g}</span>
                  </span>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 3. Full Tech Stack — Open Borderless Filterable List (no nested card boxes) */}
      <section
        id="stack"
        className="scroll-mt-24 w-full bg-[#f4f8fc] py-16 sm:py-22 border-y border-[#e5ebf1]"
      >
        <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#0e476e]">
                Production Tech Stack
              </p>
              <h2 className="mt-2 text-[1.85rem] sm:text-[2.45rem] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#062035]">
                Tools I rely on to ship clean, resilient software.
              </h2>
            </div>

            {/* Sleek segmented pill filter bar */}
            <div
              role="tablist"
              aria-label="Filter tech stack by category"
              className="inline-flex flex-wrap items-center gap-1 rounded-full border border-[#d6e2ed] bg-white p-1 self-start"
            >
              {STACK_FILTERS.map((filter) => {
                const isActive = filter.id === activeStack;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveStack(filter.id)}
                    className={`relative rounded-full px-3.5 sm:px-4 py-1.5 text-[12.5px] sm:text-[13px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      isActive
                        ? "text-white"
                        : "text-[#062035]/65 hover:text-[#062035]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="stack-filter-pill"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 34,
                        }}
                        className="absolute inset-0 rounded-full bg-[#062035]"
                      />
                    )}
                    <span className="relative z-10">{filter.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Open borderless hairline rows — zero nested card boxes */}
          <div className="mt-10 border-t border-[#d8e3ee]">
            <AnimatePresence mode="wait">
              <motion.ul
                key={activeStack}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10"
              >
                {filteredStack.map((item) => (
                  <li
                    key={item.name}
                    className="flex items-baseline justify-between gap-4 border-b border-[#d8e3ee] py-4"
                  >
                    <div className="min-w-0">
                      <p className="text-[15px] font-bold tracking-[-0.015em] text-[#062035]">
                        {item.name}
                      </p>
                      <p className="mt-0.5 text-[12.5px] font-medium text-[#062035]/55">
                        {item.role}
                      </p>
                    </div>
                    <span className="shrink-0 text-[11px] font-semibold uppercase tracking-[0.08em] text-[#0e476e]/75">
                      {item.categoryLabel}
                    </span>
                  </li>
                ))}
              </motion.ul>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 4. Engineering Principles + CTA */}
      <section className="w-full bg-[#062035] py-16 sm:py-22 text-white">
        <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div className="max-w-xl">
              <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#89c2e6]">
                Engineering Principles
              </p>
              <h2 className="mt-2 text-[1.85rem] sm:text-[2.45rem] font-extrabold leading-[1.12] tracking-[-0.03em] text-white">
                Built for the engineers who maintain it next.
              </h2>
            </div>

            <Link
              href="/contact"
              className="group inline-flex items-center gap-2.5 self-start rounded-full bg-[#89c2e6] px-6 py-3 text-[14px] font-extrabold text-[#062035] transition-colors hover:bg-[#9fd1f0]"
            >
              <span>Discuss your architecture</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {PRINCIPLES.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
                >
                  <Icon className="h-5 w-5 text-[#89c2e6]" />
                  <h3 className="mt-3.5 text-[17px] font-bold tracking-[-0.015em] text-white">
                    {p.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.65] text-white/70">
                    {p.body}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
