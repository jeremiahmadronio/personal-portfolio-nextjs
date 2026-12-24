"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

function GlidingSeagull({
  active,
  className,
  duration,
  delay = 0,
  travelX = 90,
}: {
  active: boolean;
  className: string;
  duration: number;
  delay?: number;
  travelX?: number;
}) {
  return (
    <motion.svg
      viewBox="0 0 64 28"
      fill="none"
      animate={
        active
          ? { x: [0, travelX, 0], y: [0, -7, 2, -5, 0] }
          : { x: 0, y: 0 }
      }
      transition={{ duration, delay, repeat: Infinity, ease: "easeInOut" }}
      className={`will-change-transform ${className}`}
    >
      {/* Pure GPU scaleY wing flap (zero CPU path morphing) */}
      <motion.g
        animate={active ? { scaleY: [1, 0.48, 1] } : { scaleY: 1 }}
        transition={{ duration: 1.7, repeat: Infinity, ease: "easeInOut" }}
        style={{ transformOrigin: "32px 16px" }}
      >
        <path
          d="M32 16 C22 5, 12 6, 4 14"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <path
          d="M32 16 C42 5, 52 6, 60 14"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      </motion.g>
    </motion.svg>
  );
}

function RealisticCloud({
  active,
  className,
  duration,
  travelX,
  idSuffix,
}: {
  active: boolean;
  className: string;
  duration: number;
  travelX: number;
  idSuffix: string;
}) {
  return (
    <motion.svg
      viewBox="0 0 380 120"
      fill="none"
      animate={active ? { x: [0, travelX, 0] } : { x: 0 }}
      transition={{ duration, repeat: Infinity, ease: "easeInOut" }}
      className={`will-change-transform ${className}`}
    >
      <defs>
        <linearGradient id={`cTop${idSuffix}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.92" />
          <stop offset="68%" stopColor="#f2f9fe" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#cfe6f7" stopOpacity="0.34" />
        </linearGradient>
        <linearGradient id={`cBase${idSuffix}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d8ecfa" stopOpacity="0.48" />
          <stop offset="100%" stopColor="#a7d2ef" stopOpacity="0.14" />
        </linearGradient>
      </defs>
      {/* Cool misty underbelly (no feGaussianBlur for smooth 60fps) */}
      <g>
        <ellipse cx="190" cy="86" rx="152" ry="18" fill={`url(#cBase${idSuffix})`} />
        <ellipse cx="122" cy="76" rx="68" ry="22" fill={`url(#cBase${idSuffix})`} />
        <ellipse cx="248" cy="76" rx="74" ry="20" fill={`url(#cBase${idSuffix})`} />
        {/* Sunlit cumulus lobes */}
        <circle cx="88" cy="72" r="26" fill={`url(#cTop${idSuffix})`} />
        <circle cx="136" cy="54" r="34" fill={`url(#cTop${idSuffix})`} />
        <circle cx="192" cy="44" r="40" fill={`url(#cTop${idSuffix})`} />
        <circle cx="246" cy="56" r="31" fill={`url(#cTop${idSuffix})`} />
        <circle cx="294" cy="72" r="23" fill={`url(#cTop${idSuffix})`} />
        <ellipse cx="190" cy="78" rx="134" ry="16" fill={`url(#cTop${idSuffix})`} />
      </g>
    </motion.svg>
  );
}

export default function PortHarborBackdrop() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { amount: 0.08 });

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden"
    >
      {/* Subtle nautical grid fading softly into the pale sky-blue harbor */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(6,32,53,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(6,32,53,0.04) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
          maskImage:
            "linear-gradient(to bottom, black 0%, black 76%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, black 0%, black 76%, transparent 100%)",
        }}
      />

      {/* Soft distant sunlit horizon haze */}
      <div
        className="absolute inset-x-0 bottom-0 h-[44%]"
        style={{
          background:
            "linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.34) 100%)",
        }}
      />

      {/* Volumetric drifting cumulus clouds */}
      <RealisticCloud
        active={isInView}
        duration={30}
        travelX={42}
        idSuffix="1"
        className="absolute left-[2%] top-12 w-[260px] sm:w-[340px] opacity-90"
      />
      <RealisticCloud
        active={isInView}
        duration={36}
        travelX={-48}
        idSuffix="2"
        className="absolute left-[38%] top-8 w-[240px] sm:w-[310px] opacity-78"
      />
      <RealisticCloud
        active={isInView}
        duration={28}
        travelX={34}
        idSuffix="3"
        className="hidden sm:block absolute right-[4%] top-14 w-[280px] opacity-82"
      />

      {/* Animated gliding seagulls */}
      <GlidingSeagull
        active={isInView}
        duration={18}
        travelX={86}
        className="hidden sm:block absolute left-[45%] top-[18%] w-10 text-[#0e476e]/48"
      />
      <GlidingSeagull
        active={isInView}
        duration={22}
        delay={2.4}
        travelX={64}
        className="hidden sm:block absolute left-[52%] top-[24%] w-7 text-[#0e476e]/36"
      />
      <GlidingSeagull
        active={isInView}
        duration={20}
        delay={1.1}
        travelX={-72}
        className="hidden md:block absolute right-[21%] top-[15%] w-8 text-[#0e476e]/40"
      />

      {/* Detailed realistic STS Gantry Crane standing firmly on right concrete pier (extra tall) */}
      <svg
        viewBox="0 0 980 540"
        preserveAspectRatio="xMaxYMax meet"
        fill="none"
        className="hidden lg:block absolute right-0 -bottom-2 h-[106%] w-auto max-w-[1080px]"
      >
        <defs>
          <linearGradient id="crSteelDark" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#082840" />
            <stop offset="50%" stopColor="#0e476e" />
            <stop offset="100%" stopColor="#1b5e8d" />
          </linearGradient>
          <linearGradient id="crBoom" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2c79ad" />
            <stop offset="32%" stopColor="#0e476e" />
            <stop offset="100%" stopColor="#051d30" />
          </linearGradient>
          <linearGradient id="crPier" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9eb8cb" />
            <stop offset="28%" stopColor="#7795ab" />
            <stop offset="100%" stopColor="#4f6c82" />
          </linearGradient>
        </defs>

        {/* Distant hazy port warehouse behind right pier */}
        <path
          d="M780 480 V416 L842 394 V416 L904 394 V416 L980 394 V480 Z"
          fill="#89bad9"
          fillOpacity="0.32"
        />

        {/* Hero STS Gantry Crane */}
        <g opacity="0.94">
          {/* Far-side rear support legs for 3D structural depth */}
          <path
            d="M768 474 L788 126 L800 126 L822 474"
            stroke="#3a7aa5"
            strokeWidth="7"
            strokeLinejoin="round"
          />
          <path
            d="M884 474 L902 126 L914 126 L936 474"
            stroke="#3a7aa5"
            strokeWidth="7"
            strokeLinejoin="round"
          />

          {/* Primary steel gantry legs */}
          <path
            d="M744 474 L772 118 L786 118 L812 474"
            stroke="url(#crSteelDark)"
            strokeWidth="9"
            strokeLinejoin="round"
          />
          <path
            d="M862 474 L886 118 L900 118 L928 474"
            stroke="url(#crSteelDark)"
            strokeWidth="9"
            strokeLinejoin="round"
          />

          {/* Heavy rail bogie carriages & wheels resting on pier track */}
          <g fill="#062035">
            <rect x="731" y="468" width="28" height="9" rx="2" />
            <circle cx="738" cy="479" r="3.5" fill="#184e75" />
            <circle cx="752" cy="479" r="3.5" fill="#184e75" />
            <rect x="798" y="468" width="28" height="9" rx="2" />
            <circle cx="805" cy="479" r="3.5" fill="#184e75" />
            <circle cx="819" cy="479" r="3.5" fill="#184e75" />
            <rect x="850" y="468" width="28" height="9" rx="2" />
            <circle cx="857" cy="479" r="3.5" fill="#184e75" />
            <circle cx="871" cy="479" r="3.5" fill="#184e75" />
            <rect x="916" y="468" width="28" height="9" rx="2" />
            <circle cx="923" cy="479" r="3.5" fill="#184e75" />
            <circle cx="937" cy="479" r="3.5" fill="#184e75" />
          </g>

          {/* Horizontal girder beams & diagonal steel X-bracing */}
          <rect x="762" y="210" width="136" height="9" rx="1.5" fill="url(#crBoom)" />
          <rect x="752" y="310" width="156" height="9" rx="1.5" fill="url(#crBoom)" />
          <rect x="744" y="404" width="174" height="8" rx="1.5" fill="#15537e" />
          <path
            d="M770 124 L896 210 M892 124 L766 210"
            stroke="#165785"
            strokeWidth="3.2"
          />
          <path
            d="M764 218 L904 310 M898 218 L758 310"
            stroke="#165785"
            strokeWidth="3.2"
          />
          <path
            d="M754 318 L914 404 M908 318 L748 404"
            stroke="#165785"
            strokeWidth="3.2"
          />

          {/* Tall A-Frame Apex Tower */}
          <path
            d="M779 112 L840 18 L893 112"
            stroke="url(#crSteelDark)"
            strokeWidth="8"
            strokeLinejoin="round"
          />
          <line x1="812" y1="62" x2="866" y2="62" stroke="#0e476e" strokeWidth="4.5" />
          <line x1="796" y1="88" x2="880" y2="88" stroke="#165785" strokeWidth="3.2" />

          {/* Forestay & Backstay tension wire ropes */}
          <line x1="840" y1="18" x2="122" y2="112" stroke="#0a3554" strokeWidth="2.8" />
          <line x1="840" y1="18" x2="436" y2="112" stroke="#165785" strokeWidth="2.3" />
          <line x1="840" y1="18" x2="962" y2="112" stroke="#0a3554" strokeWidth="2.8" />

          {/* Long Overhead Horizontal Boom with realistic steel shading & service handrail */}
          <rect x="76" y="108" width="896" height="15" rx="2.5" fill="url(#crBoom)" />
          <rect x="92" y="123" width="668" height="4" rx="1" fill="#062035" />
          {/* Service walkway rail above boom */}
          <line x1="86" y1="100" x2="770" y2="100" stroke="#0e476e" strokeWidth="1.2" strokeOpacity="0.6" />
          <path
            d="M110 108 L130 98 L150 108 L170 98 L190 108 L210 98 L230 108 L250 98 L270 108 L290 98 L310 108 L330 98 L350 108 L370 98 L390 108 L410 98 L430 108 L450 98 L470 108 L490 98 L510 108 L530 98 L550 108 L570 98 L590 108 L610 98 L630 108 L650 98 L670 108 L690 98 L710 108 L730 98 L750 108"
            stroke="#0e476e"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />

          {/* Detailed Machinery House with louvers & service door */}
          <rect x="812" y="84" width="80" height="25" rx="3" fill="#134e77" />
          <rect x="812" y="84" width="80" height="4" rx="1.5" fill="#2c79ad" />
          <rect x="822" y="92" width="12" height="17" rx="1" fill="#082c47" />
          <path d="M844 93 H876 M844 97 H876 M844 101 H876" stroke="#89c2e6" strokeOpacity="0.6" strokeWidth="1.5" />

          {/* Detailed angled operator cabin beneath boom */}
          <path
            d="M732 126 H766 L770 144 L762 152 H730 Z"
            fill="#072740"
          />
          <path
            d="M735 130 H761 L764 142 H734 Z"
            fill="#89c2e6"
            fillOpacity="0.88"
          />
          <path d="M744 130 V142" stroke="#072740" strokeWidth="1.5" />

          {/* Overhead trolley carriage (cables + spreader now attached directly to the interactive 3D showcase) */}
          <rect x="356" y="122" width="84" height="15" rx="3" fill="#062035" />
          <rect x="364" y="125" width="68" height="4" rx="1" fill="#1d5b87" />
          <circle cx="371" cy="130" r="3.4" fill="#89c2e6" />
          <circle cx="425" cy="130" r="3.4" fill="#89c2e6" />
        </g>

        {/* Stacked corrugated shipping containers matching Architecture JRMU cargo */}
        <g opacity="0.92">
          <rect x="708" y="446" width="84" height="36" rx="2" fill="#062035" />
          <path
            d="M718 453 V475 M730 453 V475 M742 453 V475 M754 453 V475 M766 453 V475 M778 453 V475"
            stroke="#1d5b87"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <text x="750" y="468" textAnchor="middle" fill="#9fd3f3" fontSize="7" fontWeight="800" letterSpacing="1.2">
            JRMU 01
          </text>

          <rect x="798" y="446" width="84" height="36" rx="2" fill="#0e476e" />
          <path
            d="M808 453 V475 M820 453 V475 M832 453 V475 M844 453 V475 M856 453 V475 M868 453 V475"
            stroke="#3680b0"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <text x="840" y="468" textAnchor="middle" fill="#d6eefc" fontSize="7" fontWeight="800" letterSpacing="1.2">
            JRMU 02
          </text>

          <rect x="748" y="408" width="86" height="36" rx="2" fill="#5da9d8" />
          <path
            d="M758 415 V437 M770 415 V437 M782 415 V437 M794 415 V437 M806 415 V437 M818 415 V437"
            stroke="#94ccf0"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <text x="791" y="430" textAnchor="middle" fill="#062035" fontSize="7" fontWeight="800" letterSpacing="1.2">
            JRMU 03
          </text>
        </g>

        {/* Concrete Harbor Pier Deck & Pilings */}
        <rect x="650" y="482" width="330" height="20" rx="2" fill="url(#crPier)" />
        <rect x="650" y="482" width="330" height="4" fill="#c2d6e4" />
        <rect x="650" y="480" width="330" height="2" fill="#3a5970" />
        <rect x="676" y="502" width="18" height="38" fill="#3a5970" />
        <rect x="760" y="502" width="18" height="38" fill="#3a5970" />
        <rect x="844" y="502" width="18" height="38" fill="#3a5970" />
        <rect x="928" y="502" width="18" height="38" fill="#3a5970" />
      </svg>
    </div>
  );
}
