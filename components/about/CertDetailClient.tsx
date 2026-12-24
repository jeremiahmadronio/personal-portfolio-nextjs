/* eslint-disable @next/next/no-img-element */
"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, ExternalLink } from "lucide-react";
import DetailHeroLayout, {
  type DetailGlanceRow,
} from "@/components/ui/DetailHeroLayout";
import AboutCrabAccent from "@/components/about/AboutCrabAccent";
import { type CertificationRecord } from "@/lib/certifications";

export default function CertDetailClient({
  cert,
  nextCert,
}: {
  cert: CertificationRecord;
  nextCert: CertificationRecord;
}) {
  const [copiedId, setCopiedId] = useState(false);
  const [crabMsg, setCrabMsg] = useState<string | null>(null);
  const [crabKey, setCrabKey] = useState(0);

  const handleCopyId = async () => {
    if (!cert.credentialId) return;
    try {
      await navigator.clipboard.writeText(cert.credentialId);
      setCopiedId(true);
      setCrabMsg("Credential ID copied!");
      setCrabKey((k) => k + 1);
      setTimeout(() => setCopiedId(false), 1800);
    } catch {
      // Ignore clipboard fallback errors safely
    }
  };

  const glanceRows: DetailGlanceRow[] = [
    { label: "Issuer", value: cert.issuer },
    { label: "Issued", value: cert.issuedDate },
    ...(cert.validUntil
      ? [{ label: "Valid until", value: cert.validUntil }]
      : []),
    ...(cert.credentialId
      ? [
          {
            label: "Credential ID",
            value: (
              <button
                type="button"
                onClick={handleCopyId}
                title="Click to copy Credential ID"
                className="cursor-pointer rounded-md bg-white/12 px-2 py-0.5 font-extrabold text-white transition-colors hover:bg-white hover:text-[#062035]"
              >
                {copiedId ? "Copied!" : cert.credentialId}
              </button>
            ),
          },
        ]
      : []),
  ];

  return (
    <main className="relative w-full overflow-x-clip bg-white text-[#062035]">
      <DetailHeroLayout
        backHref="/about#certifications"
        backLabel="Back to Certifications"
        eyebrow="Certification"
        title={cert.title}
        description={cert.focus}
        glanceTitle="Credential details"
        glanceVariant="ocean"
        glanceRows={glanceRows}
        glanceBadge={
          <AboutCrabAccent
            message={crabMsg}
            reactionKey={crabKey}
            className="absolute -top-[52px] right-7 z-20 hidden sm:block lg:-top-[58px] lg:right-9"
          />
        }
        leftFooter={
          <div>
            <p className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#0e6ca8]">
              Where I got it
            </p>
            <p className="mt-1.5 text-[1.15rem] font-extrabold text-[#062035]">
              {cert.earnedFrom}
            </p>
            <ul className="mt-4 space-y-2.5">
              {cert.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#e5ebf1] text-[#0e476e]">
                    <Check className="h-3 w-3 stroke-[3]" />
                  </span>
                  <span className="text-[14.5px] leading-[1.55] text-[#062035]/78">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        }
        glanceFooter={
          cert.verifyUrl ? (
            <div className="space-y-2.5">
              <a
                href={cert.verifyUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-[13px] font-bold text-[#062035] transition-colors hover:bg-[#e5ebf1]"
              >
                <span>{cert.verifyLabel ?? "Verify credential"}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              {cert.verifyNote && cert.credentialId && (
                <div className="pt-1 text-center text-[12px] leading-[1.6] text-white/75">
                  <p>
                    <span className="text-white/58">Name:</span>{" "}
                    <span className="font-bold text-white">Jeremiah Madronio</span>
                  </p>
                  <p>
                    <span className="text-white/58">Credential ID:</span>{" "}
                    <span className="font-bold text-white">{cert.credentialId}</span>
                  </p>
                </div>
              )}
            </div>
          ) : undefined
        }
      />

      {/* Full-size Certificate Showcase (exact natural ratio, zero box, zero gap) */}
      <section
        className={`mx-auto px-6 sm:px-10 py-4 sm:py-6 ${
          cert.secondaryImage
            ? "max-w-[1160px]"
            : cert.imageFit === "contain"
              ? "max-w-[540px]"
              : "max-w-[840px]"
        }`}
      >
        {cert.secondaryImage ? (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 items-start">
            <img
              src={cert.image}
              alt={`${cert.title} certificate`}
              className="block h-auto w-full rounded-[1.25rem] shadow-[0_14px_36px_rgba(6,32,53,0.12)]"
            />
            <img
              src={cert.secondaryImage}
              alt={`${cert.title} certificate of appreciation`}
              className="block h-auto w-full rounded-[1.25rem] shadow-[0_14px_36px_rgba(6,32,53,0.12)]"
            />
          </div>
        ) : (
          <img
            src={cert.image}
            alt={`${cert.title} certificate`}
            className="block h-auto w-full rounded-[1.25rem] shadow-[0_16px_42px_rgba(6,32,53,0.12)]"
          />
        )}

        {cert.eventPhotos && cert.eventPhotos.length > 0 && (
          <div className="mt-8 sm:mt-10">
            <p className="mb-4 text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#0e6ca8]">
              Event Highlights
            </p>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6">
              {cert.eventPhotos.map((photo) => (
                <div
                  key={photo.src}
                  className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.25rem] shadow-[0_14px_36px_rgba(6,32,53,0.12)]"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="h-full w-full object-cover object-center"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* Clean Bottom Navigation (Back to About + Next Certificate) */}
      <section className="mx-auto max-w-[1160px] px-6 sm:px-10 pt-8 pb-20 sm:pt-12 sm:pb-24">
        <div className="flex flex-col gap-6 border-t border-[#e2ebf3] pt-8 sm:flex-row sm:items-center sm:justify-between">
          <Link
            href="/about#certifications"
            className="group inline-flex items-center gap-2 text-[14px] font-bold text-[#062035]/65 transition-colors hover:text-[#062035]"
          >
            <ArrowLeft className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-1" />
            <span>Back to Certifications</span>
          </Link>

          <Link
            href={`/about/certifications/${nextCert.slug}`}
            className="group flex flex-col items-start sm:items-end text-left sm:text-right"
          >
            <span className="text-[11px] font-extrabold uppercase tracking-[0.18em] text-[#0e6ca8]">
              Next certificate
            </span>
            <span className="mt-1 inline-flex items-center gap-2 text-[1.25rem] sm:text-[1.4rem] font-extrabold tracking-[-0.025em] text-[#062035] transition-colors group-hover:text-[#0e476e]">
              <span>{nextCert.title}</span>
              <ArrowRight className="h-4.5 w-4.5 transition-transform duration-200 group-hover:translate-x-1" />
            </span>
          </Link>
        </div>
      </section>
    </main>
  );
}
