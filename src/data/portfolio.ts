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
    description: "Arquitetura e desenvolvimento colaborativo de produtos B2B, APIs e serviços distribuídos, com foco em integração, entrega e confiabilidade.",
    highlights: ["Problema: produtos e integrações exigiam decisões técnicas consistentes em diferentes serviços.", "Solução: atuação da definição da arquitetura à implementação, com contratos, filas, autenticação e infraestrutura containerizada.", "Resultado: entregas mais previsíveis e sistemas preparados para evoluir sem acoplar o domínio de cada produto."],
  },
  {
    period: "2026",
    title: "MAG · AI Engineer",
    company: "Produto corporativo",
    description: "API em Node.js/TypeScript/Fastify com Prisma, PostgreSQL e Neo4j; validação Zod, autenticação JWT/RBAC, auditoria, Docker e runtimes isolados.",
    highlights: ["Problema: integrações e webhooks podem ser reenviados ou chegar em formato inválido.", "Solução: validação da assinatura antes do payload, deduplicação por ID de evento e processamento idempotente.", "Resultado: reprocessamentos não reaplicam efeitos e as integrações falham de forma controlada."],
  },
  {
    period: "mar — nov/2026",
    title: "ChronosX · Backend & Systems",
    company: "Produto web e desktop",
    description: "Ecossistema Windows offline-first com Agent Service, .NET/WebView2 e React, SQLite local, ASP.NET Core, EF Core, PostgreSQL e Hangfire; fila persistente e ingestão idempotente.",
    highlights: ["Problema: a rede pode cair ou o aplicativo pode reiniciar durante um upload.", "Solução: fila persistente em SQLite, retomada após interrupções e confirmação idempotente no backend.", "Problema: chamadas concorrentes de relatórios podiam atingir o rate limit e alongar o fluxo com retries.", "Solução e resultado: chamadas sequenciais respeitam o limite e deixam a atualização de relatórios mais previsível, enquanto uploads retomam sem duplicatas."],
  },
  {
    period: "2026",
    title: "Backend Engineer · Mobile",
    company: "AstroLovers",
    description: "Arquitetura e implementação de cinco microsserviços Node.js/TypeScript: Core, Feed, Chat, Media e Notifications, com Redis/BullMQ, Socket.IO, Docker, MinIO e Firebase Cloud Messaging.",
    highlights: ["Problema: recomputar recomendações durante a leitura deixaria o feed bloqueado.", "Solução: recomposição assíncrona com Redis/BullMQ quando o volume de recomendações fica abaixo do mínimo.", "Resultado: a leitura do feed continua desacoplada do cálculo pesado e o chat confirma mensagens após persistência."],
  },
  {
    period: "2025",
    title: "Full Stack Developer",
    company: "Solarfy",
    description: "Aplicação Next.js/TypeScript com Prisma, Neon PostgreSQL, Better Auth, Tailwind e Radix UI, estruturada por domínios com DDD.",
    highlights: ["Problema: consultas repetidas à API de telemetria aumentavam custo e tempo de resposta.", "Solução: cache read-through com TTL de 24 horas, além de KPIs e dashboards para concentrar a leitura.", "Resultado: redução de chamadas pagas à API e acesso mais rápido aos dados já consultados."],
  },
  {
    period: "2024 — 2025",
    title: "AI Software Engineer",
    company: "Loex",
    description: "Funcionalidades em Next.js para criar e analisar campanhas no Google Ads, integrando modelos de IA via Function Calling e organizando componentes e domínios com DDD.",
    highlights: ["Problema: fluxos de criação e análise exigiam conectar UI, APIs e modelos de IA sem espalhar regras pelo frontend.", "Solução: Function Calling e componentes/domínios organizados com princípios de DDD.", "Resultado: funcionalidades de IA integradas ao produto com responsabilidades mais claras e manutenção mais previsível."],
  },
  {
    period: "2024 — 2025",
    title: "Software Architect / Developer",
    company: "Original Couros",
    description: "Aplicação full stack em Next.js com arquitetura monolítica, DDD, TDD e SOLID, integrada ao Sanity, Bling e Melhor Envio, com ISR para entrega de conteúdo.",
    highlights: ["Problema: um e-commerce precisa sincronizar conteúdo, catálogo e operações externas sem sacrificar a entrega da vitrine.", "Solução: Next.js com Sanity, Bling, Melhor Envio e ISR, organizado com DDD, TDD e SOLID.", "Resultado: conteúdo entregue com mais eficiência e integrações isoladas em uma base mais testável."],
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
    { name: "Prisma", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/prisma/prisma-original.svg" }, { name: "EF Core" }, { name: "PostgreSQL", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" }, { name: "Neon" }, { name: "Neo4j" },
    { name: "Redis", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/redis/redis-original.svg" }, { name: "BullMQ", iconUrl: "https://raw.githubusercontent.com/taskforcesh/bullmq/master/docs/assets/bullmq-logo.svg" }, { name: "Hangfire" },
    { name: "SQLite", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/sqlite/sqlite-original.svg" }, { name: "Socket.IO", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/socketio/socketio-original.svg" }, { name: "Zod" }, { name: "Argon2id" },
  ] },
  { label: "Infra & cloud", items: [
    { name: "Docker", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg" }, { name: "MinIO" }, { name: "AWS Lambda · lab", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original.svg" }, { name: "AWS S3 · lab", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original.svg" }, { name: "Amazon SQS", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original.svg" },
    { name: "API Gateway" }, { name: "Caching" }, { name: "Queues" },
  ] },
  { label: "Frontend & mobile", items: [
    { name: "React", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" }, { name: "Next.js", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nextjs/nextjs-original.svg" }, { name: "Tailwind CSS", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" }, { name: "Radix UI" },
    { name: "React Native", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" }, { name: "Expo", iconUrl: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/expo/expo-original.svg" }, { name: "Sanity" },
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
