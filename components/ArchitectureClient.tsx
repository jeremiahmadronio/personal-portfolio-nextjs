"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Cloud,
  Database,
  Layers,
  Lock,
  Server,
  ShieldCheck,
} from "lucide-react";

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

const STACK_GROUPS = [
  {
    id: "backend",
    title: "Backend & APIs",
    subtitle: "Core server-side engineering & clean service boundaries",
    icon: Server,
    accent: "bg-[#062035] text-white",
    items: [
      { name: "Java 21", role: "Primary Language" },
      { name: "Spring Boot 3", role: "Core Framework" },
      { name: "REST / OpenAPI", role: "API Design" },
      { name: "Spring Data JPA", role: "ORM & Projections" },
      { name: "Maven & Gradle", role: "Build Tooling" },
      { name: "JUnit 5 & Mockito", role: "Automated Testing" },
    ],
  },
  {
    id: "appsec",
    title: "Application Security",
    subtitle: "Defense-in-depth hardening from request edge to database",
    icon: ShieldCheck,
    accent: "bg-[#0e476e] text-white",
    items: [
      { name: "Spring Security", role: "Auth Filter Chains" },
      { name: "OAuth2 / OIDC + PKCE", role: "Identity Flows" },
      { name: "JWT Rotation", role: "Stateless Auth" },
      { name: "RBAC / Tenant Isolation", role: "Access Control" },
      { name: "OWASP Top 10", role: "Threat Mitigation" },
      { name: "Rate Limiting & CSP", role: "Edge Protection" },
    ],
  },
  {
    id: "data",
    title: "Data & System Design",
    subtitle: "Schema modeling, indexing, and reliable state management",
    icon: Database,
    accent: "bg-[#89c2e6] text-[#062035]",
    items: [
      { name: "PostgreSQL", role: "Primary RDBMS" },
      { name: "MySQL", role: "Relational Data" },
      { name: "Hibernate Tuning", role: "Query Optimization" },
      { name: "Flyway Migrations", role: "Schema Versioning" },
      { name: "Redis", role: "Caching & Revocation" },
      { name: "Idempotent Design", role: "Transactional Safety" },
    ],
  },
  {
    id: "cloud",
    title: "Frontend, Cloud & DevOps",
    subtitle: "Full-stack delivery, containerization, and observability",
    icon: Cloud,
    accent: "bg-[#e5ebf1] text-[#062035]",
    items: [
      { name: "Docker", role: "Multi-Stage Builds" },
      { name: "GitHub Actions", role: "CI/CD Pipelines" },
      { name: "Linux & Nginx", role: "Reverse Proxy / TLS" },
      { name: "Next.js & React", role: "Web Interfaces" },
      { name: "TypeScript", role: "Type-Safe UI" },
      { name: "Tailwind CSS", role: "Design Systems" },
    ],
  },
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
  const [activeBlueprint, setActiveBlueprint] = useState<BlueprintId>("auth");
  const current =
    BLUEPRINTS.find((b) => b.id === activeBlueprint) ?? BLUEPRINTS[0];

  return (
    <main className="w-full bg-white text-[#062035]">
      {/* 1. Deep Ocean Hero */}
      <section className="relative w-full overflow-hidden rounded-b-[2.25rem] sm:rounded-b-[2.75rem] bg-[#062035] pt-32 pb-16 sm:pt-36 sm:pb-20 text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage:
              "radial-gradient(rgba(255, 255, 255, 0.9) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1160px] px-6 sm:px-10">
          <span className="inline-flex items-center rounded-full border border-white/15 bg-white/[0.06] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#89c2e6]">
            Tech Stack &amp; Architecture
          </span>

          <h1 className="mt-5 max-w-3xl text-[2.2rem] sm:text-[3.15rem] lg:text-[3.65rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-white">
            How I design, secure, and ship{" "}
            <span className="text-[#89c2e6]">production backends.</span>
          </h1>

          <p className="mt-5 max-w-2xl text-[15px] sm:text-[16.5px] leading-[1.7] text-white/75">
            From Java &amp; Spring Boot service boundaries to OWASP-hardened
            authentication, relational schema tuning, and containerized
            deployments — here is the exact stack and architectural discipline
            behind every system I build.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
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

      {/* 3. Full Tech Stack Matrix */}
      <section
        id="stack"
        className="scroll-mt-24 w-full bg-[#f4f8fc] py-16 sm:py-22 border-y border-[#e5ebf1]"
      >
        <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
          <div className="max-w-2xl">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#0e476e]">
              Production Tech Stack
            </p>
            <h2 className="mt-2 text-[1.85rem] sm:text-[2.45rem] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#062035]">
              Tools I rely on to ship clean, resilient software.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {STACK_GROUPS.map((group) => {
              const Icon = group.icon;
              return (
                <div
                  key={group.id}
                  className="rounded-[26px] border border-[#dce6f0] bg-white p-6 sm:p-7 shadow-[0_10px_28px_rgba(6,32,53,0.04)]"
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${group.accent}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div>
                      <h3 className="text-[19px] font-extrabold tracking-[-0.02em] text-[#062035]">
                        {group.title}
                      </h3>
                      <p className="mt-1 text-[13.5px] text-[#062035]/65">
                        {group.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 grid grid-cols-2 gap-2.5">
                    {group.items.map((item) => (
                      <div
                        key={item.name}
                        className="rounded-xl border border-[#e7eef5] bg-[#f9fbfd] px-3.5 py-2.5"
                      >
                        <p className="text-[13.5px] font-bold text-[#062035]">
                          {item.name}
                        </p>
                        <p className="mt-0.5 text-[11.5px] font-medium text-[#062035]/55">
                          {item.role}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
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
