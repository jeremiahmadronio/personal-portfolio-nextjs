"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Check, Copy } from "lucide-react";
import ContactTurtleMascot from "@/components/contact/ContactTurtleMascot";

const EMAIL = "jeremiahmadronio2003@gmail.com";
const LINKEDIN_URL = "https://www.linkedin.com/in/jeremiah-madronio/";
const GITHUB_URL = "https://github.com/jeremiahmadronio";

const TOPICS = [
  "Web app",
  "Backend or API",
  "Management system",
  "App security",
  "Not sure yet",
];

function MessageBottleIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 112 152"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <g transform="rotate(14 56 78)">
        {/* Rounded tapered dark navy cork */}
        <path
          d="M46 12 Q56 9.5, 66 12 L64 28 H48 Z"
          fill="#0b3b5c"
        />
        {/* Smooth glass neck & rounded bottle body */}
        <path
          d="M45 31 V48 C45 56, 26 62, 26 82 V128 C26 138, 33 144, 43 144 H69 C79 144, 86 138, 86 128 V82 C86 62, 67 56, 67 48 V31 Z"
          fill="#dff2fc"
          stroke="#439dd3"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        {/* Chunky rounded sky-blue lip collar */}
        <rect
          x="39"
          y="25"
          width="34"
          height="9"
          rx="4.5"
          fill="#7ec3ea"
          stroke="#439dd3"
          strokeWidth="2.4"
        />
        {/* Curved glossy glass highlight on left shoulder & side */}
        <path
          d="M40 66 C34 71, 33 77, 33 83"
          stroke="#ffffff"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        <path
          d="M33 93 V122"
          stroke="#ffffff"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
        {/* Rolled parchment scroll inside */}
        <g>
          <path
            d="M38 74 V130 C38 134, 45 137, 56 137 C67 137, 74 134, 74 130 V74 Z"
            fill="#ffffff"
            stroke="#7ec0e6"
            strokeWidth="2"
          />
          {/* Scroll top oval & inner spiral line */}
          <ellipse
            cx="56"
            cy="74"
            rx="18"
            ry="5.5"
            fill="#f4fbff"
            stroke="#7ec0e6"
            strokeWidth="2"
          />
          <path
            d="M50 74 C52 71.5, 60 71.5, 62 74"
            stroke="#439dd3"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          {/* Handwritten lines */}
          <line x1="45" y1="87" x2="62" y2="87" stroke="#b5def4" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="45" y1="93" x2="67" y2="93" stroke="#b5def4" strokeWidth="2.4" strokeLinecap="round" />
          {/* Navy ribbon band + blue wax seal */}
          <rect x="37" y="101" width="38" height="7" rx="1.5" fill="#0b3b5c" />
          <circle cx="56" cy="104.5" r="6" fill="#439dd3" stroke="#0b3b5c" strokeWidth="2" />
          <line x1="45" y1="118" x2="58" y2="118" stroke="#b5def4" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="45" y1="124" x2="65" y2="124" stroke="#b5def4" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      </g>
    </svg>
  );
}

function CuteCrab({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 110 72"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Left legs */}
      <path d="M34 44 C20 42, 12 48, 8 56" stroke="#1e75ae" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M36 49 C24 50, 17 56, 14 63" stroke="#1e75ae" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M40 53 C30 56, 25 61, 23 67" stroke="#1e75ae" strokeWidth="3" strokeLinecap="round" />
      {/* Right legs */}
      <path d="M76 44 C90 42, 98 48, 102 56" stroke="#1e75ae" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M74 49 C86 50, 93 56, 96 63" stroke="#1e75ae" strokeWidth="3.2" strokeLinecap="round" />
      <path d="M70 53 C80 56, 85 61, 87 67" stroke="#1e75ae" strokeWidth="3" strokeLinecap="round" />
      {/* Left claw arm + pincer */}
      <path d="M38 35 C28 28, 22 22, 24 14" stroke="#2d8ec7" strokeWidth="4" strokeLinecap="round" />
      <path
        d="M24 18 C16 14, 15 6, 22 5 C23 9, 25 11, 27 12 C28 8, 32 7, 34 11 C35 17, 30 22, 24 18 Z"
        fill="#3997cf"
      />
      {/* Right claw arm + pincer */}
      <path d="M72 35 C82 28, 88 22, 86 14" stroke="#2d8ec7" strokeWidth="4" strokeLinecap="round" />
      <path
        d="M86 18 C94 14, 95 6, 88 5 C87 9, 85 11, 83 12 C82 8, 78 7, 76 11 C75 17, 80 22, 86 18 Z"
        fill="#3997cf"
      />
      {/* Eyestalks */}
      <line x1="46" y1="30" x2="45" y2="21" stroke="#1e75ae" strokeWidth="2.8" strokeLinecap="round" />
      <line x1="64" y1="30" x2="65" y2="21" stroke="#1e75ae" strokeWidth="2.8" strokeLinecap="round" />
      <circle cx="45" cy="20" r="3" fill="#062035" />
      <circle cx="65" cy="20" r="3" fill="#062035" />
      <circle cx="46" cy="19" r="0.9" fill="#ffffff" />
      <circle cx="66" cy="19" r="0.9" fill="#ffffff" />
      {/* Carapace body */}
      <ellipse cx="55" cy="43" rx="23" ry="15" fill="#4aa6dc" />
      <ellipse cx="55" cy="40" rx="18" ry="10" fill="#7bc2ea" opacity="0.55" />
      {/* Friendly smile */}
      <path d="M49 45 Q55 50, 61 45" stroke="#062035" strokeWidth="2.2" strokeLinecap="round" fill="none" />
    </svg>
  );
}

function PaperBoatCrab() {
  return (
    <svg
      viewBox="0 0 180 128"
      fill="none"
      aria-hidden="true"
      className="h-auto w-[148px] sm:w-[172px]"
    >
      {/* Cute crab peeking inside paper boat */}
      <g transform="translate(35, 10)">
        {/* Left legs */}
        <path d="M34 44 C20 42, 12 48, 8 56" stroke="#1e75ae" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M36 49 C24 50, 17 56, 14 63" stroke="#1e75ae" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M40 53 C30 56, 25 61, 23 67" stroke="#1e75ae" strokeWidth="3" strokeLinecap="round" />
        {/* Right legs */}
        <path d="M76 44 C90 42, 98 48, 102 56" stroke="#1e75ae" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M74 49 C86 50, 93 56, 96 63" stroke="#1e75ae" strokeWidth="3.2" strokeLinecap="round" />
        <path d="M70 53 C80 56, 85 61, 87 67" stroke="#1e75ae" strokeWidth="3" strokeLinecap="round" />
        {/* Claws */}
        <path d="M38 35 C28 28, 22 22, 24 14" stroke="#2d8ec7" strokeWidth="4" strokeLinecap="round" />
        <path
          d="M24 18 C16 14, 15 6, 22 5 C23 9, 25 11, 27 12 C28 8, 32 7, 34 11 C35 17, 30 22, 24 18 Z"
          fill="#3997cf"
        />
        <path d="M72 35 C82 28, 88 22, 86 14" stroke="#2d8ec7" strokeWidth="4" strokeLinecap="round" />
        <path
          d="M86 18 C94 14, 95 6, 88 5 C87 9, 85 11, 83 12 C82 8, 78 7, 76 11 C75 17, 80 22, 86 18 Z"
          fill="#3997cf"
        />
        {/* Eyes */}
        <line x1="46" y1="30" x2="45" y2="21" stroke="#1e75ae" strokeWidth="2.8" strokeLinecap="round" />
        <line x1="64" y1="30" x2="65" y2="21" stroke="#1e75ae" strokeWidth="2.8" strokeLinecap="round" />
        <circle cx="45" cy="20" r="3" fill="#062035" />
        <circle cx="65" cy="20" r="3" fill="#062035" />
        <circle cx="46" cy="19" r="0.9" fill="#ffffff" />
        <circle cx="66" cy="19" r="0.9" fill="#ffffff" />
        {/* Body */}
        <ellipse cx="55" cy="43" rx="23" ry="15" fill="#4aa6dc" />
        <ellipse cx="55" cy="40" rx="18" ry="10" fill="#7bc2ea" opacity="0.55" />
        <path d="M49 45 Q55 50, 61 45" stroke="#062035" strokeWidth="2.2" strokeLinecap="round" fill="none" />
      </g>

      {/* Crisp white origami paper boat */}
      <g>
        <path
          d="M12 66 L54 78 L90 66 L126 78 L168 66 L140 116 H40 Z"
          fill="#f7fcff"
          stroke="#2d8ec7"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        <path
          d="M54 78 L40 116 M126 78 L140 116"
          stroke="#2d8ec7"
          strokeWidth="1.8"
          strokeOpacity="0.85"
        />
        {/* Subtle note lines printed on front fold */}
        <line x1="66" y1="90" x2="112" y2="90" stroke="#9ad0ee" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="66" y1="98" x2="104" y2="98" stroke="#9ad0ee" strokeWidth="2.2" strokeLinecap="round" />
        <line x1="66" y1="106" x2="96" y2="106" stroke="#9ad0ee" strokeWidth="2.2" strokeLinecap="round" />
      </g>
    </svg>
  );
}

function FoldedMapIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 92 64"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* 3-panel folded map */}
      <path
        d="M8 12 L32 6 V54 L8 60 Z"
        fill="#ffffff"
        stroke="#2d8ec7"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M32 6 L60 14 V62 L32 54 Z"
        fill="#e3f3fc"
        stroke="#2d8ec7"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M60 14 L84 8 V56 L60 62 Z"
        fill="#ffffff"
        stroke="#2d8ec7"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Dotted route */}
      <path
        d="M17 44 C26 30, 38 38, 48 30 C56 24, 62 24, 68 23"
        stroke="#062035"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeDasharray="3.5 4.5"
      />
      {/* X mark */}
      <path
        d="M70 18 L78 26 M78 18 L70 26"
        stroke="#062035"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function ContactClient() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [selectedTopics, setSelectedTopics] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const toggleTopic = (topic: string) => {
    setSelectedTopics((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic],
    );
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // Fallback: ignore if clipboard API unavailable
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const topicLine =
      selectedTopics.length > 0 ? selectedTopics.join(", ") : "General inquiry";
    const subject = encodeURIComponent(
      name.trim()
        ? `${topicLine} - ${name.trim()}`
        : `${topicLine} via Portfolio`,
    );
    const bodyLines = [
      name.trim() ? `Name: ${name.trim()}` : null,
      email.trim() ? `Email: ${email.trim()}` : null,
      selectedTopics.length > 0 ? `Topic: ${topicLine}` : null,
      "",
      message.trim() || "Hi Jeremiah, I'd like to talk about an idea.",
    ].filter((line): line is string => line !== null);

    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${encodeURIComponent(
      bodyLines.join("\n"),
    )}`;
  };

  return (
    <main className="relative w-full overflow-x-clip bg-white text-[#062035]">
      {/* 1 & 2. Soft sky-blue ocean wrapper for Hero + Form Section */}
      <div className="relative isolate w-full overflow-hidden bg-[#edf7fe]">
        {/* Hero */}
        <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-24">
          {/* Soft white radial arch glow behind heading */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-[68%] h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/75 sm:h-[440px] sm:w-[440px]"
          />

          {/* Centered Hero Copy */}
          <div className="relative z-10 mx-auto max-w-[680px] px-6 text-center">
            <h1 className="text-[2.65rem] sm:text-[3.65rem] font-extrabold leading-[1.04] tracking-[-0.04em] text-[#062035]">
              Have an idea?
              <br />
              Drop me a line.
            </h1>
            <p className="mx-auto mt-4 max-w-md text-[15px] sm:text-[16px] leading-[1.65] text-[#062035]/68">
              Tell me what you want to build. A few sentences is plenty to start
              with.
            </p>
          </div>

          {/* Back ocean horizon wave ribbon */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 88"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[60px] w-full sm:h-[76px]"
          >
            <path
              d="M0 36 C260 12, 540 54, 840 30 C1120 10, 1300 42, 1440 28 V88 H0 Z"
              fill="#b4e0f8"
            />
          </svg>

          {/* Left floating message bottle — gently bobs in the water */}
          <motion.div
            animate={{ y: [0, -7, 0], rotate: [-2.5, 3, -2.5] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute bottom-[-16px] left-[2%] z-10 hidden origin-bottom will-change-transform sm:block lg:left-[5%]"
          >
            <MessageBottleIcon className="h-auto w-[96px] md:w-[116px]" />
          </motion.div>

          {/* Right paper boat with crab — gently bobs out of phase */}
          <motion.div
            animate={{ y: [0, -6, 0], rotate: [2, -2.5, 2] }}
            transition={{ duration: 5.4, repeat: Infinity, ease: "easeInOut" }}
            className="pointer-events-none absolute bottom-[-12px] right-[2%] z-10 hidden origin-bottom will-change-transform sm:block lg:right-[5%]"
          >
            <PaperBoatCrab />
          </motion.div>

          {/* Front soft water lip overlapping the bottom of bottle & boat */}
          <svg
            aria-hidden="true"
            viewBox="0 0 1440 34"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 bottom-[-1px] z-20 h-[24px] w-full sm:h-[28px]"
          >
            <path
              d="M0 10 C320 26, 680 4, 1040 20 C1240 28, 1360 14, 1440 16 V34 H0 Z"
              fill="#edf7fe"
            />
          </svg>
        </section>

        {/* Form + Direct Reach Grid */}
        <section className="relative z-30 pb-24 pt-6 sm:pb-28 sm:pt-10">
          <div className="mx-auto max-w-[1060px] px-6 sm:px-10">
            <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
              {/* Left White Form Card */}
              <form
                onSubmit={handleSubmit}
                className="relative rounded-[2rem] bg-white p-7 sm:p-10 shadow-[0_24px_60px_rgba(6,32,53,0.06)] lg:col-span-7"
              >
                <ContactTurtleMascot />
                <h2 className="text-[1.6rem] sm:text-[1.85rem] font-extrabold tracking-[-0.03em] text-[#062035]">
                  What&apos;s on your mind?
                </h2>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[12.5px] font-bold text-[#062035]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="mt-1.5 w-full rounded-xl border border-[#c7d6e2] bg-white px-4 py-2.5 text-[14px] text-[#062035] placeholder:text-[#062035]/40 focus:border-[#0e476e] focus:outline-none focus:ring-2 focus:ring-[#89c2e6]/45"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[12.5px] font-bold text-[#062035]"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-xl border border-[#c7d6e2] bg-white px-4 py-2.5 text-[14px] text-[#062035] placeholder:text-[#062035]/40 focus:border-[#0e476e] focus:outline-none focus:ring-2 focus:ring-[#89c2e6]/45"
                    />
                  </div>
                </div>

                {/* Topic Selector Chips */}
                <div className="mt-6">
                  <p className="text-[12.5px] font-bold text-[#062035]">
                    What are you building?{" "}
                    <span className="font-normal text-[#062035]/55">
                      Pick any that fit.
                    </span>
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {TOPICS.map((topic) => {
                      const active = selectedTopics.includes(topic);
                      return (
                        <button
                          key={topic}
                          type="button"
                          onClick={() => toggleTopic(topic)}
                          className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-[12.5px] font-bold transition-colors ${
                            active
                              ? "border-[#062035] bg-[#062035] text-white"
                              : "border-[#b8cbd9] bg-white text-[#062035]/85 hover:border-[#0e476e] hover:text-[#062035]"
                          }`}
                        >
                          {topic}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Message */}
                <div className="mt-6">
                  <label
                    htmlFor="contact-message"
                    className="block text-[12.5px] font-bold text-[#062035]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="What should it do, and who will use it?"
                    className="mt-1.5 w-full resize-y rounded-xl border border-[#c7d6e2] bg-white px-4 py-3 text-[14px] text-[#062035] placeholder:text-[#062035]/40 focus:border-[#0e476e] focus:outline-none focus:ring-2 focus:ring-[#89c2e6]/45"
                  />
                </div>

                {/* Submit Row */}
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    className="group inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#062035] px-6 py-3 text-[13.5px] font-bold text-white shadow-[0_12px_26px_rgba(6,32,53,0.18)] transition-colors hover:bg-[#0e476e]"
                  >
                    <span>Send message</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </button>
                  <span className="text-[12.5px] text-[#062035]/55">
                    Opens in your email app, ready to send.
                  </span>
                </div>
              </form>

              {/* Right Direct Contact Info */}
              <div className="lg:col-span-5 lg:pt-4">
                <h2 className="text-[1.45rem] sm:text-[1.6rem] font-extrabold tracking-[-0.025em] text-[#062035]">
                  Or reach me directly
                </h2>

                <div className="mt-6 divide-y divide-[#d3e4f0]">
                  {/* Email with Copy */}
                  <div className="flex items-center justify-between gap-4 py-4">
                    <div className="min-w-0">
                      <p className="text-[12px] font-semibold text-[#062035]/55">
                        Email
                      </p>
                      <a
                        href={`mailto:${EMAIL}`}
                        className="mt-0.5 block truncate text-[14.5px] font-extrabold text-[#062035] hover:text-[#0e476e]"
                      >
                        {EMAIL}
                      </a>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy email address"
                      className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-lg text-[#0e476e] transition-colors hover:bg-[#dceefa]"
                    >
                      {copied ? (
                        <Check className="h-4 w-4 text-[#166534]" />
                      ) : (
                        <Copy className="h-4 w-4" />
                      )}
                    </button>
                  </div>

                  {/* LinkedIn */}
                  <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between gap-4 py-4"
                  >
                    <div>
                      <p className="text-[12px] font-semibold text-[#062035]/55">
                        LinkedIn
                      </p>
                      <p className="mt-0.5 text-[14.5px] font-extrabold text-[#062035] transition-colors group-hover:text-[#0e476e]">
                        linkedin.com/in/jeremiah-madronio
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#0e476e] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>

                  {/* GitHub */}
                  <a
                    href={GITHUB_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between gap-4 py-4"
                  >
                    <div>
                      <p className="text-[12px] font-semibold text-[#062035]/55">
                        GitHub
                      </p>
                      <p className="mt-0.5 text-[14.5px] font-extrabold text-[#062035] transition-colors group-hover:text-[#0e476e]">
                        github.com/jeremiahmadronio
                      </p>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-[#0e476e] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>

                  {/* Based in */}
                  <div className="py-4">
                    <p className="text-[12px] font-semibold text-[#062035]/55">
                      Based in
                    </p>
                    <p className="mt-0.5 text-[14.5px] font-extrabold text-[#062035]">
                      Quezon City, PH (UTC+8)
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </section>

        {/* Subtle bottom-right kelp, coral, tiny shell, fish & bubbles — planted directly behind white wave */}
        <svg
          viewBox="0 0 260 150"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[6px] right-[3%] z-0 hidden h-[142px] w-[240px] md:block"
        >
          {/* Tiny drifting bubbles */}
          <motion.circle
            cx="158"
            cy="78"
            r="3"
            fill="#ffffff"
            fillOpacity="0.65"
            stroke="#6eb6e1"
            strokeWidth="0.9"
            animate={{ y: [0, -48], opacity: [0, 0.85, 0] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: "easeOut" }}
          />
          <motion.circle
            cx="188"
            cy="88"
            r="2.2"
            fill="#ffffff"
            fillOpacity="0.6"
            stroke="#6eb6e1"
            strokeWidth="0.8"
            animate={{ y: [0, -56], opacity: [0, 0.8, 0] }}
            transition={{ duration: 5.6, delay: 1.4, repeat: Infinity, ease: "easeOut" }}
          />
          <motion.circle
            cx="212"
            cy="74"
            r="2.6"
            fill="#ffffff"
            fillOpacity="0.6"
            stroke="#6eb6e1"
            strokeWidth="0.8"
            animate={{ y: [0, -44], opacity: [0, 0.78, 0] }}
            transition={{ duration: 5.1, delay: 2.5, repeat: Infinity, ease: "easeOut" }}
          />

          {/* Tiny slow-swimming fish */}
          <motion.g
            transform="translate(86, 30)"
            animate={{ x: [0, -14, 0], y: [0, -3, 0] }}
            transition={{ duration: 6.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <path d="M8 10 C16 3, 29 5, 34 10 C29 15, 16 17, 8 10 Z" fill="#6eb6e1" />
            <path d="M32 10 L40 4 L39 16 Z" fill="#6eb6e1" />
            <circle cx="15" cy="9" r="1.4" fill="#062035" />
          </motion.g>

          {/* Small shell deeply planted into seafloor */}
          <path d="M10 150 C10 120, 19 114, 24 114 C29 114, 38 120, 38 150 Z" fill="#3a86b8" />
          <line x1="20" y1="118" x2="18" y2="150" stroke="#062035" strokeWidth="1.2" opacity="0.45" />
          <line x1="24" y1="115" x2="24" y2="150" stroke="#062035" strokeWidth="1.2" opacity="0.45" />
          <line x1="28" y1="118" x2="30" y2="150" stroke="#062035" strokeWidth="1.2" opacity="0.45" />

          {/* Small coral deeply planted into seafloor */}
          <path
            d="M62 150 V106 M62 122 L51 108 M62 117 L73 104 M57 114 L51 100"
            stroke="#0f4e7c"
            strokeWidth="4.2"
            strokeLinecap="round"
          />

          {/* Slow gently swaying kelp stalks planted below the wave line */}
          <motion.path
            d="M148 150 C144 114, 152 84, 146 58 C144 52, 152 50, 154 58 C160 84, 156 114, 162 150 Z"
            fill="#89c2e6"
            style={{ transformOrigin: "154px 150px" }}
            animate={{ rotate: [-2.8, 2.8, -2.8] }}
            transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.path
            d="M172 150 C168 106, 178 68, 172 38 C170 30, 180 30, 182 38 C188 68, 182 106, 186 150 Z"
            fill="#6fb3de"
            style={{ transformOrigin: "178px 150px" }}
            animate={{ rotate: [2.4, -2.6, 2.4] }}
            transition={{ duration: 5.9, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.path
            d="M200 150 C198 114, 208 82, 204 52 C202 46, 210 44, 212 52 C216 82, 212 114, 214 150 Z"
            fill="#9cd0ee"
            style={{ transformOrigin: "208px 150px" }}
            animate={{ rotate: [-2.2, 3, -2.2] }}
            transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut" }}
          />
        </svg>

        {/* Smooth white wave transition into next section */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 36"
          preserveAspectRatio="none"
          className="pointer-events-none relative z-10 block h-[28px] w-full bg-transparent"
        >
          <path
            d="M0 18 C360 34, 1080 0, 1440 20 V36 H0 Z"
            fill="#ffffff"
          />
        </svg>
      </div>

      {/* 3. What happens next. */}
      <section className="w-full bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1060px] px-6 sm:px-10">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="text-[1.95rem] sm:text-[2.25rem] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#062035]"
          >
            What happens next.
          </motion.h2>

          <div className="relative mt-10">
            {/* Dotted wave line draws left-to-right once on first scroll */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1000 40"
              fill="none"
              className="pointer-events-none absolute inset-x-0 top-6 hidden h-10 w-full md:block"
            >
              <motion.path
                d="M70 22 C190 6, 290 36, 410 20 C530 4, 650 36, 770 20 C860 8, 930 18, 980 18"
                stroke="#9cc7e3"
                strokeWidth="2"
                strokeDasharray="2 7"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                whileInView={{ pathLength: 1, opacity: 1 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>

            <div className="relative z-10 grid grid-cols-1 gap-10 md:grid-cols-3">
              {/* Step 1 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.48, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex h-16 items-center">
                  <MessageBottleIcon className="h-16 w-auto" />
                </div>
                <h3 className="mt-4 text-[15.5px] font-extrabold text-[#062035]">
                  You send your idea
                </h3>
                <p className="mt-1.5 max-w-[270px] text-[13.5px] leading-[1.6] text-[#062035]/65">
                  Rough is fine. What it should do and who will use it is
                  enough.
                </p>
              </motion.div>

              {/* Step 2 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.48, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex h-16 items-center">
                  <CuteCrab className="h-14 w-auto" />
                </div>
                <h3 className="mt-4 text-[15.5px] font-extrabold text-[#062035]">
                  I ask questions
                </h3>
                <p className="mt-1.5 max-w-[270px] text-[13.5px] leading-[1.6] text-[#062035]/65">
                  I read it, then write back to understand the problem behind
                  it.
                </p>
              </motion.div>

              {/* Step 3 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.48, delay: 0.46, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex h-16 items-center">
                  <FoldedMapIcon className="h-13 w-auto" />
                </div>
                <h3 className="mt-4 text-[15.5px] font-extrabold text-[#062035]">
                  We map it out
                </h3>
                <p className="mt-1.5 max-w-[270px] text-[13.5px] leading-[1.6] text-[#062035]/65">
                  We agree on what to build first and what can wait, before any
                  code.
                </p>
              </motion.div>
            </div>
          </div>

          {/* 4. Dark Navy Bottom CTA Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.52, ease: [0.22, 1, 0.36, 1] }}
            className="mt-14 grid grid-cols-1 items-center gap-8 rounded-[2rem] bg-[#062035] p-8 sm:p-11 text-white lg:grid-cols-12 shadow-[0_24px_56px_rgba(6,32,53,0.16)]"
          >
            <div className="lg:col-span-6">
              <h2 className="text-[1.95rem] sm:text-[2.35rem] font-extrabold leading-[1.1] tracking-[-0.03em] text-white">
                Not sure yet? See my
                <br />
                work first.
              </h2>
              <p className="mt-4 max-w-md text-[14.5px] leading-[1.65] text-white/75">
                Look through the systems I&apos;ve built, then come back when
                you have something in mind.
              </p>
              <Link
                href="/projects"
                className="group mt-7 inline-flex items-center gap-2 rounded-full bg-[#89c2e6] px-6 py-3 text-[13.5px] font-extrabold text-[#062035] transition-colors hover:bg-[#74b6df]"
              >
                <span>View projects</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-[1.5rem] bg-[#b5e1f8] p-5 sm:p-6">
                <div className="relative aspect-[16/9] w-full">
                  <Image
                    src="/projects/jonbrix-mockup.png"
                    alt="Jonbrix Inventory and POS System"
                    fill
                    sizes="(max-width: 1024px) 90vw, 440px"
                    className="object-contain"
                  />
                </div>
                <p className="mt-3 text-[13.5px] font-extrabold text-[#062035]">
                  Jonbrix Inventory &amp; POS System
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
