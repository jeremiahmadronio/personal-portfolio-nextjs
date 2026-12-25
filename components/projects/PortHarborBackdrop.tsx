"use client";

export default function PortHarborBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden"
    >
      {/* Bright daylight sky wash matching Home & About heroes */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, #e8f6fe 0%, #dff2fc 62%, #d4ecfa 100%)",
        }}
      />

      {/* Subtle 52px blueprint grid matching Home, About & Architecture */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(14,71,110,0.042) 1px, transparent 1px), linear-gradient(to bottom, rgba(14,71,110,0.042) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
        }}
      />

      {/* Two soft flat coastal clouds matching Home & About */}
      <svg
        viewBox="0 0 180 62"
        fill="none"
        className="absolute left-[3%] top-[14%] hidden w-[165px] opacity-90 sm:block"
      >
        <path
          d="M36 52 H148 C164 52, 174 42, 172 30 C170 20, 160 14, 149 16 C144 6, 130 2, 118 8 C108 1, 92 2, 82 10 C68 6, 52 14, 48 26 C34 25, 22 33, 22 42 C22 48, 28 52, 36 52 Z"
          fill="#ffffff"
        />
      </svg>
      <svg
        viewBox="0 0 180 62"
        fill="none"
        className="absolute right-[5%] top-[12%] hidden w-[150px] opacity-85 sm:block"
      >
        <path
          d="M36 52 H148 C164 52, 174 42, 172 30 C170 20, 160 14, 149 16 C144 6, 130 2, 118 8 C108 1, 92 2, 82 10 C68 6, 52 14, 48 26 C34 25, 22 33, 22 42 C22 48, 28 52, 36 52 Z"
          fill="#ffffff"
        />
      </svg>

      {/* Two calm static distant seagulls matching Home hero */}
      <svg
        viewBox="0 0 88 32"
        fill="none"
        className="hidden md:block absolute right-[26%] top-[16%] w-[64px] opacity-45"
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

      {/* Soft hazy distant coastal hills on the left horizon (matching /about palette) */}
      <svg
        viewBox="0 0 720 180"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute left-0 bottom-[26px] h-[120px] w-[62%] max-w-[780px] sm:h-[145px]"
      >
        <path
          d="M0 98 C90 62, 180 86, 290 66 C390 48, 470 96, 580 104 C640 108, 690 120, 720 140 V180 H0 Z"
          fill="#a9d1e0"
          fillOpacity="0.48"
        />
        <path
          d="M0 124 C75 94, 155 112, 245 102 C335 92, 415 128, 520 146 V180 H0 Z"
          fill="#78adc0"
          fillOpacity="0.42"
        />
      </svg>

      {/* Simplified Flat-Vector Port Gantry Crane (same position & framing, calm clean ocean colors matching Home/About/Blog) */}
      <svg
        viewBox="0 0 980 540"
        preserveAspectRatio="xMaxYMax meet"
        fill="none"
        className="hidden lg:block absolute right-0 -bottom-2 h-[112%] w-auto max-w-[1080px]"
      >
        {/* Clean flat A-frame main legs */}
        <polygon points="752,482 782,126 798,126 768,482" fill="#0e476e" />
        <polygon points="894,482 864,126 848,126 878,482" fill="#0e476e" />

        {/* Simple clean horizontal beams (no noisy X-bracing) */}
        <rect x="774" y="238" width="102" height="8" rx="2" fill="#185b8a" />
        <rect x="764" y="356" width="122" height="8" rx="2" fill="#185b8a" />

        {/* Clean apex triangle above boom */}
        <polygon points="782,126 824,42 838,42 798,126" fill="#0e476e" />
        <polygon points="864,126 838,42 824,42 848,126" fill="#0e476e" />
        <rect x="802" y="92" width="58" height="6" rx="2" fill="#185b8a" />

        {/* Simple flat stay cables (just 3 clean lines) */}
        <line x1="831" y1="44" x2="255" y2="122" stroke="#185b8a" strokeWidth="2.4" strokeLinecap="round" />
        <line x1="831" y1="44" x2="495" y2="122" stroke="#3c7da8" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="831" y1="44" x2="960" y2="122" stroke="#185b8a" strokeWidth="2.4" strokeLinecap="round" />

        {/* Clean flat horizontal cantilevered boom (clears "built." on every viewport) */}
        <rect x="235" y="120" width="737" height="14" rx="4" fill="#062035" />
        <rect x="239" y="120" width="729" height="4" rx="2" fill="#1b5e8d" />

        {/* Minimal flat cab */}
        <rect x="742" y="134" width="32" height="22" rx="4" fill="#0e476e" />
        <rect x="748" y="139" width="20" height="10" rx="2" fill="#b4dff7" />

        {/* Simple flat trolley centered directly above the hoist cables */}
        <rect x="424" y="132" width="90" height="10" rx="3" fill="#0e476e" />
        <circle cx="442" cy="137" r="3" fill="#89c2e6" />
        <circle cx="496" cy="137" r="3" fill="#89c2e6" />

        {/* Clean flat pier deck & pilings */}
        <rect x="656" y="482" width="324" height="16" rx="3" fill="#7aa4c2" />
        <rect x="682" y="498" width="16" height="42" fill="#547f9e" />
        <rect x="766" y="498" width="16" height="42" fill="#547f9e" />
        <rect x="850" y="498" width="16" height="42" fill="#547f9e" />
        <rect x="934" y="498" width="16" height="42" fill="#547f9e" />
      </svg>

      {/* Clean layered ocean wave base matching Home & About heroes */}
      <svg
        viewBox="0 0 1440 84"
        fill="none"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 -bottom-px h-[48px] w-full sm:h-[64px]"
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
    </div>
  );
}
