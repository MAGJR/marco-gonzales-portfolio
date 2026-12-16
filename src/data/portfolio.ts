import type { Experience, Project } from "@/types/portfolio";

export const profile = {
  name: "Marco Gonzales",
  role: "Engenheiro de software com foco em backend",
  intro:
    "Trabalho principalmente com Node.js e TypeScript, da definição da arquitetura à implementação de APIs, integrações e processamento assíncrono. Também desenvolvo em C#/.NET e React.",
  github: "https://github.com/MAGJR",
  linkedin: "https://www.linkedin.com/in/marco-antonio-gonzales-junior-25b145218/",
};

export const projects: Project[] = [
  {
    name: "MAG",
    eyebrow: "CyriusX · produto corporativo",
    description: "Agentes de IA para acompanhar tarefas e cobranças pelo WhatsApp.",
    detail: "MCPs customizados, integrações e fluxos Stripe em uma arquitetura multi-tenant.",
    accent: "blue",
    label: "MAG",
    href: "https://mag.cyriusx.com/",
    cta: "Conhecer produto",
    previewUrl: "https://mag.cyriusx.com/",
    featured: true,
  },
  {
    name: "ChronosX",
    eyebrow: "CyriusX · web e desktop",
    description: "Registro de tempo e atividades para equipes.",
    detail: "Fila persistente no agente Windows para uploads resilientes e idempotentes.",
    accent: "navy",
    label: "ChronosX",
    previewUrl: "https://chronosx.cyriusx.com/demos/desktop/demo.html?audience=individuals&lang=en-US&screen=%2F",
  },
  {
    name: "Mag-financials",
    eyebrow: "Projeto open source",
    description: "Balanços e informações da CVM para consulta via API.",
    detail: "Um projeto de portfólio separado do produto MAG corporativo.",
    accent: "mint",
    label: "CVM / DFP",
    href: "https://github.com/CyriusX/mag-investing",
    cta: "Ver no GitHub",
    imageUrl: "https://opengraph.githubassets.com/1/CyriusX/mag-investing",
  },
  {
    name: "Second Brain",
    eyebrow: "Projeto pessoal",
    description: "Conecto minhas notas de estudo e projetos no Obsidian.",
    detail: "Servidor MCP em TypeScript com sincronização Git e controle de revisão.",
    accent: "purple",
    label: "Git · MCP",
    href: "https://github.com/MAGJR/Second-brain",
    cta: "Ver no GitHub",
    imageUrl: "https://opengraph.githubassets.com/1/MAGJR/Second-brain",
  },
  {
    name: "FlashHit",
    eyebrow: "App de flashcards",
    description: "Uma app que agenda a próxima revisão de cada flashcard.",
    detail: "Um produto publicado para transformar estudo em prática recorrente.",
    accent: "orange",
    label: "SQL 03 / 10",
    href: "https://github.com/MAGJR/flashhitx-desktop-releases",
    cta: "Ver instaladores",
    imageUrl: "https://opengraph.githubassets.com/1/MAGJR/flashhitx-desktop-releases",
  },
];

export const experiences: Experience[] = [
  {
    period: "2026 — atual",
    title: "CTO / Desenvolvimento de Software",
    company: "CyriusX",
    description: "Decisões de arquitetura, planejamento técnico e desenvolvimento colaborativo de MAG e ChronosX.",
  },
  {
    period: "2026",
    title: "MAG · AI Engineer",
    company: "Produto corporativo",
    description: "Integrações internas, MCPs customizados e fluxos Stripe em uma arquitetura multi-tenant.",
  },
  {
    period: "mar — nov/2026",
    title: "ChronosX · Backend & Systems",
    company: "Produto web e desktop",
    description: "Fila persistente no agente Windows, sincronização offline e confirmação idempotente de uploads.",
  },
  {
    period: "2026",
    title: "Backend Engineer · Mobile",
    company: "AstroLovers",
    description: "Arquitetura e implementação de cinco microsserviços Node.js/TypeScript: Core, Feed, Chat, Media e Notifications.",
  },
  {
    period: "2024 — 2025",
    title: "AI Software Engineer",
    company: "Loex",
    description: "Funcionalidades em Next.js para criar e analisar campanhas no Google Ads com integração de modelos de IA.",
  },
  {
    period: "2023 — atual",
    title: "Consultoria e desenvolvimento de software",
    company: "Projetos PJ",
    description: "APIs, integrações externas, automações e produtos digitais com foco em backend confiável.",
  },
];

export const technologyGroups = [
  { label: "Backend & dados", items: [
    { name: "Node.js", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg" }, { name: "TypeScript", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/typescript/typescript-original.svg" }, { name: "C#", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/csharp/csharp-original.svg" }, { name: ".NET / ASP.NET Core", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/dotnetcore/dotnetcore-original.svg" },
    { name: "Fastify", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastify/fastify-original.svg" }, { name: "Express", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/express/express-original.svg" },
    { name: "Prisma", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/prisma/prisma-original.svg" }, { name: "PostgreSQL", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" }, { name: "Redis", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg" }, { name: "BullMQ", iconUrl: "https://raw.githubusercontent.com/taskforcesh/bullmq/master/docs/assets/bullmq-logo.svg" },
    { name: "SQLite", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sqlite/sqlite-original.svg" }, { name: "Socket.IO", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/socketio/socketio-original.svg" },
  ] },
  { label: "Infra & cloud", items: [
    { name: "Docker", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg" }, { name: "AWS Lambda · lab", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original.svg" }, { name: "AWS S3 · lab", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original.svg" }, { name: "Amazon SQS", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original.svg" },
    { name: "API Gateway" }, { name: "Caching" }, { name: "Queues" },
  ] },
  { label: "Frontend & mobile", items: [
    { name: "React", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" }, { name: "Next.js", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg" },
    { name: "React Native", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" }, { name: "Expo", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/expo/expo-original.svg" },
  ] },
  { label: "Arquitetura & engenharia", items: [
    { name: "Microsserviços" }, { name: "Anti-Corruption Layer" }, { name: "SOLID" },
    { name: "Clean Architecture" }, { name: "DDD" }, { name: "TDD" }, { name: "Saga Pattern" },
  ] },
  { label: "Tooling & delivery", items: [
    { name: "Git" }, { name: "GitHub" }, { name: "GitHub Actions" }, { name: "CI/CD" },
    { name: "Organização de features" },
  ] },
];

export const platformExperience = [
  "Publicação na Google Play Store",
  "Publicação na Apple App Store",
];
