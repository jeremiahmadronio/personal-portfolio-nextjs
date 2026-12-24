export interface CertificationRecord {
  slug: string;
  title: string;
  issuer: string;
  status: "Finalist" | "Earned" | "In Progress" | "Planned";
  year: string;
  issuedDate: string;
  validUntil?: string;
  focus: string;
  earnedFrom: string;
  credentialId?: string;
  statValue: string;
  statLabel: string;
  highlights: string[];
  image: string;
  verifyUrl?: string;
}

export const CERTIFICATIONS: CertificationRecord[] = [
  {
    slug: "ethical-hacking-essentials",
    title: "Ethical Hacking Essentials (E|HE)",
    issuer: "EC-Council",
    status: "Earned",
    year: "Dec 2026",
    issuedDate: "December 11, 2026",
    validUntil: "December 10, 2029",
    focus:
      "Foundational ethical hacking and penetration testing across network, web app, and social engineering scenarios.",
    earnedFrom: "EC-Council Examination",
    credentialId: "ECC5806342917",
    statValue: "E|HE",
    statLabel: "Verified ethical hacking & security fundamentals credential",
    highlights: [
      "Passed the EC-Council Ethical Hacking Essentials examination.",
      "Covered core network, web application, and social engineering attack concepts.",
      "Demonstrated foundational penetration testing and defensive security mindset.",
    ],
    image: "/asset/cert-eccouncil-ehe.png",
  },
  {
    slug: "egovph-hackathon-2026",
    title: "eGovPH Hackathon 2026",
    issuer: "DICT Philippines",
    status: "Finalist",
    year: "Sep 2026",
    focus:
      "Top 30 Finalist Team (Team Fakebitz) recognized for citizen-centered digital government solutions.",
    earnedFrom: "DICT Philippines eGovPH Hackathon 2026",
    issuedDate: "September 21, 2026",
    statValue: "Top 30",
    statLabel: "Finalist team recognized by DICT Philippines",
    highlights: [
      "Built and pitched the eScholar digital solution with Team Fakebitz.",
      "Selected among the Top 30 Finalist Teams nationwide.",
      "Focused on accessible, efficient, and citizen-centered government services.",
    ],
    image: "/asset/cert-egovph-hackathon-clean.png",
  },
  {
    slug: "aws-academy-cloud-foundations",
    title: "AWS Academy Cloud Foundations",
    issuer: "AWS Academy",
    status: "Earned",
    year: "Dec 2026",
    issuedDate: "December 7, 2026",
    focus:
      "20-hour training badge covering cloud fundamentals, architecture basics, and core AWS services.",
    earnedFrom: "AWS Academy Graduate Training",
    statValue: "20 hrs",
    statLabel: "Completed AWS cloud foundations training badge",
    highlights: [
      "Completed 20 hours of guided AWS cloud foundations coursework.",
      "Learned core compute, storage, networking, and security concepts.",
      "Verifiable digital badge issued via Credly.",
    ],
    image: "/asset/cert-aws-cloud.png",
    verifyUrl: "https://www.credly.com/go/XR9h3N46",
  },
  {
    slug: "java-fundamentals",
    title: "Java Fundamentals",
    issuer: "Oracle Academy",
    status: "Earned",
    year: "Jun 2024",
    issuedDate: "June 19, 2024",
    focus:
      "Course completion covering core Java language concepts and object-oriented programming.",
    earnedFrom: "Oracle Academy Coursework",
    statValue: "Java",
    statLabel: "Core language & object-oriented programming foundation",
    highlights: [
      "Completed all required Oracle Academy Java Fundamentals coursework.",
      "Built strong foundations in object-oriented design and problem solving.",
      "Directly supports backend engineering work with Java and Spring Boot.",
    ],
    image: "/asset/cert-oracle-java-clean.png",
  },
];

export function getCertificationBySlug(
  slug: string,
): CertificationRecord | undefined {
  return CERTIFICATIONS.find((cert) => cert.slug === slug);
}
