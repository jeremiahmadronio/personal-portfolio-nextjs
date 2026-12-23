import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function ProjectsPage() {
  return (
    <main className="min-h-[70vh] w-full bg-[#062035] pt-36 pb-24 text-white">
      <div className="mx-auto max-w-[1100px] px-6 sm:px-10">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#89c2e6]">
          Projects
        </p>
        <h1 className="mt-4 text-4xl sm:text-5xl font-extrabold tracking-[-0.03em]">
          Selected Engineering Work
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/70">
          Dedicated full-details Projects showcase page — ready to be designed
          and customized.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Home</span>
        </Link>
      </div>
    </main>
  );
}
