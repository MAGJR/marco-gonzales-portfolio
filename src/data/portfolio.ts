import type { Experience, Project } from "@/types/portfolio";

export const profile = {
  name: "Marco Gonzales",
  role: "Engenheiro de software com foco em backend",
  intro:
    "Trabalho principalmente com Node.js e TypeScript, da definição da arquitetura à implementação de APIs, integrações e processamento assíncrono. Também desenvolvo em C#/.NET e React.",
  github: "https://github.com/MAGJR",
  linkedin: "https://www.linkedin.com/in/marco-antonio-gonzales-junior-25b145218/",
  email: "junin15z33@gmail.com",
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
    highlights: ["▸ Conduzi decisões de arquitetura e implementação para produtos B2B, APIs e serviços distribuídos, mantendo contratos, filas e autenticação consistentes entre serviços.", "▸ Estruturei soluções com infraestrutura containerizada, limites claros entre componentes e workers assíncronos, reduzindo acoplamento e risco operacional.", "▸ Transformei problemas de integração e entrega em contratos, testes e fluxos de recuperação, tornando a evolução dos sistemas mais previsível."],
  },
  {
    period: "2026",
    title: "MAG · AI Engineer",
    company: "Produto corporativo",
    description: "API em Node.js/TypeScript/Fastify com Prisma, PostgreSQL e Neo4j; validação Zod, autenticação JWT/RBAC, auditoria, Docker e runtimes isolados.",
    highlights: ["▸ Aumentei a confiabilidade dos webhooks Stripe validando a assinatura antes de interpretar o payload e rejeitando eventos inválidos.", "▸ Evitei reprocessamentos duplicados com deduplicação por ID de evento e processamento idempotente, mantendo as integrações previsíveis em retries.", "▸ Reduzi o raio de falha entre tenants com runtimes, volumes, configurações e conexões Neo4j isolados por tenant, apoiados por health checks e provisionamento automatizado.", "▸ Fortaleci mudanças de backend com validação de schemas, testes de contrato e testes end-to-end de autenticação, RBAC, integrações e workers."],
  },
  {
    period: "mar — nov/2026",
    title: "ChronosX · Backend & Systems",
    company: "Produto web e desktop",
    description: "Ecossistema Windows offline-first com Agent Service, .NET/WebView2 e React, SQLite local, ASP.NET Core, EF Core, PostgreSQL e Hangfire; fila persistente e ingestão idempotente.",
    highlights: ["▸ Garanti a retomada de uploads após falhas de rede ou reinicialização do agente com SQLite, Outbox transacional, retry com backoff e confirmação idempotente no backend.", "▸ Evitei perda de eventos ao persistir entidade e mensagem de sincronização na mesma transação, mantendo a fila local até o servidor confirmar o recebimento.", "▸ Eliminei stalls de até cerca de um minuto na tela de atividades ao trocar três chamadas concorrentes que atingiam o rate limit por requisições sequenciais, evitando retries acumulados de 429.", "▸ Tornei jobs de agregação, retenção e relatórios recuperáveis após restart usando Hangfire com persistência, retries automáticos, filas e dashboard operacional."],
  },
  {
    period: "2026",
    title: "Backend Engineer · Mobile",
    company: "AstroLovers",
    description: "Arquitetura e implementação de cinco microsserviços Node.js/TypeScript: Core, Feed, Chat, Media e Notifications, com Redis/BullMQ, Socket.IO, Docker, MinIO e Firebase Cloud Messaging.",
    highlights: ["▸ Desacoplei a recomposição de recomendações da leitura do feed usando Redis e BullMQ para processar o cálculo de forma assíncrona.", "▸ Aumentei a confiabilidade do chat confirmando mensagens somente depois da persistência, com Socket.IO para a entrega em tempo real.", "▸ Evitei que uploads grandes atravessassem a API gerando presigned URLs para S3/MinIO e enviando o arquivo diretamente ao storage.", "▸ Mantive processamento pesado fora do request com workers BullMQ para extração de metadados e limpeza, além de endpoints batch e paginação por cursor."],
  },
  {
    period: "2025",
    title: "Full Stack Developer",
    company: "Solarfy",
    description: "Aplicação Next.js/TypeScript com Prisma, Neon PostgreSQL, Better Auth, Tailwind e Radix UI, estruturada por domínios com DDD.",
    highlights: ["▸ Reduzi chamadas pagas e o tempo de resposta da telemetria com cache read-through de 24 horas, após analisar o padrão de consultas da API.", "▸ Transformei os dados de telemetria em KPIs e dashboards para concentrar leituras recorrentes e facilitar o acompanhamento operacional."],
  },
  {
    period: "2024 — 2025",
    title: "AI Software Engineer",
    company: "Loex",
    description: "Funcionalidades em Next.js para criar e analisar campanhas no Google Ads, integrando modelos de IA via Function Calling e organizando componentes e domínios com DDD.",
    highlights: ["▸ Integrei modelos de IA aos fluxos de criação e análise de campanhas no Google Ads usando Function Calling em Next.js.", "▸ Organizei componentes e domínios com princípios de DDD, reduzindo responsabilidades espalhadas no frontend e facilitando a manutenção."],
  },
  {
    period: "2024 — 2025",
    title: "Software Architect / Developer",
    company: "Original Couros",
    description: "Aplicação full stack em Next.js com arquitetura monolítica, DDD, TDD e SOLID, integrada ao Sanity, Bling e Melhor Envio, com ISR para entrega de conteúdo.",
    highlights: ["▸ Integrei conteúdo, catálogo e operações de e-commerce com Next.js, Sanity, Bling e Melhor Envio, usando ISR para entregar páginas atualizadas com eficiência.", "▸ Estruturei a aplicação com DDD, TDD e SOLID, isolando integrações externas e tornando a base mais testável e sustentável."],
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
  { label: "IA aplicada & agentes", items: [
    { name: "RAG" }, { name: "Embeddings" }, { name: "Bancos vetoriais" }, { name: "Fine-tuning" }, { name: "MCP" }, { name: "Graph RAG / Neo4j" }, { name: "AI guardrails" }, { name: "Políticas de tópicos proibidos" }, { name: "n8n" },
  ] },
  { label: "Integrações & plataformas", items: [
    { name: "Meta WhatsApp Cloud API", iconUrl: "https://cdn.simpleicons.org/whatsapp" }, { name: "Stripe", iconUrl: "https://cdn.simpleicons.org/stripe" }, { name: "Mercado Livre", iconUrl: "https://www.mercadolivre.com.br/favicon.ico" }, { name: "Mercado Pago", iconUrl: "https://cdn.simpleicons.org/mercadopago" }, { name: "iFood", iconUrl: "https://cdn.simpleicons.org/ifood" },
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
    { name: "Git" }, { name: "GitHub" }, { name: "GitHub Actions" }, { name: "CI/CD" }, { name: "Claude Code" }, { name: "OpenAI Codex" }, { name: "Cursor" }, { name: "Z.AI" },
    { name: "Organização de features" },
  ] },
];

export const platformExperience = [
  "Publicação na Google Play Store",
  "Publicação na Apple App Store",
];
