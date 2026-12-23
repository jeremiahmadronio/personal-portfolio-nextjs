"use client";

import { motion } from "framer-motion";

export type ServiceId = "websites" | "uiux" | "webapps" | "redesigns";

export function ServiceIllustration({ id }: { id: ServiceId }) {
  if (id === "websites") {
    return (
      <motion.div
        animate={{ y: [0, -7, 0], rotate: [-7, -5.5, -7] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        className="relative w-[220px] sm:w-[270px] select-none"
      >
        <div
          className="absolute -bottom-6 left-4 right-2 h-8 rounded-full bg-black/45 blur-xl"
          aria-hidden="true"
        />
        <div className="relative rounded-[22px] bg-gradient-to-br from-[#f7fafe] via-[#edf3f8] to-[#dbe5ef] p-3.5 shadow-[0_24px_45px_rgba(0,0,0,0.42),inset_0_2px_0_rgba(255,255,255,0.9),inset_0_-3px_0_rgba(6,32,53,0.12)]">
          {/* Browser dots + bar */}
          <div className="mb-3 flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#7db8e0] shadow-inner" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#7db8e0] shadow-inner" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#5a9bc8] shadow-inner" />
            <div className="ml-1 h-2.5 flex-1 rounded-full bg-white shadow-[inset_0_1px_2px_rgba(6,32,53,0.12)]" />
          </div>

          {/* Hero banner block */}
          <div className="mb-2.5 h-10 sm:h-11 rounded-[10px] bg-gradient-to-b from-[#1a4e76] to-[#113958] shadow-[inset_0_2px_4px_rgba(255,255,255,0.2),0_3px_6px_rgba(6,32,53,0.22)]" />

          {/* Split grid row */}
          <div className="mb-2.5 grid grid-cols-3 gap-2.5">
            <div className="col-span-2 flex flex-col gap-2">
              <div className="h-7 rounded-[9px] bg-gradient-to-b from-[#98cbf0] to-[#7fb9e0] shadow-[inset_0_1px_2px_rgba(255,255,255,0.45),0_2px_5px_rgba(6,32,53,0.15)]" />
              <div className="grid grid-cols-2 gap-2">
                <div className="h-5 rounded-[7px] bg-gradient-to-b from-[#1a4e76] to-[#113958] shadow-[0_2px_4px_rgba(6,32,53,0.2)]" />
                <div className="h-5 rounded-[7px] bg-gradient-to-b from-[#1a4e76] to-[#113958] shadow-[0_2px_4px_rgba(6,32,53,0.2)]" />
              </div>
            </div>
            <div className="h-full rounded-[9px] bg-gradient-to-b from-[#98cbf0] to-[#7fb9e0] shadow-[inset_0_1px_2px_rgba(255,255,255,0.45),0_2px_5px_rgba(6,32,53,0.15)]" />
          </div>

          {/* Content bars */}
          <div className="space-y-2">
            <div className="h-5 rounded-[8px] bg-gradient-to-b from-[#98cbf0] to-[#7eb9e0] shadow-[inset_0_1px_2px_rgba(255,255,255,0.45),0_2px_4px_rgba(6,32,53,0.12)]" />
            <div className="h-5 rounded-[8px] bg-gradient-to-b from-[#98cbf0] to-[#7eb9e0] shadow-[inset_0_1px_2px_rgba(255,255,255,0.45),0_2px_4px_rgba(6,32,53,0.12)]" />
          </div>
        </div>
      </motion.div>
    );
  }

  if (id === "uiux") {
    return (
      <motion.div
        animate={{ y: [0, -7, 0], rotate: [5, 3.5, 5] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        className="relative w-[220px] sm:w-[270px] select-none"
      >
        <div
          className="absolute -bottom-6 left-4 right-2 h-8 rounded-full bg-[#062035]/25 blur-xl"
          aria-hidden="true"
        />
        <div className="relative rounded-[22px] bg-gradient-to-br from-[#ffffff] via-[#f1f6fb] to-[#e0eaf4] p-4 shadow-[0_22px_40px_rgba(6,32,53,0.22),inset_0_2px_0_rgba(255,255,255,0.95)]">
          {/* Palette row */}
          <div className="mb-3.5 flex items-center justify-between">
            <div className="flex gap-2">
              <span className="h-7 w-7 rounded-xl bg-[#062035] shadow-md" />
              <span className="h-7 w-7 rounded-xl bg-[#0e476e] shadow-md" />
              <span className="h-7 w-7 rounded-xl bg-[#89c2e6] shadow-md" />
            </div>
            <div className="h-4 w-12 rounded-full bg-[#d3e1ee]" />
          </div>
          {/* Component wireframe */}
          <div className="rounded-2xl border-2 border-dashed border-[#89c2e6] bg-[#f7fbff] p-3">
            <div className="mb-2.5 flex items-center gap-2.5">
              <span className="h-9 w-9 shrink-0 rounded-full bg-[#0e476e]" />
              <div className="flex-1 space-y-1.5">
                <div className="h-2.5 w-3/4 rounded-full bg-[#062035]" />
                <div className="h-2 w-1/2 rounded-full bg-[#9ab5cc]" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="h-8 rounded-xl bg-[#062035] shadow-sm" />
              <div className="h-8 rounded-xl bg-[#89c2e6] shadow-sm" />
            </div>
          </div>
          <div className="mt-3 flex gap-2">
            <div className="h-3 flex-1 rounded-full bg-[#cddce9]" />
            <div className="h-3 w-14 rounded-full bg-[#89c2e6]" />
          </div>
        </div>
      </motion.div>
    );
  }

  if (id === "webapps") {
    return (
      <motion.div
        animate={{ y: [0, -7, 0], rotate: [-6, -4.5, -6] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        className="relative w-[220px] sm:w-[270px] select-none"
      >
        <div
          className="absolute -bottom-6 left-4 right-2 h-8 rounded-full bg-black/35 blur-xl"
          aria-hidden="true"
        />
        <div className="relative flex gap-3 rounded-[22px] bg-gradient-to-br from-[#f8fbff] via-[#ecf2f8] to-[#d9e4ee] p-3.5 shadow-[0_24px_42px_rgba(0,0,0,0.34),inset_0_2px_0_rgba(255,255,255,0.9)]">
          {/* Sidebar */}
          <div className="flex w-11 shrink-0 flex-col items-center gap-2.5 rounded-2xl bg-[#062035] py-3 shadow-inner">
            <span className="h-5 w-5 rounded-lg bg-[#89c2e6]" />
            <span className="h-2.5 w-6 rounded-full bg-white/30" />
            <span className="h-2.5 w-6 rounded-full bg-white/30" />
            <span className="h-2.5 w-6 rounded-full bg-[#89c2e6]/70" />
            <span className="mt-auto h-5 w-5 rounded-full bg-white/25" />
          </div>
          {/* Dashboard main */}
          <div className="flex flex-1 flex-col gap-2.5">
            <div className="grid grid-cols-2 gap-2">
              <div className="rounded-xl bg-white p-2 shadow-sm">
                <div className="mb-1.5 h-2 w-8 rounded-full bg-[#b9cde0]" />
                <div className="h-4 w-12 rounded-md bg-[#062035]" />
              </div>
              <div className="rounded-xl bg-white p-2 shadow-sm">
                <div className="mb-1.5 h-2 w-8 rounded-full bg-[#b9cde0]" />
                <div className="h-4 w-12 rounded-md bg-[#89c2e6]" />
              </div>
            </div>
            {/* Chart card */}
            <div className="flex h-20 items-end justify-between gap-2 rounded-xl bg-white p-3 shadow-sm">
              {[42, 68, 50, 88, 62, 95].map((height, i) => (
                <div
                  key={i}
                  className={`flex-1 rounded-t-md ${
                    i === 3 || i === 5 ? "bg-[#0e476e]" : "bg-[#89c2e6]"
                  }`}
                  style={{ height: `${height}%` }}
                />
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      animate={{ y: [0, -7, 0], rotate: [6, 4.5, 6] }}
      transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
      className="relative w-[220px] sm:w-[270px] select-none"
    >
      <div
        className="absolute -bottom-6 left-4 right-2 h-8 rounded-full bg-[#062035]/20 blur-xl"
        aria-hidden="true"
      />
      {/* Back "old" card */}
      <div className="relative h-[168px]">
        <div className="absolute -left-2 top-3 h-[142px] w-[195px] -rotate-6 rounded-[20px] bg-[#c9d6e3] p-3.5 shadow-md">
          <div className="mb-2 h-3 w-1/2 rounded-full bg-[#9eb1c4]" />
          <div className="space-y-2">
            <div className="h-2.5 w-full rounded-full bg-[#b1c1d1]" />
            <div className="h-2.5 w-4/5 rounded-full bg-[#b1c1d1]" />
            <div className="h-12 w-full rounded-lg bg-[#b1c1d1]" />
          </div>
        </div>
        {/* Front "new" card */}
        <div className="relative ml-auto w-[205px] rounded-[22px] bg-[#062035] p-4 shadow-[0_20px_38px_rgba(6,32,53,0.28)]">
          <div className="mb-3 flex items-center justify-between">
            <span className="h-3 w-16 rounded-full bg-white" />
            <span className="h-5 w-12 rounded-full bg-[#89c2e6]" />
          </div>
          <div className="mb-2.5 h-12 rounded-xl bg-gradient-to-r from-[#0e476e] to-[#1d6699]" />
          <div className="grid grid-cols-2 gap-2">
            <div className="h-10 rounded-xl bg-[#89c2e6]" />
            <div className="h-10 rounded-xl bg-white/15" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
