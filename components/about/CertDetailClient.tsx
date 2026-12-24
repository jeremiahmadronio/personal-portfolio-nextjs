"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check, ExternalLink } from "lucide-react";
import DetailHeroLayout, {
  type DetailGlanceRow,
} from "@/components/ui/DetailHeroLayout";
import { type CertificationRecord } from "@/lib/certifications";

export default function CertDetailClient({
  cert,
  nextCert,
}: {
  cert: CertificationRecord;
  nextCert: CertificationRecord;
}) {
  const glanceRows: DetailGlanceRow[] = [
    { label: "Status", value: cert.status },
    { label: "Issued", value: cert.issuedDate },
    { label: "Issuer", value: cert.issuer },
    ...(cert.validUntil
      ? [{ label: "Valid until", value: cert.validUntil }]
      : []),
    ...(cert.credentialId
      ? [{ label: "Credential ID", value: cert.credentialId }]
      : [{ label: "Earned via", value: cert.earnedFrom }]),
  ];

  return (
    <main className="relative w-full overflow-x-clip bg-white text-[#062035]">
      <DetailHeroLayout
        backHref="/about#certifications"
        backLabel="Back to About"
        eyebrow="Certification"
        title={cert.title}
        description={cert.focus}
        statValue={cert.statValue}
        statLabel={cert.statLabel}
        glanceRows={glanceRows}
        glanceFooter={
          cert.verifyUrl ? (
            <a
              href={cert.verifyUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#062035] px-5 py-2.5 text-[13px] font-bold text-white transition-colors hover:bg-[#0e476e]"
            >
              <span>Verify on Credly</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          ) : undefined
        }
      />

      {/* Full-size Certificate Showcase */}
      <section className="mx-auto max-w-[1160px] px-6 sm:px-10 py-4 sm:py-6">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[2rem] border border-[#dce6f0] bg-[#f4f8fb] p-4 sm:p-10 shadow-[0_24px_60px_rgba(6,32,53,0.1)]">
          <div className="relative h-full w-full overflow-hidden rounded-2xl bg-white shadow-[0_10px_30px_rgba(6,32,53,0.08)]">
            <Image
              src={cert.image}
              alt={`${cert.title} certificate`}
              fill
              priority
              sizes="(max-width: 1200px) 95vw, 1080px"
              className="object-contain p-2 sm:p-3"
            />
          </div>
        </div>
      </section>

      {/* Highlights & Next Certification */}
      <section className="mx-auto max-w-[1160px] px-6 sm:px-10 pt-10 pb-20 sm:pt-14 sm:pb-24">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-[#0e6ca8]">
              Where I got it
            </p>
            <h2 className="mt-2 text-[1.6rem] sm:text-[1.95rem] font-extrabold tracking-[-0.025em] text-[#062035]">
              {cert.earnedFrom}
            </h2>
            <ul className="mt-5 space-y-3">
              {cert.highlights.map((item) => (
                <li key={item} className="flex items-start gap-3">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#e5ebf1] text-[#0e476e]">
                    <Check className="h-3 w-3 stroke-[3]" />
                  </span>
                  <span className="text-[15px] leading-[1.6] text-[#062035]/78">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5 lg:flex lg:items-end lg:justify-end">
            <Link
              href={`/about/certifications/${nextCert.slug}`}
              className="group flex w-full flex-col rounded-3xl border border-[#dce6f0] bg-[#f6fafd] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#89c2e6] hover:bg-white lg:max-w-[360px]"
            >
              <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#0e6ca8]">
                Next certificate
              </span>
              <span className="mt-2 text-[1.18rem] font-extrabold leading-[1.25] text-[#062035]">
                {nextCert.title}
              </span>
              <span className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-bold text-[#0e476e]">
                <span>View details</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
              </span>
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
