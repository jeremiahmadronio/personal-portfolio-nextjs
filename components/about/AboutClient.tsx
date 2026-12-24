"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Camera, X } from "lucide-react";
import { PROJECTS } from "@/lib/projects";
import { type CertificationRecord, CERTIFICATIONS } from "@/lib/certifications";
import { GALLERY_ITEMS, type GalleryItem } from "@/lib/gallery";
import AboutOctopusAccent from "./AboutOctopusAccent";
import AboutStarfishAccent from "./AboutStarfishAccent";
import AboutJellyfishAccent from "./AboutJellyfishAccent";

const CERT_NOTES: Record<string, string> = {
  "Ethical Hacking Essentials (E|HE)": "AppSec & pen-testing basics!",
  "eGovPH Hackathon 2026": "Team Fakebitz — Top 30!",
  "AWS Academy Cloud Foundations": "20 hrs of Cloud foundations!",
  "Java Fundamentals": "Where the Java journey started!",
};

const STEP_NOTES: Record<string, string> = {
  "01": "01: Solve the real problem first!",
  "02": "02: Clear parts = easy updates!",
  "03": "03: Security baked in early!",
  "04": "04: Test real cases, then ship!",
};

const PROFILE = {
  fullName: "Jeremiah D. Madronio",
  location: "Quezon City, PH (UTC+8)",
  role: "Full-Stack Software Engineer (Backend & App Security)",
  education: "BS Information Technology, STI College Novaliches",
  email: "jeremiahmadronio2003@gmail.com",
  stack: [
    "Java",
    "Spring Boot",
    "PostgreSQL",
    "React",
    "TypeScript",
    "Tailwind CSS",
  ],
} as const;

const STACK_NOTES: Record<string, string> = {
  Java: "Java: clean OOP & APIs!",
  "Spring Boot": "Spring Boot: layered backends!",
  PostgreSQL: "PostgreSQL: reliable schemas!",
  React: "React: snappy web UIs!",
  TypeScript: "TypeScript: fewer bugs!",
  "Tailwind CSS": "Tailwind: crisp layouts!",
};

const HOW_I_BUILD = [
  {
    number: "01",
    title: "Plan first",
    description:
      "I talk through who uses the app and what problem needs fixing before writing code.",
    accent: false,
  },
  {
    number: "02",
    title: "Structure cleanly",
    description:
      "I organize the backend and UI into clear parts so future updates stay easy.",
    accent: false,
  },
  {
    number: "03",
    title: "Build safely",
    description:
      "I add login checks, permissions, and input rules early to protect user data.",
    accent: true,
  },
  {
    number: "04",
    title: "Test & ship",
    description:
      "I check real scenarios, fix rough edges, and release software people can rely on.",
    accent: false,
  },
] as const;

export default function AboutClient() {
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);
  const [zoomedCert, setZoomedCert] = useState<CertificationRecord | null>(
    null,
  );
  const [certIndex, setCertIndex] = useState(0);
  const [jellyMsg, setJellyMsg] = useState<string | null>(null);
  const [jellyReactionKey, setJellyReactionKey] = useState(0);

  const triggerJellyMascot = (text: string) => {
    setJellyMsg(text);
    setJellyReactionKey((k) => k + 1);
  };
  const CERTS_PER_VIEW = 4;
  const maxCertIndex = Math.max(0, CERTIFICATIONS.length - CERTS_PER_VIEW);
  const visibleCerts = CERTIFICATIONS.slice(
    certIndex,
    certIndex + CERTS_PER_VIEW,
  );

  const handlePrevCert = () => {
    setCertIndex((prev) => (prev <= 0 ? maxCertIndex : prev - 1));
  };

  const handleNextCert = () => {
    setCertIndex((prev) => (prev >= maxCertIndex ? 0 : prev + 1));
  };
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [selectedStack, setSelectedStack] = useState<string | null>(null);
  const [mascotMsg, setMascotMsg] = useState<string | null>(null);
  const [reactionKey, setReactionKey] = useState(0);
  const [starMsg, setStarMsg] = useState<string | null>(null);
  const [starReactionKey, setStarReactionKey] = useState(0);

  const triggerStarMascot = (text: string) => {
    setStarMsg(text);
    setStarReactionKey((k) => k + 1);
  };

  const triggerMascot = (text: string) => {
    setMascotMsg(text);
    setReactionKey((k) => k + 1);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      triggerMascot("Email copied!");
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Fallback ignored safely
    }
  };

  const handleStackClick = (tech: string) => {
    setSelectedStack((prev) => (prev === tech ? null : tech));
    triggerMascot(STACK_NOTES[tech] ?? `I build with ${tech}!`);
  };

  return (
    <main className="relative w-full overflow-x-clip bg-white text-[#062035]">
      {/* 1. About Hero (Rich Deep Ocean Blue — seamless studio portrait glow tucked behind wave) */}
      <section
        className="relative isolate w-full overflow-hidden bg-[#08304d] pt-28 pb-16 sm:pt-34 sm:pb-20 text-white"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 46% 78% at 73% 56%, rgba(19, 88, 136, 0.62) 0%, rgba(8, 48, 77, 0) 72%), linear-gradient(160deg, #0d466d 0%, #08304d 55%, #051f33 100%)",
        }}
      >
        {/* Subtle blueprint grid matching Projects & Architecture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.03) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
            maskImage:
              "linear-gradient(to bottom, black 0%, black 75%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black 0%, black 75%, transparent 100%)",
          }}
        />
        <div className="relative z-10 mx-auto max-w-[1060px] px-6 sm:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
            {/* Left Editorial Intro Copy */}
            <div className="lg:col-span-7">
              <p className="text-[11.5px] font-bold uppercase tracking-[0.22em] text-[#b7dff7]">
                About
              </p>

              <h1 className="mt-4 text-[2.7rem] sm:text-[3.6rem] font-extrabold leading-[1.06] tracking-[-0.035em] text-white">
                I&apos;m Jeremiah.
              </h1>

              <p className="mt-5 max-w-lg text-[16px] sm:text-[17px] leading-[1.7] text-white/85">
                A software engineer from Quezon City who enjoys building
                helpful, dependable web apps. I care about keeping things
                simple, easy to use, and safe for the people who rely on them.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/projects"
                  className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[14px] font-bold text-[#062035] shadow-[0_10px_24px_rgba(6,32,53,0.18)] transition-colors hover:bg-[#e5ebf1]"
                >
                  <span>View projects</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3 text-[14px] font-bold text-white transition-colors hover:bg-white/10"
                >
                  <span>Contact me</span>
                </Link>
              </div>
            </div>

            {/* Right Seamless Unboxed Portrait tucked cleanly behind the white wave */}
            <div className="relative lg:col-span-5 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-[380px] sm:max-w-[430px] lg:-mb-20 lg:translate-x-8 xl:translate-x-12">
                {/* Portrait with tighter multi-stop radial feather — zero straight edge anywhere */}
                <div
                  className="relative aspect-[4/4.6] w-full"
                  style={{
                    maskImage:
                      "radial-gradient(ellipse 68% 78% at 50% 56%, black 44%, rgba(0,0,0,0.5) 68%, transparent 92%)",
                    WebkitMaskImage:
                      "radial-gradient(ellipse 68% 78% at 50% 56%, black 44%, rgba(0,0,0,0.5) 68%, transparent 92%)",
                  }}
                >
                  <Image
                    src="/asset/profile-ocean.jpg"
                    alt="Jeremiah portrait"
                    fill
                    priority
                    sizes="(max-width: 1024px) 84vw, 430px"
                    className="object-cover object-top brightness-[0.94] contrast-[1.03]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Soft wave edge along bottom of hero so the portrait base tucks cleanly behind the wave */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 54"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 -bottom-px z-20 h-[36px] sm:h-[46px] w-full"
        >
          <path
            d="M0 30 C320 6, 700 50, 1080 26 C1260 14, 1380 34, 1440 24 V54 H0 Z"
            fill="#ffffff"
          />
        </svg>
      </section>

      {/* 2. At a Glance (Signature Ocean Color-Blocked Bento matching Home ServicesSection) */}
      <section
        id="at-a-glance"
        className="relative w-full overflow-x-clip bg-white py-14 sm:py-18"
      >
        {/* Clean subtle blueprint square grid + soft sky & ice ambient washes */}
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
          className="pointer-events-none absolute right-[-60px] top-[6%] h-[380px] w-[480px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(137,194,230,0.26) 0%, rgba(137,194,230,0) 68%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[2%] left-[-80px] h-[340px] w-[420px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(229,235,241,0.75) 0%, rgba(229,235,241,0) 70%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1060px] px-6 sm:px-10">
          <h2 className="text-[2rem] sm:text-[2.45rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#062035]">
            The short version.
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-12">
            {/* Block 1: Deep Navy — Identity, Role, Location, Education */}
            <div className="flex flex-col justify-between rounded-[2rem] bg-[#062035] p-7 sm:p-8 text-white transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(6,32,53,0.22)] lg:col-span-7">
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#89c2e6]">
                  Profile
                </p>
                <h3 className="mt-2.5 text-[1.65rem] sm:text-[2rem] font-extrabold leading-[1.12] tracking-[-0.03em] text-white">
                  {PROFILE.fullName}
                </h3>
                <p className="mt-2 text-[15px] leading-[1.6] text-white/78">
                  {PROFILE.role}
                </p>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                <span className="rounded-full border border-white/18 bg-white/[0.06] px-3.5 py-1.5 text-[12.5px] font-semibold text-white/92 transition-colors hover:bg-white/[0.12]">
                  {PROFILE.location}
                </span>
                <span className="rounded-full border border-white/18 bg-white/[0.06] px-3.5 py-1.5 text-[12.5px] font-semibold text-white/92 transition-colors hover:bg-white/[0.12]">
                  {PROFILE.education}
                </span>
              </div>
            </div>

            {/* Block 2: Sky Blue — Core Stack with interactive octopus mascot */}
            <div className="relative flex flex-col justify-between rounded-[2rem] bg-[#89c2e6] p-7 sm:p-8 text-[#062035] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(14,71,110,0.18)] lg:col-span-5">
              <AboutOctopusAccent
                message={mascotMsg}
                reactionKey={reactionKey}
                className="absolute -top-[56px] right-7 z-20 hidden sm:block lg:-top-[62px] lg:right-8"
              />
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#062035]/65">
                  Core stack
                </p>
                <h3 className="mt-2.5 text-[1.45rem] sm:text-[1.6rem] font-extrabold leading-[1.15] tracking-[-0.025em] text-[#062035]">
                  Tools I build with.
                </h3>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {PROFILE.stack.map((tech) => {
                  const isActive = selectedStack === tech;
                  return (
                    <motion.button
                      key={tech}
                      type="button"
                      onClick={() => handleStackClick(tech)}
                      whileHover={{ y: -2, scale: 1.04 }}
                      whileTap={{ scale: 0.94 }}
                      className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-[12.5px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#062035] ${
                        isActive
                          ? "border-[#062035] bg-[#062035] text-white"
                          : "border-[#062035]/15 bg-white/55 text-[#062035] hover:bg-white/85"
                      }`}
                    >
                      {tech}
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Block 3: Ocean Blue — Email & Direct Contact */}
            <div className="flex flex-col justify-between gap-5 rounded-[2rem] bg-[#0e476e] p-7 sm:flex-row sm:items-end sm:p-8 text-white transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(14,71,110,0.25)] lg:col-span-8">
              <div className="min-w-0">
                <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#b7dff7]">
                  Get in touch
                </p>
                <p className="mt-2 break-all text-[1.08rem] sm:break-normal sm:whitespace-nowrap sm:text-[1.18rem] font-extrabold leading-[1.25] tracking-[-0.02em] text-white">
                  {PROFILE.email}
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-2">
                <motion.button
                  type="button"
                  onClick={handleCopyEmail}
                  whileHover={{ y: -1, scale: 1.03 }}
                  whileTap={{ scale: 0.94 }}
                  aria-label={copiedEmail ? "Email copied" : "Copy email address"}
                  className="rounded-full bg-white px-5 py-2.5 text-[13px] font-bold text-[#062035] transition-colors hover:bg-[#e5ebf1] cursor-pointer"
                >
                  {copiedEmail ? "Copied!" : "Copy email"}
                </motion.button>
                <Link
                  href="/contact"
                  className="rounded-full border border-white/25 px-5 py-2.5 text-[13px] font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/12"
                >
                  Message
                </Link>
                <span aria-live="polite" className="sr-only">
                  {copiedEmail ? "Email address copied to clipboard" : ""}
                </span>
              </div>
            </div>

            {/* Block 4: Ice Blue — Projects */}
            <div className="flex flex-col justify-between rounded-[2rem] bg-[#e5ebf1] p-7 sm:p-8 text-[#062035] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(6,32,53,0.1)] lg:col-span-4">
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#0e476e]">
                  Shipped work
                </p>
                <p className="mt-2 text-[1.45rem] sm:text-[1.6rem] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#062035]">
                  {PROJECTS.length} featured systems
                </p>
              </div>
              <div className="mt-5">
                <Link
                  href="/projects"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#062035] px-5 py-2.5 text-[13px] font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#0e476e]"
                >
                  <span>View projects</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. A Closer Look: How I Build (Clean Ice-Blue #e5ebf1 band with blueprint grid & soft glows) */}
      <section
        id="how-i-build"
        className="relative w-full overflow-hidden bg-[#e5ebf1] py-16 sm:py-20"
        style={{
          backgroundImage:
            "linear-gradient(135deg, rgba(255,255,255,0.48) 0%, rgba(255,255,255,0) 48%, rgba(137,194,230,0.22) 100%)",
        }}
      >
        {/* Subtle blueprint square grid matching Hero & The short version */}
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

        {/* Soft ambient radial glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[-60px] top-[8%] h-[340px] w-[440px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(137,194,230,0.34) 0%, rgba(137,194,230,0) 70%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[-60px] left-[-60px] h-[300px] w-[380px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(255,255,255,0.68) 0%, rgba(255,255,255,0) 72%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1060px] px-6 sm:px-10">
          <h2 className="text-[2rem] sm:text-[2.45rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#062035]">
            How I build.
          </h2>

          <ol className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_I_BUILD.map((step) => {
              const isSky = step.accent;
              return (
                <li key={step.number} className="relative h-full">
                  {isSky && (
                    <AboutStarfishAccent
                      message={starMsg}
                      reactionKey={starReactionKey}
                      className="absolute -top-[58px] right-4 z-20 hidden sm:block lg:-top-[62px] lg:right-5"
                    />
                  )}
                  <article
                    onClick={() =>
                      triggerStarMascot(
                        STEP_NOTES[step.number] ?? `${step.title}!`,
                      )
                    }
                    className={`flex h-full cursor-pointer flex-col justify-between rounded-[1.75rem] p-7 transition-all duration-200 hover:-translate-y-1 ${
                      isSky
                        ? "bg-[#89c2e6] text-[#062035] shadow-[0_12px_28px_rgba(14,71,110,0.12)]"
                        : "bg-white text-[#062035] shadow-[0_8px_24px_rgba(6,32,53,0.04)] hover:shadow-[0_14px_30px_rgba(6,32,53,0.08)]"
                    }`}
                  >
                    <div>
                      <span
                        className={`inline-flex h-9 w-9 items-center justify-center rounded-full text-[11.5px] font-extrabold tracking-[0.04em] ${
                          isSky
                            ? "bg-[#062035] text-white"
                            : "bg-[#e5ebf1] text-[#062035]"
                        }`}
                      >
                        {step.number}
                      </span>

                      <h3 className="mt-6 text-[1.2rem] font-extrabold leading-[1.2] tracking-[-0.02em] text-[#062035]">
                        {step.title}
                      </h3>
                      <p
                        className={`mt-2.5 text-[14px] leading-[1.62] ${
                          isSky ? "text-[#062035]/80" : "text-[#062035]/68"
                        }`}
                      >
                        {step.description}
                      </p>
                    </div>
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* 3. Certifications (Clean Ocean Blue #0e476e gallery showcase with subtle blueprint grid) */}
      <section
        id="certifications"
        className="relative w-full overflow-hidden bg-[#0e476e] py-16 sm:py-20 text-white"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 60% 55% at 50% 0%, rgba(137,194,230,0.2) 0%, rgba(14,71,110,0) 70%), linear-gradient(180deg, #0e476e 0%, #0a3a5c 100%)",
        }}
      >
        {/* Subtle blueprint square grid matching the other sections */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
            maskImage:
              "linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, black 18%, black 82%, transparent 100%)",
          }}
        />
        <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-8">
          <div className="mx-auto flex max-w-[1220px] items-end justify-between gap-4">
            <h2 className="text-[2rem] sm:text-[2.45rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-white">
              Certifications.
            </h2>
            <AboutJellyfishAccent
              message={jellyMsg}
              reactionKey={jellyReactionKey}
              className="-mb-2 hidden sm:block"
            />
          </div>

          <div className="mt-8 flex items-center gap-3 sm:gap-5">
            {/* Left Prev button */}
            <button
              type="button"
              onClick={handlePrevCert}
              disabled={CERTIFICATIONS.length <= CERTS_PER_VIEW}
              aria-label="Previous certificates"
              className="hidden shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-all duration-200 hover:bg-white hover:text-[#062035] active:scale-95 disabled:cursor-default disabled:opacity-40 disabled:hover:bg-white/10 disabled:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#89c2e6] sm:inline-flex sm:h-11 sm:w-11 sm:-mt-12"
            >
              <ArrowLeft className="h-4.5 w-4.5" />
            </button>

            {/* 4-card single row */}
            <div className="min-w-0 flex-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={certIndex}
                  initial={{ opacity: 0, x: 16 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
                >
                  {visibleCerts.map((cert) => (
                    <motion.article
                      key={cert.slug}
                      whileHover={{ y: -3 }}
                      whileTap={{ scale: 0.99 }}
                      transition={{ duration: 0.2, ease: "easeOut" }}
                      onMouseEnter={() =>
                        triggerJellyMascot(
                          CERT_NOTES[cert.title] ?? cert.issuer,
                        )
                      }
                      className="flex flex-col rounded-2xl"
                    >
                      {/* Clicking the certificate image opens full zoom lightbox */}
                      <button
                        type="button"
                        onClick={() => setZoomedCert(cert)}
                        aria-label={`Zoom in ${cert.title} certificate`}
                        className="group/img relative aspect-[1.32/1] w-full cursor-zoom-in overflow-hidden rounded-2xl bg-white shadow-[0_14px_34px_rgba(6,32,53,0.28)] transition-shadow duration-300 hover:shadow-[0_18px_38px_rgba(6,32,53,0.38)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#89c2e6] focus-visible:ring-offset-4 focus-visible:ring-offset-[#0e476e]"
                      >
                        <Image
                          src={cert.image}
                          alt={`${cert.title} certificate`}
                          fill
                          sizes="(max-width: 768px) 100vw, 310px"
                          className="scale-[1.06] object-cover object-center transition-transform duration-300 group-hover/img:scale-[1.08]"
                        />
                      </button>

                      {/* Minimal caption + crisp View details link with clear hover */}
                      <div className="mt-4 flex flex-1 flex-col">
                        <h3 className="text-[1.05rem] font-extrabold leading-[1.25] tracking-[-0.015em] text-white">
                          {cert.title}
                        </h3>
                        <p className="mt-1 text-[13px] font-medium text-white/68">
                          {cert.issuer} · {cert.year}
                        </p>
                        <div className="mt-2.5">
                          <Link
                            href={`/about/certifications/${cert.slug}`}
                            className="group/link inline-flex items-center gap-1.5 rounded-md px-1 -ml-1 py-0.5 text-[12.5px] font-semibold text-white/90 transition-colors hover:bg-white/10 hover:text-[#b7dff7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#89c2e6]"
                          >
                            <span className="border-b border-white/35 pb-0.5 transition-colors group-hover/link:border-[#89c2e6]">
                              View details
                            </span>
                            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-1" />
                          </Link>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right Next button */}
            <button
              type="button"
              onClick={handleNextCert}
              disabled={CERTIFICATIONS.length <= CERTS_PER_VIEW}
              aria-label="Next certificates"
              className="hidden shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-all duration-200 hover:bg-white hover:text-[#062035] active:scale-95 disabled:cursor-default disabled:opacity-40 disabled:hover:bg-white/10 disabled:hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#89c2e6] sm:inline-flex sm:h-11 sm:w-11 sm:-mt-12"
            >
              <ArrowRight className="h-4.5 w-4.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Certificate Photo Zoom Modal (always above navbar, crisp clean frame) */}
      <AnimatePresence>
        {zoomedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setZoomedCert(null)}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-[#062035]/85 p-4 sm:p-6 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={`${zoomedCert.title} zoomed certificate`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-[780px] max-h-[90vh] flex-col overflow-hidden rounded-[1.5rem] bg-white shadow-[0_30px_70px_rgba(0,0,0,0.48)]"
            >
              {/* Clean top bar (X never overlaps the certificate image) */}
              <div className="flex items-center justify-between gap-4 border-b border-slate-200/80 px-5 py-3.5">
                <div className="min-w-0">
                  <p className="truncate text-[14.5px] font-extrabold text-[#062035]">
                    {zoomedCert.title}
                  </p>
                  <p className="text-[12px] font-medium text-[#062035]/60">
                    {zoomedCert.issuer} · {zoomedCert.year}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setZoomedCert(null)}
                  aria-label="Close zoomed certificate"
                  className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#e5ebf1] text-[#062035] transition-colors hover:bg-[#062035] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Clean full-bleed certificate preview */}
              <div className="relative aspect-[4/3] w-full max-h-[68vh] overflow-hidden bg-white p-3 sm:p-4">
                <Image
                  src={zoomedCert.image}
                  alt={`${zoomedCert.title} certificate`}
                  fill
                  sizes="(max-width: 820px) 94vw, 760px"
                  className="object-contain p-2 sm:p-3"
                />
              </div>

              {/* Clean compact footer */}
              <div className="flex items-center justify-end border-t border-slate-200/80 px-5 py-3">
                <Link
                  href={`/about/certifications/${zoomedCert.slug}`}
                  onClick={() => setZoomedCert(null)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#062035] px-4 py-1.5 text-[12.5px] font-bold text-white transition-colors hover:bg-[#0e476e]"
                >
                  <span>Full details</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 4. Tech Gallery (Clean White #ffffff blueprint band matching the rest of /about) */}
      <section
        id="gallery"
        className="relative w-full overflow-hidden bg-white pt-18 pb-28 sm:pt-22 sm:pb-32"
      >
        {/* Subtle blueprint square grid matching the other sections */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(14,71,110,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(14,71,110,0.045) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
            maskImage:
              "linear-gradient(to bottom, transparent 0%, black 14%, black 86%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, black 14%, black 86%, transparent 100%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[-80px] top-[10%] h-[340px] w-[420px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(137,194,230,0.22) 0%, rgba(137,194,230,0) 70%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[12%] left-[-80px] h-[300px] w-[380px] rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(229,235,241,0.75) 0%, rgba(229,235,241,0) 72%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1060px] px-6 sm:px-10">
          <h2 className="text-[2rem] sm:text-[2.45rem] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#062035]">
            Tech Gallery.
          </h2>

          <div className="mt-10">
            {/* Desktop / Tablet: Tightly clustered overlapping Polaroid stack */}
            <div className="relative mx-auto hidden h-[390px] w-full max-w-[790px] sm:block lg:h-[420px]">
              {[
                {
                  item: GALLERY_ITEMS[5], // Team Badges — back left
                  style: "left-[2%] top-[8%] w-[240px] lg:w-[270px] -rotate-[11deg]",
                  z: 10,
                },
                {
                  item: GALLERY_ITEMS[2], // SerbisyoKo Demo — back right
                  style: "right-[2%] top-[7%] w-[245px] lg:w-[275px] rotate-[10deg]",
                  z: 10,
                },
                {
                  item: GALLERY_ITEMS[1], // eGovPH Backdrop — top center
                  style: "left-[29%] top-[0%] w-[250px] lg:w-[280px] rotate-[5deg]",
                  z: 20,
                },
                {
                  item: GALLERY_ITEMS[3], // Launch Dinner — lower center tucked behind
                  style: "left-[32%] bottom-[2%] w-[248px] lg:w-[278px] -rotate-[5deg]",
                  z: 20,
                },
                {
                  item: GALLERY_ITEMS[0], // 100k Award — lower right front
                  style: "right-[5%] bottom-[1%] w-[258px] lg:w-[290px] -rotate-[7deg]",
                  z: 35,
                },
                {
                  item: GALLERY_ITEMS[4], // AI Seminar — lower left ALWAYS ON TOP (FRONT)
                  style: "left-[8%] bottom-[0%] w-[255px] lg:w-[286px] rotate-[6deg]",
                  z: 45,
                },
              ].map(({ item, style, z }) =>
                item?.image ? (
                  <motion.button
                    key={item.id}
                    type="button"
                    drag
                    dragSnapToOrigin
                    dragElastic={0.18}
                    style={{ zIndex: z }}
                    whileDrag={{ scale: 1.08, rotate: 0, zIndex: 70 }}
                    onClick={() => setSelectedPhoto(item)}
                    aria-label={`View ${item.title}`}
                    whileHover={{ scale: 1.07, rotate: 0, zIndex: 60 }}
                    whileTap={{ scale: 0.98 }}
                    transition={{
                      type: "spring",
                      stiffness: 320,
                      damping: 22,
                    }}
                    className={`absolute cursor-grab rounded-md border border-slate-200/80 bg-white p-2.5 pb-8 shadow-[0_18px_40px_rgba(6,32,53,0.16)] transition-shadow duration-200 hover:shadow-[0_26px_54px_rgba(6,32,53,0.28)] active:cursor-grabbing focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0e476e] ${style}`}
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#e5ebf1]">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        draggable={false}
                        sizes="300px"
                        className="pointer-events-none object-cover object-center"
                      />
                    </div>
                  </motion.button>
                ) : null,
              )}
            </div>

            {/* Mobile: Clean 2-column slightly tilted Polaroid grid */}
            <div className="grid grid-cols-2 gap-3.5 sm:hidden">
              {GALLERY_ITEMS.map((item, idx) =>
                item.image ? (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedPhoto(item)}
                    aria-label={`View ${item.title}`}
                    className={`cursor-zoom-in rounded-md border border-slate-200/80 bg-white p-2 pb-6 shadow-[0_10px_24px_rgba(6,32,53,0.14)] ${
                      idx % 2 === 0 ? "-rotate-2" : "rotate-2"
                    }`}
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#e5ebf1]">
                      <Image
                        src={item.image}
                        alt={item.title}
                        fill
                        sizes="46vw"
                        className="object-cover object-center"
                      />
                    </div>
                  </button>
                ) : null,
              )}
            </div>
          </div>

          <div className="mt-12 flex justify-center">
            <Link
              href="/about/gallery"
              className="group inline-flex items-center gap-2 border-b-2 border-[#062035]/35 pb-1 text-[16.5px] sm:text-[17.5px] font-extrabold text-[#062035] transition-colors hover:border-[#0e476e] hover:text-[#0e476e]"
            >
              <span>See all</span>
              <ArrowRight className="h-4.5 w-4.5 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Single Clean Wave into persistent FooterSection (#062035) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -bottom-px leading-none"
        >
          <svg
            viewBox="0 0 1440 72"
            preserveAspectRatio="none"
            className="block h-[42px] sm:h-[58px] w-full"
          >
            <path
              d="M0 36 C340 6, 720 66, 1080 34 C1260 18, 1380 38, 1440 30 V72 H0 Z"
              fill="#062035"
            />
          </svg>
        </div>
      </section>

      {/* Smooth Lightbox Preview Modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-[#062035]/78 p-5 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0, y: 12 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 8 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl overflow-hidden rounded-[2rem] bg-white shadow-[0_32px_80px_rgba(0,0,0,0.45)]"
            >
              <button
                type="button"
                aria-label="Close preview"
                onClick={() => setSelectedPhoto(null)}
                className="absolute right-4 top-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-[#062035]/80 text-white transition-colors hover:bg-[#062035] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <div
                style={{ backgroundImage: selectedPhoto.gradient }}
                className="relative flex aspect-[16/10] w-full items-center justify-center p-8"
              >
                {selectedPhoto.image ? (
                  <Image
                    src={selectedPhoto.image}
                    alt={selectedPhoto.title}
                    fill
                    sizes="(max-width: 768px) 92vw, 680px"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center text-center">
                    <Camera className="h-10 w-10 text-white/75" />
                    <span className="mt-3 rounded-full bg-white/15 px-4 py-1 text-[12px] font-bold text-white backdrop-blur-sm">
                      Add your photo in GALLERY_ITEMS
                    </span>
                  </div>
                )}
              </div>

              <div className="p-6 sm:p-7">
                <span className="rounded-full bg-[#e8f2fa] px-3 py-1 text-[11px] font-bold text-[#0e476e]">
                  {selectedPhoto.category}
                </span>
                <h3 className="mt-3 text-[1.4rem] font-extrabold tracking-[-0.025em] text-[#062035]">
                  {selectedPhoto.title}
                </h3>
                <p className="mt-1.5 text-[14.5px] leading-[1.6] text-[#062035]/72">
                  {selectedPhoto.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
