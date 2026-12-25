export type ProjectStatus = "Shipped" | "Proposal";

export type ProjectType =
  | "Management System"
  | "Static Design"
  | "Web Scraping + AI Automation"
  | "Built for myself";

export const PROJECT_TYPES: ProjectType[] = [
  "Management System",
  "Static Design",
  "Web Scraping + AI Automation",
  "Built for myself",
];

export interface ProjectRole {
  role: string;
  desc: string;
}

export interface ProjectCaseStudy {
  slug: string;
  name: string;
  title: string;
  tagline: string;
  status: ProjectStatus;
  projectType: ProjectType;
  year: string;
  timeline?: string;
  demoUrl?: string;
  videoUrl?: string;
  evaluationSummary?: string;
  category: string;
  mockup: string;
  screenshots?: { src: string; alt: string }[];
  cardBg: string;
  isDarkCard: boolean;
  statValue: string;
  statLabel: string;
  challenge: string;
  approach: string;
  roles?: ProjectRole[];
  features: string[];
  stack: { name: string; iconUrl: string }[];
}

const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";

export const PROJECTS: ProjectCaseStudy[] = [
  {
    slug: "serbisyoko",
    name: "SerbisyoKo",
    title: "SerbisyoKo Barangay Ugong System",
    tagline:
      "Full-operation barangay management system across 6 departments with multi-tier RBAC aligned with ISO/IEC 27001.",
    status: "Shipped",
    projectType: "Management System",
    year: "2026",
    timeline: "May 2026 - Nov 2026",
    category: "Government Operations System",
    mockup: "/projects/serbisyoko-v2.png",
    cardBg: "linear-gradient(135deg, #0b3352 0%, #165e91 100%)",
    isDarkCard: true,
    statValue: "6",
    statLabel: "Barangay departments unified under one system",
    challenge:
      "Paper-based records spread across multiple barangay offices slowed down resident clearances, blotter tracking, and sensitive case handling while exposing records to weak access control.",
    approach:
      "Architected a unified N-tier Spring Boot and PostgreSQL system covering Lupon, Blotter, VAWC, BCPC, Clearance, and FTJS workflows. Implemented strict root admin, admin, and Kapitana access tiers guided by ISO/IEC 27001 security controls.",
    roles: [
      { role: "Resident", desc: "Opens the barangay page and registers for an account." },
      { role: "Barangay staff", desc: "Work with resident records within the access their role allows." },
      { role: "Administrator", desc: "Manages accounts and follows registrations on the dashboard." },
    ],
    features: [
      "Dedicated modules for Lupon, Blotter, VAWC, BCPC, Clearance, and FTJS",
      "Multi-tier RBAC for root admin, department admins, and Kapitana",
      "Security controls guided by ISO/IEC 27001 practices",
      "Centralized digital records with faster resident processing",
    ],
    stack: [
      { name: "Java", iconUrl: `${DEVICON}/java/java-original.svg` },
      { name: "Spring Boot", iconUrl: `${DEVICON}/spring/spring-original.svg` },
      { name: "PostgreSQL", iconUrl: `${DEVICON}/postgresql/postgresql-original.svg` },
      { name: "React", iconUrl: `${DEVICON}/react/react-original.svg` },
      { name: "TypeScript", iconUrl: `${DEVICON}/typescript/typescript-original.svg` },
    ],
  },
  {
    slug: "jonbrix",
    name: "Jonbrix",
    title: "Jonbrix Inventory & POS System",
    tagline:
      "Inventory management and point-of-sale system with demand forecasting, real-time stock tracking, and role-based access control.",
    status: "Shipped",
    projectType: "Management System",
    year: "2026",
    category: "Full-Stack Web System",
    mockup: "/projects/jonbrix-mockup.png",
    cardBg: "linear-gradient(135deg, #07223a 0%, #0f4870 100%)",
    isDarkCard: true,
    statValue: "POS+",
    statLabel: "Demand forecasting and live stock alerts",
    challenge:
      "Manual stock counting and disconnected checkout logs made it hard to spot low-inventory items before running out, leading to delayed restocks and inaccurate daily sales summaries.",
    approach:
      "Built a layered Java and Spring Boot backend secured with Spring Security, JWT, and RBAC, connected to PostgreSQL for consistent inventory transactions. Paired it with a responsive React and TypeScript interface featuring live sales dashboards and automated reorder forecasts.",
    roles: [
      { role: "Cashier", desc: "Processes counter sales, receipts, and daily transaction logs." },
      { role: "Inventory staff", desc: "Tracks stock levels, restocks items, and updates product records." },
      { role: "Owner / Admin", desc: "Monitors sales dashboards, forecasts demand, and manages staff roles." },
    ],
    features: [
      "Real-time stock tracking with automated low-stock alerts",
      "Integrated point-of-sale checkout and receipt records",
      "Demand forecasting based on historical sales trends",
      "Role-based access control for staff and administrators",
    ],
    stack: [
      { name: "Java", iconUrl: `${DEVICON}/java/java-original.svg` },
      { name: "Spring Boot", iconUrl: `${DEVICON}/spring/spring-original.svg` },
      { name: "PostgreSQL", iconUrl: `${DEVICON}/postgresql/postgresql-original.svg` },
      { name: "React", iconUrl: `${DEVICON}/react/react-original.svg` },
      { name: "TypeScript", iconUrl: `${DEVICON}/typescript/typescript-original.svg` },
    ],
  },
  {
    slug: "escholar",
    name: "eScholar",
    title: "eScholar Scholarship Platform",
    tagline:
      "Multi-role scholarship portal connecting admins, providers, and applicants. Proposed MVP built for the eGov Hackathon 2026.",
    status: "Proposal",
    projectType: "Management System",
    year: "2026",
    category: "Civic Tech MVP",
    mockup: "/projects/escholar-mockup.png",
    cardBg: "linear-gradient(135deg, #eaf4fb 0%, #c8e3f5 100%)",
    isDarkCard: false,
    statValue: "3",
    statLabel: "Dedicated portals for admins, providers, and scholars",
    challenge:
      "Students and scholarship providers rely on fragmented forms and manual verification, causing missed deadlines, duplicate submissions, and slow status updates.",
    approach:
      "Designed a unified MVP workflow with clear separation between applicants, scholarship providers, and system admins. Built REST APIs with Java, Spring Boot, Spring Security, and PostgreSQL, with a clean React and TypeScript portal tailored for fast review cycles.",
    roles: [
      { role: "Applicant", desc: "Submits scholarship applications and tracks approval status online." },
      { role: "Provider", desc: "Posts programs, reviews submitted documents, and shortlists scholars." },
      { role: "Administrator", desc: "Oversees verification, user accounts, and platform security." },
    ],
    features: [
      "Separate dashboards for applicants, providers, and admins",
      "Streamlined online application and document review flow",
      "Real-time application status tracking and notifications",
      "Structured RBAC access protecting personal student records",
    ],
    stack: [
      { name: "Java", iconUrl: `${DEVICON}/java/java-original.svg` },
      { name: "Spring Boot", iconUrl: `${DEVICON}/spring/spring-original.svg` },
      { name: "PostgreSQL", iconUrl: `${DEVICON}/postgresql/postgresql-original.svg` },
      { name: "React", iconUrl: `${DEVICON}/react/react-original.svg` },
      { name: "TypeScript", iconUrl: `${DEVICON}/typescript/typescript-original.svg` },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
