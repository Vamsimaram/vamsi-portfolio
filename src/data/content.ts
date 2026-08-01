/* ============================================================
   Vamsi Maram — Engineering, streaming.
   ============================================================
   A catalogue of engineering stories. Every fact is real:
   companies, dates, tech, schools. No fake metrics, no invented
   screenshots. Copy is written in a documentary voice — describing
   real systems and the real patterns behind them.
   ============================================================ */

export const siteConfig = {
  name: "Vamsi Maram",
  shortName: "V. Maram",
  email: "vamsimaram7007@outlook.com",
  phone: "+1 (571) 628-2168",
  portfolio: "https://vamsimaram.com/",
  // Drop a PDF at public/resume.pdf and set this to "/resume.pdf" to light up
  // the Résumé buttons.
  resumeUrl: "",
  socials: {
    linkedin: "https://www.linkedin.com/in/vamsi-krishna-m-a65748419/",
    leetcode: "https://leetcode.com/u/vmaram09/",
    github: "", // e.g. "https://github.com/…"
  },
} as const;

/* --- RECRUITER MODE ---------------------------------------- *
 * The 2-minute executive brief. All values real or directly
 * derived from the experience below — no invented metrics.
 * -------------------------------------------------------------- */

export const recruiter = {
  role: "Software Engineer",
  years: "3",
  headline:
    "Software engineer building reliable backend services, distributed systems, and full-stack products — from Kafka event pipelines to React interfaces.",
  summary:
    "Three years across backend, distributed systems, and full-stack work: Spring Boot APIs under real concurrency, event-driven systems on Kafka, and React front ends — always with an eye on systems that stay correct and fast under load.",
  coreStack: [
    "Java",
    "Python",
    "TypeScript",
    "Spring Boot",
    "Kafka",
    "React",
    "AWS",
    "Docker",
    "PostgreSQL",
    "Redis",
  ],
} as const;

// Metric cards — honest counts derived from the catalogue + experience.
export const metrics = [
  { label: "Years of experience", value: "3" },
  { label: "Companies", value: "3" },
  { label: "Production systems", value: "4" },
  { label: "System designs", value: "6" },
] as const;

// Grouped skill badges for the recruiter view (strongest first).
export const skillGroups = [
  { group: "Languages", items: ["Java", "Python", "JavaScript", "TypeScript", "SQL"] },
  { group: "Frameworks & Libraries", items: ["Spring Boot", "Hibernate", "JPA", "FastAPI", "React", "RxJS", "Redux Toolkit"] },
  { group: "Databases & Messaging", items: ["PostgreSQL", "MySQL", "Redis", "Kafka"] },
  { group: "Cloud & Tools", items: ["AWS", "Azure", "Docker", "Linux", "Git", "CI/CD"] },
  { group: "Testing", items: ["JUnit", "Mockito", "Jest", "React Testing Library"] },
  { group: "Concepts", items: ["Distributed Systems", "REST APIs", "Microservices", "Concurrency", "Caching", "Fault Tolerance"] },
] as const;

// From the résumé — real and verifiable.
export const certifications: { name: string; issuer: string }[] = [
  { name: "AWS Certified Solutions Architect – Associate", issuer: "Amazon Web Services" },
];

/* --- LANDING (cinematic entry) ----------------------------- */

export const landing = {
  greeting: "Hi, I'm",
  // The name is the hero, revealed line by line; the period carries a copper accent.
  titleLines: ["Vamsi", "Maram."],
  intro:
    "A software engineer building reliable backend services, distributed systems, and full-stack products — most interested in what happens when systems get loud.",
  playLabel: "Start browsing",
  metaLeft: "SOFTWARE ENGINEER",
  metaRight: "BACKEND · DISTRIBUTED SYSTEMS · AI",
} as const;

/* --- NAV --------------------------------------------------- */

// Home lives as the logo mark; Contact lives as the right-side CTA. Neither
// is repeated here.
export const navItems = [
  { id: "stories", label: "Case Studies" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "lab", label: "Lab" },
  { id: "about", label: "About" },
] as const;

/* --- DOMAINS (skills as filterable engineering domains) ---- */

export const domains = [
  {
    id: "backend",
    label: "Backend Engineering",
    blurb: "Services, APIs, and the request paths that hold under load.",
  },
  {
    id: "distributed",
    label: "Distributed Systems",
    blurb: "Event streams, queues, and consistency when parts fail.",
  },
  {
    id: "ai",
    label: "AI & LLMs",
    blurb: "Model calls treated like any other dependency — budgeted and streamed.",
  },
  {
    id: "data",
    label: "Data & Caching",
    blurb: "Reads that don't choke the database; state that survives restarts.",
  },
  {
    id: "cloud",
    label: "Cloud & DevOps",
    blurb: "Containers, pipelines, and the boring machinery that keeps it up.",
  },
] as const;

export type DomainId = (typeof domains)[number]["id"];

/* --- THE LAB (interactive demos + deep dives) -------------- *
 * "demo" cards open a real, in-browser interactive demo (honest
 * INTERACTIVE badge). "story" cards open an existing case study.
 * Nothing here claims live infra that doesn't exist.
 * -------------------------------------------------------------- */

export const labItems = [
  {
    id: "ratelimiter",
    kind: "demo",
    icon: "gauge",
    badge: "INTERACTIVE",
    title: "Rate Limiter",
    subtitle: "Token bucket, running in your browser",
    accent: "#c66a3c",
  },
  {
    id: "backoff",
    kind: "demo",
    icon: "retry",
    badge: "INTERACTIVE",
    title: "Retry & Backoff",
    subtitle: "Watch failures back off, then recover",
    accent: "#5f7fa8",
  },
  {
    id: "cache",
    kind: "demo",
    icon: "database",
    badge: "INTERACTIVE",
    title: "Cache vs Origin",
    subtitle: "Hit fast, miss slow — live hit-rate",
    accent: "#5c9a7c",
  },
  {
    id: "hashing",
    kind: "demo",
    icon: "ring",
    badge: "INTERACTIVE",
    title: "Consistent Hashing",
    subtitle: "Add a node, watch keys move",
    accent: "#8a6cc4",
  },
  {
    id: "loadbalancer",
    kind: "demo",
    icon: "balance",
    badge: "INTERACTIVE",
    title: "Load Balancer",
    subtitle: "Round-robin vs least-connections",
    accent: "#4f8a99",
  },
  {
    id: "payment",
    kind: "story",
    icon: "shield",
    badge: "CASE STUDY",
    title: "Idempotency",
    subtitle: "Money charged exactly once",
    accent: "#c66a3c",
  },
  {
    id: "notifications",
    kind: "story",
    icon: "broadcast",
    badge: "CONCEPT",
    title: "Event Fan-out",
    subtitle: "One event, many channels, exactly once",
    accent: "#4f8a99",
  },
  {
    id: "rag-search",
    kind: "story",
    icon: "search",
    badge: "CONCEPT",
    title: "RAG Search",
    subtitle: "Answers grounded in real sources",
    accent: "#6d78c4",
  },
] as const;

/* --- STORIES (projects as documentaries) ------------------- *
 * Each story is a full case study. `accent` drives the generative
 * cover art + hero. `flowRow` is the y-lane each node sits on in the
 * architecture diagram. All architecture copy describes real backend
 * patterns; nothing here claims a metric that wasn't measured.
 * -------------------------------------------------------------- */

export const stories = [
  {
    id: "payment",
    title: "Payment Settlement Engine",
    subtitle: "Money that can't be charged twice",
    role: "Backend Engineer",
    duration: "Idempotency · Data Consistency · Fault Tolerance",
    domains: ["backend", "distributed"] as DomainId[],
    accent: "#c66a3c", // copper
    cover: "ledger",
    kind: "shipped",
    hero: true,
    featured: true,
    // Progressive hover reveal (problem → solution → impact)
    problemLine: "A network failure at the wrong moment can double-charge a customer — or lose a payment silently.",
    solutionLine: "Engineered an idempotent transaction path over an explicit orchestration state machine, so any step can retry without re-applying an effect.",
    impactLine: "Any leg can fail and recover without ever breaking ledger consistency or charging twice.",
    // Case study
    logline:
      "A settlement layer built so that failure is expected, not exceptional — every step can retry without the customer ever paying twice.",
    problem: {
      business:
        "Payments move money. The two unacceptable outcomes are charging a customer twice and losing a payment silently — both destroy trust and both are easy to cause with a naive retry.",
      constraints:
        "Any network call in the chain can time out, succeed-but-not-respond, or fail after a partial write. The system has to stay correct across all of those.",
      whyExistingFailed:
        "A plain retry re-runs side effects. Without idempotency, the safe-looking act of trying again is exactly what creates the double charge.",
      goal:
        "Make every operation safe to repeat, and make the overall transaction converge to one correct outcome no matter where it was interrupted.",
    },
    architecture: {
      nodes: [
        { id: "client", label: "Client", tech: "HTTPS", row: 0, purpose: "Initiates a payment request with an idempotency key.", why: "The key is the contract: the same key always maps to the same result." },
        { id: "gateway", label: "API Gateway", tech: "Service", row: 0, purpose: "Validates, authenticates, and de-duplicates by idempotency key.", why: "Duplicates are rejected here before they ever reach money-moving code." },
        { id: "orchestrator", label: "Orchestrator", tech: "State machine", row: 0, purpose: "Drives the payment through its steps as an explicit state machine.", why: "Explicit states mean an interrupted payment can always be resumed from where it stopped." },
        { id: "ledger", label: "Ledger", tech: "Durable store", row: 1, purpose: "Records every state transition as an append-only fact.", why: "The ledger is the source of truth; nothing is 'done' until it's written here." },
        { id: "queue", label: "Event Log", tech: "Event stream", row: 1, purpose: "Publishes settlement events for downstream consumers.", why: "Decouples settlement from everything that reacts to it." },
        { id: "settlement", label: "Settlement", tech: "Worker", row: 0, purpose: "Finalizes the transfer and marks the payment complete.", why: "Runs only after the ledger confirms the transaction is safe to settle." },
      ],
      edges: [
        ["client", "gateway"],
        ["gateway", "orchestrator"],
        ["orchestrator", "ledger"],
        ["orchestrator", "queue"],
        ["orchestrator", "settlement"],
        ["queue", "settlement"],
      ],
      flow: ["client", "gateway", "orchestrator", "ledger", "settlement"],
    },
    chapters: [
      { title: "Idempotency as the contract", body: "Every request carries a key. The gateway records it before doing anything else, so a repeat of the same request returns the original outcome instead of running the side effect again. This single decision removes an entire class of double-charge bugs." },
      { title: "The orchestrator is a state machine", body: "Rather than a tangle of if-statements, the payment moves through named states. When a worker dies mid-flight, recovery is just: read the last state, continue. There's no guessing about what already happened." },
      { title: "The ledger is the truth", body: "Nothing is considered done until it's an append-only fact in the ledger. Downstream systems read the ledger, not the in-memory state, so a crash between steps never leaves the world in a lie." },
    ],
    stack: [
      { name: "Idempotent request path", role: "Every write carries a key, so a retry can never double-apply." },
      { name: "Orchestration state machine", role: "Explicit states make an interrupted payment resumable, not lost." },
      { name: "Append-only ledger", role: "A single source of truth — nothing is done until it's committed here." },
      { name: "Event-driven settlement", role: "Downstream consumers react to settlement without coupling to it." },
    ],
    state: "In production",
    links: { source: "", demo: "" },
  },
  {
    id: "rate-limiter",
    title: "Rate Limiting Service",
    subtitle: "One gate in front of everything",
    role: "Backend Engineer",
    duration: "Low Latency · Traffic Shaping · Distributed Coordination",
    domains: ["backend", "data"] as DomainId[],
    accent: "#b8503f", // clay red
    cover: "network",
    kind: "shipped",
    hero: false,
    featured: true,
    problemLine: "A handful of abusive callers can saturate a service and degrade it for everyone behind it.",
    solutionLine: "Designed an edge sliding-window rate limiter to absorb burst traffic and protect downstream services from degradation.",
    impactLine: "Abusive traffic is turned away at the perimeter before it ever costs a real service capacity.",
    logline:
      "A single, shared gate that decides who gets through — so every service behind it can assume the traffic it sees is traffic worth serving.",
    problem: {
      business:
        "A handful of abusive clients can degrade a service for everyone else. Left unchecked, one caller's burst becomes everyone's outage.",
      constraints:
        "The limit has to be consistent across many instances of a service — a per-process counter is useless when there are ten processes.",
      whyExistingFailed:
        "In-memory limits don't coordinate. Ten instances each allowing 'the limit' means the real limit is ten times higher than intended.",
      goal:
        "One shared decision point, one place policies live, and a verdict fast enough to sit in the hot path of every request.",
    },
    architecture: {
      nodes: [
        { id: "client", label: "Callers", tech: "HTTP", row: 0, purpose: "Traffic of every kind — legitimate and abusive.", why: "The system can't trust any caller by default." },
        { id: "edge", label: "Edge", tech: "Gateway", row: 0, purpose: "Every request passes through one perimeter.", why: "A single choke point is the only way to enforce a shared limit." },
        { id: "limiter", label: "Limiter", tech: "Service", row: 0, purpose: "Asks the shared store whether this caller is within their window.", why: "The allow/deny decision lives in exactly one place." },
        { id: "redis", label: "Counter store", tech: "Sliding window", row: 1, purpose: "Holds per-caller counters in a sliding time window.", why: "Shared, fast, and atomic — the same verdict for every instance." },
        { id: "policy", label: "Policy", tech: "Config", row: 1, purpose: "Defines limits per caller class in one place.", why: "Changing a limit is a config change, not a redeploy of every service." },
        { id: "service", label: "Service", tech: "Downstream", row: 0, purpose: "Only sees traffic that already passed the gate.", why: "It can spend its capacity on requests worth serving." },
      ],
      edges: [
        ["client", "edge"],
        ["edge", "limiter"],
        ["limiter", "redis"],
        ["limiter", "policy"],
        ["limiter", "service"],
      ],
      flow: ["client", "edge", "limiter", "redis", "service"],
    },
    chapters: [
      { title: "Why a sliding window", body: "Fixed windows let a caller burst at the boundary — all their budget at 11:59:59, all of it again at 12:00:00. A sliding window smooths that out by always looking at the trailing interval, so the limit means what it says." },
      { title: "One place for policy", body: "Limits live in configuration, keyed by caller class. Tightening a noisy client is a config change that takes effect everywhere at once — no service redeploys, no drift between instances." },
      { title: "Fast enough for the hot path", body: "The check is a single atomic operation against a shared in-memory store. It has to be — it runs on every request, so it can't be the thing that slows requests down." },
    ],
    stack: [
      { name: "Edge enforcement point", role: "One perimeter every request passes through, so the limit is real." },
      { name: "Sliding-window counters", role: "Shared, atomic counters that give every instance the same verdict." },
      { name: "Centralized policy", role: "Limits live in one place; tightening a caller is a config change, not a redeploy." },
    ],
    state: "In production",
    links: { source: "", demo: "" },
  },
  {
    id: "job-scheduler",
    title: "Job Scheduler",
    subtitle: "Background work that actually finishes",
    role: "Backend Engineer",
    duration: "Fault Tolerance · Exactly-Once · Durable State",
    domains: ["distributed", "data"] as DomainId[],
    accent: "#5c9a7c", // emerald
    cover: "queue",
    kind: "shipped",
    hero: false,
    featured: false,
    problemLine: "When a worker dies mid-task, naive queues drop the job silently — nobody notices until a customer does.",
    solutionLine: "Built a distributed scheduler with leased execution, retry backoff, and dead-letter capture for work that can't complete.",
    impactLine: "A mid-job crash becomes a recoverable delay, never silent data loss.",
    logline:
      "A scheduler designed around the night a worker dies mid-task, because that's the case that actually loses data if nobody planned for it.",
    problem: {
      business:
        "Background jobs run the unglamorous half of a product — emails, exports, cleanup. When one silently fails, nobody notices until a customer does.",
      constraints:
        "Workers crash. Deploys interrupt them. A job that was 'picked up' by a worker that then died must not vanish.",
      whyExistingFailed:
        "A naive queue marks a job as taken and moves on. If the worker dies, the job is neither done nor available — it's just gone.",
      goal:
        "Guarantee that every job either completes or is visibly parked for a human — never silently dropped.",
    },
    architecture: {
      nodes: [
        { id: "scheduler", label: "Scheduler", tech: "Service", row: 0, purpose: "Decides what runs and when, with backoff on failure.", why: "Backoff stops a failing job from hammering the system in a tight loop." },
        { id: "queue", label: "Queue", tech: "Durable store", row: 0, purpose: "Durable record of every job and its current state.", why: "Durability is the whole point — a queue in memory dies with the process." },
        { id: "workers", label: "Workers", tech: "Pool", row: 0, purpose: "Lease a job, do the work, and confirm completion.", why: "A lease means a dead worker's job returns to the queue instead of vanishing." },
        { id: "redis", label: "Locks", tech: "Lease store", row: 1, purpose: "Coordinates leases so two workers never take the same job.", why: "Exactly-once handling starts with never handing a job to two workers." },
        { id: "dlq", label: "Dead-Letter", tech: "Table", row: 1, purpose: "Holds jobs that failed too many times, for a human to see.", why: "Visible failure beats silent loss every single time." },
      ],
      edges: [
        ["scheduler", "queue"],
        ["queue", "workers"],
        ["workers", "redis"],
        ["workers", "dlq"],
        ["queue", "dlq"],
      ],
      flow: ["scheduler", "queue", "workers", "dlq"],
    },
    chapters: [
      { title: "Leases, not grabs", body: "A worker leases a job for a bounded time instead of taking it outright. If the worker dies, the lease expires and the job becomes available again — the crash becomes a delay, not a loss." },
      { title: "Backoff on retry", body: "A job that fails is retried, but with growing delay. That keeps a persistently-broken job from spinning in a tight loop and starving healthy work behind it." },
      { title: "Dead-letter over silence", body: "After enough failures, a job moves to a dead-letter table where a human can see it. The system's promise isn't 'nothing fails' — it's 'nothing fails invisibly.'" },
    ],
    stack: [
      { name: "Durable job store", role: "Every job and its state survive a process restart." },
      { name: "Leased execution", role: "A dead worker's lease expires and its job returns to the queue." },
      { name: "Retry with backoff", role: "Failing jobs retry with growing delay instead of hot-looping." },
      { name: "Dead-letter capture", role: "Work that can't complete is parked visibly, never dropped." },
    ],
    state: "In production",
    links: { source: "", demo: "" },
  },
  {
    id: "llm-gateway",
    title: "LLM Gateway Service",
    subtitle: "AI treated like any other dependency",
    role: "Backend Engineer",
    duration: "Resilience · Low Latency · Graceful Degradation",
    domains: ["ai", "backend"] as DomainId[],
    accent: "#8a6cc4", // muted violet
    cover: "neural",
    kind: "shipped",
    hero: false,
    featured: true,
    problemLine: "When a model provider slows or rate-limits, a naive integration drags the whole product down with it.",
    solutionLine: "Fronted model calls with a gateway that budgets, caches, streams, and fails over behind one stable interface.",
    impactLine: "The product keeps answering within budget even when the model is having its worst day.",
    logline:
      "A backend that sits in front of model calls and treats them like what they are — a dependency that's sometimes slow, sometimes down, and never allowed to take the product with it.",
    problem: {
      business:
        "Model providers rate-limit, slow down, and occasionally fall over. If your product calls them naively, their bad day becomes your bad day.",
      constraints:
        "Responses can be long and slow. Costs scale with tokens. And latency budgets don't relax just because a model is involved.",
      whyExistingFailed:
        "Calling the provider directly from product code couples every feature to the provider's reliability and hides cost until the bill arrives.",
      goal:
        "One place that owns model calls — streaming them, budgeting them, caching what repeats, and falling back gracefully when the provider struggles.",
    },
    architecture: {
      nodes: [
        { id: "client", label: "Product", tech: "App", row: 0, purpose: "Asks for a completion without knowing which model answers.", why: "Product code shouldn't carry provider-specific reliability logic." },
        { id: "gateway", label: "Gateway", tech: "Service", row: 0, purpose: "Owns every model call and its budget.", why: "One owner means one place to enforce cost and latency rules." },
        { id: "router", label: "Router", tech: "Policy", row: 0, purpose: "Chooses a provider and a fallback for each request.", why: "When the primary struggles, the fallback keeps answers flowing." },
        { id: "cache", label: "Cache", tech: "Cache store", row: 1, purpose: "Serves repeat prompts without paying for them twice.", why: "The cheapest model call is the one you don't make." },
        { id: "stream", label: "Stream", tech: "SSE", row: 0, purpose: "Streams tokens to the client as they arrive.", why: "A long answer feels fast when it starts immediately." },
      ],
      edges: [
        ["client", "gateway"],
        ["gateway", "router"],
        ["gateway", "cache"],
        ["router", "stream"],
        ["cache", "stream"],
        ["stream", "client"],
      ],
      flow: ["client", "gateway", "router", "stream", "client"],
    },
    chapters: [
      { title: "Stream first", body: "Long completions stream token by token, so the client sees words immediately instead of waiting for the whole answer. The same total time feels dramatically faster when it starts right away." },
      { title: "Budget every call", body: "Each request has a token budget. The gateway enforces it, so a runaway prompt can't quietly turn into a runaway bill — cost becomes a property the system controls, not a surprise." },
      { title: "Cache the deterministic", body: "Prompts that repeat get served from a cache. The cheapest, fastest, most reliable model call is the one you never have to make." },
      { title: "Fall back gracefully", body: "When a provider rate-limits or slows down, the router shifts to a fallback. The product keeps answering; it never learns that the primary was having a bad day." },
    ],
    stack: [
      { name: "Provider abstraction", role: "One interface in front of model calls; the product never binds to a vendor." },
      { name: "Token budgeting", role: "Per-request cost ceilings so a runaway prompt can't become a runaway bill." },
      { name: "Response caching", role: "Repeat prompts served instantly — the cheapest call is the one you skip." },
      { name: "Streaming + fallback", role: "Tokens stream as they arrive; a struggling provider fails over silently." },
    ],
    state: "In production",
    links: { source: "", demo: "" },
  },

  /* ---- CONCEPTS & EXPLORATIONS ---------------------------- *
   * System-design pieces, clearly labeled as concepts — NOT shipped
   * products. They show how I'd approach classic problems. No fake
   * metrics, no fake deployments, no company attribution.
   * ---------------------------------------------------------- */
  {
    id: "notifications",
    title: "Distributed Notification Platform",
    subtitle: "One event, many channels, exactly once",
    role: "System design",
    duration: "Event-Driven · Fan-Out · Idempotency",
    domains: ["distributed", "backend"] as DomainId[],
    accent: "#4f8a99",
    cover: "fanout",
    kind: "concept",
    hero: false,
    featured: false,
    problemLine: "One domain event must reach many channels exactly once, even as individual channels fail independently.",
    solutionLine: "Designed event-driven fan-out delivery with per-user deduplication, fully decoupled from the producing service.",
    impactLine: "A retry re-delivers safely, and a single channel outage never blocks the rest.",
    logline:
      "A design for turning a single domain event into many channel deliveries — fanned out, de-duplicated, and independent, so one slow channel never holds up the rest.",
    problem: {
      business:
        "Products send the same event across email, push, and SMS. Users hate duplicates, and a single failing channel shouldn't delay the others.",
      constraints:
        "Delivery has to be at-least-once at the transport but effectively exactly-once to the user, across channels that fail independently.",
      whyExistingFailed:
        "Sending inline from the producing service couples it to every channel's latency and failure mode, and retries there cause duplicate sends.",
      goal:
        "Decouple producing an event from delivering it, dedupe per user-and-event, and let each channel scale and fail on its own.",
    },
    architecture: {
      nodes: [
        { id: "event", label: "Event", tech: "Event log", row: 0, purpose: "A domain event is published once.", why: "The producer's job ends at 'it happened' — not 'it was delivered'." },
        { id: "router", label: "Router", tech: "Consumer", row: 0, purpose: "Reads the event and looks up user channel preferences.", why: "Preferences decide which channels even apply for this user." },
        { id: "dedupe", label: "Dedupe", tech: "Shared store", row: 1, purpose: "Drops repeats using an event-plus-user key.", why: "At-least-once transport becomes effectively once to the user." },
        { id: "email", label: "Email", tech: "Worker", row: 0, purpose: "Delivers via the email provider.", why: "Isolated so its latency can't stall push or SMS." },
        { id: "push", label: "Push", tech: "Worker", row: 1, purpose: "Delivers device push notifications.", why: "Own retry/backoff independent of other channels." },
      ],
      edges: [
        ["event", "router"],
        ["router", "dedupe"],
        ["router", "email"],
        ["router", "push"],
        ["dedupe", "email"],
        ["dedupe", "push"],
      ],
      flow: ["event", "router", "dedupe", "email"],
    },
    chapters: [
      { title: "Fan-out, not inline", body: "The producing service publishes one event and moves on. A router consumer decides which channels apply and hands work to per-channel workers. No product code ever waits on a delivery provider." },
      { title: "Dedupe on event + user", body: "Each delivery checks a dedupe key built from the event id and user id, held in a shared store. At-least-once transport plus a dedupe check gives the user effectively exactly-once — even when a worker retries." },
      { title: "Channels fail alone", body: "Email, push, and SMS are separate workers with their own backoff. An outage in one drains into its own retry queue while the others keep delivering." },
    ],
    stack: [
      { name: "Event-driven fan-out", role: "One published event, delivered independently to each channel." },
      { name: "Per-user dedupe", role: "At-least-once transport becomes effectively once to the user." },
      { name: "Isolated channel workers", role: "One channel's outage drains into its own retry queue, alone." },
    ],
    state: "Concept · system design",
    links: { source: "", demo: "" },
  },
  {
    id: "rag-search",
    title: "RAG Knowledge Search",
    subtitle: "Answers grounded in your own documents",
    role: "System design",
    duration: "Semantic Retrieval · Grounding · Relevance",
    domains: ["ai", "data"] as DomainId[],
    accent: "#6d78c4",
    cover: "vector",
    kind: "concept",
    hero: false,
    featured: false,
    problemLine: "An LLM answering from its own memory invents facts about your docs.",
    solutionLine: "Retrieve the relevant passages first, then let the model answer only from them.",
    impactLine: "Answers stay grounded in real sources, with citations back to the passage.",
    logline:
      "A retrieval-augmented design that grounds a model's answers in your own documents — retrieve first, rerank, then answer only from what was retrieved, with citations.",
    problem: {
      business:
        "Teams want to ask questions of their own knowledge base, but a raw LLM confidently invents answers it can't source.",
      constraints:
        "Documents change; answers must cite real passages; and retrieval has to be fast enough to sit in front of a chat response.",
      whyExistingFailed:
        "Prompting the model with the whole corpus doesn't fit the context window, and asking it to 'just answer' produces ungrounded, unciteable text.",
      goal:
        "Retrieve the few most relevant passages, rerank them, and constrain the model to answer only from that evidence — with links back to the source.",
    },
    architecture: {
      nodes: [
        { id: "query", label: "Query", tech: "App", row: 0, purpose: "A user question enters the pipeline.", why: "Everything downstream serves answering this one question well." },
        { id: "embed", label: "Embed", tech: "Model", row: 0, purpose: "Turns the query into a vector.", why: "Semantic search needs the question in the same space as the documents." },
        { id: "vector", label: "Vector DB", tech: "Index", row: 1, purpose: "Finds nearest passages by similarity.", why: "Approximate nearest-neighbor makes retrieval fast at scale." },
        { id: "rerank", label: "Rerank", tech: "Cross-enc", row: 0, purpose: "Reorders candidates by true relevance.", why: "Vector recall is broad; reranking sharpens precision before the model sees it." },
        { id: "answer", label: "Answer", tech: "LLM", row: 0, purpose: "Writes an answer from the retrieved passages only.", why: "Grounding the model in evidence is what stops it from inventing." },
      ],
      edges: [
        ["query", "embed"],
        ["embed", "vector"],
        ["vector", "rerank"],
        ["rerank", "answer"],
      ],
      flow: ["query", "embed", "vector", "rerank", "answer"],
    },
    chapters: [
      { title: "Retrieve before you answer", body: "The question is embedded and matched against a vector index of document chunks. The model never sees the whole corpus — only the handful of passages most likely to hold the answer." },
      { title: "Rerank for precision", body: "Vector search casts a wide net. A cross-encoder reranker then scores each candidate against the actual question, so the passages that reach the model are the ones that truly matter." },
      { title: "Ground and cite", body: "The model is instructed to answer only from the retrieved passages and to cite them. If the evidence isn't there, the honest answer is 'I don't know' — not a confident invention." },
    ],
    stack: [
      { name: "Embeddings", role: "Map queries and documents into one vector space." },
      { name: "Vector DB", role: "Approximate nearest-neighbor passage retrieval." },
      { name: "LLM", role: "Answers, constrained to the retrieved evidence." },
    ],
    state: "Concept · system design",
    links: { source: "", demo: "" },
  },
  {
    id: "feature-flags",
    title: "Feature Flag Service",
    subtitle: "Ship dark, roll out slow, kill fast",
    role: "System design",
    duration: "Feature Gating · Low Latency · Live Config",
    domains: ["backend"] as DomainId[],
    accent: "#c69a3c",
    cover: "toggle",
    kind: "concept",
    hero: false,
    featured: false,
    problemLine: "A risky feature needs a kill switch that works in seconds, not a redeploy.",
    solutionLine: "Central rules evaluated at the edge, cached, and pushed to SDKs live.",
    impactLine: "Roll out to 1% then 100% — or turn it off instantly — without shipping code.",
    logline:
      "A design for decoupling release from deploy: features ship dark, roll out by percentage or cohort, and can be killed in seconds — all without a redeploy.",
    problem: {
      business:
        "Releasing a feature by deploying it means every rollback is a redeploy. Risky changes need a faster safety valve.",
      constraints:
        "Flag checks happen on the hot path of every request, so evaluation must be near-instant and must not add a network hop per check.",
      whyExistingFailed:
        "Hardcoded config requires a redeploy to change, and a naive remote lookup per request adds latency to everything.",
      goal:
        "Evaluate targeting rules centrally, cache the decisions at the edge, and push updates to SDKs so a flag flips live.",
    },
    architecture: {
      nodes: [
        { id: "admin", label: "Console", tech: "UI", row: 0, purpose: "Where flags and targeting rules are defined.", why: "Non-engineers can flip a flag without touching code." },
        { id: "rules", label: "Rules", tech: "Engine", row: 0, purpose: "Evaluates who a flag is on for.", why: "Percentage and cohort targeting live in one consistent place." },
        { id: "cache", label: "Edge cache", tech: "In-memory store", row: 1, purpose: "Holds current flag state near the app.", why: "A flag check must be local and instant, not a network round-trip." },
        { id: "sdk", label: "SDK", tech: "Client", row: 0, purpose: "Evaluates flags in-process against cached rules.", why: "In-process checks keep the hot path free of per-request lookups." },
        { id: "stream", label: "Live push", tech: "Stream", row: 1, purpose: "Streams rule changes to every SDK.", why: "A kill switch has to take effect in seconds, everywhere." },
      ],
      edges: [
        ["admin", "rules"],
        ["rules", "cache"],
        ["cache", "sdk"],
        ["rules", "stream"],
        ["stream", "sdk"],
      ],
      flow: ["admin", "rules", "cache", "sdk"],
    },
    chapters: [
      { title: "Release ≠ deploy", body: "Code ships dark behind a flag that's off. Turning the feature on is a rule change, not a deploy — which means turning it off is just as fast." },
      { title: "Evaluate in-process", body: "SDKs cache the current rules and evaluate flags locally. A flag check costs a map lookup, not a network hop, so it's safe to put on the hottest paths." },
      { title: "Kill in seconds", body: "Rule changes stream to every SDK. When a rollout goes wrong, flipping the kill switch propagates in seconds — no redeploy, no waiting." },
    ],
    stack: [
      { name: "Rules engine", role: "Percentage and cohort targeting in one place." },
      { name: "Edge cache", role: "Current flag state held near the app, checked in-process." },
      { name: "In-process evaluation", role: "Flags resolve as a local lookup, kept fresh by a live stream." },
    ],
    state: "Concept · system design",
    links: { source: "", demo: "" },
  },
  {
    id: "analytics-pipeline",
    title: "Real-time Analytics Pipeline",
    subtitle: "From raw events to live dashboards",
    role: "System design",
    duration: "Event-Driven · Stream Processing · Real-Time",
    domains: ["distributed", "data"] as DomainId[],
    accent: "#4f9a86",
    cover: "stream",
    kind: "concept",
    hero: false,
    featured: false,
    problemLine: "Dashboards need fresh numbers, but re-querying raw events every time is too slow.",
    solutionLine: "Aggregate events in a streaming layer and serve pre-rolled metrics.",
    impactLine: "Dashboards read pre-aggregated rollups instead of scanning raw history.",
    logline:
      "A streaming design that turns a firehose of raw events into live, queryable metrics — aggregating in motion so dashboards read rollups, not raw history.",
    problem: {
      business:
        "Product and ops want live numbers. Computing them by scanning all raw events on every dashboard load doesn't hold up as volume grows.",
      constraints:
        "Events arrive continuously and out of order; dashboards want low-latency reads; and history can't be re-scanned per query.",
      whyExistingFailed:
        "Querying the raw event store directly gets slower as data grows, and nightly batch jobs make 'real-time' dashboards hours stale.",
      goal:
        "Aggregate in the stream as events arrive, store compact rollups, and let dashboards read those instead of raw events.",
    },
    architecture: {
      nodes: [
        { id: "ingest", label: "Ingest", tech: "Event log", row: 0, purpose: "Accepts the raw event firehose.", why: "A durable log absorbs bursts and decouples producers from processing." },
        { id: "stream", label: "Stream", tech: "Processor", row: 0, purpose: "Aggregates events into windowed metrics.", why: "Computing in motion means the answer is ready before it's asked for." },
        { id: "store", label: "Rollups", tech: "Columnar store", row: 1, purpose: "Stores compact pre-aggregated metrics.", why: "Dashboards read small rollups, not the full event history." },
        { id: "api", label: "Query API", tech: "Service", row: 0, purpose: "Serves metrics to dashboards.", why: "A thin read layer keeps dashboards fast and consistent." },
        { id: "dash", label: "Dashboard", tech: "Client", row: 0, purpose: "Displays live metrics.", why: "It reads rollups, so it stays fast as raw volume grows." },
      ],
      edges: [
        ["ingest", "stream"],
        ["stream", "store"],
        ["store", "api"],
        ["api", "dash"],
      ],
      flow: ["ingest", "stream", "store", "api", "dash"],
    },
    chapters: [
      { title: "Compute in motion", body: "Instead of storing everything and querying later, the stream processor aggregates events into windowed metrics as they arrive. The dashboard's answer is computed before anyone asks for it." },
      { title: "Read rollups, not raw", body: "Dashboards query compact pre-aggregated rollups. That read cost stays flat as raw event volume grows, which is the whole point of separating write-path from read-path." },
      { title: "Absorb the bursts", body: "A durable log at ingest soaks up traffic spikes and lets the processing layer catch up at its own pace, so a surge never drops events or stalls the dashboards." },
    ],
    stack: [
      { name: "Durable ingest log", role: "Absorbs the raw event firehose and decouples producers." },
      { name: "Stream processor", role: "Windowed aggregation in motion." },
      { name: "Pre-aggregated store", role: "Compact rollups for fast dashboard reads." },
    ],
    state: "Concept · system design",
    links: { source: "", demo: "" },
  },
  {
    id: "api-gateway",
    title: "API Gateway Platform",
    subtitle: "One front door for many services",
    role: "System design",
    duration: "Routing · Auth · Limits",
    domains: ["backend", "distributed"] as DomainId[],
    accent: "#5f7fa8",
    cover: "gateway",
    kind: "concept",
    hero: false,
    featured: false,
    problemLine: "Every service re-implementing auth, limits, and logging is duplicated risk.",
    solutionLine: "A gateway that owns cross-cutting concerns once, in front of everything.",
    impactLine: "Services focus on their domain; the edge handles the shared machinery.",
    logline:
      "A design for a single front door to a fleet of services — routing, authentication, rate limiting, and observability handled once at the edge instead of in every service.",
    problem: {
      business:
        "As services multiply, each one re-implements auth, rate limiting, and logging slightly differently — duplicated effort and inconsistent security.",
      constraints:
        "The gateway is on the path of every request, so it must add minimal latency and never become a single point of failure.",
      whyExistingFailed:
        "Cross-cutting logic scattered across services drifts out of sync; one service's weaker auth becomes everyone's problem.",
      goal:
        "Centralize the shared concerns at the edge, route to the right service, and let each service focus on its own domain.",
    },
    architecture: {
      nodes: [
        { id: "client", label: "Client", tech: "HTTP", row: 0, purpose: "Every external request enters here.", why: "A single entry point is what makes shared policy possible." },
        { id: "gateway", label: "Gateway", tech: "Edge", row: 0, purpose: "Owns auth, limits, and routing.", why: "Cross-cutting concerns live once, consistently, at the edge." },
        { id: "auth", label: "Auth", tech: "Service", row: 1, purpose: "Verifies identity and scopes.", why: "One trusted verdict on identity for every downstream service." },
        { id: "limit", label: "Rate limit", tech: "Shared store", row: 1, purpose: "Enforces per-caller quotas.", why: "Abuse is stopped at the door, before it reaches a real service." },
        { id: "services", label: "Services", tech: "Fleet", row: 0, purpose: "Handle their own domain logic only.", why: "Freed from re-implementing the shared machinery." },
      ],
      edges: [
        ["client", "gateway"],
        ["gateway", "auth"],
        ["gateway", "limit"],
        ["gateway", "services"],
      ],
      flow: ["client", "gateway", "auth", "services"],
    },
    chapters: [
      { title: "Shared concerns, once", body: "Authentication, rate limiting, and request logging are implemented a single time at the gateway. Every service inherits consistent behavior instead of each rolling its own." },
      { title: "Route by contract", body: "The gateway maps incoming paths to the service that owns them. Adding or moving a service is a routing change at the edge, not a client change." },
      { title: "Fail without becoming the failure", body: "Because it's on every request's path, the gateway is designed to be stateless and horizontally scaled, so it adds resilience rather than becoming the single point that takes everything down." },
    ],
    stack: [
      { name: "Gateway", role: "Routing plus cross-cutting policy at the edge." },
      { name: "Auth service", role: "One identity verdict for the whole fleet." },
      { name: "Shared rate-limit store", role: "Per-caller quotas enforced consistently across instances." },
    ],
    state: "Concept · system design",
    links: { source: "", demo: "" },
  },
  {
    id: "log-search",
    title: "Log Aggregation & Search",
    subtitle: "Find the one line that explains the outage",
    role: "System design",
    duration: "Ship · Index · Query",
    domains: ["data", "cloud"] as DomainId[],
    accent: "#9a7f5c",
    cover: "logstream",
    kind: "concept",
    hero: false,
    featured: false,
    problemLine: "Logs scattered across a hundred machines are useless during an incident.",
    solutionLine: "Ship every log to one place, index it, and make it searchable in seconds.",
    impactLine: "During an outage, the answer is one query away instead of a hundred SSH sessions.",
    logline:
      "A design for pulling logs off every machine into one searchable place — so during an incident the line that explains it is one query away, not a hundred SSH sessions.",
    problem: {
      business:
        "When something breaks, the explaining log line exists — but it's on one of a hundred machines, and nobody can find it fast enough.",
      constraints:
        "Log volume is huge and bursty; search has to stay fast; and shipping logs can't slow down the apps producing them.",
      whyExistingFailed:
        "Logging to local files means grepping machines one by one during the exact moment you can least afford the delay.",
      goal:
        "Ship logs off-box asynchronously, index them centrally, and make full-text search fast enough to use mid-incident.",
    },
    architecture: {
      nodes: [
        { id: "apps", label: "Apps", tech: "Agents", row: 0, purpose: "Emit structured logs and ship them off-box.", why: "Async shipping means logging never blocks the app." },
        { id: "buffer", label: "Buffer", tech: "Queue", row: 0, purpose: "Absorbs bursts of log volume.", why: "A spike in logs shouldn't drop lines or stall ingestion." },
        { id: "index", label: "Indexer", tech: "Search", row: 0, purpose: "Parses and indexes logs for full-text search.", why: "An index is what turns 'somewhere in a terabyte' into a fast query." },
        { id: "store", label: "Store", tech: "Tiered", row: 1, purpose: "Keeps recent logs hot, older logs cheap.", why: "You query recent logs constantly and old logs rarely." },
        { id: "query", label: "Search UI", tech: "Console", row: 0, purpose: "Where engineers search during incidents.", why: "The whole system exists to make this query fast." },
      ],
      edges: [
        ["apps", "buffer"],
        ["buffer", "index"],
        ["index", "store"],
        ["index", "query"],
        ["store", "query"],
      ],
      flow: ["apps", "buffer", "index", "query"],
    },
    chapters: [
      { title: "Ship, don't grep", body: "Agents push structured logs off each machine asynchronously. The app never waits on logging, and no one ever has to SSH into a box to read a file again." },
      { title: "Index for the bad day", body: "Logs are parsed and indexed centrally so full-text search returns in seconds. The index is the difference between finding the explaining line during the incident and finding it after." },
      { title: "Tier by age", body: "Recent logs stay hot and instantly searchable; older logs move to cheaper storage. Query patterns are heavily recent, so cost drops without losing the history." },
    ],
    stack: [
      { name: "Shipping agents", role: "Async, off-box log delivery." },
      { name: "Indexer", role: "Full-text index for fast search." },
      { name: "Tiered store", role: "Hot recent logs, cheap cold history." },
    ],
    state: "Concept · system design",
    links: { source: "", demo: "" },
  },
] as const;

export type Story = (typeof stories)[number];

/* --- SEASONS (experience as a documentary) ----------------- */

// Experience described at a high, architectural level — problems solved and
// solutions designed from a systems perspective. No tech-stack lists, no
// low-level bullets. `focus` holds problem→solution pairs; `achievements` are
// the compact high-level statements used in Recruiter Mode.
export const seasons = [
  {
    id: "pwc",
    season: "S3",
    company: "PwC",
    role: "Software Engineer",
    period: "May 2025 — Present",
    accent: "#5f7fa8",
    logline: "Engineering a product platform to be fast, measurable, and quick to evolve.",
    summary:
      "Own the architecture and performance of a high-traffic product platform. The work splits across two fronts: driving latency down so the platform stays responsive under real load, and building the internal leverage — a modular platform foundation, an experimentation capability, and automated delivery — that lets the product evolve quickly without regressing.",
    focus: [
      {
        problem:
          "Too much work sat on the critical path, and every new capability slowed the delivery lifecycle as complexity compounded.",
        solution:
          "Re-architected the platform around a modular, composable foundation that cut latency and shortened the feedback loop for every change that followed.",
      },
      {
        problem:
          "Changes were shipping without a dependable way to measure their real-world effect on users.",
        solution:
          "Built an experimentation capability so changes are validated against real usage before they ship — reducing drop-off and turning releases into measured bets, not guesses.",
      },
    ],
    achievements: [
      "Architected a high-traffic product platform, driving latency down so it stays responsive under real load.",
      "Established a modular platform foundation that accelerated the delivery lifecycle and shortened feedback loops.",
      "Built experimentation and automated delivery so changes ship measured, with regressions caught before release.",
    ],
  },
  {
    id: "ibm",
    season: "S2",
    company: "IBM",
    role: "Software Engineer",
    period: "Feb 2023 — Dec 2023",
    accent: "#c66a3c",
    logline: "High-concurrency systems that stay consistent under load.",
    summary:
      "Designed and optimized the performance of high-concurrency microservices, ensuring system-level transactional consistency as load climbed. The focus was correctness under concurrency — guaranteeing no operation is applied twice — paired with database efficiency and end-to-end observability that turned incident response from guesswork into a traceable path.",
    focus: [
      {
        problem:
          "Under heavy concurrent load, the same operation could be applied more than once, threatening the integrity of transactional data across services.",
        solution:
          "Designed idempotent request handling backed by a fast deduplication layer, so retries and concurrency never produced duplicate writes.",
      },
      {
        problem:
          "When something broke across distributed services, diagnosing the cause was slow, stretching incident response and time-to-repair.",
        solution:
          "Instrumented end-to-end distributed tracing and optimized database access patterns, giving incidents a clear causal path and cutting mean-time-to-repair.",
      },
    ],
    achievements: [
      "Designed and optimized high-concurrency microservices, holding transactional consistency as load scaled.",
      "Guaranteed correctness under concurrency through idempotent handling that prevents duplicate operations across services.",
      "Cut mean-time-to-repair by instrumenting end-to-end distributed tracing and streamlining data access under load.",
    ],
  },
  {
    id: "infosys",
    season: "S1",
    company: "Infosys",
    role: "Software Engineer",
    period: "Nov 2021 — Jan 2023",
    accent: "#5c9a7c",
    logline: "Real-time systems: fast under load, correct under failure.",
    summary:
      "Owned reliability and performance for real-time data systems absorbing very high daily event volume. Rebuilt ingestion around partitioned, parallel consumption to multiply throughput, and hardened asynchronous processing so failures recover on their own instead of cascading downstream — systems that stay fast under load, consistent under failure, and dependable across the full delivery lifecycle.",
    focus: [
      {
        problem:
          "Real-time pipelines had to keep pace with very high daily event volume without falling behind or destabilizing under bursty, uneven load.",
        solution:
          "Restructured ingestion around partitioned, parallel consumption, multiplying throughput several-fold while keeping progress and ordering predictable.",
      },
      {
        problem:
          "Asynchronous workloads failed intermittently, and unhandled faults threatened silent data loss and inconsistent downstream state.",
        solution:
          "Engineered resilient processing with graduated retry and backoff, so transient failures recover on their own and effective failure rates stay negligible.",
      },
    ],
    achievements: [
      "Turned brittle real-time pipelines into dependable infrastructure that holds throughput under peak load and self-corrects under failure.",
      "Accelerated query experiences by engineering high-performance indexing and retrieval that collapses the wait between request and result.",
      "Locked in correctness across the delivery lifecycle with broad automated end-to-end coverage, keeping integrations clean as the system evolved.",
    ],
  },
] as const;

/* --- EDUCATION --------------------------------------------- */

export const education = [
  {
    id: "gmu",
    degree: "M.S., Computer Science",
    school: "George Mason University",
    location: "Fairfax, VA",
    period: "Jan 2024 — Dec 2025",
    start: "Jan 2024",
    end: "Dec 2025",
    status: "Completed",
    coursework: [
      "Distributed Systems",
      "System Design",
      "Databases",
      "Operating Systems",
      "Software Engineering",
      "Algorithms",
      "Data Structures",
    ],
  },
] as const;

/* --- ABOUT (visual answers, not autobiography) ------------- */

export const about = {
  overline: "About",
  title: "I build for the day it breaks — not the day it demos.",
  lede: "Most software works on the happy path. I spend my time on the other one — the 3 a.m. spike, the retry storm, the dependency having a bad day. The systems I'm proud of aren't the ones that never fail; they're the ones that fail in ways you can see, contain, and recover from.",
  body: "That turns into a way of working. I start from the failure and design backward, so the good day takes care of itself. I'd rather ship something simple and correct than clever and occasionally wrong. And I try to leave every system more legible than I found it — explicit states, honest names, a path you can actually trace — so the next engineer can move without fear.",
  principles: [
    { k: "01", title: "Design from the failure backward", body: "Start at what breaks under load, then work back to the architecture. The happy path takes care of itself." },
    { k: "02", title: "Correctness over cleverness", body: "Simple and right beats clever and occasionally wrong — every single time." },
    { k: "03", title: "Every dependency has a bad day", body: "Databases, queues, models — budget for their failure before it arrives, not after." },
    { k: "04", title: "Make it legible", body: "Explicit states and traceable paths, so the next person can change it without fear." },
    { k: "05", title: "Latency is a feature", body: "Fast enough isn't a nice-to-have — it's part of whether the thing is usable at all." },
  ],
} as const;

/* --- CONTACT ----------------------------------------------- */

export const contact = {
  line: "Let's build something that stays calm when traffic doesn't.",
  email: siteConfig.email,
} as const;
