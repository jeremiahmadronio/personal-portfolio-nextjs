"use client";

import { useState, type PointerEvent } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import {
  BLOG_CATEGORIES,
  BLOG_POSTS,
  type BlogCategory,
} from "@/lib/blog";
import BlogCoverArt from "@/components/blog/BlogCoverArt";

interface HangingTagProps {
  anchorX: number;
  anchorY: number;
  lineLength: number;
  restRotate: number;
  variant: "light" | "sky" | "navy";
  title: string;
  body: string;
  onTug: (side: -1 | 0 | 1) => void;
  side: -1 | 0 | 1;
}

function HangingTag({
  anchorX,
  anchorY,
  lineLength,
  restRotate,
  variant,
  title,
  body,
  swayDuration,
  swayAmp,
  onTug,
  side,
}: HangingTagProps & { swayDuration: number; swayAmp: number }) {
  const rotateRaw = useMotionValue(restRotate);
  const yRaw = useMotionValue(0);

  const rotate = useSpring(rotateRaw, {
    stiffness: 200,
    damping: 12,
    mass: 0.7,
  });
  const y = useSpring(yRaw, {
    stiffness: 300,
    damping: 15,
    mass: 0.65,
  });

  const handlePointerMove = (e: PointerEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    rotateRaw.set(restRotate - relX * 14);
  };

  const handlePointerEnter = () => {
    yRaw.set(4);
  };

  const handlePointerLeave = () => {
    rotateRaw.set(restRotate);
    yRaw.set(0);
  };

  const handleClick = () => {
    yRaw.set(12);
    rotateRaw.set(restRotate + (side === 0 ? 6 : side * -6));
    onTug(side);
    window.setTimeout(() => {
      yRaw.set(0);
      rotateRaw.set(restRotate);
    }, 150);
  };

  const cardClasses =
    variant === "navy"
      ? "bg-[#062035] text-white shadow-[0_14px_28px_rgba(6,32,53,0.18)] ring-1 ring-white/[0.08]"
      : variant === "sky"
        ? "bg-[#89c2e6] text-[#062035] shadow-[0_14px_26px_rgba(6,32,53,0.12)] ring-1 ring-[#062035]/[0.06]"
        : "bg-white text-[#062035] shadow-[0_12px_26px_rgba(6,32,53,0.09)] ring-1 ring-[#062035]/[0.06]";

  const bodyColor =
    variant === "navy"
      ? "text-white/80"
      : variant === "sky"
        ? "text-[#062035]/80"
        : "text-[#062035]/72";

  const eyeletColor =
    variant === "navy"
      ? "bg-[#3894cc]"
      : variant === "sky"
        ? "bg-[#2174a8]"
        : "bg-[#3894cc]";

  return (
    <motion.div
      style={{
        left: anchorX,
        top: anchorY,
        transformOrigin: "0px 0px",
      }}
      animate={{ rotate: [-swayAmp, swayAmp, -swayAmp] }}
      transition={{
        duration: swayDuration,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      className="absolute z-20 will-change-transform"
    >
      <motion.div
        style={{
          rotate,
          y,
          transformOrigin: "0px 0px",
        }}
        className="relative"
      >
        {/* Taut fishing line locked dead-center from rod tip (0,0) to eyelet (0,lineLength) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-0 top-0 w-[1.2px] -translate-x-1/2 bg-[#062035]/45"
          style={{ height: lineLength }}
        />

        {/* Interactive hanging note card */}
        <button
          type="button"
          onPointerEnter={handlePointerEnter}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          onClick={handleClick}
          aria-label={`${title}: ${body}`}
          className={`absolute left-0 w-[152px] -translate-x-1/2 cursor-grab px-4 pb-4 pt-7 text-left transition-shadow active:cursor-grabbing focus:outline-none ${cardClasses}`}
          style={{
            top: lineLength - 14,
            clipPath:
              "polygon(16px 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 0 100%, 0 16px)",
          }}
        >
          {/* Simple crisp eyelet button */}
          <span
            aria-hidden="true"
            className={`absolute left-1/2 top-[14px] flex h-[10px] w-[10px] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full ${eyeletColor}`}
          />

          <p className="text-[13px] font-extrabold tracking-[-0.01em]">{title}</p>
          <p className={`mt-1.5 text-[11.5px] leading-[1.48] ${bodyColor}`}>
            {body}
          </p>
        </button>
      </motion.div>
    </motion.div>
  );
}

export default function BlogClient() {
  const [activeCategory, setActiveCategory] = useState<"All" | BlogCategory>(
    "All",
  );

  const handleTagTug = () => {
    // Boat stays calm while notes swing playfully
  };

  const featuredPost = BLOG_POSTS.find((p) => p.featured) ?? BLOG_POSTS[0];
  const filteredPosts =
    activeCategory === "All"
      ? BLOG_POSTS
      : BLOG_POSTS.filter((post) => post.category === activeCategory);

  const showFeatured = activeCategory === "All";
  const gridPosts = showFeatured
    ? filteredPosts.filter((p) => p.slug !== featuredPost.slug)
    : filteredPosts;

  return (
    <main className="relative w-full overflow-x-clip bg-white text-[#062035]">
      {/* 1. Light Ocean Sky Hero — Fishing boat + 3 hanging note tags */}
      <section className="relative isolate w-full overflow-hidden bg-white pt-28 pb-12 sm:pt-36 sm:pb-16">
        {/* Soft blueprint grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(14,71,110,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(14,71,110,0.045) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        {/* Pale sky-blue ocean wash band — top edge aligns cleanly at the boat waterline */}
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 420"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[76%] w-full"
        >
          <path
            d="M0 32 C280 56, 560 12, 860 36 C1140 58, 1300 26, 1440 34 V385 C1180 412, 880 370, 560 398 C300 420, 120 388, 0 402 Z"
            fill="#e4f2fb"
          />
          <path
            d="M0 245 C320 220, 620 278, 960 242 C1200 218, 1330 250, 1440 236 V385 C1180 412, 880 370, 560 398 C300 420, 120 388, 0 402 Z"
            fill="#eff8fe"
            fillOpacity="0.65"
          />
        </svg>

        <div className="relative z-10 mx-auto max-w-[1120px] px-6 sm:px-10">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            {/* Left Heading */}
            <div className="lg:col-span-6">
              <h1 className="text-[2.95rem] sm:text-[3.85rem] font-extrabold leading-[1.02] tracking-[-0.04em] text-[#062035]">
                Notes from
                <br />
                below
                <br />
                <span className="relative inline-block">
                  <span
                    aria-hidden="true"
                    className="absolute -inset-x-1 bottom-1 h-4 rounded-sm bg-[#89c2e6]/70 -z-10"
                  />
                  the surface.
                </span>
              </h1>
              <p className="mt-5 max-w-md text-[15.5px] sm:text-[16px] leading-[1.68] text-[#062035]/70">
                Short write-ups on Spring Boot, app security, and my projects,
                including the parts that are easy to miss.
              </p>

              <div className="mt-8">
                <Link
                  href={
                    process.env.NEXT_PUBLIC_SHOW_CONTACT?.toLowerCase() !== "false"
                      ? "/contact"
                      : "/projects"
                  }
                  className="group inline-flex items-center gap-2 rounded-full bg-[#062035] px-6 py-3 text-[13.5px] font-bold text-white shadow-[0_10px_24px_rgba(6,32,53,0.16)] transition-colors hover:bg-[#0e476e]"
                >
                  <span>
                    {process.env.NEXT_PUBLIC_SHOW_CONTACT?.toLowerCase() !== "false"
                      ? "Talk to me"
                      : "Explore projects"}
                  </span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </div>

            {/* Right: Clean Cartoon Fishing Boat + Gently Swaying Interactive Notes */}
            <div className="relative hidden w-full items-start justify-end sm:flex lg:col-span-6">
              <div className="relative -mt-10 h-[372px] w-[500px] shrink-0 origin-right sm:scale-[0.82] md:scale-[0.92] lg:-mt-14 lg:scale-100">
                {/* Layer 1: Simple, clean cartoon boat resting right IN the water surface */}
                <svg
                  viewBox="0 0 500 100"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-[100px] w-[500px]"
                >
                  {/* Left fishing rod */}
                  <path
                    d="M174 56 Q126 18, 80 34"
                    stroke="#062035"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />

                  {/* Right fishing rod */}
                  <path
                    d="M326 56 Q374 16, 420 32"
                    stroke="#062035"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />

                  {/* Simple mast + blue triangle flag */}
                  <line
                    x1="264"
                    y1="2"
                    x2="264"
                    y2="22"
                    stroke="#062035"
                    strokeWidth="3"
                    strokeLinecap="round"
                  />
                  <path d="M265 3 L293 10.5 L265 18 Z" fill="#3894cc" />

                  {/* Simple rounded cabin + overhanging roof */}
                  <rect x="206" y="28" width="84" height="30" rx="4" fill="#0e476e" />
                  <rect x="195" y="21" width="106" height="8.5" rx="4.25" fill="#062035" />
                  {/* 3 cute rounded sky-blue windows */}
                  <rect x="215" y="35" width="18" height="14" rx="3.5" fill="#bfe4f9" />
                  <rect x="239" y="35" width="18" height="14" rx="3.5" fill="#bfe4f9" />
                  <rect x="263" y="35" width="18" height="14" rx="3.5" fill="#bfe4f9" />

                  {/* Smooth flat cartoon hull */}
                  <path
                    d="M148 54 Q250 61, 358 50 L344 76 Q250 82, 160 76 Z"
                    fill="#062035"
                  />
                  {/* Single clean sky-blue hull stripe */}
                  <path
                    d="M156 67 Q250 74, 349 64"
                    stroke="#89c2e6"
                    strokeWidth="3.8"
                    strokeLinecap="round"
                  />
                </svg>

                {/* Waterline overlap lip so the bottom edge of the hull sits naturally IN the sea */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute left-[138px] top-[69px] z-[5] h-[16px] w-[228px] rounded-t-[50%] bg-[#e4f2fb]/95"
                />

                {/* Layer 2: Playful Pendulum Hanging Note Tags (gentle sway + hover/click physics) */}
                <HangingTag
                  anchorX={80}
                  anchorY={34}
                  lineLength={142}
                  restRotate={-2}
                  swayAmp={1.6}
                  swayDuration={4.8}
                  variant="light"
                  side={-1}
                  title="To write"
                  body="Why a sale and its stock count belong in one transaction."
                  onTug={handleTagTug}
                />
                <HangingTag
                  anchorX={250}
                  anchorY={78}
                  lineLength={174}
                  restRotate={1.2}
                  swayAmp={1.3}
                  swayDuration={5.6}
                  variant="sky"
                  side={0}
                  title="Ideas"
                  body="A short checklist for every new endpoint."
                  onTug={handleTagTug}
                />
                <HangingTag
                  anchorX={420}
                  anchorY={32}
                  lineLength={162}
                  restRotate={-1.2}
                  swayAmp={1.5}
                  swayDuration={5.1}
                  variant="navy"
                  side={1}
                  title="Read later"
                  body="The OWASP Top 10, one item at a time."
                  onTug={handleTagTug}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Pulled up so far. + Filter pills + Featured + 2-column grid */}
      <section className="relative w-full overflow-hidden bg-white py-16 sm:py-20">
        {/* Soft blueprint grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(14,71,110,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(14,71,110,0.035) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1060px] px-6 sm:px-10">
          {/* Header + Category filter pills */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-[1.9rem] sm:text-[2.2rem] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#062035]">
              Pulled up so far.
            </h2>

            <div className="flex flex-wrap items-center gap-2">
              {BLOG_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setActiveCategory(category)}
                    className={`cursor-pointer rounded-full px-4 py-1.5 text-[12.5px] font-bold transition-colors ${
                      isActive
                        ? "bg-[#062035] text-white"
                        : "bg-[#e5ebf1] text-[#062035]/75 hover:bg-[#d6e2ed] hover:text-[#062035]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Featured Spotlight Card */}
          {showFeatured && (
            <div className="mt-9 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <Link
                href={`/blog/${featuredPost.slug}`}
                className="group block aspect-[16/10] w-full transition-transform duration-300 hover:-translate-y-1 lg:col-span-7"
              >
                <BlogCoverArt
                  variant={featuredPost.coverVariant}
                  headline={featuredPost.coverHeadline}
                  large
                />
              </Link>

              <div className="lg:col-span-5">
                <p className="text-[12px] font-medium text-[#062035]/58">
                  <span className="font-extrabold text-[#0e476e]">
                    {featuredPost.category}
                  </span>{" "}
                  · {featuredPost.readTime}
                </p>
                <h3 className="mt-2.5 text-[1.75rem] sm:text-[2.05rem] font-extrabold leading-[1.14] tracking-[-0.03em] text-[#062035]">
                  {featuredPost.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-[1.65] text-[#062035]/68">
                  {featuredPost.excerpt}
                </p>
                <div className="mt-6">
                  <Link
                    href={`/blog/${featuredPost.slug}`}
                    className="group inline-flex items-center gap-2 rounded-full bg-[#062035] px-5 py-2.5 text-[13px] font-bold text-white transition-colors hover:bg-[#0e476e]"
                  >
                    <span>Read</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </div>
          )}

          {/* 2-Column Article Cards */}
          <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2">
            {gridPosts.map((post) => (
              <article key={post.slug} className="flex flex-col">
                <Link
                  href={`/blog/${post.slug}`}
                  className="group block aspect-[16/10] w-full transition-transform duration-300 hover:-translate-y-1"
                >
                  <BlogCoverArt
                    variant={post.coverVariant}
                    headline={post.coverHeadline}
                  />
                </Link>

                <p className="mt-4 text-[12px] font-medium text-[#062035]/58">
                  <span className="font-extrabold text-[#0e476e]">
                    {post.category}
                  </span>{" "}
                  · {post.readTime}
                </p>
                <h3 className="mt-2 text-[1.35rem] font-extrabold leading-[1.2] tracking-[-0.025em] text-[#062035]">
                  {post.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#062035]/68">
                  {post.excerpt}
                </p>
                <div className="mt-5">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="group inline-flex items-center gap-2 rounded-full bg-[#e5ebf1] px-5 py-2 text-[13px] font-bold text-[#062035] transition-colors hover:bg-[#062035] hover:text-white"
                  >
                    <span>Read</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
