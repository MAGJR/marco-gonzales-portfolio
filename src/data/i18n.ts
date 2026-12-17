import type { Experience, Project } from "@/types/portfolio";
import { experiences, platformExperience, projects, technologyGroups } from "@/data/portfolio";

export type Locale = "pt-BR" | "en";

export const copy = {
  "pt-BR": {
    greeting: "Oi! Eu sou o",
    intro: "Trabalho principalmente com Node.js e TypeScript, da definição da arquitetura à implementação de APIs, integrações e processamento assíncrono. Também desenvolvo em C#/.NET e React.",
    projectsKicker: "// do meu GitHub e de projetos em equipe",
    projectsTitle: "Projetos pessoais",
    stackNote: "ferramentas que uso para construir e entregar",
    delivery: "Entrega mobile",
    experienceKicker: "// decisões, sistemas e entregas",
    experienceTitle: "Minha experiência",
    contactKicker: "04: próximo passo",
    contactTitle: "Vamos conversar?",
    contactText: "Tem um produto para tirar do papel ou um sistema para tornar mais confiável?",
    previous: "Projeto anterior",
    next: "Próximo projeto",
    selectProject: "Selecionar projeto",
    explore: "clique para explorar",
    stack: "Stack principal",
    footer: "Construído com Next.js · 2026",
  },
  en: {
    greeting: "Hi! I’m",
    intro: "I work mainly with Node.js and TypeScript, from architecture decisions to implementing APIs, integrations, and asynchronous processing. I also build with C#/.NET and React.",
    projectsKicker: "// from my GitHub and team projects",
    projectsTitle: "Selected projects",
    stackNote: "tools I use to build and ship",
    delivery: "Mobile delivery",
    experienceKicker: "// decisions, systems, and delivery",
    experienceTitle: "My experience",
    contactKicker: "04: next step",
    contactTitle: "Let’s talk?",
    contactText: "Have a product to build or a system to make more reliable?",
    previous: "Previous project",
    next: "Next project",
    selectProject: "Select project",
    explore: "click to explore",
    stack: "Core stack",
    footer: "Built with Next.js · 2026",
  },
} as const;

const projectEnglish: Record<string, Partial<Project>> = {
  MAG: { eyebrow: "CyriusX · corporate product", description: "AI agents for tracking tasks and collections through WhatsApp.", detail: "Custom MCPs, integrations, and Stripe flows in a multi-tenant architecture.", cta: "Explore product" },
  ChronosX: { eyebrow: "CyriusX · web and desktop", description: "Time and activity tracking for teams.", detail: "A persistent queue in the Windows agent for resilient, idempotent uploads." },
  "Mag-financials": { eyebrow: "Open-source project", description: "Financial statements and CVM data available through an API.", detail: "A portfolio project separate from the corporate MAG product.", cta: "View on GitHub" },
  "Second Brain": { eyebrow: "Personal project", description: "I connect my study and project notes in Obsidian.", detail: "A TypeScript MCP server with Git synchronization and revision control.", cta: "View on GitHub" },
  FlashHit: { eyebrow: "Flashcard app", description: "An app that schedules the next review for every flashcard.", detail: "A published product that turns study into recurring practice.", cta: "View installers" },
};

const experienceEnglish: Experience[] = [
  { period: "2026 — now", title: "CTO / Software Development", company: "CyriusX", description: "Collaborative architecture and development of B2B products, APIs, and distributed services focused on integration, delivery, and reliability.", highlights: ["Problem: products and integrations required consistent technical decisions across services.", "Solution: worked from architecture definition through implementation, including contracts, queues, authentication, and containerized infrastructure.", "Result: more predictable delivery and systems prepared to evolve without coupling each product's domain."] },
  { period: "2026", title: "MAG · AI Engineer", company: "Corporate product", description: "Node.js/TypeScript/Fastify API with Prisma, PostgreSQL, and Neo4j; Zod validation, JWT/RBAC, auditing, Docker, and isolated runtimes.", highlights: ["Problem: integrations and webhooks may be resent or arrive with invalid payloads.", "Solution: signature validation before parsing, event-ID deduplication, and idempotent processing.", "Result: reprocessing does not reapply effects and integrations fail in a controlled way."] },
  { period: "Mar — Nov/2026", title: "ChronosX · Backend & Systems", company: "Web and desktop product", description: "Offline-first Windows ecosystem with Agent Service, .NET/WebView2 and React, local SQLite, ASP.NET Core, EF Core, PostgreSQL, and Hangfire.", highlights: ["Problem: the network can fail or the app can restart during an upload.", "Solution: persistent SQLite queue, interruption recovery, and idempotent confirmation in the backend.", "Problem: concurrent report requests could hit the rate limit and extend the flow through retries.", "Solution and result: sequential requests respect the limit and make report updates more predictable, while uploads resume without duplicates."] },
  { period: "2026", title: "Backend Engineer · Mobile", company: "AstroLovers", description: "Architecture and implementation of five Node.js/TypeScript microservices with Redis/BullMQ, Socket.IO, Docker, MinIO, and Firebase Cloud Messaging.", highlights: ["Problem: recomputing recommendations during reads would block the feed.", "Solution: asynchronous recomposition with Redis/BullMQ when recommendations fall below the threshold.", "Result: feed reads stay decoupled from heavy computation, while chat confirms messages after persistence."] },
  { period: "2025", title: "Full Stack Developer", company: "Solarfy", description: "Next.js/TypeScript application with Prisma, Neon PostgreSQL, Better Auth, Tailwind, and Radix UI, structured around DDD domains.", highlights: ["Problem: repeated telemetry API queries increased cost and response time.", "Solution: read-through cache with a 24-hour TTL, plus KPIs and dashboards to concentrate reads.", "Result: fewer paid API calls and faster access to previously queried data."] },
  { period: "2024 — 2025", title: "AI Software Engineer", company: "Loex", description: "Next.js features for creating and analyzing Google Ads campaigns, integrating AI models through Function Calling and organizing domains with DDD.", highlights: ["Problem: campaign workflows needed to connect UI, APIs, and AI models without scattering rules across the frontend.", "Solution: Function Calling with components and domains organized around DDD principles.", "Result: AI features integrated into the product with clearer responsibilities and more predictable maintenance."] },
  { period: "2024 — 2025", title: "Software Architect / Developer", company: "Original Couros", description: "Full-stack Next.js application with a monolithic architecture, DDD, TDD, and SOLID, integrated with Sanity, Bling, and Melhor Envio, using ISR.", highlights: ["Problem: an e-commerce storefront needs to synchronize content, catalog, and external operations without sacrificing delivery speed.", "Solution: Next.js with Sanity, Bling, Melhor Envio, and ISR, organized with DDD, TDD, and SOLID.", "Result: more efficient content delivery and more testable, isolated integrations."] },
  { period: "2023 — now", title: "Software consulting and development", company: "PJ projects", description: "APIs, external integrations, automations, and digital products focused on reliable backend systems." },
];

export function localizedContent(locale: Locale) {
  const labels = copy[locale];
  const localizedProjects = locale === "en" ? projects.map((project) => ({ ...project, ...projectEnglish[project.name] })) : projects;
  const localizedTechnologyGroups = locale === "en" ? technologyGroups.map((group) => ({
    ...group,
    label: ({ "Backend & dados": "Backend & data", "Frontend & mobile": "Frontend & mobile", "Arquitetura & engenharia": "Architecture & engineering", "Tooling & delivery": "Tooling & delivery" } as Record<string, string>)[group.label] ?? group.label,
    items: group.items.map((item) => item.name === "Organização de features" ? { ...item, name: "Feature organization" } : item),
  })) : technologyGroups;
  return { labels, projects: localizedProjects, experiences: locale === "en" ? experienceEnglish : experiences, technologyGroups: localizedTechnologyGroups, platformExperience };
}
