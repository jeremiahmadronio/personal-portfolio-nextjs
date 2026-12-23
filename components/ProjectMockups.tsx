"use client";

import Image from "next/image";

export type ProjectId = "jonbrix" | "escholar" | "barangay";

export function ProjectMockup({ id }: { id: ProjectId }) {
  if (id === "jonbrix") {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#f4f9fe] via-[#e4f2fc] to-[#d0e9fa]">
        <div className="relative h-full w-full">
          <Image
            src="/projects/jonbrix-mockup.png"
            alt="Jonbrix Inventory Management & POS System with Demand Forecasting"
            fill
            sizes="(max-width: 768px) 92vw, 615px"
            className="object-contain scale-[1.09]"
            priority
          />
        </div>
      </div>
    );
  }

  if (id === "escholar") {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#f2f7fe] via-[#e4effc] to-[#d2e5fa]">
        <div className="relative h-full w-full">
          <Image
            src="/projects/escholar-mockup.png"
            alt="eScholar Scholarship Management System — eGov Hackathon 2026 MVP"
            fill
            sizes="(max-width: 768px) 92vw, 615px"
            className="object-contain scale-[1.09]"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#f2f8fd] via-[#e4f1fc] to-[#d0e6fa]">
      <div className="relative h-full w-full">
        <Image
          src="/projects/serbisyoko-v2.png"
          alt="SerbisyoKo — Barangay Ugong Management System (ISO/IEC 27001 Aligned)"
          fill
          sizes="(max-width: 768px) 92vw, 615px"
          className="object-contain scale-[1.02]"
        />
      </div>
    </div>
  );
}