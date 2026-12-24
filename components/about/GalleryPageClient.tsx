"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, X } from "lucide-react";
import { GALLERY_ITEMS, type GalleryItem } from "@/lib/gallery";

export default function GalleryPageClient() {
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryItem | null>(null);

  return (
    <main className="relative min-h-screen w-full overflow-x-clip bg-white text-[#062035]">
      {/* Subtle blueprint square grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(14,71,110,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(14,71,110,0.04) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
          maskImage:
            "linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)",
          WebkitMaskImage:
            "linear-gradient(to bottom, transparent 0%, black 12%, black 88%, transparent 100%)",
        }}
      />

      <section className="relative z-10 mx-auto max-w-[1160px] px-6 sm:px-10 pt-28 pb-24 sm:pt-36 sm:pb-28">
        <Link
          href="/about#gallery"
          className="inline-flex items-center gap-2 rounded-full border border-[#d6e2ed] bg-white px-4 py-1.5 text-[13px] font-bold text-[#062035] shadow-[0_4px_12px_rgba(6,32,53,0.04)] transition-colors hover:bg-[#f4f8fc]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to About</span>
        </Link>

        <h1 className="mt-7 text-[2.4rem] sm:text-[3.2rem] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#062035]">
          Tech Gallery.
        </h1>

        {/* Clean pure photo grid */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {GALLERY_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelectedPhoto(item)}
              aria-label={`View ${item.title}`}
              className="group relative aspect-[4/3] w-full cursor-zoom-in overflow-hidden rounded-[1.5rem] bg-[#e5ebf1] shadow-[0_10px_28px_rgba(6,32,53,0.08)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(6,32,53,0.16)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0e476e]"
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 360px"
                className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
              />
            </button>
          ))}
        </div>
      </section>

      {/* Clean Zoom Lightbox (always above navbar) */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-[200] flex items-center justify-center bg-[#062035]/85 p-4 sm:p-6 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label={selectedPhoto.title}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex w-full max-w-[820px] max-h-[90vh] flex-col overflow-hidden rounded-[1.5rem] bg-white shadow-[0_30px_70px_rgba(0,0,0,0.48)]"
            >
              <div className="flex items-center justify-between gap-4 border-b border-slate-200/80 px-5 py-3.5">
                <p className="truncate text-[14.5px] font-extrabold text-[#062035]">
                  {selectedPhoto.title}
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedPhoto(null)}
                  aria-label="Close photo preview"
                  className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#e5ebf1] text-[#062035] transition-colors hover:bg-[#062035] hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="relative aspect-[4/3] w-full max-h-[72vh] overflow-hidden bg-[#f4f8fb]">
                <Image
                  src={selectedPhoto.image}
                  alt={selectedPhoto.title}
                  fill
                  sizes="(max-width: 840px) 94vw, 800px"
                  className="object-contain p-2"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
