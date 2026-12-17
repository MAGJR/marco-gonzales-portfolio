import type { Experience, Project } from "@/types/portfolio";
import { experiences, platformExperience, projects, technologyGroups } from "@/data/portfolio";

export type Locale = "pt-BR" | "en";

export const copy = {
  "pt-BR": {
    greeting: "Oi! Eu sou o",
    intro: "Trabalho principalmente com Node.js e TypeScript, da definição da arquitetura à implementação de APIs, integrações e processamento assíncrono. Também desenvolvo em C#/.NET e React.",
    aboutKicker: "// além do código",
    aboutTitle: "Sobre mim",
    aboutLead: "Nasci e cresci em Mirassol. Minha experiência profissional foi construída principalmente em projetos PJ, onde aprendi a enxergar a necessidade por trás do pedido e transformá-la em uma solução possível, confiável e sustentável.",
    aboutText: "Sou curioso, otimista e disciplinado. Gosto de entender como as coisas funcionam, encontrar oportunidades de melhoria e acompanhar uma ideia desde o problema até a entrega. Fora da programação, gosto de fazer comida.",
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
    aboutKicker: "// beyond the code",
    aboutTitle: "About me",
    aboutLead: "I was born and raised in Mirassol, Brazil. Most of my professional experience has been built through independent projects, where I learned to look beyond the request, understand the real need, and turn it into a practical, reliable, and sustainable solution.",
    aboutText: "I’m curious, optimistic, and disciplined. I like understanding how things work, finding opportunities to improve them, and following an idea from the initial problem through delivery. Outside programming, I enjoy cooking.",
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
  { period: "2026 — now", title: "CTO / Software Development", company: "CyriusX", description: "Collaborative architecture and development of B2B products, APIs, and distributed services focused on integration, delivery, and reliability.", highlights: ["▸ Led architecture and implementation decisions for B2B products, APIs, and distributed services, keeping contracts, queues, and authentication consistent across services.", "▸ Structured solutions with containerized infrastructure, clear boundaries, and asynchronous workers, reducing coupling and operational risk.", "▸ Turned integration and delivery problems into contracts, tests, and recovery flows, making system evolution more predictable."] },
  { period: "2026", title: "MAG · AI Engineer", company: "Corporate product", description: "Node.js/TypeScript/Fastify API with Prisma, PostgreSQL, and Neo4j; Zod validation, JWT/RBAC, auditing, Docker, and isolated runtimes.", highlights: ["▸ Increased Stripe webhook reliability by validating signatures before parsing payloads and rejecting invalid events.", "▸ Prevented duplicate reprocessing with event-ID deduplication and idempotent handling, keeping integrations predictable during retries.", "▸ Reduced cross-tenant blast radius with tenant-isolated runtimes, volumes, configuration, and Neo4j connections backed by automated provisioning and health checks.", "▸ Strengthened backend changes with schema validation, contract tests, and end-to-end coverage for authentication, RBAC, integrations, and workers."] },
  { period: "Mar — Nov/2026", title: "ChronosX · Backend & Systems", company: "Web and desktop product", description: "Offline-first Windows ecosystem with Agent Service, .NET/WebView2 and React, local SQLite, ASP.NET Core, EF Core, PostgreSQL, and Hangfire.", highlights: ["▸ Ensured uploads could resume after network failures or agent restarts with SQLite, a transactional Outbox, retry backoff, and idempotent backend confirmation.", "▸ Prevented lost events by persisting the entity and synchronization message in the same transaction, keeping the local queue until server acknowledgement.", "▸ Removed stalls of roughly one minute from the Activities screen by replacing three concurrent rate-limited requests with sequential requests, avoiding accumulated 429 retries.", "▸ Made aggregation, retention, and reporting jobs recoverable after restarts using Hangfire persistence, automatic retries, queues, and an operational dashboard."] },
  { period: "2026", title: "Backend Engineer · Mobile", company: "AstroLovers", description: "Architecture and implementation of five Node.js/TypeScript microservices with Redis/BullMQ, Socket.IO, Docker, MinIO, and Firebase Cloud Messaging.", highlights: ["▸ Decoupled recommendation recomposition from feed reads using Redis and BullMQ for asynchronous processing.", "▸ Increased chat reliability by confirming messages only after persistence, with Socket.IO for real-time delivery.", "▸ Kept large uploads out of the API request path by generating presigned URLs for S3/MinIO and sending files directly to storage.", "▸ Kept heavy processing outside the request lifecycle with BullMQ workers for metadata extraction and cleanup, plus batch endpoints and cursor pagination."] },
  { period: "2025", title: "Full Stack Developer", company: "Solarfy", description: "Next.js/TypeScript application with Prisma, Neon PostgreSQL, Better Auth, Tailwind, and Radix UI, structured around DDD domains.", highlights: ["▸ Reduced paid calls and telemetry response time with a 24-hour read-through cache after analyzing the API's query pattern.", "▸ Turned telemetry data into KPIs and dashboards to concentrate recurring reads and improve operational visibility."] },
  { period: "2024 — 2025", title: "AI Software Engineer", company: "Loex", description: "Next.js features for creating and analyzing Google Ads campaigns, integrating AI models through Function Calling and organizing domains with DDD.", highlights: ["▸ Integrated AI models into Google Ads campaign creation and analysis flows using Function Calling in Next.js.", "▸ Organized components and domains around DDD principles, reducing frontend responsibility sprawl and simplifying maintenance."] },
  { period: "2024 — 2025", title: "Software Architect / Developer", company: "Original Couros", description: "Full-stack Next.js application with a monolithic architecture, DDD, TDD, and SOLID, integrated with Sanity, Bling, and Melhor Envio, using ISR.", highlights: ["▸ Integrated e-commerce content, catalog, and operations with Next.js, Sanity, Bling, and Melhor Envio, using ISR for efficient page delivery.", "▸ Structured the application with DDD, TDD, and SOLID, isolating external integrations and making the codebase more testable and sustainable."] },
  { period: "2023 — now", title: "Software consulting and development", company: "PJ projects", description: "APIs, external integrations, automations, and digital products focused on reliable backend systems." },
];

export function localizedContent(locale: Locale) {
  const labels = copy[locale];
  const localizedProjects = locale === "en" ? projects.map((project) => ({ ...project, ...projectEnglish[project.name] })) : projects;
  const localizedTechnologyGroups = locale === "en" ? technologyGroups.map((group) => ({
    ...group,
    label: ({ "Backend & dados": "Backend & data", "IA aplicada & agentes": "Applied AI & agents", "Integrações & plataformas": "Integrations & platforms", "Infra & cloud": "Infrastructure & cloud", "Frontend & mobile": "Frontend & mobile", "Arquitetura & engenharia": "Architecture & engineering", "Tooling & delivery": "Tooling & delivery" } as Record<string, string>)[group.label] ?? group.label,
    items: group.items.map((item) => ({ ...item, name: ({ "Organização de features": "Feature organization", "Bancos vetoriais": "Vector databases", "Políticas de tópicos proibidos": "Forbidden-topic policies" } as Record<string, string>)[item.name] ?? item.name })),
  })) : technologyGroups;
  return { labels, projects: localizedProjects, experiences: locale === "en" ? experienceEnglish : experiences, technologyGroups: localizedTechnologyGroups, platformExperience };
}
