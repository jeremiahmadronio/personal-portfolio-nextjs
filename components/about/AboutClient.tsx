"use client";

import { useRef, useState } from "react";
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

const IS_FREELANCE_MODE =
  process.env.NEXT_PUBLIC_PORTFOLIO_MODE?.toLowerCase() === "freelance";

const SHOW_CONTACT =
  process.env.NEXT_PUBLIC_SHOW_CONTACT?.toLowerCase() !== "false";

const CERT_NOTES: Record<string, string> = {
  "Ethical Hacking Essentials (E|HE)": "AppSec & pen-testing basics!",
  "eGovPH Hackathon 2026": "Team Fakebitz — Top 30!",
  "AWS Academy Cloud Foundations": "20 hrs of Cloud foundations!",
  "Java Fundamentals": "Where the Java journey started!",
  "SAP S/4HANA (Global Bike)": "5 ERP modules: SD, MM, PP, FI, CO!",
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
  role: IS_FREELANCE_MODE
    ? "Full-Stack Developer (Web Apps, APIs & Automation)"
    : "Full-Stack Software Engineer (Backend & App Security)",
  education: "BS Information Technology, STI College Novaliches",
  email: SHOW_CONTACT ? "jeremiahmadronio2003@gmail.com" : "",
  stack: IS_FREELANCE_MODE
    ? [
        "Java",
        "Spring Boot",
        "React",
        "Next.js",
        "Python",
        "WordPress",
      ]
    : [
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
  "Next.js": "Next.js: fast full-stack apps!",
  TypeScript: "TypeScript: fewer bugs!",
  Python: "Python: scripts & scraping!",
  WordPress: "WordPress: quick client sites!",
  "Tailwind CSS": "Tailwind: crisp layouts!",
};

const HOW_I_BUILD = IS_FREELANCE_MODE
  ? ([
      {
        number: "01",
        title: "Listen first",
        description:
          "We talk through what you need, what's broken, and your timeline before I start.",
        accent: false,
      },
      {
        number: "02",
        title: "Keep it simple",
        description:
          "I build clean, straightforward features so your app is fast and easy for your team to use.",
        accent: false,
      },
      {
        number: "03",
        title: "Protect your data",
        description:
          "I add proper logins, user permissions, and safe checks so your business data stays protected.",
        accent: true,
      },
      {
        number: "04",
        title: "Test & hand off",
        description:
          "I double-check real workflows, fix rough edges, and help you deploy with clear notes.",
        accent: false,
      },
    ] as const)
  : ([
      {
        number: "01",
        title: "Understand first",
        description:
          "I map out user needs, edge cases, and data flow before writing code.",
        accent: false,
      },
      {
        number: "02",
        title: "Structure cleanly",
        description:
          "I separate API, business logic, and data layers so the codebase stays easy to maintain.",
        accent: false,
      },
      {
        number: "03",
        title: "Secure by default",
        description:
          "I build auth, RBAC permissions, validation, and parameterized queries in from the start.",
        accent: true,
      },
      {
        number: "04",
        title: "Test & ship",
        description:
          "I test key flows with JUnit and real scenarios, then deploy cleanly via Docker and CI/CD.",
        accent: false,
      },
    ] as const);

export default function AboutClient() {
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);
  const [zoomedCert, setZoomedCert] = useState<CertificationRecord | null>(
    null,
  );
  const certTrackRef = useRef<HTMLDivElement | null>(null);
  const [jellyMsg, setJellyMsg] = useState<string | null>(null);
  const [jellyReactionKey, setJellyReactionKey] = useState(0);

  const triggerJellyMascot = (text: string) => {
    setJellyMsg(text);
    setJellyReactionKey((k) => k + 1);
  };
  const CERTS_PER_VIEW = 4;

  const handlePrevCert = () => {
    const el = certTrackRef.current;
    if (!el) return;
    const step = el.firstElementChild
      ? (el.firstElementChild as HTMLElement).offsetWidth + 20
      : 300;
    if (el.scrollLeft <= 10) {
      el.scrollTo({ left: el.scrollWidth, behavior: "smooth" });
    } else {
      el.scrollBy({ left: -step, behavior: "smooth" });
    }
  };

  const handleNextCert = () => {
    const el = certTrackRef.current;
    if (!el) return;
    const step = el.firstElementChild
      ? (el.firstElementChild as HTMLElement).offsetWidth + 20
      : 300;
    if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 10) {
      el.scrollTo({ left: 0, behavior: "smooth" });
    } else {
      el.scrollBy({ left: step, behavior: "smooth" });
    }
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
      {/* 1. About Hero (Bright Ocean Daylight Sky + Lifebuoy Portrait Frame) */}
      <section className="relative isolate w-full overflow-hidden bg-[#dff2fc] pt-28 pb-20 sm:pt-36 sm:pb-24 text-[#062035]">
        {/* Soft vertical sky wash */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #e8f6fe 0%, #dff2fc 65%, #d6ecf9 100%)",
          }}
        />

        {/* Subtle 52px blueprint grid matching Projects & Architecture */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(14,71,110,0.042) 1px, transparent 1px), linear-gradient(to bottom, rgba(14,71,110,0.042) 1px, transparent 1px)",
            backgroundSize: "52px 52px",
          }}
        />

        {/* Two soft static coastal clouds */}
        <svg
          viewBox="0 0 180 62"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute left-[4%] top-[14%] hidden w-[160px] opacity-85 sm:block"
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
          className="pointer-events-none absolute right-[5%] top-[19%] hidden w-[150px] opacity-80 sm:block"
        >
          <path
            d="M36 52 H148 C164 52, 174 42, 172 30 C170 20, 160 14, 149 16 C144 6, 130 2, 118 8 C108 1, 92 2, 82 10 C68 6, 52 14, 48 26 C34 25, 22 33, 22 42 C22 48, 28 52, 36 52 Z"
            fill="#ffffff"
          />
        </svg>

        <div className="relative z-10 mx-auto max-w-[1080px] px-6 sm:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Editorial Intro Copy */}
            <div className="lg:col-span-6">
              <h1 className="text-[2.85rem] sm:text-[3.75rem] font-extrabold leading-[1.04] tracking-[-0.04em] text-[#062035]">
                I&apos;m{" "}
                <span className="text-[#12669e]">Jeremiah.</span>
              </h1>

              <p className="mt-5 max-w-md text-[15.5px] sm:text-[16.5px] leading-[1.7] text-[#3b5d76]">
                {IS_FREELANCE_MODE
                  ? "A full-stack developer from Quezon City who helps teams build web apps, fix broken features, and automate repetitive work. I keep communication clear and the code easy to maintain."
                  : "A software engineer from Quezon City who builds clean, dependable web apps. I care about readable backend code, practical security, and software that teams can easily maintain."}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Link
                  href="/projects"
                  className="group inline-flex items-center gap-2 rounded-full bg-[#062035] px-6 py-3 text-[14px] font-bold text-white shadow-[0_10px_24px_rgba(6,32,53,0.16)] transition-colors hover:bg-[#0e476e]"
                >
                  <span>View projects</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
                <Link
                  href={SHOW_CONTACT ? "/contact" : "/services"}
                  className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-[14px] font-bold text-[#062035] shadow-[0_6px_18px_rgba(6,32,53,0.06)] transition-colors hover:bg-[#f0f7fc]"
                >
                  <span>{SHOW_CONTACT ? "Contact me" : "View services"}</span>
                </Link>
              </div>
            </div>

            {/* Right Maritime Lifebuoy Ring — gently rotating ring, upright portrait seated IN the sea */}
            <div className="relative flex justify-center lg:col-span-6 lg:justify-end">
              <div className="relative h-[290px] w-[290px] translate-y-6 sm:h-[352px] sm:w-[352px] sm:translate-y-10 lg:translate-y-14 select-none">
                {/* Pure SVG Maritime Lifebuoy Ring — slowly rotates while portrait stays upright */}
                <motion.svg
                  viewBox="0 0 400 400"
                  fill="none"
                  aria-hidden="true"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                  className="pointer-events-none absolute inset-0 h-full w-full origin-center drop-shadow-[0_14px_28px_rgba(6,32,53,0.14)] will-change-transform"
                >
                  {/* Base white lifebuoy ring */}
                  <circle
                    cx="200"
                    cy="200"
                    r="166"
                    stroke="#ffffff"
                    strokeWidth="44"
                  />
                  {/* 4 evenly spaced sky-blue segments */}
                  <circle
                    cx="200"
                    cy="200"
                    r="166"
                    stroke="#58a8d8"
                    strokeWidth="44"
                    strokeDasharray="130.38 130.38"
                    transform="rotate(-22.5 200 200)"
                  />
                  {/* 8 crisp navy strap dividers */}
                  {[22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5].map((deg) => (
                    <line
                      key={deg}
                      x1="200"
                      y1="12"
                      x2="200"
                      y2="56"
                      stroke="#062035"
                      strokeWidth="4.5"
                      transform={`rotate(${deg} 200 200)`}
                    />
                  ))}
                  {/* Subtle outer & inner ring borders */}
                  <circle cx="200" cy="200" r="188" stroke="#0b3b5c" strokeOpacity="0.16" strokeWidth="1.5" />
                  <circle cx="200" cy="200" r="144" stroke="#0b3b5c" strokeOpacity="0.2" strokeWidth="1.5" />
                </motion.svg>

                {/* Circular Portrait centered inside the lifebuoy */}
                <div className="absolute inset-[14%] overflow-hidden rounded-full bg-[#0b3e63] shadow-[inset_0_10px_28px_rgba(6,32,53,0.35)]">
                  <Image
                    src="/asset/profile-ocean.jpg"
                    alt="Jeremiah portrait"
                    fill
                    priority
                    sizes="(max-width: 1024px) 68vw, 290px"
                    className="object-cover object-top"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Distant subtle cargo ship sailing calmly on the left horizon (keeps the portfolio ship motif alive) */}
        <motion.svg
          viewBox="0 0 280 116"
          fill="none"
          aria-hidden="true"
          animate={{ y: [0, -1.8, 0, 1.2, 0] }}
          transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -left-3 bottom-[68px] z-0 hidden w-[210px] opacity-[0.42] select-none sm:block lg:left-[1%] lg:w-[250px] will-change-transform"
        >
          {/* Bridge / superstructure (left stern) */}
          <rect x="28" y="34" width="38" height="44" rx="2" fill="#e8f3fa" />
          <rect x="34" y="20" width="26" height="16" rx="1.5" fill="#dcebf6" />
          <line x1="47" y1="8" x2="47" y2="20" stroke="#5385a3" strokeWidth="2" strokeLinecap="round" />
          <line x1="39" y1="13" x2="55" y2="13" stroke="#5385a3" strokeWidth="1.6" strokeLinecap="round" />
          {/* Bridge windows */}
          <rect x="39" y="25" width="4" height="3.5" rx="0.5" fill="#639ec2" />
          <rect x="45" y="25" width="4" height="3.5" rx="0.5" fill="#639ec2" />
          <rect x="51" y="25" width="4" height="3.5" rx="0.5" fill="#639ec2" />
          <rect x="35" y="42" width="4.5" height="4.5" rx="0.5" fill="#639ec2" />
          <rect x="43" y="42" width="4.5" height="4.5" rx="0.5" fill="#639ec2" />
          <rect x="51" y="42" width="4.5" height="4.5" rx="0.5" fill="#639ec2" />
          <rect x="35" y="52" width="4.5" height="4.5" rx="0.5" fill="#639ec2" />
          <rect x="43" y="52" width="4.5" height="4.5" rx="0.5" fill="#639ec2" />
          <rect x="51" y="52" width="4.5" height="4.5" rx="0.5" fill="#639ec2" />

          {/* Stacked shipping containers in muted ocean palette */}
          <g>
            {/* Bottom row */}
            <rect x="74" y="61" width="32" height="17" rx="1.5" fill="#2c6080" />
            <rect x="108" y="61" width="32" height="17" rx="1.5" fill="#4f8fb8" />
            <rect x="142" y="61" width="32" height="17" rx="1.5" fill="#7bb6d9" />
            <rect x="176" y="61" width="32" height="17" rx="1.5" fill="#3a7499" />
            {/* Top row */}
            <rect x="74" y="42" width="32" height="17" rx="1.5" fill="#4f8fb8" />
            <rect x="108" y="42" width="32" height="17" rx="1.5" fill="#89c2e3" />
            <rect x="142" y="42" width="32" height="17" rx="1.5" fill="#2c6080" />
            <rect x="176" y="42" width="32" height="17" rx="1.5" fill="#c9e2f2" />
          </g>

          {/* Bow mast */}
          <line x1="230" y1="54" x2="230" y2="76" stroke="#5385a3" strokeWidth="1.8" strokeLinecap="round" />
          <circle cx="230" cy="52" r="2.2" fill="#5385a3" />

          {/* Ship hull tapering cleanly toward bow */}
          <path
            d="M16 76 H258 L244 102 C242 105, 238 106, 234 106 H28 C23 106, 20 103, 19 99 L16 76 Z"
            fill="#1f4f6e"
          />
          {/* Subtle hull accent line */}
          <line x1="28" y1="88" x2="226" y2="88" stroke="#6aa9cc" strokeOpacity="0.45" strokeWidth="1.4" strokeLinecap="round" />
        </motion.svg>

        {/* Serene tropical beach shoreline, teal coastal hills & palm trees spanning behind the lifebuoy */}
        <svg
          viewBox="0 0 1440 300"
          fill="none"
          aria-hidden="true"
          preserveAspectRatio="xMidYMax slice"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[258px] w-full select-none sm:h-[296px]"
        >
          {/* Distant hazy teal-blue hills */}
          <path
            d="M420 220 C520 185, 620 198, 760 192 C900 186, 1020 148, 1180 142 C1295 138, 1380 120, 1440 128 V230 H420 Z"
            fill="#a7ceda"
            fillOpacity="0.65"
          />
          {/* Closer soft sage-teal coastal hill */}
          <path
            d="M780 228 C890 196, 1010 196, 1125 166 C1225 140, 1330 148, 1440 124 V240 H780 Z"
            fill="#6ca3b0"
            fillOpacity="0.78"
          />
          {/* Dark foreground tropical hillside */}
          <path
            d="M1110 232 C1210 196, 1320 180, 1440 164 V240 H1110 Z"
            fill="#3f7c8a"
            fillOpacity="0.82"
          />

          {/* LEFT small distant palm tree peeking beside lifebuoy */}
          <g opacity="0.82">
            <path d="M565 202 Q570 176, 578 156" stroke="#5b909d" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M578 156 Q558 144, 540 154 Q559 152, 578 156 Z" fill="#639da9" />
            <path d="M578 156 Q564 134, 546 132 Q562 142, 578 156 Z" fill="#77b0bb" />
            <path d="M578 156 Q586 132, 606 134 Q589 143, 578 156 Z" fill="#639da9" />
            <path d="M578 156 Q598 148, 612 162 Q594 156, 578 156 Z" fill="#558d99" />
            <path d="M578 156 Q564 166, 554 180 Q568 168, 578 156 Z" fill="#508794" />
          </g>

          {/* RIGHT tall foreground palm tree */}
          <g>
            <path d="M1268 196 Q1282 134, 1300 72" stroke="#4d828f" strokeWidth="7" strokeLinecap="round" />
            <path d="M1300 72 Q1260 44, 1218 58 Q1260 58, 1300 72 Z" fill="#4f929f" />
            <path d="M1300 72 Q1274 28, 1236 22 Q1266 42, 1300 72 Z" fill="#66aab5" />
            <path d="M1300 72 Q1312 22, 1352 18 Q1324 40, 1300 72 Z" fill="#4d8f9c" />
            <path d="M1300 72 Q1344 48, 1384 68 Q1344 62, 1300 72 Z" fill="#60a3b0" />
            <path d="M1300 72 Q1270 84, 1244 114 Q1276 92, 1300 72 Z" fill="#427f8c" />
            <path d="M1300 72 Q1328 84, 1352 114 Q1326 90, 1300 72 Z" fill="#427f8c" />
          </g>

          {/* RIGHT mid-height palm tree */}
          <g>
            <path d="M1214 210 Q1206 172, 1196 142" stroke="#538a96" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M1196 142 Q1170 124, 1146 134 Q1172 134, 1196 142 Z" fill="#5e9ca8" />
            <path d="M1196 142 Q1180 112, 1156 108 Q1176 122, 1196 142 Z" fill="#6eb0bc" />
            <path d="M1196 142 Q1214 112, 1238 118 Q1216 126, 1196 142 Z" fill="#5393a0" />
            <path d="M1196 142 Q1226 132, 1246 148 Q1222 140, 1196 142 Z" fill="#5e9ca8" />
            <path d="M1196 142 Q1178 154, 1164 174 Q1182 158, 1196 142 Z" fill="#47828e" />
          </g>

          {/* RIGHT small distant palm tree */}
          <g opacity="0.88">
            <path d="M1378 188 Q1384 162, 1392 140" stroke="#467c8a" strokeWidth="4.2" strokeLinecap="round" />
            <path d="M1392 140 Q1372 128, 1354 136 Q1373 136, 1392 140 Z" fill="#548f9c" />
            <path d="M1392 140 Q1382 118, 1366 116 Q1379 126, 1392 140 Z" fill="#629fab" />
            <path d="M1392 140 Q1408 118, 1424 124 Q1408 130, 1392 140 Z" fill="#4f8996" />
            <path d="M1392 140 Q1416 136, 1430 148 Q1412 142, 1392 140 Z" fill="#447b87" />
          </g>

          {/* Warm sandy beach shoreline sweeping cleanly from mid-right edge */}
          <path
            d="M0 242 C240 232, 520 226, 760 226 C980 226, 1180 210, 1440 202 V300 H0 Z"
            fill="#f4ead5"
          />
          <path
            d="M920 234 C1090 224, 1260 216, 1440 210 V300 H920 Z"
            fill="#eadbc1"
            fillOpacity="0.65"
          />

          {/* Back sky-blue sea layer behind the lifebuoy so it sits nestled in the ocean */}
          <path
            d="M0 214 C280 200, 580 220, 880 212 C1120 206, 1310 218, 1440 210 V300 H0 Z"
            fill="#9fd5f4"
          />
          <path
            d="M0 236 C260 226, 560 244, 880 234 C1120 226, 1300 238, 1440 232 V300 H0 Z"
            fill="#b7e2fa"
            fillOpacity="0.55"
          />
        </svg>

        {/* Foreground shallow ocean wave lapping gently IN FRONT of the bottom arc of the lifebuoy + crisp white transition into At a Glance */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 120"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 -bottom-px z-20 h-[78px] w-full sm:h-[92px]"
        >
          {/* Soft front pale-blue wave overlapping the lower rim of the lifebuoy */}
          <path
            d="M0 44 C240 24, 520 56, 820 42 C1060 30, 1260 22, 1440 34 V120 H0 Z"
            fill="#c3e8fc"
            fillOpacity="0.93"
          />
          {/* Clean white bottom edge wave transitioning into At a Glance */}
          <path
            d="M0 92 C340 108, 720 76, 1100 94 C1280 102, 1380 86, 1440 90 V120 H0 Z"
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
                      className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-[12.5px] font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#062035] ${isActive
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

            {/* Block 3: Ocean Blue — Email & Direct Contact (or Credentials when contact hidden) */}
            {SHOW_CONTACT ? (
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
            ) : (
              <div className="flex flex-col justify-between gap-5 rounded-[2rem] bg-[#0e476e] p-7 sm:flex-row sm:items-end sm:p-8 text-white transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(14,71,110,0.25)] lg:col-span-8">
                <div className="min-w-0">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#b7dff7]">
                    Credentials
                  </p>
                  <p className="mt-2 text-[1.25rem] sm:text-[1.4rem] font-extrabold leading-[1.2] tracking-[-0.02em] text-white">
                    {CERTIFICATIONS.length} certifications &amp; hackathon recognitions
                  </p>
                </div>
                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  <a
                    href="#certifications"
                    className="rounded-full bg-white px-5 py-2.5 text-[13px] font-bold text-[#062035] transition-colors hover:bg-[#e5ebf1]"
                  >
                    View certs
                  </a>
                  <a
                    href="#gallery"
                    className="rounded-full border border-white/25 px-5 py-2.5 text-[13px] font-bold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/12"
                  >
                    Gallery
                  </a>
                </div>
              </div>
            )}

            {/* Block 4: Ice Blue — Projects / Problems Solved */}
            <div className="flex flex-col justify-between rounded-[2rem] bg-[#e5ebf1] p-7 sm:p-8 text-[#062035] transition-all duration-200 hover:-translate-y-1 hover:shadow-[0_16px_34px_rgba(6,32,53,0.1)] lg:col-span-4">
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#0e476e]">
                  {IS_FREELANCE_MODE ? "Track record" : "Shipped work"}
                </p>
                <p className="mt-2 text-[1.45rem] sm:text-[1.6rem] font-extrabold leading-[1.12] tracking-[-0.03em] text-[#062035]">
                  {IS_FREELANCE_MODE
                    ? "25+ problems solved"
                    : `${PROJECTS.length} featured systems`}
                </p>
                {IS_FREELANCE_MODE && (
                  <p className="mt-1 text-[12px] font-medium text-[#062035]/60">
                    Fixes, scripts &amp; client gigs
                  </p>
                )}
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
                    className={`flex h-full cursor-pointer flex-col justify-between rounded-[1.75rem] p-7 transition-all duration-200 hover:-translate-y-1 ${isSky
                        ? "bg-[#89c2e6] text-[#062035] shadow-[0_12px_28px_rgba(14,71,110,0.12)]"
                        : "bg-white text-[#062035] shadow-[0_8px_24px_rgba(6,32,53,0.04)] hover:shadow-[0_14px_30px_rgba(6,32,53,0.08)]"
                      }`}
                  >
                    <div>
                      <span
                        className={`inline-flex h-9 w-9 items-center justify-center rounded-full text-[11.5px] font-extrabold tracking-[0.04em] ${isSky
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
                        className={`mt-2.5 text-[14px] leading-[1.62] ${isSky ? "text-[#062035]/80" : "text-[#062035]/68"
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
        <div className="relative z-10 mx-auto max-w-[1380px] px-6 sm:px-10">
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

            {/* Horizontal peeking track — shows 4 cards + peek of the 5th (AWS) */}
            <div className="relative min-w-0 flex-1">
              <div
                ref={certTrackRef}
                className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {CERTIFICATIONS.map((cert) => (
                  <motion.article
                    key={cert.slug}
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.99 }}
                    transition={{ duration: 0.2, ease: "easeOut" }}
                    onMouseEnter={() =>
                      triggerJellyMascot(CERT_NOTES[cert.title] ?? cert.issuer)
                    }
                    className="flex w-[80%] shrink-0 snap-start flex-col rounded-2xl sm:w-[46%] lg:w-[22.8%]"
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
                        sizes="(max-width: 768px) 80vw, 290px"
                        className={
                          cert.imageFit === "contain"
                            ? "object-contain object-center p-1.5 transition-transform duration-300 group-hover/img:scale-[1.03]"
                            : "scale-[1.06] object-cover object-center transition-transform duration-300 group-hover/img:scale-[1.08]"
                        }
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
              </div>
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
        className="relative w-full overflow-hidden bg-white pt-18 pb-16 sm:pt-22 sm:pb-20"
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
                    className={`cursor-zoom-in rounded-md border border-slate-200/80 bg-white p-2 pb-6 shadow-[0_10px_24px_rgba(6,32,53,0.14)] ${idx % 2 === 0 ? "-rotate-2" : "rotate-2"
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
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
