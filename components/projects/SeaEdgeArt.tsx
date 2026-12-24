"use client";

import { motion } from "framer-motion";

export function SeaEdgeLeft() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 360 640"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="pointer-events-none select-none w-full h-auto"
    >
      <defs>
        <filter id="pCutL" x="-20%" y="-10%" width="150%" height="125%">
          <feDropShadow
            dx="7"
            dy="4"
            stdDeviation="7"
            floodColor="#062035"
            floodOpacity="0.22"
          />
        </filter>
        <filter id="pCutLSoft" x="-20%" y="-10%" width="150%" height="125%">
          <feDropShadow
            dx="5"
            dy="3"
            stdDeviation="5"
            floodColor="#062035"
            floodOpacity="0.16"
          />
        </filter>
        <linearGradient id="lWave1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#d7eef9" />
          <stop offset="100%" stopColor="#9fd2ef" />
        </linearGradient>
        <linearGradient id="lWave2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#89c2e6" />
          <stop offset="100%" stopColor="#489fd3" />
        </linearGradient>
        <linearGradient id="lWave3" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2f86bd" />
          <stop offset="100%" stopColor="#125d91" />
        </linearGradient>
        <linearGradient id="lWave4" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#0e476e" />
          <stop offset="100%" stopColor="#072c48" />
        </linearGradient>
        <linearGradient id="lWave5" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#072842" />
          <stop offset="100%" stopColor="#04192a" />
        </linearGradient>
      </defs>

      {/* Layer 1: Outermost Ice-Sky Wave */}
      <path
        d="M0 0 C55 24, 145 20, 198 86 C246 146, 212 216, 266 286 C322 358, 352 438, 304 522 C276 572, 224 612, 162 640 H0 Z"
        fill="url(#lWave1)"
        filter="url(#pCutLSoft)"
      />

      {/* Layer 2: Sky Blue Wave */}
      <path
        d="M0 32 C62 58, 126 74, 166 138 C206 202, 174 268, 224 334 C272 398, 286 468, 240 540 C208 590, 158 622, 108 640 H0 Z"
        fill="url(#lWave2)"
        filter="url(#pCutL)"
      />

      {/* Layer 3: Cerulean Wave */}
      <path
        d="M0 84 C54 106, 102 126, 134 186 C166 246, 138 308, 178 368 C218 428, 226 492, 186 558 C160 600, 118 626, 76 640 H0 Z"
        fill="url(#lWave3)"
        filter="url(#pCutL)"
      />

      {/* Layer 4: Ocean Blue Wave */}
      <path
        d="M0 144 C46 168, 86 196, 108 250 C132 308, 108 358, 138 416 C168 474, 164 532, 126 592 C104 624, 72 636, 46 640 H0 Z"
        fill="url(#lWave4)"
        filter="url(#pCutL)"
      />

      {/* Layer 5: Deep Navy Inner Cavern */}
      <path
        d="M0 226 C38 248, 66 278, 80 328 C96 382, 76 426, 98 480 C120 534, 108 588, 68 640 H0 Z"
        fill="url(#lWave5)"
        filter="url(#pCutLSoft)"
      />

      {/* Subtle stylized coral fan (muted sky/teal — clean editorial tone) */}
      <g opacity="0.82">
        <path
          d="M36 640 C36 606, 42 586, 62 562 M48 594 C60 582, 74 580, 86 572 M42 606 C28 592, 18 586, 10 574"
          stroke="#48a3d4"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path
          d="M20 584 C20 572, 26 562, 34 556 M66 576 C70 564, 78 558, 88 554"
          stroke="#89c2e6"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>

      {/* Slender swaying kelp fronds */}
      <path
        d="M118 640 C126 604, 110 572, 128 534 C138 512, 134 494, 128 476"
        stroke="#1b74a8"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M120 598 C134 590, 144 580, 148 566"
        stroke="#3594c7"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M122 560 C108 552, 100 542, 98 528"
        stroke="#3594c7"
        strokeWidth="2.6"
        strokeLinecap="round"
      />

      {/* Crisp translucent rising bubbles */}
      <g>
        <circle cx="152" cy="128" r="7" fill="#d7eef9" fillOpacity="0.65" />
        <circle cx="150" cy="126" r="2.2" fill="#ffffff" fillOpacity="0.9" />
        <circle cx="176" cy="162" r="4.5" fill="#e6f4fc" fillOpacity="0.7" />
        <circle cx="212" cy="242" r="8" fill="#cde8f7" fillOpacity="0.58" />
        <circle cx="210" cy="239" r="2.4" fill="#ffffff" fillOpacity="0.9" />
        <circle cx="242" cy="214" r="4" fill="#89c2e6" fillOpacity="0.45" />
        <circle cx="192" cy="392" r="6" fill="#d7eef9" fillOpacity="0.55" />
        <circle cx="268" cy="436" r="9" fill="#b7dff5" fillOpacity="0.45" />
        <circle cx="265" cy="433" r="2.8" fill="#ffffff" fillOpacity="0.85" />
        <circle cx="236" cy="508" r="5" fill="#e6f4fc" fillOpacity="0.65" />
        <circle cx="76" cy="312" r="4" fill="#89c2e6" fillOpacity="0.6" />
        <circle cx="62" cy="336" r="2.5" fill="#cfe9f8" fillOpacity="0.7" />
        <circle cx="88" cy="422" r="5" fill="#89c2e6" fillOpacity="0.45" />
      </g>
    </svg>
  );
}

export function SeaEdgeRight() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 360 640"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="pointer-events-none select-none w-full h-auto"
    >
      <defs>
        <filter id="pCutR" x="-40%" y="-10%" width="150%" height="125%">
          <feDropShadow
            dx="-7"
            dy="4"
            stdDeviation="7"
            floodColor="#062035"
            floodOpacity="0.22"
          />
        </filter>
        <filter id="pCutRSoft" x="-40%" y="-10%" width="150%" height="125%">
          <feDropShadow
            dx="-5"
            dy="3"
            stdDeviation="5"
            floodColor="#062035"
            floodOpacity="0.16"
          />
        </filter>
        <linearGradient id="rWave1" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d7eef9" />
          <stop offset="100%" stopColor="#9fd2ef" />
        </linearGradient>
        <linearGradient id="rWave2" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#89c2e6" />
          <stop offset="100%" stopColor="#489fd3" />
        </linearGradient>
        <linearGradient id="rWave3" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2f86bd" />
          <stop offset="100%" stopColor="#125d91" />
        </linearGradient>
        <linearGradient id="rWave4" x1="1" y1="0" x2="0.2" y2="1">
          <stop offset="0%" stopColor="#0e476e" />
          <stop offset="100%" stopColor="#072c48" />
        </linearGradient>
        <linearGradient id="rWave5" x1="1" y1="0" x2="0.2" y2="1">
          <stop offset="0%" stopColor="#072842" />
          <stop offset="100%" stopColor="#04192a" />
        </linearGradient>
      </defs>

      {/* Layer 1: Outermost Ice-Sky Wave */}
      <path
        d="M360 22 C298 44, 218 48, 166 112 C114 176, 148 242, 92 312 C38 380, 12 456, 58 536 C86 584, 138 616, 198 640 H360 Z"
        fill="url(#rWave1)"
        filter="url(#pCutRSoft)"
      />

      {/* Layer 2: Sky Blue Wave */}
      <path
        d="M360 58 C294 84, 232 104, 194 166 C156 228, 186 292, 138 358 C92 422, 76 488, 124 556 C156 600, 206 626, 256 640 H360 Z"
        fill="url(#rWave2)"
        filter="url(#pCutR)"
      />

      {/* Layer 3: Cerulean Wave */}
      <path
        d="M360 108 C306 130, 256 154, 226 212 C194 274, 224 334, 184 394 C144 454, 138 512, 178 572 C204 610, 246 630, 288 640 H360 Z"
        fill="url(#rWave3)"
        filter="url(#pCutR)"
      />

      {/* Layer 4: Ocean Blue Wave */}
      <path
        d="M360 168 C312 192, 274 222, 250 276 C226 332, 252 384, 222 442 C192 500, 196 552, 236 604 C258 630, 290 638, 316 640 H360 Z"
        fill="url(#rWave4)"
        filter="url(#pCutR)"
      />

      {/* Layer 5: Deep Navy Inner Cavern */}
      <path
        d="M360 248 C322 270, 294 300, 278 350 C262 404, 284 446, 260 498 C236 550, 250 598, 294 640 H360 Z"
        fill="url(#rWave5)"
        filter="url(#pCutRSoft)"
      />

      {/* Subtle stylized coral fan */}
      <g opacity="0.82">
        <path
          d="M326 640 C326 606, 318 584, 298 562 M314 596 C300 584, 286 582, 274 574 M320 608 C334 594, 344 586, 352 574"
          stroke="#48a3d4"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
        <path
          d="M294 578 C290 566, 282 560, 272 556 M342 584 C342 572, 336 562, 326 556"
          stroke="#89c2e6"
          strokeWidth="3"
          strokeLinecap="round"
        />
      </g>

      {/* Slender kelp frond */}
      <path
        d="M242 640 C234 606, 250 572, 232 536 C222 516, 226 498, 232 480"
        stroke="#1b74a8"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      <path
        d="M240 600 C226 592, 216 582, 212 568"
        stroke="#3594c7"
        strokeWidth="2.8"
        strokeLinecap="round"
      />

      {/* Crisp translucent rising bubbles */}
      <g>
        <circle cx="206" cy="148" r="7" fill="#d7eef9" fillOpacity="0.65" />
        <circle cx="204" cy="145" r="2.2" fill="#ffffff" fillOpacity="0.9" />
        <circle cx="178" cy="186" r="4.5" fill="#e6f4fc" fillOpacity="0.7" />
        <circle cx="146" cy="268" r="8" fill="#cde8f7" fillOpacity="0.58" />
        <circle cx="144" cy="265" r="2.4" fill="#ffffff" fillOpacity="0.9" />
        <circle cx="118" cy="238" r="4" fill="#89c2e6" fillOpacity="0.45" />
        <circle cx="164" cy="414" r="6" fill="#d7eef9" fillOpacity="0.55" />
        <circle cx="94" cy="460" r="9" fill="#b7dff5" fillOpacity="0.45" />
        <circle cx="91" cy="457" r="2.8" fill="#ffffff" fillOpacity="0.85" />
        <circle cx="122" cy="524" r="5" fill="#e6f4fc" fillOpacity="0.65" />
        <circle cx="284" cy="332" r="4" fill="#89c2e6" fillOpacity="0.6" />
        <circle cx="298" cy="358" r="2.5" fill="#cfe9f8" fillOpacity="0.7" />
      </g>
    </svg>
  );
}

export function HeroPaperCutWave() {
  return (
    <svg
      aria-hidden="true"
      viewBox="40 0 780 680"
      preserveAspectRatio="xMaxYMid meet"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="pointer-events-none select-none h-full w-auto block"
    >
      <defs>
        <filter id="hCutR1" x="-15%" y="-5%" width="130%" height="115%">
          <feDropShadow
            dx="-8"
            dy="4"
            stdDeviation="10"
            floodColor="#062035"
            floodOpacity="0.16"
          />
        </filter>
        <filter id="hCutR2" x="-15%" y="-5%" width="130%" height="115%">
          <feDropShadow
            dx="-6"
            dy="4"
            stdDeviation="8"
            floodColor="#062035"
            floodOpacity="0.22"
          />
        </filter>
        <filter id="hCutR3" x="-15%" y="-5%" width="130%" height="115%">
          <feDropShadow
            dx="-5"
            dy="3"
            stdDeviation="7"
            floodColor="#031320"
            floodOpacity="0.28"
          />
        </filter>

        <linearGradient id="hrw1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#bce2f7" />
          <stop offset="50%" stopColor="#89c2e6" />
          <stop offset="100%" stopColor="#58a7d6" />
        </linearGradient>
        <linearGradient id="hrw2" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#69b0dc" />
          <stop offset="55%" stopColor="#2c84bd" />
          <stop offset="100%" stopColor="#166094" />
        </linearGradient>
        <linearGradient id="hrw3" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2273a8" />
          <stop offset="55%" stopColor="#0e476e" />
          <stop offset="100%" stopColor="#082e4b" />
        </linearGradient>
        <linearGradient id="hrw4" x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#0a3656" />
          <stop offset="60%" stopColor="#062035" />
          <stop offset="100%" stopColor="#031321" />
        </linearGradient>

        <radialGradient id="hBubbleR" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="48%" stopColor="#a9daf5" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#277fb6" stopOpacity="0.72" />
        </radialGradient>
      </defs>

      {/* Layer 1: Outermost Sky Blue vertical S-curve */}
      <path
        d="M158 0 C74 58, 52 146, 118 228 C184 310, 126 382, 188 456 C246 526, 212 608, 294 680 H820 V0 Z"
        fill="url(#hrw1)"
        filter="url(#hCutR1)"
      />

      {/* Layer 2: Cerulean S-curve */}
      <path
        d="M204 0 C124 62, 102 148, 166 226 C228 302, 178 378, 238 452 C294 522, 266 604, 344 680 H820 V0 Z"
        fill="url(#hrw2)"
        filter="url(#hCutR2)"
      />

      {/* Layer 3: Ocean Blue S-curve */}
      <path
        d="M254 0 C176 66, 156 150, 218 224 C278 296, 234 376, 290 448 C346 518, 322 602, 396 680 H820 V0 Z"
        fill="url(#hrw3)"
        filter="url(#hCutR2)"
      />

      {/* Layer 4: Ocean Blue core backdrop */}
      <path
        d="M312 0 C238 72, 222 154, 278 224 C334 294, 294 374, 348 446 C400 516, 384 600, 452 680 H820 V0 Z"
        fill="url(#hrw4)"
        filter="url(#hCutR3)"
      />

      {/* Soft underwater light shafts near upper right */}
      <polygon
        points="540,0 640,0 500,320 420,320"
        fill="#89c2e6"
        fillOpacity="0.06"
      />
      <polygon
        points="680,0 760,0 640,340 570,340"
        fill="#89c2e6"
        fillOpacity="0.05"
      />

      {/* Deeper ridge depth silhouettes inside ocean */}
      <path
        d="M360 680 C410 604, 470 590, 524 614 C586 574, 650 562, 716 592 C760 564, 796 558, 820 568 V680 Z"
        fill="#020f1a"
        fillOpacity="0.52"
      />

      {/* Animated Moon Jellyfish softly pulsing in the open upper-right ocean */}
      <motion.g
        animate={{ y: [0, -14, 0], x: [0, -6, 0] }}
        transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
        opacity="0.72"
      >
        <g transform="translate(690, 86)">
          {/* Soft trailing tentacles */}
          <path
            d="M12 22 C8 38, 16 54, 10 72 M22 24 C26 42, 18 58, 24 78 M32 24 C28 40, 36 56, 30 74 M42 22 C46 36, 38 52, 44 68"
            stroke="#9ad4f5"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeOpacity="0.75"
          />
          {/* Translucent bell */}
          <path
            d="M2 24 C2 4, 52 4, 52 24 C44 19, 34 25, 27 21 C20 25, 10 19, 2 24 Z"
            fill="#89c2e6"
            fillOpacity="0.55"
            stroke="#d7eef9"
            strokeWidth="1.2"
          />
          <ellipse
            cx="27"
            cy="15"
            rx="12"
            ry="5"
            fill="#d7eef9"
            fillOpacity="0.35"
          />
        </g>
      </motion.g>

      {/* Subtle animated reef fish gliding gently inside the deep blue pocket */}
      <motion.g
        animate={{ x: [0, -28, 0], y: [0, -5, 0] }}
        transition={{ duration: 11, repeat: Infinity, ease: "easeInOut" }}
        opacity="0.62"
      >
        <g transform="translate(620, 505)">
          <path
            d="M0 10 C8 2, 22 2, 30 10 C22 18, 8 18, 0 10 Z"
            fill="#89c2e6"
          />
          <path d="M28 10 L38 4 L36 10 L38 16 Z" fill="#89c2e6" />
          <circle cx="8" cy="8.5" r="1.4" fill="#062035" />
        </g>
        <g transform="translate(668, 530) scale(0.75)">
          <path
            d="M0 10 C8 2, 22 2, 30 10 C22 18, 8 18, 0 10 Z"
            fill="#5ca8d6"
          />
          <path d="M28 10 L38 4 L36 10 L38 16 Z" fill="#5ca8d6" />
          <circle cx="8" cy="8.5" r="1.4" fill="#062035" />
        </g>
      </motion.g>

      {/* Secondary small gliding school (far bottom-right) */}
      <motion.g
        animate={{ x: [0, 22, 0], y: [0, 4, 0] }}
        transition={{ duration: 13.5, repeat: Infinity, ease: "easeInOut" }}
        opacity="0.45"
      >
        <g transform="translate(495, 578) scale(0.55)">
          <path
            d="M36 10 C28 2, 14 2, 6 10 C14 18, 28 18, 36 10 Z"
            fill="#a9daf5"
          />
          <path d="M8 10 L-2 4 L0 10 L-2 16 Z" fill="#a9daf5" />
        </g>
        <g transform="translate(522, 594) scale(0.45)">
          <path
            d="M36 10 C28 2, 14 2, 6 10 C14 18, 28 18, 36 10 Z"
            fill="#89c2e6"
          />
          <path d="M8 10 L-2 4 L0 10 L-2 16 Z" fill="#89c2e6" />
        </g>
        <g transform="translate(514, 566) scale(0.4)">
          <path
            d="M36 10 C28 2, 14 2, 6 10 C14 18, 28 18, 36 10 Z"
            fill="#d7eef9"
          />
          <path d="M8 10 L-2 4 L0 10 L-2 16 Z" fill="#d7eef9" />
        </g>
      </motion.g>

      {/* Crisp multi-branching white paper-cut coral fans hugging the S-curve rim */}
      <g opacity="0.94">
        {/* Upper-mid coral fan */}
        <path
          d="M156 144 C142 130, 128 122, 114 112 M138 130 C134 116, 130 104, 124 94 M144 136 C128 134, 114 136, 102 142"
          stroke="#ffffff"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        {/* Mid coral fan */}
        <path
          d="M204 378 C184 360, 166 350, 146 336 M182 360 C178 342, 174 326, 166 312 M190 368 C170 364, 154 366, 138 372 M168 350 C158 334, 150 322, 140 314 M176 364 C162 374, 148 384, 134 390"
          stroke="#ffffff"
          strokeWidth="4"
          strokeLinecap="round"
        />
        {/* Lower coral fan */}
        <path
          d="M294 606 C272 586, 250 574, 228 558 M272 586 C266 566, 258 550, 250 534 M278 594 C256 592, 238 594, 220 600 M252 572 C240 556, 230 542, 220 530"
          stroke="#ffffff"
          strokeWidth="4"
          strokeLinecap="round"
        />
      </g>

      {/* Layered seabed rocks + gently swaying kelp in bottom-right corner */}
      <g opacity="0.65">
        <path
          d="M668 680 C684 640, 728 626, 766 642 C784 624, 806 620, 820 628 V680 Z"
          fill="#0d3c5c"
        />
        <motion.path
          d="M738 680 C730 618, 752 578, 724 524 M736 624 C758 608, 774 594, 784 574 M734 580 C712 566, 700 552, 694 532"
          stroke="#4ea6d8"
          strokeWidth="5.2"
          strokeLinecap="round"
          animate={{ rotate: [-2.2, 2.2, -2.2] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "738px 680px" }}
        />
        <motion.path
          d="M674 680 C680 630, 662 592, 684 554 M676 622 C656 610, 644 596, 638 580"
          stroke="#2f85ba"
          strokeWidth="4.2"
          strokeLinecap="round"
          animate={{ rotate: [2, -2, 2] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "674px 680px" }}
        />
        <path
          d="M590 680 C590 656, 582 640, 568 628 M588 656 C600 644, 610 638, 618 634"
          stroke="#7bc0e6"
          strokeWidth="3.6"
          strokeLinecap="round"
        />
      </g>

      {/* Glossy ocean bubbles drifting cleanly along the white S-curve rim */}
      <motion.g
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 5.8, repeat: Infinity, ease: "easeInOut" }}
      >
        <circle cx="96" cy="84" r="10" fill="url(#hBubbleR)" />
        <circle cx="68" cy="126" r="13" fill="url(#hBubbleR)" opacity="0.9" />
        <circle cx="94" cy="168" r="6" fill="url(#hBubbleR)" opacity="0.85" />
        <circle cx="62" cy="196" r="8.5" fill="url(#hBubbleR)" opacity="0.82" />
        <circle cx="118" cy="284" r="5" fill="url(#hBubbleR)" opacity="0.8" />
        <circle cx="146" cy="482" r="11" fill="url(#hBubbleR)" opacity="0.85" />
        <circle cx="182" cy="542" r="6.5" fill="url(#hBubbleR)" opacity="0.8" />
        <circle cx="196" cy="596" r="9.5" fill="url(#hBubbleR)" opacity="0.88" />
        <circle cx="242" cy="642" r="12" fill="url(#hBubbleR)" opacity="0.9" />
      </motion.g>

      {/* Subtle inner rising bubbles */}
      <g>
        <circle cx="748" cy="112" r="6" fill="#d7eef9" fillOpacity="0.45" />
        <circle cx="766" cy="138" r="3.5" fill="#d7eef9" fillOpacity="0.55" />
        <circle cx="430" cy="76" r="5" fill="#d7eef9" fillOpacity="0.4" />
        <circle cx="452" cy="96" r="3" fill="#d7eef9" fillOpacity="0.5" />
        <circle cx="585" cy="472" r="4.5" fill="#d7eef9" fillOpacity="0.42" />
        <circle cx="604" cy="448" r="3" fill="#d7eef9" fillOpacity="0.5" />
      </g>
    </svg>
  );
}
