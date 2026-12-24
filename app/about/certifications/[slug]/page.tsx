import { notFound } from "next/navigation";
import CertDetailClient from "@/components/about/CertDetailClient";
import { CERTIFICATIONS, getCertificationBySlug } from "@/lib/certifications";

export function generateStaticParams() {
  return CERTIFICATIONS.map((cert) => ({ slug: cert.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cert = getCertificationBySlug(slug);
  if (!cert) return { title: "Certification | Jeremiah" };
  return {
    title: `${cert.title} | Jeremiah`,
    description: cert.focus,
  };
}

export default async function CertDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cert = getCertificationBySlug(slug);
  if (!cert) notFound();

  const currentIdx = CERTIFICATIONS.findIndex((c) => c.slug === slug);
  const nextCert = CERTIFICATIONS[(currentIdx + 1) % CERTIFICATIONS.length];

  return <CertDetailClient cert={cert} nextCert={nextCert} />;
}
