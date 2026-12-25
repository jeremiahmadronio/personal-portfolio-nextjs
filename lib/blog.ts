export type BlogCategory = "App security" | "Spring Boot" | "Projects";

export interface BlogSection {
  heading: string;
  body?: string[];
  code?: {
    snippet: string;
    caption?: string;
  };
  bullets?: string[];
  afterBody?: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  coverHeadline: string;
  coverVariant: "chest" | "layers" | "roles";
  excerpt: string;
  category: BlogCategory;
  readTime: string;
  tags: string;
  featured?: boolean;
  intro: string[];
  sections: BlogSection[];
}

export const BLOG_CATEGORIES: ("All" | BlogCategory)[] = [
  "All",
  "App security",
  "Spring Boot",
  "Projects",
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "hiding-a-button-is-not-a-permission",
    title: "Hiding a button is not a permission",
    coverHeadline: "Hidden\nisn't locked.",
    coverVariant: "chest",
    excerpt:
      "A menu that changes per role looks secure. The real check has to live in the backend, where every request passes through.",
    category: "App security",
    readTime: "1 min read",
    tags: "Spring Security, RBAC, REST API",
    featured: true,
    intro: [
      "Role-based access control often starts in the interface. The owner sees the reports page, the cashier does not, and it feels finished. But the menu is only a suggestion. Anyone who can sign in can also send a request straight to the API, without ever seeing the button.",
    ],
    sections: [
      {
        heading: "The interface guides, the API decides",
        body: [
          "Hiding what a person cannot use is still good design. It keeps the screen simple. It just cannot be the only check. In Spring Boot, the rule can sit right on the method it protects:",
        ],
        code: {
          snippet: `@PreAuthorize("hasRole('OWNER')")
@GetMapping("/reports/sales")
public SalesReport salesReport() {
    return reportService.sales();
}`,
          caption: "A simplified example",
        },
        afterBody: [
          "With method security turned on, a cashier who calls this address is refused, whatever the frontend shows. That matters in a system like Jonbrix, where inventory, sales and accounts all live behind the same sign-in.",
        ],
      },
      {
        heading: "Questions I ask for every endpoint",
        bullets: [
          "Who is allowed to call this, and is that written in code?",
          "Does this record belong to the person asking for it?",
          "What does the response reveal when the answer is no?",
        ],
        afterBody: [
          "The second question is the easiest to forget. A role says what kind of user someone is. It does not say which records are theirs. Both checks belong in the backend, and both are easier to add on the first day than after the data is real.",
        ],
      },
    ],
  },
  {
    slug: "keep-the-controller-boring",
    title: "Keep the controller boring",
    coverHeadline: "Keep it\nboring.",
    coverVariant: "layers",
    excerpt:
      "Three layers, one job each. A simple way to keep a Spring Boot project easy to change.",
    category: "Spring Boot",
    readTime: "1 min read",
    tags: "Spring Boot, Java, Architecture",
    intro: [
      "In early prototypes, it is tempting to drop validation, business logic, and database queries straight inside a controller method. It works for a day, then every small change turns into a risky edit across unrelated endpoints.",
    ],
    sections: [
      {
        heading: "One clear job per layer",
        bullets: [
          "Controller: read the request, validate the DTO, return the response.",
          "Service: enforce business rules, permissions, and transactions.",
          "Repository: talk to PostgreSQL cleanly without leaking domain rules.",
        ],
        afterBody: [
          "When every layer stays predictable, debugging takes minutes instead of hours. New features drop right into the service layer without touching HTTP formatting or SQL queries unnecessarily.",
        ],
      },
      {
        heading: "Return DTOs, not raw entities",
        body: [
          "Explicit request and response DTOs keep your API contract stable and prevent accidentally exposing internal database columns or sensitive fields.",
        ],
      },
    ],
  },
  {
    slug: "three-roles-one-scholarship-platform",
    title: "Three kinds of user, one scholarship platform",
    coverHeadline: "Three roles,\none record.",
    coverVariant: "roles",
    excerpt:
      "eScholar connects admins, providers and applicants. Naming what each one needs comes before any table.",
    category: "Projects",
    readTime: "1 min read",
    tags: "PostgreSQL, eScholar, System Design",
    intro: [
      "When building eScholar for the eGovPH Hackathon 2026, three different groups needed the same application record at the same time: applicants tracking status, providers reviewing requirements, and admins overseeing programs.",
    ],
    sections: [
      {
        heading: "Design around workflows, not screens",
        body: [
          "Before writing a single CREATE TABLE statement, we wrote down what each role is allowed to see, create, update, and approve.",
        ],
        bullets: [
          "Applicants submit documents and track clear status milestones.",
          "Providers review assigned applications and flag missing items.",
          "Admins manage programs, quotas, and overall verification logs.",
        ],
        afterBody: [
          "Naming those boundaries early kept the PostgreSQL schema clean and helped Team Fakebitz ship a working vertical slice fast enough to finish among the Top 30 Finalists out of 106 teams.",
        ],
      },
    ],
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
