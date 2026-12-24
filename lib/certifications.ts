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
  imageFit?: "cover" | "contain";
  secondaryImage?: string;
  eventPhotos?: { src: string; alt: string }[];
  verifyUrl?: string;
  verifyLabel?: string;
  verifyNote?: string;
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
      "Enrolled in the cybersecurity subject covering core security fundamentals.",
      "Studied all 12 modules, from basic cyber attacks and threats to web application security and penetration testing.",
      "Took and passed the official EC-Council Ethical Hacking Essentials (E|HE) examination.",
    ],
    image: "/asset/cert-eccouncil-ehe.png",
    verifyUrl: "https://aspen.eccouncil.org/Verify",
    verifyLabel: "Verify on EC-Council",
    verifyNote:
      "Enter Name (Jeremiah Madronio) and Credential ID (ECC5806342917).",
  },
  {
    slug: "egovph-hackathon-2026",
    title: "eGovPH Hackathon 2026",
    issuer: "DICT Philippines",
    status: "Finalist",
    year: "Sep 2026",
    focus:
      "Top 30 Finalist Team among 106 teams (from over 1,500 individual registrants) with Team Fakebitz, recognized for citizen-centered digital government solutions.",
    earnedFrom: "DICT Philippines eGovPH Hackathon 2026",
    issuedDate: "September 21, 2026",
    statValue: "Top 30",
    statLabel:
      "Finalist team among 106 teams (1,500+ registrants), DICT Philippines",
    highlights: [
      "Built and pitched the eScholar digital solution with Team Fakebitz.",
      "Selected among the Top 30 Finalist Teams out of 106 competing teams (from over 1,500 individual registrants).",
      "Focused on accessible, efficient, and citizen-centered government services.",
    ],
    image: "/asset/cert-egovph-hackathon-clean.png",
    secondaryImage: "/asset/cert-egovph-hackathon-2-clean.png",
    eventPhotos: [
      {
        src: "/gallery/gallery-02.jpg",
        alt: "Team Fakebitz at the eGovPH Hackathon 2026 backdrop",
      },
      {
        src: "/gallery/gallery-03.jpg",
        alt: "Team Fakebitz receiving the Top 30 Finalist award grant",
      },
    ],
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
      "Enrolled in AWS Academy through STI College Novaliches with a provided student account.",
      "Completed 20 hours of guided modules and hands-on lab tasks covering compute, storage, networking, and security basics.",
      "Earned the AWS Academy Graduate training badge, verifiable via Credly.",
    ],
    image: "/asset/cert-aws-cloud-clean.png",
    verifyUrl: "https://www.credly.com/go/XR9h3N46",
    verifyLabel: "Verify on Credly",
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
  {
    slug: "sap-s4hana",
    title: "SAP S/4HANA (Global Bike)",
    issuer: "SAP University Alliances",
    status: "Earned",
    year: "Jun 2025",
    issuedDate: "January 20 to June 7, 2025",
    focus:
      "Participated in hands-on SD, MM, PP, FI, and CO modules of SAP S/4HANA using Global Bike.",
    earnedFrom: "STI College, Philippines",
    statValue: "S/4HANA",
    statLabel: "Hands-on ERP training across 5 core SAP modules",
    highlights: [
      "Enrolled in the SAP S/4HANA course conducted by STI College, Philippines.",
      "Completed hands-on modules in SD, MM, PP, FI, and CO using Global Bike.",
      "Earned the SAP University Alliances Certificate of Participation (Jan 20 to Jun 7, 2025).",
    ],
    image: "/asset/cert-sap-s4hana.png",
    imageFit: "contain",
  },
];

export function getCertificationBySlug(
  slug: string,
): CertificationRecord | undefined {
  return CERTIFICATIONS.find((cert) => cert.slug === slug);
}
