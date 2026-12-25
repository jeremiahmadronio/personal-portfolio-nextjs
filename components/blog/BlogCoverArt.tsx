export default function BlogCoverArt({
  variant,
  headline,
  large = false,
}: {
  variant: "chest" | "layers" | "roles";
  headline: string;
  large?: boolean;
}) {
  const lines = headline.split("\n");

  if (variant === "chest") {
    return (
      <div className="relative h-full w-full overflow-hidden rounded-[1.5rem] bg-[#0e476e] p-7 sm:p-9 text-white select-none">
        <div
          className={`relative z-10 font-extrabold leading-[1.03] tracking-[-0.035em] ${
            large
              ? "text-[2.3rem] sm:text-[2.85rem]"
              : "text-[1.95rem] sm:text-[2.25rem]"
          }`}
        >
          {lines.map((line) => (
            <div key={line}>{line}</div>
          ))}
        </div>

        {/* Bottom subtle wave floor + unlocked chest illustration */}
        <svg
          viewBox="0 0 360 150"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[56%] w-full"
          preserveAspectRatio="xMaxYMax slice"
        >
          <path
            d="M0 118 C110 100, 240 132, 360 112 V150 H0 Z"
            fill="#062035"
            opacity="0.35"
          />
          {/* Seaweed silhouettes */}
          <path
            d="M196 150 C188 124, 198 104, 192 84 C190 78, 198 76, 200 84 C205 104, 198 126, 208 150 Z"
            fill="#062035"
          />
          <path
            d="M312 150 C318 126, 308 104, 314 86 C316 80, 324 80, 322 88 C318 108, 326 126, 322 150 Z"
            fill="#062035"
          />
          {/* Chest body */}
          <rect
            x="212"
            y="62"
            width="98"
            height="80"
            rx="8"
            fill="#89c2e6"
          />
          <path
            d="M212 88 C212 68, 224 58, 242 58 H280 C298 58, 310 68, 310 88 Z"
            fill="#6cb2de"
          />
          {/* Straps */}
          <rect x="228" y="58" width="12" height="84" fill="#0e476e" />
          <rect x="282" y="58" width="12" height="84" fill="#0e476e" />
          {/* Unlocked padlock */}
          <path
            d="M254 96 V84 C254 76, 266 74, 268 82"
            stroke="#ffffff"
            strokeWidth="4.5"
            strokeLinecap="round"
            fill="none"
          />
          <rect x="249" y="96" width="24" height="22" rx="4" fill="#ffffff" />
          <circle cx="261" cy="105" r="2.8" fill="#062035" />
          <rect x="259.8" y="106" width="2.4" height="6" rx="1" fill="#062035" />
        </svg>
      </div>
    );
  }

  if (variant === "layers") {
    return (
      <div className="relative h-full w-full overflow-hidden rounded-[1.5rem] bg-[#dceefb] p-7 sm:p-8 text-[#062035] select-none">
        <div className="relative z-10 text-[1.95rem] sm:text-[2.25rem] font-extrabold leading-[1.03] tracking-[-0.035em]">
          {lines.map((line) => (
            <div key={line}>{line}</div>
          ))}
        </div>

        {/* Clean 3-layer ocean depth illustration + sailboat */}
        <svg
          viewBox="0 0 420 155"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] w-full"
          preserveAspectRatio="none"
        >
          {/* Controller layer */}
          <path d="M0 54 C140 46, 280 64, 420 50 V92 H0 Z" fill="#b7e2f8" />
          {/* Service layer */}
          <path d="M0 86 C150 76, 285 94, 420 80 V124 H0 Z" fill="#82bbe0" />
          {/* Repository layer */}
          <path d="M0 118 C155 108, 290 124, 420 112 V155 H0 Z" fill="#0b3c60" />

          {/* Minimal rounded sailboat on right */}
          <line x1="336" y1="6" x2="336" y2="54" stroke="#062035" strokeWidth="2.8" strokeLinecap="round" />
          {/* Curved sail */}
          <path d="M337 10 Q368 18, 366 46 H337 Z" fill="#469ad0" />
          {/* Rounded bowl hull */}
          <path d="M298 48 H374 C370 68, 354 74, 336 74 C318 74, 302 68, 298 48 Z" fill="#062035" />
          {/* Anchor line dropping cleanly through all 3 layers */}
          <line x1="336" y1="74" x2="336" y2="132" stroke="#062035" strokeWidth="2.2" />
          <circle cx="336" cy="136" r="7.5" fill="#ffffff" />
        </svg>

        {/* Layer labels aligned by percentage directly inside each wave band */}
        <span className="pointer-events-none absolute left-7 z-10 -translate-y-1/2 text-[12px] font-extrabold leading-none tracking-[-0.01em] text-[#062035]" style={{ top: "67%" }}>
          Controller
        </span>
        <span className="pointer-events-none absolute left-7 z-10 -translate-y-1/2 text-[12px] font-extrabold leading-none tracking-[-0.01em] text-[#062035]" style={{ top: "79%" }}>
          Service
        </span>
        <span className="pointer-events-none absolute left-7 z-10 -translate-y-1/2 text-[12px] font-extrabold leading-none tracking-[-0.01em] text-white" style={{ top: "92%" }}>
          Repository
        </span>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full overflow-hidden rounded-[1.5rem] bg-[#89c2e6] p-7 sm:p-8 text-[#062035] select-none">
      <div className="relative z-10 text-[1.95rem] sm:text-[2.25rem] font-extrabold leading-[1.03] tracking-[-0.035em]">
        {lines.map((line) => (
          <div key={line}>{line}</div>
        ))}
      </div>

      {/* Clean sea floor + shell + 3 distinct role fish */}
      <svg
        viewBox="0 0 420 150"
        fill="none"
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[62%] w-full"
        preserveAspectRatio="xMidYMax slice"
      >
        {/* Soft pale blue seabed */}
        <path d="M0 120 C125 104, 290 128, 420 112 V150 H0 Z" fill="#bde4fa" />

        {/* White center record shell with dark navy ribs */}
        <g>
          <path
            d="M206 118 C206 90, 226 78, 246 78 C266 78, 286 90, 286 118 Z"
            fill="#ffffff"
          />
          <line x1="230" y1="84" x2="226" y2="118" stroke="#0e476e" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="246" y1="79" x2="246" y2="118" stroke="#0e476e" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="262" y1="84" x2="266" y2="118" stroke="#0e476e" strokeWidth="2.2" strokeLinecap="round" />
        </g>

        {/* Fish 1 — left (dark navy) swimming right */}
        <g>
          <path d="M126 84 C144 66, 174 70, 188 84 C174 98, 144 102, 126 84 Z" fill="#062035" />
          <path d="M129 84 L106 68 L110 100 Z" fill="#062035" />
          <circle cx="171" cy="82" r="2.6" fill="#e6f4fc" />
        </g>

        {/* Fish 2 — top right (white) swimming down-left */}
        <g transform="rotate(-48 342 42)">
          <path d="M318 42 C334 26, 360 30, 372 42 C360 54, 334 58, 318 42 Z" fill="#ffffff" />
          <path d="M369 42 L388 28 L385 56 Z" fill="#ffffff" />
          <circle cx="332" cy="40" r="2.3" fill="#062035" />
        </g>

        {/* Fish 3 — lower right (ocean navy) swimming left */}
        <g>
          <path d="M316 88 C332 72, 360 75, 374 88 C360 101, 332 104, 316 88 Z" fill="#104971" />
          <path d="M370 88 L392 73 L389 103 Z" fill="#104971" />
          <circle cx="331" cy="86" r="2.5" fill="#d9eefb" />
        </g>
      </svg>
    </div>
  );
}
