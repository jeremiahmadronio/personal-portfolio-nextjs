"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  Check,
  ChevronDown,
} from "lucide-react";

const IS_FREELANCE_MODE =
  process.env.NEXT_PUBLIC_PORTFOLIO_MODE?.toLowerCase() === "freelance";

const SHOW_CONTACT =
  process.env.NEXT_PUBLIC_SHOW_CONTACT?.toLowerCase() !== "false";

interface ServiceFeature {
  title: string;
  desc: string;
}

interface ServiceDetail {
  number: string;
  title: string;
  description: string;
  linkLabel: string;
  linkHref: string;
  icon: "terminal" | "wrench" | "workflow" | "search" | "shield" | "database";
  features: ServiceFeature[];
}

const SERVICES_LIST: ServiceDetail[] = IS_FREELANCE_MODE
  ? [
      {
        number: "01",
        title: "Custom Web Apps",
        description:
          "End-to-end web apps and admin dashboards built with React, Next.js, Java Spring Boot, and PostgreSQL so your system stays fast and easy to grow.",
        linkLabel: "See web projects",
        linkHref: "/projects",
        icon: "terminal",
        features: [
          {
            title: "Backend & APIs",
            desc: "Java Spring Boot REST APIs, user authentication, role checks, and clean file handling.",
          },
          {
            title: "Frontend & Dashboards",
            desc: "Responsive React, Next.js, and TypeScript interfaces, including admin dashboards that load fast.",
          },
          {
            title: "Database",
            desc: "Well-structured PostgreSQL databases that keep records accurate and safe from accidental deletion.",
          },
          {
            title: "API Integrations",
            desc: "Third-party APIs, webhooks, and email providers connected cleanly and reliably.",
          },
        ],
      },
      {
        number: "02",
        title: "Bug Fixes & System Updates",
        description:
          "Stuck with broken features, failing APIs, or messy code? I find the root cause and fix it without breaking the rest of your app.",
        linkLabel: "See projects",
        linkHref: "/projects",
        icon: "wrench",
        features: [
          {
            title: "Root-cause debugging",
            desc: "Track down stubborn errors across frontend state, backend logic, or database queries.",
          },
          {
            title: "API troubleshooting",
            desc: "Fix broken requests, auth tokens, CORS issues, and mismatched payload contracts.",
          },
          {
            title: "Code cleanup",
            desc: "Organize messy files into clear layers so future updates are faster and safer.",
          },
          {
            title: "Security & permission fixes",
            desc: "Patch missing role checks, input validation, and exposed query risks.",
          },
        ],
      },
      {
        number: "03",
        title: "Security & Data Safety",
        description:
          "Practical protections so your business data stays safe, traceable, and accessible only to the right people.",
        linkLabel: "View case studies",
        linkHref: "/projects",
        icon: "shield",
        features: [
          {
            title: "Logins & MFA",
            desc: "Proper authentication, JWT handling, and multi-factor login flows.",
          },
          {
            title: "User roles & access",
            desc: "Backend permission checks so users only see what they should.",
          },
          {
            title: "Safe data records",
            desc: "Soft-delete status flags and audit logs so important history is never wiped.",
          },
          {
            title: "Input & query safety",
            desc: "Validation and parameterized queries to guard against common injection bugs.",
          },
        ],
      },
      {
        number: "04",
        title: "Next.js SEO & Deployment",
        description:
          "Search-ready Next.js builds, fast mobile performance, and smooth production rollouts so your app is easy to find and stays online.",
        linkLabel: "View live projects",
        linkHref: "/projects",
        icon: "search",
        features: [
          {
            title: "Next.js metadata & SEO",
            desc: "Clean page titles, descriptions, Open Graph tags, sitemaps, and indexing setup.",
          },
          {
            title: "Speed & mobile polish",
            desc: "Trim heavy assets and layout shifts so pages feel quick on ordinary phones.",
          },
          {
            title: "Vercel & web hosting",
            desc: "Fast, reliable frontend rollouts with clean environment variables and custom domains.",
          },
          {
            title: "Docker & backend deploys",
            desc: "Containerized Spring Boot and PostgreSQL deployments on DigitalOcean or cloud servers.",
          },
        ],
      },
    ]
  : [
      {
        number: "01",
        title: "Backend & Layered Architecture",
        description:
          "Predictable REST APIs built with Java 21 and Spring Boot, separated cleanly into layers so teams can maintain and extend them without guesswork.",
        linkLabel: "Explore architecture",
        linkHref: "/architecture",
        icon: "terminal",
        features: [
          {
            title: "Clean layer boundaries",
            desc: "Controller, Service, and Repository responsibilities kept strict and readable.",
          },
          {
            title: "SOLID & focused classes",
            desc: "Small, single-purpose services that reduce ripple effects when requirements change.",
          },
          {
            title: "Explicit DTO contracts",
            desc: "Structured request and response payloads that never expose raw database entities.",
          },
          {
            title: "React & TypeScript UIs",
            desc: "Clean dashboards and portals wired reliably to documented REST / OpenAPI endpoints.",
          },
        ],
      },
      {
        number: "02",
        title: "Application Security",
        description:
          "Practical backend protections built in from day one, guided by OWASP practices and multi-tier access patterns used in SerbisyoKo and Jonbrix.",
        linkLabel: "View security details",
        linkHref: "/architecture",
        icon: "shield",
        features: [
          {
            title: "Authentication & MFA",
            desc: "Spring Security, JWT handling, and multi-factor login flows.",
          },
          {
            title: "Strict backend RBAC",
            desc: "Multi-tier role and ownership checks enforced on the server, never only in the UI.",
          },
          {
            title: "Injection defense",
            desc: "Input validation and parameterized queries to stop SQL injection early.",
          },
          {
            title: "Encryption & audit logs",
            desc: "AES-256-GCM protection for sensitive fields and clear trails of who changed what.",
          },
        ],
      },
      {
        number: "03",
        title: "Database & Data Integrity",
        description:
          "Thoughtful PostgreSQL schemas with deliberate trade-offs so records stay accurate, traceable, and safe for long-term reporting.",
        linkLabel: "Read my DB notes",
        linkHref: "/blog",
        icon: "database",
        features: [
          {
            title: "Normalization & trade-offs",
            desc: "Start with 1NF–3NF to cut duplicate data and nulls; denormalize only when snapshots or reports need it.",
          },
          {
            title: "Soft-delete status flags",
            desc: "Preserve historical cases, links, and accountability instead of erasing referenced rows.",
          },
          {
            title: "JPA, Hibernate & Flyway",
            desc: "Predictable entity mappings and versioned schema migrations that travel cleanly across environments.",
          },
          {
            title: "Trustworthy reports",
            desc: "Dashboard queries built to exclude archived rows so summary counts always stay accurate.",
          },
        ],
      },
      {
        number: "04",
        title: "Testing & Deployment",
        description:
          "Unit-tested code, careful flow verification, and reproducible Docker releases from local dev to live hosting.",
        linkLabel: "See shipped systems",
        linkHref: "/projects",
        icon: "workflow",
        features: [
          {
            title: "Unit & API testing",
            desc: "JUnit 5 and Mockito checks on core rules, paired with Postman verification on endpoints.",
          },
          {
            title: "Dockerized builds",
            desc: "Reproducible containers so apps behave the same locally and on the server.",
          },
          {
            title: "CI/CD pipelines",
            desc: "Automated GitHub Actions workflows that keep builds and releases predictable.",
          },
          {
            title: "Cloud hosting",
            desc: "Deployments on DigitalOcean and Vercel, backed by AWS Academy Cloud Foundations.",
          },
        ],
      },
    ];

const PROCESS_STEPS = IS_FREELANCE_MODE
  ? [
    {
      step: "01",
      title: "Share what you need",
      desc: "Send a short overview of the app, bug, or update and your rough timeline.",
    },
    {
      step: "02",
      title: "Clear plan first",
      desc: "I reply with a simple scope, approach, and realistic estimate before coding.",
    },
    {
      step: "03",
      title: "Build & check in",
      desc: "Focused, tested updates as we go so you can review progress early and give feedback.",
    },
    {
      step: "04",
      title: "Hand off & launch",
      desc: "Clean source code, setup notes, and a smooth handoff once everything checks out.",
    },
  ]
  : [
    {
      step: "01",
      title: "Understand the goal",
      desc: "Clarify user roles, data flow, and edge cases before designing tables or endpoints.",
    },
    {
      step: "02",
      title: "Plan the structure",
      desc: "Separate layers, design clean schemas, and define DTO and API contracts upfront.",
    },
    {
      step: "03",
      title: "Build & test",
      desc: "Write focused changes, review every diff, and verify core paths with JUnit and real flows.",
    },
    {
      step: "04",
      title: "Document & deploy",
      desc: "Write clear setup notes and ship predictable builds via Docker, CI/CD, and cloud hosting.",
    },
  ];

const SIGNPOST_ITEMS = IS_FREELANCE_MODE
  ? [
    {
      label: "Custom Web Apps",
      sub: "Dashboards, APIs & portals",
      dir: "right" as const,
      bg: "bg-[#062035] text-white",
      subColor: "text-[#89c2e6]",
    },
    {
      label: "Bug Fixes & APIs",
      sub: "Debugging & integrations",
      dir: "left" as const,
      bg: "bg-white text-[#062035] border border-[#cde0ee]",
      subColor: "text-[#0e6ca8]",
    },
    {
      label: "Security & Data",
      sub: "Logins, roles & safe records",
      dir: "right" as const,
      bg: "bg-[#7fc4eb] text-[#062035]",
      subColor: "text-[#062035]/70",
    },
  ]
  : [
    {
      label: "Backend APIs",
      sub: "Java & Spring Boot",
      dir: "right" as const,
      bg: "bg-[#062035] text-white",
      subColor: "text-[#89c2e6]",
    },
    {
      label: "App Security",
      sub: "JWT, MFA & RBAC",
      dir: "left" as const,
      bg: "bg-white text-[#062035] border border-[#cde0ee]",
      subColor: "text-[#0e6ca8]",
    },
    {
      label: "Data & Cloud",
      sub: "PostgreSQL, Docker & CI/CD",
      dir: "right" as const,
      bg: "bg-[#7fc4eb] text-[#062035]",
      subColor: "text-[#062035]/70",
    },
  ];

const FAQ_ITEMS = IS_FREELANCE_MODE
  ? [
      {
        q: "What technologies do you build with?",
        a: "On the frontend I use HTML, CSS, JavaScript, React, Next.js, and TypeScript. For backends and databases I work with Java Spring Boot, PostgreSQL, and MySQL, plus Docker when a project needs containerized builds.",
      },
      {
        q: "Do the revision rounds apply to small bug-fix tasks?",
        a: "Small one-off bug fixes are scoped per task. The 2 revision rounds and 14-day bug support apply to full project builds where I write and deliver the agreed scope.",
      },
      {
        q: "What counts as a separate quote?",
        a: "New pages, new features, or a change in direction after we approve the plan. I always confirm the extra scope and cost before building anything new.",
      },
      {
        q: "Can I update or manage the project after handoff?",
        a: "Yes. You get clean source code, straightforward setup notes, and clear documentation so your team can run or extend it without guesswork.",
      },
      {
        q: "How long does a typical project take?",
        a: "Focused bug fixes or API updates usually take a few days. Custom dashboards and full-stack web apps typically take 2 to 6 weeks depending on scope. You get a realistic timeline before coding starts.",
      },
    ]
  : [
      {
        q: "What kind of roles or teams do you fit best?",
        a: "Full-stack and backend-focused teams building business systems with Java, Spring Boot, React, TypeScript, and PostgreSQL where clean structure, security, and reliable data matter.",
      },
      {
        q: "How do you handle application security?",
        a: "I build OWASP-aligned checks into the backend from day one: JWT and MFA authentication, strict role and ownership enforcement (RBAC), input validation, parameterized queries, and audit logging.",
      },
      {
        q: "What is your approach to database design?",
        a: "I start with normalized PostgreSQL schemas (1NF to 3NF) to avoid duplicate data and messy nulls. When records are tied to reports or history, I use status flags for soft deletes instead of wiping rows.",
      },
      {
        q: "Which tools do you use for testing and deployment?",
        a: "I use JUnit and Mockito for backend testing, Postman for API checks, IntelliJ IDEA for development, and Docker with CI/CD workflows deployed on DigitalOcean, Vercel, and AWS.",
      },
      {
        q: "Have you done QA or testing on real team systems?",
        a: "Yes. I've helped hackathon and student dev teams test their systems by walking through real user flows, spotting bugs and edge-case errors early, and sharing clear notes before launch.",
      },
      {
        q: "Can you jump into an existing codebase quickly?",
        a: "Yes. I read through the existing folder structure, database schema, and API contracts first so I can contribute small, safe changes that follow the team's conventions.",
      },
    ];

export default function ServicesClient() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const activeService = SERVICES_LIST[activeIndex];

  const handleSelectFromHero = (idx: number) => {
    setActiveIndex(Math.min(idx, SERVICES_LIST.length - 1));
  };

  return (
    <main className="relative w-full overflow-x-clip bg-white text-[#062035]">
      {/* 1. Light Daylight Coastal Hero — Tugboat + 3 Floating Service Buoys */}
      <section className="relative isolate w-full overflow-hidden bg-[#dff2fc] pt-28 pb-24 sm:pt-34 sm:pb-28 text-[#062035]">
        {/* Soft daylight sky wash matching Home, About, Architecture & Projects */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #e8f6fe 0%, #dff2fc 62%, #d4ecfa 100%)",
          }}
        />

        {/* Subtle 52px blueprint grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(14,71,110,0.042) 1px, transparent 1px), linear-gradient(to bottom, rgba(14,71,110,0.042) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
          }}
        />

        {/* Two soft flat coastal clouds */}
        <svg
          viewBox="0 0 180 62"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute left-[3%] top-[14%] hidden w-[160px] opacity-90 sm:block"
        >
          <path
            d="M36 52 H148 C164 52, 174 42, 172 30 C170 20, 160 14, 149 16 C144 6, 130 2, 118 8 C108 1, 92 2, 82 10 C68 6, 52 14, 48 26 C34 25, 22 33, 22 42 C22 48, 28 52, 36 52 Z"
            fill="#ffffff"
          />
        </svg>
        <svg
          viewBox="0 0 180 62"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute right-[5%] top-[13%] hidden w-[148px] opacity-85 sm:block"
        >
          <path
            d="M36 52 H148 C164 52, 174 42, 172 30 C170 20, 160 14, 149 16 C144 6, 130 2, 118 8 C108 1, 92 2, 82 10 C68 6, 52 14, 48 26 C34 25, 22 33, 22 42 C22 48, 28 52, 36 52 Z"
            fill="#ffffff"
          />
        </svg>

        {/* Two subtle distant gulls */}
        <svg
          viewBox="0 0 88 32"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute left-[46%] top-[18%] w-[64px] opacity-45"
        >
          <path
            d="M6 15 Q16 5, 26 14 Q36 5, 46 15"
            stroke="#4c7a9c"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M52 24 Q60 17, 68 23 Q76 17, 84 24"
            stroke="#4c7a9c"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>

        {/* Soft hazy distant coastal hills across both sides (gives /services its own calm cove feel) */}
        <svg
          viewBox="0 0 1440 220"
          fill="none"
          preserveAspectRatio="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-[28px] z-[1] h-[126px] w-full sm:h-[160px]"
        >
          {/* Distant hazy mountain ridge */}
          <path
            d="M0 132 C160 88, 300 112, 460 140 C620 166, 780 158, 940 124 C1095 92, 1270 68, 1440 96 V220 H0 Z"
            fill="#a9d1e0"
            fillOpacity="0.45"
          />
          {/* Closer left soft coastal hill */}
          <path
            d="M0 162 C110 126, 220 148, 340 170 C420 184, 490 198, 560 220 H0 Z"
            fill="#78adc0"
            fillOpacity="0.34"
          />
          {/* Closer right harbor headland hill framing the signpost */}
          <path
            d="M840 220 C950 186, 1080 142, 1220 134 C1320 128, 1390 142, 1440 152 V220 Z"
            fill="#6ca3b5"
            fillOpacity="0.42"
          />
        </svg>

        <div className="relative z-10 mx-auto max-w-[1120px] px-6 sm:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-8">
            {/* Left Copy */}
            <div className="lg:col-span-6">
              <h1 className="text-[2.7rem] sm:text-[3.6rem] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#062035]">
                How I can{" "}
                <span className="relative inline-block text-[#0e476e]">
                  <span>help.</span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 160 18"
                    fill="none"
                    className="absolute -bottom-1.5 left-0 h-3.5 w-full overflow-visible"
                  >
                    <path
                      d="M3 12 C46 4, 118 3, 157 10"
                      stroke="#5aa8d8"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </h1>

              <p className="mt-5 max-w-md text-[15.5px] sm:text-[16.5px] leading-[1.68] text-[#3b5d76]">
                {IS_FREELANCE_MODE
                  ? "Custom web apps, clean bug fixes, API integrations, and security updates built for teams that need dependable code."
                  : "Full-stack web apps, clean backend APIs, and security-minded systems built for real team workflows."}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#services-list"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#062035] px-6 py-3 text-[14px] font-bold text-white shadow-[0_10px_24px_rgba(6,32,53,0.16)] transition-colors hover:bg-[#0e476e]"
                >
                  <span>Explore services</span>
                  <ArrowDown className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5" />
                </a>
                <Link
                  href="/projects"
                  className="group inline-flex items-center gap-2 rounded-full border border-[#062035]/12 bg-white px-6 py-3 text-[14px] font-bold text-[#062035] shadow-[0_6px_18px_rgba(6,32,53,0.05)] transition-colors hover:bg-[#f0f7fc]"
                >
                  <span>See projects</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>

            {/* Right Open-Air Harbor Signpost anchored solidly into a rocky islet & wave */}
            <div className="relative mx-auto flex h-[300px] w-full max-w-[440px] items-end justify-center lg:col-span-6 lg:max-w-[480px] select-none">
              <motion.div
                animate={{ y: [0, -3.5, 0, 2, 0], rotate: [-0.45, 0.45, -0.45] }}
                transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
                className="relative flex flex-col items-center translate-y-16 sm:translate-y-18 origin-bottom will-change-transform"
              >
                {/* Tiny flat-vector seagull resting on top of the post */}
                <svg
                  viewBox="0 0 56 32"
                  fill="none"
                  aria-hidden="true"
                  className="-mb-1.5 ml-1 h-7 w-12"
                >
                  <line x1="25" y1="24" x2="24" y2="31" stroke="#d99236" strokeWidth="1.8" strokeLinecap="round" />
                  <line x1="31" y1="24" x2="32" y2="31" stroke="#d99236" strokeWidth="1.8" strokeLinecap="round" />
                  <path d="M16 18 C16 24, 24 27, 34 24 C40 22, 46 18, 48 16 C40 15, 24 14, 16 18 Z" fill="#ffffff" stroke="#b8cde0" strokeWidth="1" />
                  <path d="M22 18 C30 16, 39 17, 45 21 C38 23, 28 23, 21 20 Z" fill="#6f9bb8" />
                  <circle cx="19" cy="14" r="5" fill="#ffffff" stroke="#b8cde0" strokeWidth="1" />
                  <circle cx="17.5" cy="13.2" r="1.1" fill="#062035" />
                  <path d="M14.2 14 L8 15.6 L14.2 16.8 Z" fill="#edb03f" />
                </svg>

                {/* Rounded top cap */}
                <div className="h-3.5 w-6 rounded-t-full bg-[#062035]" />

                {/* Sturdy vertical harbor piling extending deep INTO the blue wave (zero floating gap!) */}
                <div className="relative flex w-4 flex-col items-center bg-[#0e476e] pt-3 pb-44">
                  {/* 3 Clean Directional Harbor Signboards */}
                  <div className="relative z-10 flex w-[340px] sm:w-[390px] flex-col gap-3.5">
                    {SIGNPOST_ITEMS.map((item, idx) => (
                      <motion.a
                        key={item.label}
                        href="#services-list"
                        onClick={() => handleSelectFromHero(idx)}
                        whileHover={{
                          x: item.dir === "right" ? 5 : -5,
                        }}
                        transition={{ type: "spring", stiffness: 320, damping: 22 }}
                        className={`relative flex w-[205px] sm:w-[228px] flex-col px-5 py-3 shadow-[0_10px_24px_rgba(6,32,53,0.11)] ${item.bg} ${item.dir === "right"
                          ? "ml-[188px] sm:ml-[202px] -translate-x-4 rounded-l-xl"
                          : "mr-[188px] sm:mr-[202px] translate-x-4 rounded-r-xl"
                          }`}
                        style={{
                          clipPath:
                            item.dir === "right"
                              ? "polygon(0 0, 90% 0, 100% 50%, 90% 100%, 0 100%)"
                              : "polygon(10% 0, 100% 0, 100% 100%, 10% 100%, 0 50%)",
                          paddingRight: item.dir === "right" ? "1.75rem" : undefined,
                          paddingLeft: item.dir === "left" ? "1.75rem" : undefined,
                        }}
                      >
                        <span className="text-[14.5px] font-extrabold leading-tight tracking-[-0.015em]">
                          {item.label}
                        </span>
                        <span className={`mt-0.5 text-[11.5px] font-semibold ${item.subColor}`}>
                          {item.sub}
                        </span>
                      </motion.a>
                    ))}
                  </div>

                  {/* Simple, clean ocean buoy float base dipping smoothly INTO the wave */}
                  <svg
                    viewBox="0 0 220 72"
                    fill="none"
                    aria-hidden="true"
                    className="pointer-events-none absolute -bottom-3 left-1/2 -translate-x-1/2 w-[196px] sm:w-[216px] h-auto"
                  >
                    <path
                      d="M18 70 C24 32, 62 16, 110 16 C158 16, 196 32, 202 70 Z"
                      fill="#0d3b5c"
                    />
                    <path
                      d="M36 52 C68 38, 152 38, 184 52"
                      stroke="#58a8d8"
                      strokeWidth="4"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Clean layered ocean wave base matching Home, About & Projects heroes */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 84"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 -bottom-px z-20 h-[52px] w-full sm:h-[68px]"
        >
          <path
            d="M0 30 C320 12, 680 44, 1020 24 C1220 12, 1360 22, 1440 16 V84 H0 Z"
            fill="#bfe5fa"
          />
          <path
            d="M0 48 C340 62, 720 34, 1080 50 C1260 58, 1380 44, 1440 46 V84 H0 Z"
            fill="#9fd4f2"
            fillOpacity="0.88"
          />
          <path
            d="M0 68 C360 78, 760 58, 1140 72 C1290 76, 1380 64, 1440 66 V84 H0 Z"
            fill="#ffffff"
          />
        </svg>
      </section>

      {/* 2. Interactive Tabbed Services Showcase (color-blocked bento matching About & Home) */}
      <section
        id="services-list"
        className="relative w-full overflow-x-clip bg-white py-16 sm:py-20 scroll-mt-20"
      >
        {/* Subtle 52px blueprint grid wash + soft radial sky/ice glows matching About */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(14,71,110,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(14,71,110,0.045) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
            maskImage:
              "linear-gradient(to bottom, transparent 0%, black 16%, black 84%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, black 16%, black 84%, transparent 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[-60px] top-[6%] h-[340px] w-[420px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(137,194,230,0.24) 0%, rgba(137,194,230,0) 70%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[2%] left-[-80px] h-[300px] w-[380px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(229,235,241,0.75) 0%, rgba(229,235,241,0) 70%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1120px] px-6 sm:px-10">
          {/* Clean Centered Header matching Projects */}
          <div className="mx-auto max-w-xl text-center">
            <h2 className="text-[2rem] sm:text-[2.45rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#062035]">
              {IS_FREELANCE_MODE
                ? "What I can build or fix."
                : "Where I contribute most."}
            </h2>
            <p className="mt-2.5 text-[15px] leading-[1.65] text-[#062035]/68">
              {IS_FREELANCE_MODE
                ? "Pick a category below to see what's included."
                : "Select a focus area to see how I structure and ship systems."}
            </p>
          </div>

          {/* Single-Row Centered Pill Tab Bar matching Projects */}
          <div className="mt-7 flex justify-center">
            <div
              role="tablist"
              aria-label="Service categories"
              className="inline-flex flex-wrap items-center justify-center gap-1 rounded-full border border-[#d6e2ed] bg-white p-1.5 shadow-[0_6px_18px_rgba(6,32,53,0.05)]"
            >
              {SERVICES_LIST.map((service, idx) => {
                const isSelected = idx === activeIndex;
                const shortLabel = IS_FREELANCE_MODE
                  ? ["Web Apps", "Bug Fixes", "Security & Data", "SEO & Deploy"][idx]
                  : ["Backend", "Security", "Database", "Deployment"][idx];
                return (
                  <button
                    key={service.number}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveIndex(idx)}
                    className={`relative inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-1.5 text-[12.5px] sm:text-[13.5px] font-semibold transition-colors whitespace-nowrap ${
                      isSelected
                        ? "text-white"
                        : "text-[#062035]/68 hover:text-[#062035]"
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="services-category-pill"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 34,
                        }}
                        className="absolute inset-0 rounded-full bg-[#062035]"
                      />
                    )}
                    <span className="relative z-10">
                      {shortLabel ?? service.title.split(" & ")[0]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Crisp Split Horizontal Ocean Card matching Projects */}
          <div className="mt-8">
            <AnimatePresence mode="wait">
              {(() => {
                const cardThemes = [
                  {
                    leftBg: "bg-[#0d4d77]",
                    rightBg: "bg-[#062035]",
                    eyebrow: "text-[#89c2e6]",
                    title: "text-white",
                    desc: "text-white/78",
                    btn: "bg-white text-[#062035] hover:bg-[#dceefb]",
                    tile: "bg-white/[0.07] hover:bg-white/[0.11]",
                    check: "text-[#89c2e6]",
                    featTitle: "text-white",
                    featDesc: "text-white/72",
                  },
                  {
                    leftBg: "bg-[#bfe4f9]",
                    rightBg: "bg-[#89c2e6]",
                    eyebrow: "text-[#062035]/70",
                    title: "text-[#062035]",
                    desc: "text-[#062035]/78",
                    btn: "bg-[#062035] text-white hover:bg-[#0e476e]",
                    tile: "bg-white/45 hover:bg-white/65",
                    check: "text-[#062035]",
                    featTitle: "text-[#062035]",
                    featDesc: "text-[#062035]/76",
                  },
                  {
                    leftBg: "bg-[#89c2e6]",
                    rightBg: "bg-[#0e476e]",
                    eyebrow: "text-[#062035]/70",
                    title: "text-[#062035]",
                    desc: "text-[#062035]/80",
                    btn: "bg-[#062035] text-white hover:bg-[#0a3654]",
                    tile: "bg-white/[0.09] hover:bg-white/[0.14]",
                    check: "text-[#89c2e6]",
                    featTitle: "text-white",
                    featDesc: "text-white/76",
                  },
                  {
                    leftBg: "bg-[#e5ebf1]",
                    rightBg: "bg-[#062035]",
                    eyebrow: "text-[#0e476e]",
                    title: "text-[#062035]",
                    desc: "text-[#062035]/74",
                    btn: "bg-[#062035] text-white hover:bg-[#0e476e]",
                    tile: "bg-white/[0.07] hover:bg-white/[0.11]",
                    check: "text-[#89c2e6]",
                    featTitle: "text-white",
                    featDesc: "text-white/72",
                  },
                ];
                const t = cardThemes[activeIndex % cardThemes.length];

                return (
                  <motion.article
                    key={activeService.number}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="grid grid-cols-1 overflow-hidden rounded-[2rem] shadow-[0_18px_46px_rgba(6,32,53,0.1)] lg:grid-cols-12"
                  >
                    {/* Left Panel */}
                    <div
                      className={`flex flex-col justify-between p-8 sm:p-10 lg:col-span-5 ${t.leftBg}`}
                    >
                      <div>
                        <h3
                          className={`text-[1.75rem] sm:text-[2.05rem] font-extrabold leading-[1.08] tracking-[-0.03em] ${t.title}`}
                        >
                          {activeService.title}
                        </h3>

                        <p
                          className={`mt-3.5 text-[14.5px] leading-[1.65] ${t.desc}`}
                        >
                          {activeService.description}
                        </p>
                      </div>

                      <Link
                        href={activeService.linkHref}
                        className={`group mt-8 inline-flex w-fit items-center gap-2 rounded-full px-5 py-2.5 text-[13px] font-bold transition-colors ${t.btn}`}
                      >
                        <span>{activeService.linkLabel}</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                      </Link>
                    </div>

                    {/* Right Panel: Clean 2x2 Deliverables inside the split card */}
                    <div
                      className={`grid grid-cols-1 gap-4 p-7 sm:grid-cols-2 sm:p-9 lg:col-span-7 ${t.rightBg}`}
                    >
                      {activeService.features.map((feat) => (
                        <div
                          key={feat.title}
                          className={`flex flex-col justify-start rounded-2xl p-5 sm:p-6 transition-colors ${t.tile}`}
                        >
                          <div className="flex items-center gap-2">
                            <Check
                              aria-hidden="true"
                              className={`h-4 w-4 shrink-0 stroke-[2.6] ${t.check}`}
                            />
                            <h4
                              className={`text-[14.5px] font-extrabold leading-snug ${t.featTitle}`}
                            >
                              {feat.title}
                            </h4>
                          </div>
                          <p
                            className={`mt-2.5 text-[13.5px] leading-[1.6] ${t.featDesc}`}
                          >
                            {feat.desc}
                          </p>
                        </div>
                      ))}
                    </div>
                  </motion.article>
                );
              })()}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* 3. How it works (Ice-Blue #e5ebf1 band matching About's "How I build.") */}
      <section
        className="relative w-full overflow-hidden bg-[#e5ebf1] py-16 sm:py-20"
        style={{
          backgroundImage:
            "linear-gradient(135deg, rgba(255,255,255,0.48) 0%, rgba(255,255,255,0) 48%, rgba(137,194,230,0.22) 100%)",
        }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(14,71,110,0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(14,71,110,0.055) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
            maskImage:
              "linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[-60px] top-[10%] h-[300px] w-[400px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(137,194,230,0.34) 0%, rgba(137,194,230,0) 70%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1060px] px-6 sm:px-10">
          <h2 className="text-[2rem] sm:text-[2.45rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#062035]">
            How it works.
          </h2>

          <ol className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((item) => (
              <li key={item.step} className="h-full">
                <article className="flex h-full flex-col justify-between rounded-[1.75rem] bg-white p-7 text-[#062035] shadow-[0_8px_24px_rgba(6,32,53,0.04)] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_14px_30px_rgba(6,32,53,0.08)]">
                  <div>
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#e5ebf1] text-[11.5px] font-extrabold tracking-[0.04em] text-[#062035]">
                      {item.step}
                    </span>
                    <h3 className="mt-6 text-[1.22rem] font-extrabold leading-[1.2] tracking-[-0.02em] text-[#062035]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[1.62] text-[#062035]/68">
                      {item.desc}
                    </p>
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 4. Free with every project & Revisions (White band matching Home StatsSplitSection) */}
      {IS_FREELANCE_MODE && (
        <section className="relative w-full overflow-hidden bg-white py-16 sm:py-20">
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
            {/* Split Bento matching Home StatsSplitSection */}
            <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-5">
                <h2 className="text-[2rem] sm:text-[2.45rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#062035]">
                  Included with
                  <br />
                  every project.
                </h2>
                <p className="mt-3 max-w-sm text-[15px] leading-[1.65] text-[#062035]/68">
                  Standard on every full project build I take on, so expectations stay clear from day one.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
                {[
                  {
                    title: "Initial scoping call",
                    desc: "A short talk about your goals and timeline before any work starts.",
                    featured: true,
                  },
                  {
                    title: "2 revision rounds",
                    desc: "Layout, copy, and small tweaks within the agreed scope (for full builds).",
                    featured: false,
                  },
                  {
                    title: "14-day bug support",
                    desc: "Post-handoff fixes for bugs in code I built, at no extra cost.",
                    featured: false,
                  },
                  {
                    title: "Setup guide",
                    desc: "Clear notes and a quick walkthrough so your team can run it confidently.",
                    featured: false,
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className={`flex flex-col justify-between rounded-[1.75rem] p-6 transition-transform duration-200 hover:-translate-y-0.5 ${
                      item.featured
                        ? "bg-[#062035] text-white"
                        : "bg-[#f3f7fa] text-[#062035]"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Check
                        aria-hidden="true"
                        className={`h-4 w-4 shrink-0 stroke-[2.6] ${
                          item.featured ? "text-[#89c2e6]" : "text-[#0e6ca8]"
                        }`}
                      />
                      <h3
                        className={`text-[15px] font-extrabold ${
                          item.featured ? "text-white" : "text-[#062035]"
                        }`}
                      >
                        {item.title}
                      </h3>
                    </div>
                    <p
                      className={`mt-2.5 text-[13.5px] leading-[1.58] ${
                        item.featured ? "text-white/75" : "text-[#062035]/66"
                      }`}
                    >
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Compact Color-Blocked 2-Column Split: Revisions and changes */}
            <div className="mt-12 grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="rounded-[2rem] bg-[#89c2e6] p-7 sm:p-8 text-[#062035] transition-transform duration-200 hover:-translate-y-0.5">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#062035]/75">
                  <Check aria-hidden="true" className="h-3.5 w-3.5 stroke-[2.6]" />
                  Included in revisions
                </span>
                <h3 className="mt-2.5 text-[1.25rem] font-extrabold tracking-[-0.02em] text-[#062035]">
                  Small edits &amp; bug fixes
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.62] text-[#062035]/80">
                  Bugs, typos, colors, spacing, and small tweaks to features we already agreed on.
                </p>
              </div>

              <div className="rounded-[2rem] bg-[#e5ebf1] p-7 sm:p-8 text-[#062035] transition-transform duration-200 hover:-translate-y-0.5">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.16em] text-[#0e476e]">
                  Quoted separately
                </span>
                <h3 className="mt-2.5 text-[1.25rem] font-extrabold tracking-[-0.02em] text-[#062035]">
                  New scope after approval
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.62] text-[#062035]/72">
                  New pages, new features, or a change in direction once the plan is approved.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 5. FAQ Section (Own pale ocean sky band so crisp white accordions stand out!) */}
      <section className="relative w-full overflow-hidden bg-[#f2f8fc] py-16 sm:py-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(14,71,110,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(14,71,110,0.045) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
            maskImage:
              "linear-gradient(to bottom, transparent 0%, black 16%, black 84%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, black 16%, black 84%, transparent 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[-80px] top-[12%] h-[320px] w-[420px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(137,194,230,0.28) 0%, rgba(137,194,230,0) 70%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1060px] px-6 sm:px-10">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <h2 className="text-[2rem] sm:text-[2.45rem] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#062035]">
                Common
                <br />
                questions.
              </h2>
              <p className="mt-3 text-[14.5px] leading-[1.6] text-[#062035]/65">
                {IS_FREELANCE_MODE
                  ? "A few things people usually ask before we start."
                  : "A few quick answers about how I build and work with teams."}
              </p>
            </div>

            <div className="flex flex-col gap-3 lg:col-span-8">
              {FAQ_ITEMS.map((item, idx) => {
                const isOpen = openFaqIndex === idx;
                return (
                  <div
                    key={item.q}
                    className={`overflow-hidden rounded-[1.5rem] transition-all ${
                      isOpen
                        ? "bg-white shadow-[0_12px_30px_rgba(6,32,53,0.07)]"
                        : "bg-white/85 hover:bg-white shadow-[0_4px_14px_rgba(6,32,53,0.03)]"
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                      className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left"
                    >
                      <span className="text-[15px] sm:text-[15.5px] font-extrabold leading-snug text-[#062035]">
                        {item.q}
                      </span>
                      <span
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-colors ${
                          isOpen
                            ? "bg-[#062035] text-[#89c2e6]"
                            : "bg-[#eaf2f8] text-[#062035]/70"
                        }`}
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="px-6 pb-6 text-[14.5px] leading-[1.68] text-[#062035]/72">
                            {item.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 6. Bottom CTA Section (Crisp White band holding Deep Navy card matching Home CleanContactCard) */}
      <section className="relative w-full overflow-hidden bg-white py-14 sm:py-18">
        <div className="relative z-10 mx-auto max-w-[1060px] px-6 sm:px-10">
          <div
            className="relative overflow-hidden rounded-[2rem] bg-[#062035] px-8 py-10 sm:px-12 sm:py-12 text-white shadow-[0_18px_42px_rgba(6,32,53,0.14)]"
            style={{
              backgroundImage:
                "linear-gradient(125deg, #062035 0%, #09324f 62%, #0e4a73 100%)",
            }}
          >
            {/* Subtle layered ocean wave along the bottom — zero dots, clean flat vector */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1200 120"
              fill="none"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-[56px] w-full sm:h-[70px]"
            >
              <path
                d="M0 72 C240 28, 480 96, 760 54 C960 24, 1100 66, 1200 44 V120 H0 Z"
                fill="#89c2e6"
                fillOpacity="0.09"
              />
              <path
                d="M0 92 C280 112, 620 62, 920 90 C1060 102, 1140 82, 1200 84 V120 H0 Z"
                fill="#89c2e6"
                fillOpacity="0.12"
              />
            </svg>

            <div className="relative z-10 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
              <div className="max-w-xl">
                <h3 className="text-[1.65rem] sm:text-[2.05rem] font-extrabold leading-tight tracking-[-0.025em]">
                  {SHOW_CONTACT
                    ? "Interested in working together?"
                    : "Want to see what I've shipped?"}
                </h3>
                <p className="mt-2.5 max-w-lg text-[14.5px] sm:text-[15px] leading-[1.62] text-white/78">
                  {SHOW_CONTACT
                    ? IS_FREELANCE_MODE
                      ? "Tell me about your project and timeline, or browse my shipped work first."
                      : "Browse my shipped systems or send a quick message about your team and open role."
                    : "Browse live case studies showing full features, database design, and real workflows."}
                </p>
              </div>

              <Link
                href={SHOW_CONTACT ? "/contact" : "/projects"}
                className="group shrink-0 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[14px] font-bold text-[#062035] shadow-[0_8px_20px_rgba(6,32,53,0.22)] transition-colors hover:bg-[#dceefb]"
              >
                <span>{SHOW_CONTACT ? "Get in touch" : "View projects"}</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
