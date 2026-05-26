export const siteConfig = {
  email: "kmaram7007@outlook.com",
} as const;

export const heroWords = [
  "Kafka",
  "Spring",
  "React",
  "AWS",
  "LLMs",
  "RAG",
  "Distributed Systems",
  "Microservices",
] as const;

export const heroRoles = [
  "Software Engineer",
  "Full Stack Developer",
  "Backend Engineer",
] as const;

export const experiences = [
  {
    id: "bluehorse",
    company: "Blue Horse Digital",
    role: "Full Stack Developer",
    period: "Feb 2026 to May 2026",
    hook: "When the backend sprints, the UI has to keep up",
    narrative:
      "Full stack work on an event discovery product. Data moved fast on the backend, so the frontend could not afford to lag behind. React on the surface, GraphQL and RxJS wiring everything together underneath. Also shipped AI powered discovery: semantic search and real time recommendations fed by LLM and embedding pipelines, with the same obsession over latency and reliability as every other feature.",
    domains: ["React UI", "AI powered search", "GraphQL", "Real time data"],
    ambient: ["React", "AI", "GraphQL"],
  },
  {
    id: "hexaware",
    company: "Hexaware",
    role: "Backend Engineer",
    period: "Dec 2024 to Dec 2025",
    hook: "APIs that breathe under pressure",
    narrative:
      "Production APIs with real concurrent traffic. My work sat on the request path: how services behave when load spikes, how data gets fetched without choking the database, how failures get caught before they cascade. Started integrating LLM backed features into live services too: wrapping model calls behind APIs, handling streaming responses, and making sure AI latency did not tank the rest of the stack.",
    domains: ["REST APIs", "LLM integration", "Streaming inference", "Failure handling"],
    ambient: ["APIs", "LLMs", "Scale"],
  },
  {
    id: "ibm",
    company: "IBM",
    role: "Software Engineer",
    period: "Jun 2022 to Dec 2023",
    hook: "Living inside the event stream",
    narrative:
      "Most of my time went into Kafka pipelines and the systems around them. Tracing events through production, figuring out why a consumer group lagged at 2 AM, tightening retry paths so bad data never poisoned downstream services. It was backend engineering at enterprise scale: less about shipping features fast, more about making sure what already existed did not break when the world got loud.",
    domains: ["Event streaming", "Pipeline reliability", "Production debugging", "Java backend"],
    ambient: ["Kafka", "Events", "Java"],
  },
] as const;

export const projects = [
  {
    id: "payment-api",
    title: "Payment Processing API",
    subtitle: "Distributed transaction handling",
    description:
      "Built around idempotent requests, retry logic, and keeping payment state consistent when any step in the chain fails. Focused on the backend orchestration layer, not the UI.",
    layers: ["Gateway", "Orchestrator", "Ledger", "Settlement"],
    stack: ["Java", "Spring", "Kafka"],
  },
  {
    id: "rate-limiter",
    title: "Rate Limiting Service",
    subtitle: "Shared traffic control",
    description:
      "Centralized rate limiter using Redis sliding windows. One place to define policies, one place to decide allow or deny before bad traffic hits core services.",
    layers: ["Edge", "Limiter", "Redis", "Policy"],
    stack: ["Redis", "Java", "Docker"],
  },
  {
    id: "job-scheduler",
    title: "Job Scheduler",
    subtitle: "Background work that finishes",
    description:
      "Distributed scheduler with retry backoff, dead letter handling, and visibility into stuck jobs. Built for the case where a worker dies mid task and nothing gets lost.",
    layers: ["Scheduler", "Queue", "Workers", "Monitor"],
    stack: ["Java", "PostgreSQL", "Redis"],
  },
  {
    id: "llm-gateway",
    title: "LLM Gateway Service",
    subtitle: "AI inference in production",
    description:
      "Backend layer for LLM calls in product features. Streaming responses to the client, token budgeting, response caching, and fallbacks when models slow down or rate limit. AI treated like any other service dependency.",
    layers: ["Gateway", "LLM Router", "Cache", "Stream"],
    stack: ["Python", "Redis", "OpenAI API"],
  },
] as const;

export const skillGroups = [
  {
    id: "languages",
    label: "Languages",
    items: ["Java", "TypeScript", "Python"],
  },
  {
    id: "backend",
    label: "Backend",
    items: ["Spring Boot", "Kafka", "REST APIs", "GraphQL"],
  },
  {
    id: "frontend",
    label: "Frontend",
    items: ["React", "RxJS", "HTML/CSS"],
  },
  {
    id: "cloud",
    label: "Cloud & DevOps",
    items: ["AWS", "Docker", "CI/CD", "Linux"],
  },
  {
    id: "data",
    label: "Data & Storage",
    items: ["PostgreSQL", "Redis", "MongoDB"],
  },
  {
    id: "ai",
    label: "AI & ML",
    items: [
      "LLM APIs (OpenAI, Anthropic)",
      "RAG pipelines",
      "Embeddings & vector search",
      "Streaming inference",
      "Prompt engineering",
    ],
  },
] as const;

export const education = [
  {
    id: "gmu",
    institution: "George Mason University",
    degree: "Master of Science, Computer Science",
    period: "Graduate",
    story:
      "Where I went deep on algorithms, concurrency, systems design, and machine learning fundamentals. The theory behind the production work, including the AI systems I build today.",
  },
  {
    id: "jntu",
    institution: "Jawaharlal Nehru Technological University, Kakinada",
    degree: "Bachelor of Technology, Computer Science",
    period: "Undergraduate",
    story:
      "Foundation in computer science. Data structures, programming, and the first principles everything else builds on.",
  },
] as const;
