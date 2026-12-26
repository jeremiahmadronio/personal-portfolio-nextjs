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

export interface ProjectSourceRepo {
  label: string;
  description: string;
  url: string;
}

export interface ProjectSourceAlgorithm {
  title: string;
  summary: string;
  formula?: string;
  details: string[];
}

export interface ProjectSourceInfo {
  repos: ProjectSourceRepo[];
  toolGroups: { group: string; items: string[] }[];
  security?: { title: string; detail: string }[];
  algorithms?: ProjectSourceAlgorithm[];
  structures?: { label: string; tree: string }[];
}

export interface ProjectArchitectureDiagram {
  title: string;
  subtitle: string;
  src: string;
  group: "System" | "Database";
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
  source?: ProjectSourceInfo;
  layerDiagram?: string;
  architectureDiagrams?: ProjectArchitectureDiagram[];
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
    demoUrl: "https://jonbrix-inventory-demo.vercel.app/",
    videoUrl: "https://www.youtube.com/embed/6AgtDHYDl4w",
    category: "Full-Stack Web System",
    mockup: "/projects/jonbrix-mockup.png",
    screenshots: [
      { src: "/projects/jonbrix-shots/shot-01.png", alt: "Dashboard (Light Mode)" },
      { src: "/projects/jonbrix-shots/shot-09.png", alt: "Dashboard (Dark Mode)" },
      { src: "/projects/jonbrix-shots/shot-05.png", alt: "POS Terminal" },
      { src: "/projects/jonbrix-shots/shot-06.png", alt: "Sales Forecasting (Prophet)" },
      { src: "/projects/jonbrix-shots/shot-02.png", alt: "Products & Categories" },
      { src: "/projects/jonbrix-shots/shot-03.png", alt: "Reports & Analytics" },
      { src: "/projects/jonbrix-shots/shot-04.png", alt: "Sales & Cashier Logs" },
      { src: "/projects/jonbrix-shots/shot-07.png", alt: "Services & Mechanics" },
      { src: "/projects/jonbrix-shots/shot-08.png", alt: "Account & Profile" },
    ],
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
      { name: "Python", iconUrl: `${DEVICON}/python/python-original.svg` },
      { name: "Tailwind CSS", iconUrl: `${DEVICON}/tailwindcss/tailwindcss-original.svg` },
    ],
    source: {
      repos: [
        {
          label: "Frontend Repository",
          description:
            "POS terminal, dashboards, inventory tables, forecasting charts, and light/dark mode.",
          url: "https://github.com/jeremiahmadronio/jonbrix-inventory-frontend",
        },
        {
          label: "Backend Repository",
          description:
            "REST API, business rules, database migrations, and forecasting service integration.",
          url: "https://github.com/jeremiahmadronio/jonbrix-inventory-backend",
        },
      ],
      security: [
        {
          title: "Authentication",
          detail: "BCrypt password hashing, stateless JWT sessions, and email OTP password reset.",
        },
        {
          title: "Encryption at rest",
          detail: "AES-GCM symmetric encryption (random 12-byte IV, 128-bit auth tag) on sensitive user, supplier, and order fields.",
        },
        {
          title: "Access control",
          detail: "Roles and module permissions returned on login, with root-admin checks on system settings.",
        },
        {
          title: "Input & query safety",
          detail: "@Valid request validation, JPA parameterized queries, and secrets loaded from environment variables.",
        },
        {
          title: "Audit trail & CORS",
          detail: "Explicit CORS_ALLOWED_ORIGINS allowlist plus audit logs, stock events, and price history.",
        },
      ],
      toolGroups: [
        {
          group: "Frontend",
          items: [
            "React 19",
            "TypeScript 7",
            "Vite 8",
            "Tailwind CSS 4",
            "Radix UI",
            "React Router 7",
            "Recharts & Framer Motion",
          ],
        },
        {
          group: "Backend",
          items: [
            "Java 21",
            "Spring Boot 4",
            "Spring Security",
            "Spring Data JPA",
            "JWT (jjwt)",
            "BCrypt",
            "AES-GCM Encryption",
          ],
        },
        {
          group: "Data & Forecasting",
          items: [
            "PostgreSQL",
            "Flyway (V1–V11)",
            "Python FastAPI",
            "Facebook Prophet",
            "pandas",
            "NumPy",
            "SciPy",
          ],
        },
        {
          group: "Testing, Docs & Tools",
          items: [
            "Docker (Forecasting)",
            "JUnit 5",
            "Mockito",
            "Swagger UI / OpenAPI",
            "Javadoc",
            "jsPDF / ExcelJS / SheetJS",
            "Oxlint",
          ],
        },
      ],
      algorithms: [
        {
          title: "Sales forecast (Prophet)",
          summary:
            "Projects 30 days of net revenue using Facebook Prophet with PH holidays and daily completed sales (voided and refunded orders excluded).",
          details: [
            "Needs at least 30 days of history and 10 sales days; otherwise falls back to a 7-day rolling average.",
            "Accuracy is checked with a 30-day holdout backtest once a shop hits 90+ days of data.",
          ],
        },
        {
          title: "Product demand",
          summary:
            "Shared across sales and stock views so a part's daily demand stays consistent everywhere.",
          formula: "Prophet eligible: 0.60 × Prophet + 0.40 × velocity",
          details: [
            "Combines recent 14/30/365-day sales speed with a 14-day momentum adjustment.",
            "Blends in per-product Prophet forecasts only for top sellers with enough history.",
          ],
        },
        {
          title: "Stock & restock risk",
          summary:
            "Projects 14-day demand plus a safety buffer, then subtracts incoming purchase orders to suggest what to reorder.",
          formula: "target = max(14d demand, daily × 14) + safety buffer",
          details: [
            "Flags urgency as High, Medium, or Low using physical stock on hand.",
            "Out-of-stock items are always bumped to High so urgent restocks stand out.",
          ],
        },
        {
          title: "Caching & refresh",
          summary:
            "Saves model results in PostgreSQL for 6 hours so dashboard charts load quickly without retraining on every click.",
          details: [
            "Warms up automatically in the background when the server starts.",
            "Supports manual retraining via POST /api/forecasting/retrain.",
          ],
        },
      ],
      structures: [
        {
          label: "Frontend (src/)",
          tree: `src/
├── assets/          # Logos, backgrounds, cover SVG
├── components/      # RevenueForecastChart, WelcomeBanner, ui/
├── config/          # API client, per-module services, nav config
├── context/         # AuthContext, ThemeContext
├── features/        # pos, inventory, orders, mechanics,
│                    # forecasting, sales, reports, archive,
│                    # users, audit-log, settings
├── hooks/           # useAuth, useMobile, usePermissions
├── layouts/         # MainLayout, collapsible Sidebar
├── routes/          # AppRoutes, ProtectedRoute
└── utils/           # Helpers, permissions, Excel templates`,
        },
        {
          label: "Backend & Forecasting",
          tree: `jonbrix-inventory/
├── java-api/src/main/java/com/jonbrix/inventory/
│   ├── auth/        # Login, users, roles, profile
│   ├── catalog/     # Products, categories, suppliers
│   ├── inventory/   # Stock adjustments & history
│   ├── purchasing/  # Purchase orders & receiving
│   ├── sales/       # Invoices, POS, cash drawer shifts
│   ├── mechanics/   # Mechanics, services, payouts
│   ├── returns/     # Customer & supplier returns
│   ├── dashboard/   # Dashboard KPI summaries
│   ├── analytics/   # Reports & model cache entities
│   ├── forecasting/ # Proxy to Python FastAPI service
│   ├── archive/     # Archive & restore vault
│   └── shared/      # Security, errors, audit, settings
└── python-forecasting/ # FastAPI + Prophet engine`,
        },
      ],
    },
    layerDiagram: "/projects/jonbrix-arch/layer-diagram-landscape.svg",
    architectureDiagrams: [
      {
        title: "System Overview",
        subtitle: "How the React SPA, Spring Boot API, PostgreSQL database, and Python forecasting service connect.",
        src: "/projects/jonbrix-arch/overview.png",
        group: "System",
      },
      {
        title: "Use Case Diagram",
        subtitle: "Staff actions and permissions across POS, inventory, purchasing, mechanics, and reporting.",
        src: "/projects/jonbrix-arch/use-case-diagram.png",
        group: "System",
      },
      {
        title: "Users & Access ERD",
        subtitle: "Accounts, roles, permissions, password reset codes, and audit logs.",
        src: "/projects/jonbrix-arch/users-auth.png",
        group: "Database",
      },
      {
        title: "Catalog & Inventory ERD",
        subtitle: "Products, categories, suppliers, price history, and stock events.",
        src: "/projects/jonbrix-arch/catalog-products.png",
        group: "Database",
      },
      {
        title: "Purchasing & Stock ERD",
        subtitle: "Supplier purchase orders, line items, receiving, and stock updates.",
        src: "/projects/jonbrix-arch/purchase-stock.png",
        group: "Database",
      },
      {
        title: "Sales & Mechanics ERD",
        subtitle: "Invoices, cash drawer shifts, sold items, services, and mechanic payouts.",
        src: "/projects/jonbrix-arch/sales-mechanics.png",
        group: "Database",
      },
      {
        title: "Returns ERD",
        subtitle: "Customer returns (RMA) and supplier returns linked to orders and inventory.",
        src: "/projects/jonbrix-arch/return-supplier.png",
        group: "Database",
      },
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
