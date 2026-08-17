export type ProjectRelatedItem = string | { text: string; tags?: string[] };

export type ProjectRelatedGroup = {
  group: string;
  items: ProjectRelatedItem[];
};

export type Project = {
  id: string;
  title: string;
  company: string;
  /** Short blurb shown on the carousel card. */
  cardDescription: string;
  /** Longer writeup shown in the detail modal. */
  description: string;
  tags: string[];
  related?: ProjectRelatedGroup[];
};

export const projects: Project[] = [
  {
    id: "counting-part",
    title: "Counting Part Application",
    company: "Plastic Omnium Auto Inergy (Thailand) Ltd · Internship Project",
    cardDescription:
      "Windows desktop application for the logistics team to count and validate spare parts against order numbers, using barcode scanners and a digital weight scale for accurate part counting.",
    description:
      "Built during a logistics-department internship, this Windows desktop app let warehouse staff validate incoming and outgoing parts against purchase order numbers. Operators scan each part with a barcode scanner and cross-check the counted quantity against a digital weight scale, cutting down manual counting errors before parts are logged against the order.",
    tags: ["C#", "Microsoft SQL Server", "Barcode Scanning", "Weight Scale", "Windows Application"],
  },
  {
    id: "kma-marketplace",
    title: "KMA Marketplace",
    company: "Krungsri Nimble · Internal Project",
    cardDescription:
      "In-app marketplace on Krungsri's mobile banking app (KMA), letting customers purchase products such as food, movie tickets, and electrical appliances and pay directly from their Krungsri Bank account.",
    description:
      "Delivered the in-app marketplace on Krungsri's mobile banking app (KMA) — catalog browsing, checkout, and order tracking for products such as food, movie tickets, and electrical appliances. Integrated directly with the bank's payment rails so customers can complete purchases straight from their Krungsri account balance without leaving the app.",
    tags: ["React.js", "Xamarin", ".NET", "Microservices", "SQL Server"],
  },
  {
    id: "social-commerce",
    title: "Social Commerce QR Payments",
    company: "Krungsri Nimble · Internal Project",
    cardDescription:
      "Platform for Krungsri Bank merchant customers to generate payment QR codes and share them directly with buyers over social channels like LINE and Messenger.",
    description:
      "Enabled merchant customers to generate dynamic payment QR codes from within KMA and share them with buyers over LINE, Messenger, and other social channels — bringing bank-grade payment collection to small sellers who transact mainly through social media.",
    tags: ["Angular.js", "Java SpringBoot", "PostgreSQL"],
  },
  {
    id: "kma-overhaul",
    title: "KMA App Overhaul",
    company: "Krungsri Nimble · Internal Project",
    cardDescription:
      "Backend re-architecture and service redesign for Krungsri's mobile banking app (KMA) alongside a full UX/UI overhaul, improving performance, scalability, and long-term maintainability across the platform.",
    description:
      "A multi-year initiative to modernize KMA's backend and UX. Re-architected core services for better performance and maintainability, and contributed fixes and new features (KMA F4) supporting the app's parallel move to a Flutter front end, including improvements to the Ocelot API gateway.",
    tags: ["Flutter", ".NET", "Microservices", "OcelotAPI Gateway", "Microsoft SQL Server", "DataDog", "Dynatrace"],
    related: [
      {
        group: "Platform Modernization",
        items: [
          "Migrated all KMA backend services from .NET 5 → 6, then 6 → 8 — updating vulnerable/obsolete packages and adopting the minimal hosting model",
          "Improved integration logging: masked sensitive data, standardized the log format, and added correlation IDs for end-to-end tracing",
          "Investigated and fixed legacy issues from other teams, and built new kma-services features supporting the app's Flutter migration and API gateway",
        ],
      },
      {
        group: "Reliability & Compliance Automation",
        items: [
          "Built a daily scheduled agent that purges sensitive customer data (ID numbers, names, date of birth) for accounts closed 10+ years ago, emailing results to stakeholders",
          "Automated a daily AMLO (Anti-Money Laundering Office) report collecting suspicious cooperative-related withdrawal/transfer transactions",
          "Built an emergency Hangfire-based agent to force sign-out suspended user sessions",
        ],
      },
    ],
  },
  {
    id: "common-library",
    title: "Common .NET Library Platform",
    company: "Krungsri Nimble · Internal Project",
    cardDescription:
      "Designed and published a suite of internal .NET libraries — Kafka messaging (MassTransit), API rate limiting, and readiness health checks — distributed via a private Nexus NuGet repository and adopted across multiple teams.",
    description:
      "Designed and published a suite of internal .NET libraries distributed via a private Nexus NuGet repository and adopted across multiple teams — turning common cross-cutting concerns into a few lines of config instead of repeated boilerplate.",
    tags: [],
    related: [
      {
        group: "Private NuGet Package Repository",
        items: [
          {
            text: "Proved out hosting internal .NET packages on a private Nexus repository so common libraries could be versioned and shared org-wide",
            tags: [".NET", "Nexus", "NuGet"],
          },
        ],
      },
      {
        group: "Common Messaging Library",
        items: [
          {
            text: "Kafka producer/consumer abstraction supporting both JSON and Avro message templates, configured entirely through appsettings.json with minimal implementation code to produce, consume, or both",
            tags: [".NET", "Kafka", "MassTransit", "Avro", "JSON"],
          },
        ],
      },
      {
        group: "Common RateLimiter Library",
        items: [
          {
            text: "API rate limiting library built on ActionFilter and EndpointFilter, with support for both in-memory and Redis-backed caching",
            tags: [".NET", "ActionFilter", "EndpointFilter", "Redis", "In-Memory Cache"],
          },
        ],
      },
      {
        group: "Common Readiness HealthCheck Library",
        items: [
          {
            text: "Extension methods providing readiness health checks for Redis, SQL Server, and SMTP connectivity across kma-services",
            tags: [".NET", "Redis", "SQL Server", "SMTP"],
          },
        ],
      },
      {
        group: "Common Caching Library",
        items: [
          {
            text: "Provide caching extension methods for Redis and in-memory, with support for Text, JSON and MessagePack",
            tags: [".NET", "Redis", "In-Memory Cache", "MessagePack", "JSON"],
          },
        ],
      },
    ],
  },
];

// "Projects Delivered" stat = flagship projects + their related work items,
// so the number reflects the data above instead of a hardcoded figure.
export const totalProjectsDelivered: number = projects.reduce((sum, project) => {
  const relatedCount = (project.related ?? []).reduce((count, group) => count + group.items.length, 0);
  return sum + 1 + relatedCount;
}, 0);
