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
    slug: "why-hard-deletes-broke-our-barangay-system",
    title: "The Delete Mistake I Caught Late in Building SerbisyoKo",
    coverHeadline: "Soft delete\nsaves history.",
    coverVariant: "chest",
    excerpt:
      "Switching from hard deletes to soft deletes 70% into development taught me why data history and audit trails matter from day one.",
    category: "Projects",
    readTime: "3 min read",
    tags: "Backend, PostgreSQL, Spring Boot, System Design",
    featured: true,
    intro: [
      "When I was about 70% done building SerbisyoKo, a barangay management system made with Java Spring Boot, React, and PostgreSQL, I hit a big problem. I had to go back and rebuild part of the database.",
      "At first, everything looked fine. Users could add records, edit them, and delete them. The problem was how I deleted the data.",
    ],
    sections: [
      {
        heading: "What Went Wrong",
        body: [
          "Early in the project, I took the easy route. When someone clicked delete, the app ran a real DELETE command in PostgreSQL. That removed the row from the database for good.",
          "It worked fine during small tests. But when the system got bigger and more tables started connecting to each other, real problems popped up. For example, if a resident record got deleted, any barangay case linked to that person broke or lost the details of the complainant.",
          "Specifically, three things went wrong:",
        ],
        bullets: [
          "No history left: Once a resident or case record was deleted, it was gone forever. We could not see who the complainant was, what used to be there, who deleted it, or when it happened. For a barangay system handling real community cases, that was not okay.",
          "Broken links in the database: Deleting a main record like a resident either triggered database errors or wiped out details that historical case records still needed to stay valid.",
          "Wrong report numbers: Deleting old records changed our past counts and made summary reports hard to trust.",
        ],
      },
      {
        heading: "Fixing It Late Hurt",
        body: [
          "Because I noticed this at 70% completion, it was not a quick fix. I had to change the database tables, update the backend code, adjust the API queries, and test the main flows all over again from start to finish.",
        ],
      },
      {
        heading: "How I Fixed It",
        body: [
          "Instead of erasing rows from the database, I switched to using status flags. This let me separate a soft delete from a permanent delete.",
        ],
        bullets: [
          "Hide instead of erase: When a resident or record is removed, it stays in the database for history and tracking. It is just hidden from the normal view, so past cases still know who the complainant was.",
          "Clear rules for duplicates: I added checks so old or hidden records would not block users from creating new active ones with the same details.",
          "Clean reports: I updated the queries for our dashboard numbers to leave out permanently deleted records, so the stats stay accurate.",
        ],
      },
      {
        heading: "What I Learned",
        body: [
          "Direct deletes are fast to build on day one, but they cause big headaches later when people need to track changes. If your data is tied to cases, logs, or reports, it is usually safer to mark it as deleted instead of erasing it.",
          "Spending a little extra time on this at the start is way easier than fixing it when your project is almost done.",
        ],
      },
    ],
  },
  {
    slug: "why-forecasting-fails-on-day-one",
    title: "Why Forecasting Fails on Day One",
    coverHeadline: "No history,\nno forecast.",
    coverVariant: "layers",
    excerpt:
      "What I learned adding Facebook Prophet to a motorcycle parts POS system (Jonbrix Inventory).",
    category: "Spring Boot",
    readTime: "3 min read",
    tags: "Backend, Spring Boot, Forecasting, Prophet, System Design",
    intro: [
      "When I built Jonbrix Inventory, a point-of-sale and inventory system for a motorcycle and auto parts shop, I wanted to add a feature that helps the owner plan restocks before parts run out.",
      "So I added Facebook Prophet to forecast product demand.",
      "A quick technical note: Prophet is not deep-learning AI. It is a statistical time-series forecasting tool designed to spot patterns like upward trends, weekly cycles, and seasonal changes from past numbers. On paper, it seemed like a great fit for a shop tracking daily sales.",
      "Then I ran into the most obvious problem in forecasting: what happens on day one?",
    ],
    sections: [
      {
        heading: "The Cold Start Problem",
        body: [
          "A statistical model needs history to make a guess. If you open a brand-new shop account in the system, there is no sales history yet. No daily totals, no weekly patterns, no busy seasons.",
          "If you feed zero or only three days of sales into Prophet, the forecast either fails outright or gives you wild numbers that make no sense. A shop owner looking at that chart would immediately lose trust in the app.",
          "Even after a few weeks, small shop data can still be messy:",
        ],
        bullets: [
          "Slow-moving parts: Unlike coffee or snacks, some motorcycle parts only sell once or twice a month. Sparse data makes it hard for a model to find a real pattern.",
          "Stockouts look like low demand: If a popular brake pad ran out of stock for five days, the sales table shows zero sales. Without context, the model thinks nobody wanted to buy it, when in reality you just had none left to sell.",
          "New accounts expect instant results: Users often expect charts to work right after setup, even when they have not recorded enough transactions yet.",
        ],
      },
      {
        heading: "How I Handled It",
        body: [
          "Instead of pretending the forecast is always accurate, I learned to design the system around missing data:",
        ],
        bullets: [
          "Minimum data checks: Do not force a forecast when a product or account does not have enough historical entries. Show a clear message explaining how many days or sales are still needed before predictions turn on.",
          "Simple fallbacks first: For new accounts or slow-moving items, basic rules like recent sales averages and low-stock reorder thresholds are far more reliable than forcing a forecasting model to guess.",
          "Clean boundaries in the code: Keeping the forecasting logic separate from the core POS and inventory transactions ensures that a failed or empty prediction never blocks a real sale or checkout.",
        ],
      },
      {
        heading: "What I Learned",
        body: [
          "A good forecasting tool cannot fix missing data. Adding Prophet to a POS taught me that the hard part is not wiring up the library. The hard part is handling empty states honestly, using simple rules when data is thin, and making sure the user never sees a misleading number.",
          "On day one, a clear warning and a simple reorder limit beat a broken forecast every time.",
        ],
      },
    ],
  },
  {
    slug: "why-pure-vibe-coding-gets-hard-to-debug",
    title: "Why Pure Vibe Coding Gets Hard to Debug",
    coverHeadline: "Plan first,\nprompt clearly.",
    coverVariant: "roles",
    excerpt:
      "What happens when you let AI write code without organizing your files or reviewing changes first.",
    category: "Projects",
    readTime: "4 min read",
    tags: "Workflow, Architecture, AI Coding, Best Practices",
    intro: [
      "AI coding tools make it very fast to build something from scratch. You describe what you want, press enter, and watch working code appear on your screen. People call this vibe coding.",
      "It feels great at the start. In the first few hours, you can build pages, forms, and APIs fast. The problem starts when the project grows bigger and you need to fix a bug, update a rule, or add a new feature without breaking what already works.",
    ],
    sections: [
      {
        heading: "What Goes Wrong With Pure Vibe Coding",
        body: [
          "When you let AI keep generating code without setting up a clear plan or folder structure first, three things usually happen:",
        ],
        bullets: [
          "Messy files everywhere: Logic gets dumped into giant files or random folders. A single file ends up handling routes, validation, database queries, and error messages all at once. When something breaks, it takes much longer just to find which part controls that feature.",
          "You stop understanding your own code: If you just accept every change without reading what the AI actually edited, the codebase quickly becomes a black box. When a real bug shows up, you have no idea where to start debugging because you never really saw how the pieces connect.",
          "Vague prompts create more bugs: When you do not know how the project is structured, your prompts become vague too. Asking the AI to just \"fix the error\" often makes it rewrite working code somewhere else just to patch one small issue. You fix one bug and accidentally create two new ones.",
        ],
      },
      {
        heading: "Vague Prompt vs. Specific Prompt",
        body: [
          "The difference usually comes down to how clear you are about what should change.",
        ],
        bullets: [
          "Vague prompt: \"The delete button is broken. Fix it.\" This gives the AI permission to touch multiple files, guess your database rules, and maybe even undo a fix you made earlier.",
          "Specific prompt: \"In the user service file, update the delete method so it sets the status flag to inactive instead of removing the row. Do not change the controller or the database table.\" This keeps the change small, safe, and easy to review.",
        ],
      },
      {
        heading: "How I Keep AI Coding Under Control",
        body: [
          "I still use AI tools to move faster, but I stopped coding blindly. Here is the simple routine I follow so the project stays clean as it grows:",
        ],
        bullets: [
          "Set the structure first: Before generating features, decide how your files and folders should be split up. Keep controllers, DTOs, services, repositories, and models in separate files so everything has one clear job.",
          "Build in small steps and check as you go: Do not ask the AI to build five features in one huge prompt. Ask for one small part, read the changes, test it, and make sure it works before moving to the next step.",
          "Check your diff every time: Look at what lines were added, edited, or deleted before saving or committing. If you cannot explain what a block of code does, pause and read it before moving on.",
          "Keep a short note of what you changed: When a session gets long, it is easy to forget why a rule was added. Keeping your changes focused and clear helps both you and the AI stay on the same page.",
        ],
      },
      {
        heading: "What I Learned",
        body: [
          "AI is great at writing code quickly, but it does not replace basic software organization. Pure vibe coding works for quick prototypes or throwaway tests, but for real projects that need to grow, structure still matters.",
          "If you organize your files early, build step by step, review every change, and write specific prompts, you get the speed of AI without losing control of your own codebase.",
        ],
      },
    ],
  },
  {
    slug: "why-skipping-database-design-leaves-null-values",
    title: "Why Skipping Database Design Creates Too Many Nulls",
    coverHeadline: "Plan first,\navoid nulls.",
    coverVariant: "layers",
    excerpt:
      "How knowing 1NF, 2NF, 3NF, and when to use denormalization or status flags saves your project.",
    category: "Projects",
    readTime: "4 min read",
    tags: "Database, Backend, PostgreSQL, System Design",
    intro: [
      "When starting a new project, it is very tempting to jump straight into writing backend code and APIs. Many developers just let their framework auto-create tables as they go, adding a new column every time a new feature shows up.",
      "It feels fast on day one. Then a few weeks later, you open your database and see one giant table where half the columns are NULL.",
    ],
    sections: [
      {
        heading: "What Goes Wrong When You Skip Database Design",
        body: [
          "Without a clear plan for how your data fits together, three common problems show up fast:",
        ],
        bullets: [
          "Too many null values: Say you put both resident info and business permit details inside one table. Every time a regular resident gets saved, all the business columns stay empty. Now you cannot even tell if a NULL means \"this does not apply\" or \"the user forgot to fill it out.\"",
          "Repeated data that gets out of sync: If a user changes their phone number or address, and that same detail is copied into five different tables, you have to update all five. Miss one, and your database starts contradicting itself.",
          "Hard-to-read queries and bugs: Because columns are nullable everywhere, your backend code gets filled with extra if checks just to avoid null errors. Reports and dashboard counts also get tricky because you constantly have to filter out empty rows.",
        ],
      },
      {
        heading: "Normalization as Your Starting Point (1NF, 2NF, 3NF)",
        body: [
          "You do not need to memorize textbook terms to write a good database. Basic normalization is just a simple checklist to keep your tables clean:",
        ],
        bullets: [
          "1NF: Keep one value per column. Do not stuff a comma-separated list into a single cell.",
          "2NF: Make sure every column actually depends on the whole row's ID, not just part of it.",
          "3NF: Do not store extra details that belong to another entity. For example, keep a customer's address in the customers table, not copied onto every single order row.",
        ],
        afterBody: [
          "Following these three steps by default usually removes duplicate data and cuts down unnecessary NULL values right away.",
        ],
      },
      {
        heading: "Knowing Your Trade-Offs (Denormalize vs. Status Flags)",
        body: [
          "Normalization is a good default, but it is not a rigid law you have to follow blindly. Depending on the scope of your project, you have practical choices:",
        ],
        bullets: [
          "Historical snapshots (denormalization): In a point-of-sale receipt or invoice, you want to save the exact price of an item at the time it was bought. If the product price changes next week, old receipts should not change with it.",
          "Read-heavy reports: If a dashboard gets slow because it joins six tables on every load, storing a summary table can be the practical choice.",
          "Status flags (soft delete vs. permanent delete): For low-traffic systems where you still need history without copying data everywhere, you do not have to denormalize. Keeping records in the same table using a status flag lets you separate a soft delete from a permanent delete, so old cases or logs never lose their links.",
        ],
        afterBody: [
          "The key difference is intent. Choosing to denormalize or use status flags because of your project's actual scope is good engineering. Ending up with messy, nullable tables because you skipped database design is just creating future bugs.",
        ],
      },
      {
        heading: "What I Learned",
        body: [
          "Code is easy to rewrite, but fixing a messy database with real data inside is stressful and slow. Taking a little time to plan your tables first, start with basic normalization, and pick the right trade-off for your project scope saves you from endless null checks and painful rework later.",
        ],
      },
    ],
  },
];

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((post) => post.slug === slug);
}
