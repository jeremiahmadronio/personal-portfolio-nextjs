/* eslint-disable @next/next/no-img-element */
"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { GitCommitHorizontal, Package, Plus } from "lucide-react";

type CargoId = "backend" | "data" | "frontend" | "devops" | "ides";

interface CargoTool {
  name: string;
  iconUrl?: string;
}

interface CargoContainer {
  id: CargoId;
  code: string;
  label: string;
  row: "top" | "bottom";
  isDark: boolean;
  bgClass: string;
  railClass: string;
  castingClass: string;
  textClass: string;
  mutedClass: string;
  stripeColor: string;
  tools: CargoTool[];
}

const DEVICON_BASE = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";

const CARGO_TABS: { id: CargoId; label: string }[] = [
  { id: "backend", label: "Backend" },
  { id: "data", label: "Data" },
  { id: "frontend", label: "Frontend" },
  { id: "devops", label: "DevOps & Tools" },
  { id: "ides", label: "IDEs" },
];

const CONTAINERS: Record<CargoId, CargoContainer> = {
  backend: {
    id: "backend",
    code: "JRMU 000001",
    label: "Backend",
    row: "top",
    isDark: true,
    bgClass: "bg-[#08243b]",
    railClass: "bg-[#041524] border-[#0e395c]",
    castingClass: "bg-[#020d17] border-[#1d547f]/60",
    textClass: "text-white",
    mutedClass: "text-[#9fd4f4]/80",
    stripeColor: "rgba(137, 194, 230, 0.11)",
    tools: [
      { name: "Java 21", iconUrl: `${DEVICON_BASE}/java/java-original.svg` },
      {
        name: "Spring Boot",
        iconUrl: `${DEVICON_BASE}/spring/spring-original.svg`,
      },
      {
        name: "REST / OpenAPI",
        iconUrl: `${DEVICON_BASE}/openapi/openapi-original.svg`,
      },
      {
        name: "Spring Data JPA",
        iconUrl: `${DEVICON_BASE}/spring/spring-original.svg`,
      },
      {
        name: "Maven / Gradle",
        iconUrl: `${DEVICON_BASE}/maven/maven-original.svg`,
      },
      {
        name: "JUnit 5 & Mockito",
        iconUrl: `${DEVICON_BASE}/junit/junit-original.svg`,
      },
      {
        name: ".NET Core Web API",
        iconUrl: `${DEVICON_BASE}/dotnetcore/dotnetcore-original.svg`,
      },
      {
        name: "C#",
        iconUrl: `${DEVICON_BASE}/csharp/csharp-original.svg`,
      },
    ],
  },
  data: {
    id: "data",
    code: "JRMU 000002",
    label: "Data",
    row: "top",
    isDark: false,
    bgClass: "bg-[#7ec2ea]",
    railClass: "bg-[#5ca5cf] border-[#428db8]",
    castingClass: "bg-[#2c6b91] border-[#0e476e]/50",
    textClass: "text-[#062035]",
    mutedClass: "text-[#062035]/70",
    stripeColor: "rgba(6, 32, 53, 0.08)",
    tools: [
      {
        name: "PostgreSQL",
        iconUrl: `${DEVICON_BASE}/postgresql/postgresql-original.svg`,
      },
      { name: "MySQL", iconUrl: `${DEVICON_BASE}/mysql/mysql-original.svg` },
      { name: "Flyway" },
      {
        name: "Hibernate",
        iconUrl: `${DEVICON_BASE}/hibernate/hibernate-original.svg`,
      },
    ],
  },
  frontend: {
    id: "frontend",
    code: "JRMU 000003",
    label: "Frontend",
    row: "top",
    isDark: true,
    bgClass: "bg-[#0e4a73]",
    railClass: "bg-[#08314d] border-[#1a689c]",
    castingClass: "bg-[#041c2e] border-[#389bd6]/50",
    textClass: "text-white",
    mutedClass: "text-[#bae6fd]/80",
    stripeColor: "rgba(255, 255, 255, 0.09)",
    tools: [
      { name: "React", iconUrl: `${DEVICON_BASE}/react/react-original.svg` },
      {
        name: "TypeScript",
        iconUrl: `${DEVICON_BASE}/typescript/typescript-original.svg`,
      },
      {
        name: "Tailwind CSS",
        iconUrl: `${DEVICON_BASE}/tailwindcss/tailwindcss-original.svg`,
      },
      { name: "HTML", iconUrl: `${DEVICON_BASE}/html5/html5-original.svg` },
      { name: "CSS", iconUrl: `${DEVICON_BASE}/css3/css3-original.svg` },
      {
        name: "JavaScript",
        iconUrl: `${DEVICON_BASE}/javascript/javascript-original.svg`,
      },
    ],
  },
  devops: {
    id: "devops",
    code: "JRMU 000004",
    label: "DevOps & Tools",
    row: "bottom",
    isDark: false,
    bgClass: "bg-[#d6e1eb]",
    railClass: "bg-[#b9cad9] border-[#9fb5c7]",
    castingClass: "bg-[#6c859c] border-[#4d667d]/50",
    textClass: "text-[#062035]",
    mutedClass: "text-[#062035]/65",
    stripeColor: "rgba(6, 32, 53, 0.075)",
    tools: [
      { name: "Docker", iconUrl: `${DEVICON_BASE}/docker/docker-original.svg` },
      {
        name: "AWS",
        iconUrl: `${DEVICON_BASE}/amazonwebservices/amazonwebservices-plain-wordmark.svg`,
      },
      {
        name: "CI/CD",
        iconUrl: `${DEVICON_BASE}/githubactions/githubactions-original.svg`,
      },
      {
        name: "Git & GitHub",
        iconUrl: `${DEVICON_BASE}/git/git-original.svg`,
      },
      {
        name: "Postman",
        iconUrl: `${DEVICON_BASE}/postman/postman-original.svg`,
      },
    ],
  },
  ides: {
    id: "ides",
    code: "JRMU 000005",
    label: "IDEs",
    row: "bottom",
    isDark: false,
    bgClass: "bg-[#aad7f4]",
    textClass: "text-[#062035]",
    railClass: "bg-[#88bfe3] border-[#66a4cc]",
    castingClass: "bg-[#3d799e] border-[#1f5678]/50",
    mutedClass: "text-[#062035]/70",
    stripeColor: "rgba(6, 32, 53, 0.075)",
    tools: [
      {
        name: "IntelliJ IDEA",
        iconUrl: `${DEVICON_BASE}/intellij/intellij-original.svg`,
      },
      {
        name: "Visual Studio",
        iconUrl: `${DEVICON_BASE}/visualstudio/visualstudio-original.svg`,
      },
      {
        name: "VS Code",
        iconUrl: `${DEVICON_BASE}/vscode/vscode-original.svg`,
      },
      {
        name: "pgAdmin",
        iconUrl: `${DEVICON_BASE}/postgresql/postgresql-original.svg`,
      },
      {
        name: "Docker Desktop",
        iconUrl: `${DEVICON_BASE}/docker/docker-original.svg`,
      },
    ],
  },
};

function ParcelIcon({ tool }: { tool: CargoTool }) {
  const [failed, setFailed] = useState(false);

  if (tool.name === "Flyway") {
    return (
      <GitCommitHorizontal
        aria-hidden="true"
        className="h-5 w-5 text-[#cc0200]"
      />
    );
  }

  if (!tool.iconUrl || failed) {
    return <Package aria-hidden="true" className="h-4 w-4 text-[#6e6154]" />;
  }

  return (
    <img
      src={tool.iconUrl}
      alt=""
      width={18}
      height={18}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className="h-[18px] w-[18px] object-contain"
    />
  );
}

function CargoParcelBox({
  tool,
  isDarkContainer,
}: {
  tool: CargoTool;
  isDarkContainer: boolean;
}) {
  return (
    <div
      style={{
        backgroundImage: isDarkContainer
          ? "linear-gradient(180deg, #dcd2c4 0%, #c8bbaa 100%)"
          : "linear-gradient(180deg, #d4c9ba 0%, #beb09e 100%)",
      }}
      className={`group/box relative flex items-center gap-2 overflow-hidden rounded-[3px] border-t border-l px-2 pt-2 pb-1.5 sm:px-2.5 sm:pt-2.5 sm:pb-1.5 transition-transform duration-150 hover:-translate-y-[1px] ${
        isDarkContainer
          ? "border-[#ede6db]/60 border-r border-r-[#8a7c6b]/55 border-b-[3px] border-b-[#7d6f5e]/80 shadow-[0_7px_14px_rgba(2,13,23,0.32)]"
          : "border-[#e8e0d4]/70 border-r border-r-[#7c6e5e]/45 border-b-[3px] border-b-[#736555]/65 shadow-[0_5px_12px_rgba(6,32,53,0.14)]"
      }`}
    >
      {/* Folded Top Cardboard Flap */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[7px] border-b ${
          isDarkContainer
            ? "bg-[#e7dfd4]/85 border-[#7a6b59]/25"
            : "bg-[#e1d8cb]/85 border-[#6e604f]/25"
        }`}
      />

      {/* Centered Vertical Sealed Packing Tape Strip */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-[14px] w-[26px] rounded-b-[1px] bg-[#f4efe6]/45 border-x border-b border-[#7a6b59]/18"
      />

      {/* Crisp White Shipping-Label Sticker */}
      <span className="relative z-10 flex h-7 w-7 sm:h-7.5 sm:w-7.5 shrink-0 items-center justify-center rounded-[3px] bg-white shadow-[0_1px_2px_rgba(24,20,16,0.18)] ring-1 ring-[#6e604f]/15">
        <ParcelIcon tool={tool} />
      </span>

      {/* Crisp Single-Line Tool Name (zero truncation!) */}
      <span className="relative z-10 min-w-0 whitespace-nowrap text-[12px] sm:text-[12.5px] font-bold tracking-[-0.015em] text-[#17202a]">
        {tool.name}
      </span>
    </div>
  );
}

const TOP_ROW: CargoId[] = ["backend", "data", "frontend"];
const BOTTOM_ROW: CargoId[] = ["devops", "ides"];

function ContainerBlock({
  item,
  isExpanded,
  onSelect,
  style,
  className = "",
}: {
  item: CargoContainer;
  isExpanded: boolean;
  onSelect: () => void;
  style?: React.CSSProperties;
  className?: string;
}) {
  return (
    <div
      style={{
        ...style,
        backgroundImage: `repeating-linear-gradient(90deg, ${item.stripeColor} 0px, ${item.stripeColor} 2px, transparent 2px, transparent 18px)`,
      }}
      onClick={onSelect}
      role="button"
      tabIndex={0}
      aria-expanded={isExpanded}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect();
        }
      }}
      className={`relative flex flex-col justify-between overflow-hidden rounded-[4px] border border-[#062035]/25 px-4 py-3.5 sm:px-5 sm:py-4 text-left transition-[flex-grow,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        item.bgClass
      } ${item.textClass} ${
        isExpanded
          ? "cursor-default shadow-[0_12px_28px_rgba(4,21,36,0.22)]"
          : "cursor-pointer hover:brightness-[0.97]"
      } ${className}`}
    >
      {/* Top & Bottom Reinforced Steel Rails */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 top-0 h-[7px] border-b ${item.railClass}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-[7px] border-t ${item.railClass}`}
      />

      {/* 4 Realistic Twist-Lock Corner Castings */}
      {[
        "top-0 left-0",
        "top-0 right-0",
        "bottom-0 left-0",
        "bottom-0 right-0",
      ].map((pos) => (
        <span
          key={pos}
          aria-hidden="true"
          className={`pointer-events-none absolute ${pos} z-20 flex h-[11px] w-[15px] items-center justify-center border ${item.castingClass}`}
        >
          <span className="h-[4px] w-[6px] rounded-full bg-black/55" />
        </span>
      ))}

      {/* Subtle Vertical Door Lock Rods on the right side */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-[9px] right-[22px] w-[2px] bg-white/15"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-[9px] right-[30px] w-[2px] bg-black/15"
      />

      {/* Container Serial Header */}
      <div className="relative z-10 flex items-start justify-between gap-3 pt-1">
        <div className="min-w-0">
          <span
            className={`block whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.12em] ${item.mutedClass}`}
          >
            {item.code}
          </span>
          <h3
            className={`mt-0.5 font-extrabold tracking-[-0.025em] leading-tight whitespace-nowrap ${
              isExpanded
                ? "text-[1.35rem] sm:text-[1.6rem]"
                : "text-[1rem] sm:text-[1.1rem]"
            }`}
          >
            {item.label}
          </h3>
        </div>

        {!isExpanded && (
          <Plus aria-hidden="true" className="h-4.5 w-4.5 shrink-0 opacity-75 mr-4" />
        )}
      </div>

      {/* Expanded: Clean Desaturated Kraft Cargo Boxes matching the Ocean Theme */}
      <AnimatePresence mode="wait">
        {isExpanded && (
          <motion.div
            key={`${item.id}-tools`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className={`relative z-10 my-auto pt-2 pb-1.5 pr-3 grid gap-2 ${
              item.tools.length >= 5
                ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
                : "grid-cols-1 sm:grid-cols-2"
            }`}
          >
            {item.tools.map((tool) => (
              <CargoParcelBox
                key={tool.name}
                tool={tool}
                isDarkContainer={item.isDark}
              />
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Collapsed: Minimal count at bottom */}
      {!isExpanded && (
        <span
          className={`relative z-10 pb-0.5 text-[11px] font-semibold ${item.mutedClass}`}
        >
          {item.tools.length} packages
        </span>
      )}
    </div>
  );
}

function FlyingSeagull({
  className = "",
  wingDuration = 1.8,
  flip = false,
}: {
  className?: string;
  wingDuration?: number;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 64 28"
      fill="none"
      aria-hidden="true"
      className={`${className} ${flip ? "-scale-x-100" : ""}`}
    >
      {/* Left wing (realistic gull sweep + dark tip) */}
      <motion.g
        style={{ transformOrigin: "31px 16px" }}
        animate={{ rotate: [-10, 14, -10] }}
        transition={{
          duration: wingDuration,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <path
          d="M31 16 C23 7, 13 6, 4 12 C11 11, 20 13, 29 18 Z"
          fill="#6f9bb8"
        />
        <path d="M4 12 C7 9.5, 10 9, 12 9.8 L9 12.2 Z" fill="#1e445e" />
      </motion.g>

      {/* Right wing (farther wing, slightly softer) */}
      <motion.g
        style={{ transformOrigin: "33px 16px" }}
        animate={{ rotate: [10, -14, 10] }}
        transition={{
          duration: wingDuration,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <path
          d="M33 16 C41 8, 51 7, 60 13 C53 12, 44 13.5, 35 18 Z"
          fill="#8ab2cc"
        />
        <path d="M60 13 C57 10.5, 54 10, 52 10.8 L55 13 Z" fill="#2c5875" />
      </motion.g>

      {/* Sleek white gull body + subtle beak */}
      <path
        d="M24 17 C28 14, 37 14, 41 17 C37 19.5, 29 19.5, 24 17 Z"
        fill="#f8fbfd"
        stroke="#6f9bb8"
        strokeWidth="0.7"
      />
      <path d="M41 16.5 L44.5 17.3 L41 17.9 Z" fill="#e0a44b" />
    </svg>
  );
}

function PerchedSeagull() {
  return (
    <div aria-hidden="true" className="pointer-events-none select-none">
      <svg viewBox="0 0 38 30" fill="none" className="w-[34px] h-auto drop-shadow-[0_2px_3px_rgba(6,32,53,0.18)]">
        {/* Legs */}
        <line x1="17" y1="22" x2="16" y2="29" stroke="#d9973b" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="21" y1="22" x2="22" y2="29" stroke="#d9973b" strokeWidth="1.4" strokeLinecap="round" />
        <line x1="13.5" y1="29" x2="17" y2="29" stroke="#d9973b" strokeWidth="1.3" strokeLinecap="round" />
        <line x1="19.5" y1="29" x2="23" y2="29" stroke="#d9973b" strokeWidth="1.3" strokeLinecap="round" />

        {/* Tail */}
        <path d="M26 17 L36 14.5 L34 18.5 L25 20 Z" fill="#e9f2f8" />
        <path d="M31 15.8 L36 14.5 L34.5 17.2 Z" fill="#2c536e" />

        {/* White plump breast & belly */}
        <path
          d="M11 14 C10 19, 14 23, 21 23 C26 23, 30 20, 29 15 C25 13, 16 12, 11 14 Z"
          fill="#ffffff"
          stroke="#b8cedd"
          strokeWidth="0.6"
        />
        {/* Folded slate-grey wing */}
        <path
          d="M16 14 C21 12.5, 27 14, 31 17.5 C27 19.5, 20 20, 15.5 18 Z"
          fill="#7ea3bd"
        />
        <path d="M27.5 15.8 L31 17.5 L27 18.8 Z" fill="#264b66" />

        {/* Head facing LEFT toward the harbor */}
        <path
          d="M8.5 11.5 C8.5 7, 13.5 5.5, 16.5 8 C18 9.5, 17 13, 14.5 14.5 C11.5 15, 8.5 13.8, 8.5 11.5 Z"
          fill="#ffffff"
          stroke="#b8cedd"
          strokeWidth="0.5"
        />
        <circle cx="11.2" cy="9.8" r="0.95" fill="#062035" />
        <path d="M8.8 10.2 L3.5 11.5 L8.8 12.6 Z" fill="#e6a63f" />
        <circle cx="4.8" cy="11.6" r="0.65" fill="#c94a3d" />
      </svg>
    </div>
  );
}

export default function CargoStackSection() {
  const [active, setActive] = useState<CargoId>("backend");
  const activeRow = CONTAINERS[active].row;
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { amount: 0.12 });

  // Delayed smooth GPU-only right-to-left docking glide: holds right until user scrolls nicely into #stack!
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 78%", "center 46%"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 70,
    damping: 26,
    mass: 0.65,
    restDelta: 0.0005,
  });
  const shipDockX = useTransform(smoothProgress, [0.12, 0.98], [300, 28]);

  return (
    <section
      ref={sectionRef}
      id="stack"
      className="relative z-10 overflow-hidden scroll-mt-24 w-full bg-gradient-to-b from-[#c9e1f2] via-[#eef6fc] to-[#d9eaf6] -mt-12 pt-20 pb-8 sm:-mt-14 sm:pt-24 sm:pb-10"
    >
      {/* Subtle Nautical Chart / Architectural Blueprint Grid (pure CSS, zero lag) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(6,32,53,0.032) 1px, transparent 1px), linear-gradient(to bottom, rgba(6,32,53,0.032) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 18%, black 85%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 18%, black 85%, transparent 100%)",
        }}
      />

      {/* Soft Sky Glow behind heading */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-10 h-64"
        style={{
          background:
            "radial-gradient(ellipse 55% 60% at 50% 45%, rgba(255,255,255,0.75) 0%, rgba(255,255,255,0) 75%)",
        }}
      />

      {/* Soft Realistic Coastal Clouds softening the Hero → Cargo Sky transition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-52 overflow-hidden z-0 select-none"
      >
        {/* Left misty coastal cloud (crisp white against soft sky blue!) */}
        <motion.svg
          viewBox="0 0 360 110"
          fill="none"
          animate={isInView ? { x: [-8, 12, -8] } : { x: 0 }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -left-6 top-12 w-[270px] sm:w-[360px] opacity-95"
        >
          <path
            d="M18 92 C18 74, 34 62, 56 62 C64 42, 86 28, 114 30 C134 12, 168 12, 188 30 C208 26, 232 34, 242 52 C264 50, 286 60, 294 74 C314 74, 330 82, 334 92 Z"
            fill="url(#cloudGradL)"
          />
          <defs>
            <linearGradient id="cloudGradL" x1="176" y1="14" x2="176" y2="92" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
              <stop offset="68%" stopColor="#f4f9fd" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#dcebf7" stopOpacity="0.15" />
            </linearGradient>
          </defs>
        </motion.svg>

        {/* Right larger atmospheric harbor cloud */}
        <motion.svg
          viewBox="0 0 400 120"
          fill="none"
          animate={isInView ? { x: [10, -14, 10] } : { x: 0 }}
          transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -right-8 top-10 w-[290px] sm:w-[400px] opacity-95"
        >
          <path
            d="M20 98 C24 80, 44 68, 70 68 C82 46, 110 34, 140 38 C162 16, 200 14, 224 34 C248 22, 282 28, 298 50 C326 48, 352 60, 360 78 C374 80, 382 88, 384 98 Z"
            fill="url(#cloudGradR)"
          />
          <defs>
            <linearGradient id="cloudGradR" x1="202" y1="16" x2="202" y2="98" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.98" />
              <stop offset="66%" stopColor="#f2f8fd" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#d9eaf7" stopOpacity="0.12" />
            </linearGradient>
          </defs>
        </motion.svg>

        {/* Subtle distant center wispy cloud behind heading */}
        <motion.svg
          viewBox="0 0 280 72"
          fill="none"
          animate={isInView ? { x: [-6, 10, -6] } : { x: 0 }}
          transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
          className="hidden sm:block absolute left-1/2 -translate-x-1/2 top-14 w-[280px] opacity-80"
        >
          <path
            d="M16 56 C22 42, 42 36, 66 38 C82 20, 114 14, 140 24 C160 12, 194 14, 212 30 C236 28, 258 38, 264 56 Z"
            fill="url(#cloudGradC)"
          />
          <defs>
            <linearGradient id="cloudGradC" x1="140" y1="14" x2="140" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#e3eff8" stopOpacity="0.12" />
            </linearGradient>
          </defs>
        </motion.svg>
      </div>

      {/* Realistic Animated Seagulls gliding calmly across the harbor sky (paused off-screen!) */}
      {isInView && (
        <div
          aria-hidden="true"
          className="pointer-events-none hidden md:block absolute inset-x-0 top-12 h-40 overflow-hidden z-0"
        >
          {/* Lead gull gliding slowly right-to-left toward the harbor */}
          <motion.div
            initial={{ x: "94vw", y: 26 }}
            animate={{ x: "-8vw", y: [26, 12, 30, 16, 26] }}
            transition={{
              x: { duration: 26, repeat: Infinity, ease: "linear" },
              y: { duration: 6.5, repeat: Infinity, ease: "easeInOut" },
            }}
            className="absolute left-0 top-0 opacity-75"
          >
            <FlyingSeagull className="w-12 h-auto" wingDuration={1.9} flip />
          </motion.div>

          {/* Higher distant gull */}
          <motion.div
            initial={{ x: "72vw", y: 6 }}
            animate={{ x: "-10vw", y: [6, 16, 4, 14, 6] }}
            transition={{
              x: { duration: 34, repeat: Infinity, ease: "linear" },
              y: { duration: 7.2, repeat: Infinity, ease: "easeInOut" },
            }}
            className="absolute left-0 top-0 opacity-55"
          >
            <FlyingSeagull className="w-8 h-auto" wingDuration={2.3} flip />
          </motion.div>

          {/* Smaller gull drifting softly left-to-right */}
          <motion.div
            initial={{ x: "14vw", y: 54 }}
            animate={{ x: "106vw", y: [54, 42, 58, 46, 54] }}
            transition={{
              x: { duration: 30, delay: 1, repeat: Infinity, ease: "linear" },
              y: { duration: 5.8, repeat: Infinity, ease: "easeInOut" },
            }}
            className="absolute left-0 top-0 opacity-60"
          >
            <FlyingSeagull className="w-9 h-auto" wingDuration={2.1} />
          </motion.div>
        </div>
      )}

      {/* Subtle Misty Harbor Pier & Port Gantry Crane Silhouette (LEFT Side — docking target!) */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:block absolute left-0 bottom-[62px] z-0 w-[260px] xl:w-[320px] select-none opacity-[0.44]"
      >
        <svg viewBox="0 0 320 260" fill="none" className="w-full h-auto -scale-x-100">
          {/* Tall Port Gantry Crane */}
          <g stroke="#5a89a8" strokeWidth="3.5" strokeLinecap="square" strokeLinejoin="miter">
            {/* Main A-frame legs */}
            <line x1="210" y1="226" x2="226" y2="96" />
            <line x1="274" y1="226" x2="258" y2="96" />
            <line x1="226" y1="96" x2="242" y2="54" strokeWidth="2.8" />
            <line x1="258" y1="96" x2="242" y2="54" strokeWidth="2.8" />
            {/* Cross braces */}
            <line x1="215" y1="184" x2="269" y2="184" strokeWidth="2.2" />
            <line x1="220" y1="142" x2="264" y2="142" strokeWidth="2.2" />
            <line x1="216" y1="184" x2="264" y2="142" strokeWidth="1.4" />
            <line x1="268" y1="184" x2="220" y2="142" strokeWidth="1.4" />
            {/* Horizontal Boom reaching out toward the ship */}
            <line x1="76" y1="96" x2="310" y2="96" strokeWidth="4.2" />
            <line x1="92" y1="88" x2="296" y2="88" strokeWidth="1.5" opacity="0.65" />
            {/* Stay cables */}
            <line x1="242" y1="54" x2="108" y2="96" strokeWidth="1.3" opacity="0.7" />
            <line x1="242" y1="54" x2="176" y2="96" strokeWidth="1.2" opacity="0.6" />
            <line x1="242" y1="54" x2="298" y2="96" strokeWidth="1.3" opacity="0.7" />
            {/* Hanging hoist cable + spreader */}
            <line x1="128" y1="96" x2="128" y2="132" strokeWidth="1.2" opacity="0.65" />
            <line x1="118" y1="132" x2="138" y2="132" strokeWidth="2.8" opacity="0.75" />
          </g>

          {/* Operator cab */}
          <rect x="224" y="102" width="36" height="10" rx="1.5" fill="#75a3bf" />

          {/* Stacked port yard containers on the distant pier */}
          <rect x="256" y="206" width="58" height="20" rx="1.5" fill="#9cc0d6" />
          <rect x="268" y="186" width="46" height="20" rx="1.5" fill="#b4d0e2" />

          {/* Wooden / Concrete Pier Deck & Support Pilings (dipping into water!) */}
          <rect x="138" y="224" width="182" height="10" rx="2" fill="#6f9cb8" />
          <rect x="150" y="234" width="7" height="36" fill="#527f9d" />
          <rect x="184" y="234" width="7" height="36" fill="#527f9d" />
          <rect x="218" y="234" width="7" height="36" fill="#527f9d" />
          <rect x="252" y="234" width="7" height="36" fill="#527f9d" />
          <rect x="286" y="234" width="7" height="36" fill="#527f9d" />

          {/* Mooring Bollard + subtle harbor beacon light */}
          <rect x="148" y="216" width="6" height="8" rx="1" fill="#46728f" />
          <circle cx="242" cy="51" r="2.8" fill="#38bdf8" opacity="0.9" />
          <circle cx="242" cy="51" r="7" fill="#38bdf8" opacity="0.2" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-[1160px] px-5 sm:px-8">
        {/* Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-[1.85rem] sm:text-[2.35rem] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#062035]">
            What&apos;s in <span className="text-[#0e6ca8]">the cargo.</span>
          </h2>
          <p className="mt-1.5 text-[13.5px] sm:text-[14.5px] text-[#062035]/65">
            The tools behind SerbisyoKo, eScholar, and Jonbrix POS.
          </p>
        </div>

        {/* Clean 5-Tab Pill Filter Bar */}
        <div className="mt-4 flex justify-center">
          <div
            role="tablist"
            aria-label="Select cargo layer"
            className="inline-flex flex-wrap items-center justify-center gap-1 rounded-full border border-[#d6e2ed] bg-white p-1.5 shadow-[0_6px_18px_rgba(6,32,53,0.05)]"
          >
            {CARGO_TABS.map((tab) => {
              const isSelected = tab.id === active;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActive(tab.id)}
                  className={`relative rounded-full px-4 py-1.5 text-[12.5px] sm:text-[13.5px] font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    isSelected
                      ? "text-white"
                      : "text-[#062035]/65 hover:text-[#062035]"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="cargo-active-tab-pill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 34,
                      }}
                      className="absolute inset-0 rounded-full bg-[#062035]"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Cargo Ship Wrapper — glides smoothly RIGHT -> LEFT on scroll into the left harbor; 100% stationary on tab switch */}
        <motion.div style={{ x: shipDockX }} className="relative will-change-transform">
          {/* Tiny realistic perched seagull standing calmly on top of the cargo container */}
          <div className="hidden lg:block absolute -top-[27px] right-[140px] z-20">
            <PerchedSeagull />
          </div>
          <div className="mt-5 flex flex-col lg:flex-row lg:items-end gap-0">
            {/* Stationary Miniature White Ship Bridge (RIGHT side so ship faces LEFT toward the harbor!) */}
            <div
              aria-hidden="true"
              className="hidden lg:flex lg:order-2 shrink-0 flex-col items-center justify-end pl-3"
            >
              <svg viewBox="0 0 96 116" fill="none" className="w-[88px] h-auto">
                <line
                  x1="48"
                  y1="26"
                  x2="48"
                  y2="4"
                  stroke="#89c2e6"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <rect
                  x="24"
                  y="26"
                  width="48"
                  height="26"
                  rx="3"
                  fill="#ffffff"
                />
                <rect x="31" y="34" width="34" height="10" rx="2" fill="#062035" />
                <rect
                  x="10"
                  y="54"
                  width="76"
                  height="62"
                  rx="4"
                  fill="#ffffff"
                />
                <rect x="20" y="68" width="12" height="9" rx="1.5" fill="#062035" />
                <rect x="42" y="68" width="12" height="9" rx="1.5" fill="#89c2e6" />
                <rect x="64" y="68" width="12" height="9" rx="1.5" fill="#062035" />
                <rect x="20" y="88" width="12" height="9" rx="1.5" fill="#062035" />
                <rect x="42" y="88" width="12" height="9" rx="1.5" fill="#062035" />
                <rect x="64" y="88" width="12" height="9" rx="1.5" fill="#062035" />
              </svg>
            </div>

            {/* FIXED-HEIGHT 5-Bay Cargo Matrix (compact so header + ship fit in 1 viewport!) */}
            <div className="flex-1 lg:order-1 flex flex-col gap-2 md:h-[346px]">
              {/* Top Row: Backend | Data | Frontend */}
              <div
                style={{ flexGrow: activeRow === "top" ? 2.55 : 1 }}
                className="flex flex-col md:flex-row gap-2 min-h-0 md:basis-0 transition-[flex-grow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
              >
              {TOP_ROW.map((id) => {
                const isExpanded = active === id;
                const flexGrow = isExpanded
                  ? 3.9
                  : activeRow === "top"
                    ? 0.85
                    : 1;
                return (
                  <ContainerBlock
                    key={id}
                    item={CONTAINERS[id]}
                    isExpanded={isExpanded}
                    onSelect={() => setActive(id)}
                    style={{ flexGrow }}
                    className="md:basis-0 min-w-0 min-h-[96px] md:min-h-0"
                  />
                );
              })}
            </div>

            {/* Bottom Row: DevOps & Tools | IDEs */}
            <div
              style={{ flexGrow: activeRow === "bottom" ? 2.55 : 1 }}
              className="flex flex-col md:flex-row gap-2 min-h-0 md:basis-0 transition-[flex-grow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
            >
              {BOTTOM_ROW.map((id) => {
                const isExpanded = active === id;
                const flexGrow = isExpanded
                  ? 2.8
                  : activeRow === "bottom"
                    ? 1
                    : 1;
                return (
                  <ContainerBlock
                    key={id}
                    item={CONTAINERS[id]}
                    isExpanded={isExpanded}
                    onSelect={() => setActive(id)}
                    style={{ flexGrow }}
                    className="md:basis-0 min-w-0 min-h-[96px] md:min-h-0"
                  />
                );
              })}
            </div>
          </div>
        </div>

          {/* Stationary Sculpted Cargo Ship Hull Base — sits 100% FLUSH under containers & bridge! */}
          <div className="relative -mt-[1px] flex items-end">
            {/* Sculpted Left Bow Prow extending cleanly forward past the containers (so antenna stands in open sky!) */}
            <div className="relative hidden sm:block shrink-0 w-[86px] md:w-[96px] sm:-ml-[64px] md:-ml-[74px] -mr-[1px] select-none">
              <svg
                aria-hidden="true"
                viewBox="0 44 92 60"
                fill="none"
                className="block w-full h-[52px] overflow-visible"
              >
                {/* Bow mast antenna + cyan navigation light (stands in open sky beside DevOps & Tools!) */}
                <line
                  x1="28"
                  y1="44"
                  x2="28"
                  y2="8"
                  stroke="#7ec2ea"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <circle cx="28" cy="6" r="3.4" fill="#7dd3fc" />
                <circle cx="28" cy="6" r="7" fill="#38bdf8" opacity="0.24" />

                {/* Slight forecastle raised deck bevel */}
                <path
                  d="M16 44 L92 44 L92 50 L2 50 Z"
                  fill="#0b3b5c"
                  stroke="#389bd6"
                  strokeWidth="1.2"
                  strokeLinejoin="round"
                />

                {/* Swept angled bow prow face (facing LEFT) */}
                <path
                  d="M2 50 L92 50 L92 104 L38 104 Z"
                  fill="#082e4a"
                />
                {/* Faceted lighter ocean-blue cheek matching Hero ship */}
                <path
                  d="M2 50 L54 50 L64 104 L38 104 Z"
                  fill="#11517d"
                />
                {/* Crisp cyan edge trim along prow & deck seam */}
                <path
                  d="M38 104 L2 50 L92 50"
                  stroke="#38bdf8"
                  strokeWidth="1.6"
                  strokeOpacity="0.85"
                  strokeLinejoin="round"
                />
                <line
                  x1="54"
                  y1="50"
                  x2="64"
                  y2="104"
                  stroke="#38bdf8"
                  strokeWidth="1.1"
                  strokeOpacity="0.45"
                />

                {/* Oval Hawsepipe (anchor opening) */}
                <ellipse
                  cx="36"
                  cy="70"
                  rx="7"
                  ry="4.2"
                  fill="#020c15"
                  stroke="#7dd3fc"
                  strokeWidth="1.3"
                />

                {/* Clean waterline highlight matching main hull */}
                <line
                  x1="31"
                  y1="94"
                  x2="92"
                  y2="94"
                  stroke="#38bdf8"
                  strokeWidth="2"
                  strokeOpacity="0.45"
                />
              </svg>
            </div>

            {/* Main Navy Hull Midbody + Subtle Tapered Stern (right) — exact 52px height matching bow! */}
            <div className="relative flex-1">
              <div className="h-[6px] w-full rounded-tr-sm bg-[#389bd6]" />
              <div
                className="relative h-[46px] w-full bg-[#062035] shadow-[0_18px_40px_rgba(6,32,53,0.18)]"
                style={{
                  clipPath: "polygon(0 0, 100% 0, 96.5% 100%, 0 100%)",
                }}
              >
                {/* Subtle hull steel plate seam */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-1/2 h-px bg-white/[0.06]"
                />
                {/* Clean waterline stripe */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-2 h-[2px] bg-[#38bdf8]/45"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Layered Calm Ocean Waves hugging the ship hull & flowing seamlessly into #principles (#062035) */}
      {/* Back water crest (behind the hull) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 leading-none"
      >
        <svg
          viewBox="0 0 1440 130"
          preserveAspectRatio="none"
          className="block h-[108px] sm:h-[126px] w-full"
        >
          {/* Back misty swell lapping behind the ship hull */}
          <path
            d="M0 32 C200 10, 400 48, 620 26 C840 6, 1060 44, 1280 22 C1360 14, 1410 22, 1440 18 V130 H0 Z"
            fill="#9fd1ee"
            fillOpacity="0.48"
          />
          {/* Mid ocean wave */}
          <path
            d="M0 54 C240 34, 460 70, 720 48 C980 26, 1200 66, 1440 42 V130 H0 Z"
            fill="#286c96"
            fillOpacity="0.30"
          />
        </svg>
      </div>

      {/* Foreground translucent wave + deep navy crest lapping against bottom of the hull */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-20 leading-none"
      >
        <svg
          viewBox="0 0 1440 100"
          preserveAspectRatio="none"
          className="block h-[58px] sm:h-[68px] w-full"
        >
          {/* Subtle water foam highlight right along the ship waterline */}
          <path
            d="M0 24 C220 8, 440 34, 700 18 C960 2, 1220 30, 1440 16 V100 H0 Z"
            fill="#bae6fd"
            fillOpacity="0.28"
          />
          {/* Deep navy foreground sea meeting #principles seamlessly */}
          <path
            d="M0 36 C260 18, 520 48, 800 32 C1080 16, 1280 42, 1440 28 V100 H0 Z"
            fill="#062035"
          />
        </svg>
      </div>
    </section>
  );
}
