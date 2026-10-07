/* ============================================================
   Vamsi Maram — Engineering, streaming.
   ============================================================
   A catalogue of engineering stories drawn from real roles at
   GEICO and Uber. Companies, dates, technologies, schools and
   headline metrics all come straight from the résumé. Copy is
   written in a documentary voice — describing real systems and
   the patterns behind them. System-design "concepts" are clearly
   labelled and never presented as shipped work.
   ============================================================ */

export const siteConfig = {
  name: "Vamsi Maram",
  shortName: "V. Maram",
  email: "vamsikmaram7007@outlook.com",
  phone: "+1 (571) 701-8160",
  location: "Nashville, TN",
  portfolio: "https://vamsimaram.com/",
  // Drop a PDF at public/resume.pdf and set this to "/resume.pdf" to light up
  // the Résumé buttons.
  resumeUrl: "",
  socials: {
    github: "https://github.com/vamsimaram",
  },
} as const;

/* --- RECRUITER MODE ---------------------------------------- *
 * The 2-minute executive brief. All values come from the résumé.
 * -------------------------------------------------------------- */

export const recruiter = {
  role: "Software Engineer",
  years: "4+",
  headline:
    "Software engineer building distributed systems, cloud infrastructure platforms, and fault-tolerant runtime layers — currently at GEICO, previously at Uber.",
  summary:
    "4+ years designing control planes, container runtimes, and Kafka event pipelines on Linux-based, multi-region infrastructure. Built self-healing automation, observability stacks, and Terraform/Helm IaC suites across large-scale enterprise and marketplace systems — with a track record of operating reliable cloud infrastructure at global scale, including on-call incident management.",
  coreStack: [
    "Java",
    "Go",
    "Python",
    "Kubernetes",
    "Kafka",
    "Linux",
    "Docker",
    "Terraform",
    "OpenTelemetry",
    "Datadog",
    "AWS",
  ],
} as const;

// Metric cards — headline numbers straight from the résumé.
export const metrics = [
  { label: "Years of experience", value: "4+" },
  { label: "Daily transactions orchestrated (GEICO)", value: "8M+" },
  { label: "Kafka events per second", value: "500K+" },
  { label: "Containerized services standardized", value: "500+" },
] as const;

// Grouped skill badges for the recruiter view (strongest first).
export const skillGroups = [
  {
    group: "Languages & Runtimes",
    items: ["Java 17/21", "Go", "Rust", "Python 3.x", "C++", "SQL", "Bash", "gRPC", "Protocol Buffers"],
  },
  {
    group: "Systems & Infrastructure",
    items: [
      "Linux systems programming",
      "Virtualization",
      "Container runtimes",
      "Control plane design",
      "Management plane architecture",
      "Scheduler fundamentals",
      "Kernel concepts",
    ],
  },
  {
    group: "Distributed Systems",
    items: [
      "Kafka",
      "Horizontal & vertical scaling",
      "Distributed state management",
      "Data plane platforms",
      "Replication",
      "Synchronization",
      "Consistency models",
      "Fault injection testing",
    ],
  },
  {
    group: "Reliability & Resilience",
    items: [
      "Circuit breakers",
      "Retry mechanisms",
      "Timeouts",
      "Automatic failover",
      "Redundancy",
      "Recovery-oriented computing",
      "Graceful degradation",
      "Brown-out testing",
    ],
  },
  {
    group: "Observability & Incident Response",
    items: [
      "Datadog APM",
      "OpenTelemetry",
      "Distributed tracing",
      "Custom dashboards",
      "Telemetry systems",
      "Alerting pipelines",
      "Runbooks",
      "RCA documentation",
      "On-call rotation",
    ],
  },
  {
    group: "Infrastructure as Code & Automation",
    items: [
      "Terraform",
      "Helm",
      "Ansible",
      "Kubernetes (OCI, AWS EKS, GCP GKE)",
      "Docker",
      "GitHub Actions",
      "Jenkins",
      "IaC automation scripts",
      "Change management",
    ],
  },
  {
    group: "Security & Compliance",
    items: [
      "Encryption",
      "Access controls",
      "Multi-tenant security",
      "Remediation planning",
      "Compliance frameworks",
      "Audit logging",
      "Infrastructure security hardening",
    ],
  },
] as const;

export const certifications: { name: string; issuer: string }[] = [
  { name: "AWS Certified Solutions Architect – Associate", issuer: "Amazon Web Services" },
];

/* --- LANDING (cinematic entry) ----------------------------- */

export const landing = {
  greeting: "Hi, I'm",
  // The name is the hero, revealed line by line; the period carries a copper accent.
  titleLines: ["Vamsi", "Maram."],
  intro:
    "A software engineer building distributed systems, cloud infrastructure platforms, and fault-tolerant runtime layers — most interested in what happens when systems get loud.",
  playLabel: "Start browsing",
  metaLeft: "SOFTWARE ENGINEER",
  metaRight: "DISTRIBUTED SYSTEMS · CLOUD INFRA · RELIABILITY",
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
    id: "platform",
    label: "Platform & Control Planes",
    blurb: "Control planes, schedulers, and the runtime layers other teams build on.",
  },
  {
    id: "distributed",
    label: "Distributed Systems",
    blurb: "Event streams, replication, and consistency when parts fail.",
  },
  {
    id: "reliability",
    label: "Reliability & Resilience",
    blurb: "Failover, circuit breakers, and testing the failures before they happen.",
  },
  {
    id: "observability",
    label: "Observability",
    blurb: "Traces, telemetry, and the runbooks that shorten every incident.",
  },
  {
    id: "cloud",
    label: "Cloud & IaC",
    blurb: "Containers, Terraform, Helm — the machinery that keeps it reproducible.",
  },
  {
    id: "security",
    label: "Security & Compliance",
    blurb: "Encryption, access control, and audit trails built into the platform.",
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
    id: "self-healing",
    kind: "story",
    icon: "shield",
    badge: "CASE STUDY",
    title: "Self-Healing Infra",
    subtitle: "Failover that doesn't wait for a human",
    accent: "#5c9a7c",
  },
  {
    id: "kafka-pipeline",
    kind: "story",
    icon: "broadcast",
    badge: "CASE STUDY",
    title: "Kafka Pipeline",
    subtitle: "500K+ events/sec, zero data loss",
    accent: "#4f8a99",
  },
  {
    id: "observability",
    kind: "story",
    icon: "search",
    badge: "CASE STUDY",
    title: "Observability Stack",
    subtitle: "From “something's wrong” to root cause",
    accent: "#6d78c4",
  },
] as const;

/* --- STORIES (projects as documentaries) ------------------- *
 * Each story is a full case study. `accent` drives the generative
 * cover art + hero. `flowRow` is the y-lane each node sits on in the
 * architecture diagram. Headline `results` are résumé metrics, tagged
 * with the employer they came from. Architecture copy describes the
 * patterns behind the work.
 * -------------------------------------------------------------- */

export const stories = [
  {
    id: "compute-platform",
    title: "Distributed Compute Platform",
    subtitle: "A control plane that orchestrates millions of transactions",
    role: "GEICO · Uber",
    duration: "Control Plane · Orchestration · Low Latency",
    domains: ["platform", "distributed"] as DomainId[],
    accent: "#c66a3c", // copper
    cover: "network",
    kind: "shipped",
    hero: true,
    featured: true,
    problemLine: "Large-scale compute needs one brain deciding what runs where — and it can't be slow or a single point of failure.",
    solutionLine: "Architected horizontally scalable control planes that orchestrate work across distributed compute, in Java 21 at GEICO and Go at Uber.",
    impactLine: "8M+ daily transactions at sub-18ms p95 at GEICO; 400K+ daily marketplace events at sub-15ms p95 at Uber.",
    logline:
      "A control plane built so the decision layer scales horizontally and stays fast — orchestrating millions of transactions across distributed compute without becoming the bottleneck.",
    results: [
      { value: "8M+", label: "daily transactions · GEICO" },
      { value: "<18ms", label: "p95 latency · GEICO" },
      { value: "400K+", label: "daily marketplace events · Uber" },
      { value: "<15ms", label: "p95 latency · Uber" },
    ],
    problem: {
      business:
        "Every product on the platform depends on compute being placed, scheduled, and kept healthy. If the layer that makes those decisions is slow or goes down, everything behind it feels it.",
      constraints:
        "The decision path sits in front of millions of daily transactions, so it has to hold single-digit-to-low-double-digit millisecond tail latency, scale out horizontally, and keep consistent state across nodes — on Linux-based, multi-region clusters.",
      whyExistingFailed:
        "A control plane that scales only vertically, or that couples scheduling to a single stateful process, caps throughput and turns every restart into an outage.",
      goal:
        "Separate the control plane from the data plane, keep distributed state consistent, and make the orchestration layer scale horizontally while holding its latency budget.",
    },
    architecture: {
      nodes: [
        { id: "client", label: "Workloads", tech: "Requests", row: 0, purpose: "Transactions and marketplace events that need compute placed and orchestrated.", why: "Everything downstream exists to serve this traffic within its latency budget." },
        { id: "control", label: "Control plane", tech: "Java 21 · Go", row: 0, purpose: "Accepts requests and decides where and how work runs.", why: "A stateless-front, horizontally scaled decision layer is what keeps p95 low as volume climbs." },
        { id: "scheduler", label: "Scheduler", tech: "Placement", row: 0, purpose: "Assigns work to nodes based on capacity and policy.", why: "Scheduling is the hot path; keeping it small and predictable protects tail latency." },
        { id: "state", label: "State", tech: "Distributed store", row: 1, purpose: "Holds cluster and workload state consistently across replicas.", why: "A consistent source of truth is what lets any control-plane replica take over." },
        { id: "data", label: "Data plane", tech: "Linux nodes", row: 0, purpose: "Executes the work on Linux-based compute, multi-region.", why: "Keeping the data plane separate means the control plane can restart without dropping live work." },
      ],
      edges: [
        ["client", "control"],
        ["control", "scheduler"],
        ["control", "state"],
        ["scheduler", "state"],
        ["scheduler", "data"],
      ],
      flow: ["client", "control", "scheduler", "data"],
    },
    chapters: [
      { title: "Control plane and data plane, apart", body: "Orchestration decisions live in the control plane; execution lives in the data plane. A control-plane restart or deploy doesn't interrupt work that's already running, and each side scales on its own curve." },
      { title: "Scale out, not up", body: "Control-plane replicas share distributed state instead of owning it, so adding capacity is adding replicas. Throughput grows with the fleet rather than with the size of one machine." },
      { title: "Guard the tail", body: "The latency number that matters is p95, not the average. Keeping the decision path lean — and measuring it continuously — is how GEICO's platform holds sub-18ms p95 and Uber's holds sub-15ms." },
    ],
    stack: [
      { name: "Control plane (Java 21 · Go)", role: "Horizontally scalable orchestration at GEICO (Java 21) and Uber (Go)." },
      { name: "Distributed state management", role: "Consistent cluster state so any replica can take over." },
      { name: "Scheduler", role: "Capacity- and policy-aware placement on the hot path." },
      { name: "Linux compute clusters", role: "Multi-region data plane that keeps running through control-plane changes." },
    ],
    state: "In production",
    links: { source: "", demo: "" },
  },
  {
    id: "self-healing",
    title: "Self-Healing Infrastructure",
    subtitle: "Failover that doesn't wait for a human",
    role: "GEICO · Uber",
    duration: "Failover · Replication · Recovery-Oriented",
    domains: ["reliability", "platform"] as DomainId[],
    accent: "#5c9a7c", // emerald
    cover: "toggle",
    kind: "shipped",
    hero: false,
    featured: true,
    problemLine: "When a node or service fails at 3 a.m., waiting for a person to notice turns a blip into an outage.",
    solutionLine: "Built automation layers in Go on Kubernetes that detect failure, fail over, and restart services on recovery-oriented policies.",
    impactLine: "99.98% uptime across 40+ production microservices at GEICO; 47% fewer cascading-failure incidents at Uber.",
    logline:
      "An automation layer that treats failure as routine — detecting it, containing it, and recovering without paging anyone first.",
    results: [
      { value: "99.98%", label: "uptime · GEICO" },
      { value: "40+", label: "production microservices · GEICO" },
      { value: "−47%", label: "cascading-failure incidents · Uber" },
    ],
    problem: {
      business:
        "Outages are expensive, and the longest part of most of them is the gap between something failing and someone responding. Every minute in that gap is customer-visible downtime.",
      constraints:
        "The automation has to be safe: a recovery action that misfires can make an incident worse. It must work across dozens of services and, at Uber, across multiple regions of marketplace infrastructure.",
      whyExistingFailed:
        "Manual failover and ad-hoc restart scripts don't scale past a handful of services, and without circuit breakers one struggling dependency drags its callers down with it — a cascading failure.",
      goal:
        "Automate failover, replication, and restarts behind well-tested policies, and stop failures from propagating — so recovery is the default behavior of the platform.",
    },
    architecture: {
      nodes: [
        { id: "service", label: "Services", tech: "Microservices", row: 0, purpose: "40+ production microservices that need to stay available.", why: "The thing being protected — recovery exists to keep these answering." },
        { id: "detect", label: "Health signals", tech: "Probes · metrics", row: 1, purpose: "Continuously observes liveness, readiness, and error rates.", why: "You can't recover from what you can't detect quickly and accurately." },
        { id: "healer", label: "Self-healing layer", tech: "Go · Kubernetes", row: 0, purpose: "Decides on and executes failover and restart actions.", why: "One automation layer means recovery is consistent instead of hand-rolled per service." },
        { id: "replica", label: "Replicas", tech: "Redundancy", row: 1, purpose: "Standby capacity and replicated state ready to take over.", why: "Failover is only instant if the replacement is already there." },
        { id: "breaker", label: "Circuit breakers", tech: "Isolation", row: 0, purpose: "Cut off calls to failing dependencies and shed load.", why: "Stopping the spread of failure is what prevents cascading outages." },
      ],
      edges: [
        ["service", "detect"],
        ["detect", "healer"],
        ["healer", "replica"],
        ["healer", "service"],
        ["service", "breaker"],
      ],
      flow: ["service", "detect", "healer", "replica", "service"],
    },
    chapters: [
      { title: "Recovery-oriented, not failure-averse", body: "The design assumes components will fail and optimizes for how quickly and cleanly they come back. Restart policies, replication, and failover are first-class platform behavior rather than afterthoughts." },
      { title: "Automatic failover with redundancy", body: "Replicated state and standby capacity mean a failed instance is replaced rather than repaired. At GEICO that discipline supports 99.98% uptime across more than 40 production microservices." },
      { title: "Stop the cascade", body: "Circuit breakers and bounded retries keep one sick dependency from taking its callers down. At Uber, applying those patterns across multi-region marketplace infrastructure cut cascading-failure incidents by 47%." },
    ],
    stack: [
      { name: "Go automation layer", role: "Detects failure and drives failover and restarts on Kubernetes." },
      { name: "Replication & failover", role: "Standby capacity and replicated state so recovery is immediate." },
      { name: "Circuit breakers", role: "Isolate failing dependencies to prevent cascading failures." },
      { name: "Recovery-oriented restarts", role: "Restart policies tuned to bring services back safely." },
    ],
    state: "In production",
    links: { source: "", demo: "" },
  },
  {
    id: "container-runtime",
    title: "Linux Container Runtime Platform",
    subtitle: "One standard way to run a workload",
    role: "GEICO · Uber",
    duration: "Containers · Scheduling · Standardization",
    domains: ["platform", "cloud"] as DomainId[],
    accent: "#5f7fa8", // steel blue
    cover: "queue",
    kind: "shipped",
    hero: false,
    featured: false,
    problemLine: "Every team running workloads its own way makes provisioning slow and operations inconsistent.",
    solutionLine: "Built Linux-based container runtime management on Docker and Kubernetes schedulers to standardize workload orchestration.",
    impactLine: "63% faster provisioning across 500+ containerized service instances at GEICO; 47% faster deployments across 20+ services at Uber.",
    logline:
      "A runtime-management platform that turns \u201Chow do I run this?\u201D into one standardized answer — so provisioning gets fast and operating hundreds of services stays uniform.",
    results: [
      { value: "−63%", label: "provisioning time · GEICO" },
      { value: "500+", label: "containerized service instances · GEICO" },
      { value: "−47%", label: "deployment time · Uber" },
      { value: "20+", label: "distributed backend services · Uber" },
    ],
    problem: {
      business:
        "Slow provisioning and one-off deployment paths slow every team down, and inconsistent runtimes turn into inconsistent incidents.",
      constraints:
        "The platform has to cover hundreds of heterogeneous services on Linux hosts, keep isolation and resource limits intact, and work with the schedulers already in use.",
      whyExistingFailed:
        "Per-team runtime setups drift apart; each service ends up with its own provisioning steps, limits, and failure modes, so improvements can't be applied once and inherited everywhere.",
      goal:
        "Define one runtime and orchestration model on Docker and Kubernetes schedulers, so provisioning and deployment become repeatable, fast, and uniform.",
    },
    architecture: {
      nodes: [
        { id: "spec", label: "Workload spec", tech: "Declarative", row: 0, purpose: "A standard description of what a service needs to run.", why: "One spec format is what makes standardization possible." },
        { id: "manager", label: "Runtime manager", tech: "Management plane", row: 0, purpose: "Translates specs into container runs and manages their lifecycle.", why: "The management plane owns provisioning so teams don't hand-roll it." },
        { id: "scheduler", label: "Schedulers", tech: "Kubernetes", row: 0, purpose: "Places containers on nodes against capacity and constraints.", why: "Reusing proven schedulers keeps placement reliable and extensible." },
        { id: "runtime", label: "Container runtime", tech: "Docker · Linux", row: 1, purpose: "Runs isolated workloads with enforced resource limits.", why: "Linux namespaces and cgroups are what make isolation real." },
        { id: "fleet", label: "Service fleet", tech: "500+ instances", row: 0, purpose: "The containerized services running under the standard model.", why: "Uniformity at this scale is what cuts provisioning time and operational surprise." },
      ],
      edges: [
        ["spec", "manager"],
        ["manager", "scheduler"],
        ["scheduler", "runtime"],
        ["runtime", "fleet"],
        ["manager", "runtime"],
      ],
      flow: ["spec", "manager", "scheduler", "runtime", "fleet"],
    },
    chapters: [
      { title: "Standardize the unit of deployment", body: "A single workload spec and a single runtime lifecycle replace per-team conventions. New services inherit provisioning, limits, and restart behavior instead of rebuilding them." },
      { title: "Schedulers do placement, the platform does policy", body: "Docker provides the isolated unit; Kubernetes schedulers decide where it runs. The platform layer sits on top, enforcing consistent policy without reinventing placement." },
      { title: "Measure what it saves", body: "The payoff is concrete: provisioning time down 63% across 500+ containerized service instances at GEICO, and deployment time down 47% across 20+ backend services at Uber." },
    ],
    stack: [
      { name: "Docker", role: "Isolated, reproducible unit of deployment on Linux." },
      { name: "Kubernetes schedulers", role: "Capacity-aware placement of containers across nodes." },
      { name: "Runtime management layer", role: "Standard provisioning and lifecycle for every service." },
    ],
    state: "In production",
    links: { source: "", demo: "" },
  },
  {
    id: "kafka-pipeline",
    title: "Fault-Tolerant Kafka Pipeline",
    subtitle: "500K+ events a second, nothing lost",
    role: "GEICO · Uber",
    duration: "Replication · Cross-Region · Delivery Guarantees",
    domains: ["distributed", "reliability"] as DomainId[],
    accent: "#4f8a99", // teal
    cover: "fanout",
    kind: "shipped",
    hero: false,
    featured: true,
    problemLine: "A pipeline moving hundreds of thousands of events a second can't drop data when a broker or a region has a bad day.",
    solutionLine: "Built Kafka event pipelines with replication and synchronization across regional clusters, tuned for delivery guarantees.",
    impactLine: "500K+ events/sec at 99.97% delivery reliability with zero data loss at GEICO; sub-5 second propagation at 99.94% at Uber.",
    logline:
      "An event pipeline designed around the broker that dies and the region that goes dark — replicated, synchronized, and measured on what actually gets delivered.",
    results: [
      { value: "500K+", label: "events / sec · GEICO & Uber" },
      { value: "99.97%", label: "delivery reliability · GEICO" },
      { value: "99.94%", label: "delivery reliability · Uber" },
      { value: "<5s", label: "cross-region propagation · Uber" },
    ],
    problem: {
      business:
        "Downstream systems trust the event stream as the record of what happened. Lost or badly delayed events become wrong balances, stale views, and missed reactions.",
      constraints:
        "Throughput is half a million events per second, data has to cross regions quickly, and the guarantees have to survive broker failures and network partitions.",
      whyExistingFailed:
        "A single-cluster pipeline is one failure domain; best-effort delivery quietly loses events under load, and without synchronization across regions consumers see inconsistent data.",
      goal:
        "Replicate and synchronize across regional clusters so the pipeline keeps its delivery reliability — with zero data loss guarantees at GEICO and fast cross-region propagation at Uber.",
    },
    architecture: {
      nodes: [
        { id: "producers", label: "Producers", tech: "Services", row: 0, purpose: "Services publishing events as they happen.", why: "Producers should be able to publish and move on, regardless of downstream state." },
        { id: "kafka-a", label: "Kafka cluster A", tech: "Primary region", row: 0, purpose: "Durable, partitioned, replicated event log.", why: "Partitioning gives throughput; replication gives durability when a broker fails." },
        { id: "sync", label: "Cross-region sync", tech: "Replication", row: 1, purpose: "Replicates and synchronizes events across regional clusters.", why: "A second region is what turns a regional outage into a non-event." },
        { id: "kafka-b", label: "Kafka cluster B", tech: "Second region", row: 1, purpose: "Regional copy of the stream for local consumers and failover.", why: "Local reads cut latency and survive losing the other region." },
        { id: "consumers", label: "Consumers", tech: "Stream consumers", row: 0, purpose: "Downstream services reacting to the stream.", why: "Consumer-side offsets and acknowledgement are what make delivery verifiable." },
      ],
      edges: [
        ["producers", "kafka-a"],
        ["kafka-a", "sync"],
        ["sync", "kafka-b"],
        ["kafka-a", "consumers"],
        ["kafka-b", "consumers"],
      ],
      flow: ["producers", "kafka-a", "sync", "kafka-b", "consumers"],
    },
    chapters: [
      { title: "Replicate before you trust", body: "Events are written to a replicated, partitioned log so losing a broker doesn't lose data. Durability is a property of the configuration — not a hope — and it's what underwrites the zero-data-loss guarantee." },
      { title: "Synchronize across regions", body: "Regional clusters are kept in sync so consumers in either region see a consistent stream. At Uber that propagation stays under five seconds; at GEICO it supports regional failover without gaps." },
      { title: "Measure delivery, not just throughput", body: "500K+ events a second is only meaningful if they arrive. Delivery reliability is tracked directly — 99.97% at GEICO and 99.94% at Uber — so regressions show up as numbers before they show up as incidents." },
    ],
    stack: [
      { name: "Apache Kafka", role: "Partitioned, replicated event log built for sustained throughput." },
      { name: "Cross-region replication", role: "Keeps regional clusters synchronized for locality and failover." },
      { name: "Delivery-reliability tracking", role: "Makes the delivery guarantee a measured, alertable number." },
    ],
    state: "In production",
    links: { source: "", demo: "" },
  },
  {
    id: "observability",
    title: "Observability Stack",
    subtitle: "From \u201Csomething's wrong\u201D to root cause",
    role: "GEICO · Uber",
    duration: "Tracing · Telemetry · Incident Response",
    domains: ["observability", "reliability"] as DomainId[],
    accent: "#6d78c4", // indigo
    cover: "neural",
    kind: "shipped",
    hero: false,
    featured: true,
    problemLine: "In a distributed system, an alert that says \u201Cslow\u201D without saying where costs hours.",
    solutionLine: "Built observability on OpenTelemetry and Datadog APM with custom dashboards and alerting, then closed the loop with runbooks and RCAs.",
    impactLine: "51% lower MTTR across 8M+ monthly requests at GEICO; 43% and 39% fewer repeat incidents at GEICO and Uber.",
    logline:
      "An observability stack that makes a request traceable end to end — and a runbook-and-RCA habit that makes the same incident stop happening twice.",
    results: [
      { value: "−51%", label: "MTTR · GEICO" },
      { value: "8M+", label: "monthly requests traced · GEICO" },
      { value: "−43%", label: "repeat incident rate · GEICO" },
      { value: "−39%", label: "repeat incident rate · Uber" },
    ],
    problem: {
      business:
        "Time to repair is dominated by time to understand. When engineers can't see where a request went wrong, every incident starts with guesswork.",
      constraints:
        "Instrumentation has to be consistent across many services and cheap enough to leave on in production; alerts must be actionable rather than noisy.",
      whyExistingFailed:
        "Per-service logs and host-level metrics don't connect into a story. Without distributed traces and structured alerting, a cross-service failure looks like several unrelated symptoms.",
      goal:
        "Instrument end to end with OpenTelemetry and Datadog APM, surface it in purpose-built dashboards, and feed every incident back into runbooks and root-cause documentation.",
    },
    architecture: {
      nodes: [
        { id: "services", label: "Services", tech: "Instrumented", row: 0, purpose: "Emit traces, metrics, and structured telemetry.", why: "Consistent instrumentation is what makes cross-service traces possible." },
        { id: "otel", label: "OpenTelemetry", tech: "Collection", row: 0, purpose: "Vendor-neutral collection of traces and telemetry.", why: "A standard pipeline keeps instrumentation portable and uniform." },
        { id: "apm", label: "Datadog APM", tech: "Tracing backend", row: 0, purpose: "Stores and queries distributed traces.", why: "Trace-level monitoring is what turns \u201Cslow\u201D into \u201Cslow here\u201D." },
        { id: "dash", label: "Dashboards & alerts", tech: "Telemetry", row: 1, purpose: "Custom dashboards and structured alerting pipelines.", why: "Alerts that point at a cause shorten the path from page to fix." },
        { id: "runbook", label: "Runbooks & RCA", tech: "Documentation", row: 1, purpose: "Captures every incident's cause and the steps to resolve it.", why: "Documented learning is what lowers the repeat-incident rate." },
      ],
      edges: [
        ["services", "otel"],
        ["otel", "apm"],
        ["apm", "dash"],
        ["dash", "runbook"],
        ["runbook", "services"],
      ],
      flow: ["services", "otel", "apm", "dash", "runbook"],
    },
    chapters: [
      { title: "Trace the whole request", body: "OpenTelemetry instrumentation feeds Datadog APM, so one request can be followed across every service it touched. Across 8M+ monthly requests at GEICO, that's what cut mean time to repair by 51%." },
      { title: "Alerts that point somewhere", body: "Custom dashboards and structured alerting pipelines are built around symptoms users feel, with the trace one click away. At Uber the same approach gave trace-level monitoring across 3M+ daily active users, with dashboards loading under 400ms at p95." },
      { title: "Close the loop", body: "Every significant incident ends in a runbook and a root-cause write-up. That habit cut GEICO's repeat-incident rate by 43% and Uber's by 39% across 150+ production incidents a year at Uber." },
    ],
    stack: [
      { name: "OpenTelemetry", role: "Standard, portable instrumentation and collection." },
      { name: "Datadog APM", role: "Distributed tracing and trace-level monitoring." },
      { name: "Dashboards & alerting", role: "Custom telemetry views and structured alert pipelines." },
      { name: "Runbooks & RCA", role: "Written resolution steps and root-cause documentation." },
    ],
    state: "In production",
    links: { source: "", demo: "" },
  },
  {
    id: "iac-suite",
    title: "Terraform & Helm IaC Suite",
    subtitle: "Environments you can rebuild from a commit",
    role: "GEICO · Uber",
    duration: "Infrastructure as Code · Reproducibility · Automation",
    domains: ["cloud", "platform"] as DomainId[],
    accent: "#8a6cc4", // violet
    cover: "vector",
    kind: "shipped",
    hero: false,
    featured: false,
    problemLine: "Hand-built environments drift, and every new one is a day of manual, error-prone work.",
    solutionLine: "Built Terraform and Helm automation suites that describe infrastructure and service releases as reviewed, versioned code.",
    impactLine: "58% less provisioning and management overhead across 30+ services at GEICO and 20+ at Uber.",
    logline:
      "Infrastructure as code that makes environments boring: declared in version control, provisioned the same way every time, changed through review.",
    results: [
      { value: "−58%", label: "provisioning overhead · GEICO" },
      { value: "30+", label: "distributed services · GEICO" },
      { value: "−58%", label: "manual overhead · Uber" },
      { value: "20+", label: "distributed services · Uber" },
    ],
    problem: {
      business:
        "Manual infrastructure work is slow, hard to audit, and the root of \u201Cit works in staging\u201D incidents. Teams lose days standing up environments that should take minutes.",
      constraints:
        "The automation must span dozens of services and several cloud targets (OCI-equivalent infrastructure, AWS EKS, GCP GKE), and changes have to go through review and change management.",
      whyExistingFailed:
        "Console clicks and one-off scripts leave no record and no repeatability. Environments drift apart, and nobody can say with confidence what is actually deployed.",
      goal:
        "Declare infrastructure in Terraform and releases in Helm so every environment is reproducible, reviewable, and cheap to create or change.",
    },
    architecture: {
      nodes: [
        { id: "repo", label: "Git repo", tech: "Source of truth", row: 0, purpose: "Infrastructure and release definitions, versioned and reviewed.", why: "If it isn't in the repo, it isn't part of the system." },
        { id: "ci", label: "CI pipeline", tech: "GitHub Actions · Jenkins", row: 0, purpose: "Validates and plans every change automatically.", why: "Automated plans catch mistakes before they touch real infrastructure." },
        { id: "terraform", label: "Terraform", tech: "Provisioning", row: 0, purpose: "Creates and updates cloud infrastructure from declarations.", why: "Declarative state makes provisioning repeatable and drift visible." },
        { id: "helm", label: "Helm", tech: "Releases", row: 1, purpose: "Packages and deploys services onto Kubernetes.", why: "Charts make a service's deployment a versioned, parameterized artifact." },
        { id: "env", label: "Environments", tech: "30+ services", row: 0, purpose: "The running infrastructure and services.", why: "Every environment is the output of the same code — not a snowflake." },
      ],
      edges: [
        ["repo", "ci"],
        ["ci", "terraform"],
        ["ci", "helm"],
        ["terraform", "env"],
        ["helm", "env"],
      ],
      flow: ["repo", "ci", "terraform", "env"],
    },
    chapters: [
      { title: "The repo is the environment", body: "Terraform describes the infrastructure and Helm describes the releases. Spinning up a new environment is applying the same code with different inputs, not repeating a runbook of manual steps." },
      { title: "Review before apply", body: "Changes flow through CI and review, with a plan shown before anything is applied. That gives change management an audit trail and keeps risky edits visible." },
      { title: "Less toil, measurably", body: "Standardizing provisioning across 30+ distributed services at GEICO and 20+ at Uber cut environment-provisioning and management overhead by 58% in each case." },
    ],
    stack: [
      { name: "Terraform", role: "Declarative provisioning of cloud infrastructure." },
      { name: "Helm", role: "Versioned, parameterized Kubernetes releases." },
      { name: "CI/CD automation", role: "GitHub Actions and Jenkins validating and applying changes." },
    ],
    state: "In production",
    links: { source: "", demo: "" },
  },
  {
    id: "resilience-testing",
    title: "Load & Fault-Injection Framework",
    subtitle: "Break it on purpose, before production does",
    role: "GEICO · Uber",
    duration: "Load Testing · Fault Injection · Brown-Out Testing",
    domains: ["reliability", "distributed"] as DomainId[],
    accent: "#b8503f", // clay red
    cover: "ledger",
    kind: "shipped",
    hero: false,
    featured: false,
    problemLine: "Systems that pass functional tests can still fall over the first time a dependency slows down or load doubles.",
    solutionLine: "Built load, performance, and fault-injection test frameworks in Python and Go to find scaling limits and failure modes early.",
    impactLine: "Surfaced 23 critical scalability bottlenecks at GEICO and 15 critical infrastructure vulnerabilities at Uber before they hit production.",
    logline:
      "A test framework that does what production eventually will — pushing load, injecting failures, and degrading dependencies — so the surprises happen in a test run instead of an incident.",
    results: [
      { value: "23", label: "critical bottlenecks surfaced · GEICO" },
      { value: "15", label: "critical vulnerabilities surfaced · Uber" },
    ],
    problem: {
      business:
        "The most expensive failures are the ones nobody rehearsed. Finding a scaling limit or a brittle dependency in production means finding it in front of customers.",
      constraints:
        "Tests need realistic load and realistic failure, runnable repeatably against core infrastructure components, and cheap enough to run before every significant deployment.",
      whyExistingFailed:
        "Unit and integration tests assert correctness on the happy path. They say little about p99 latency under load, behavior during a brown-out, or recovery after a dependency fails.",
      goal:
        "Make performance, fault injection, and brown-out correctness repeatable tests with clear pass/fail signals, run ahead of production deployment.",
    },
    architecture: {
      nodes: [
        { id: "scenario", label: "Scenarios", tech: "Python · Go", row: 0, purpose: "Declared load profiles and failure scenarios.", why: "Scenarios as code make resilience testing repeatable and reviewable." },
        { id: "load", label: "Load generator", tech: "Go", row: 0, purpose: "Drives realistic traffic at configurable scale.", why: "Go makes it cheap to generate high concurrency from a small footprint." },
        { id: "inject", label: "Fault injector", tech: "Chaos", row: 1, purpose: "Introduces latency, errors, and dependency failures.", why: "Injecting failure deliberately shows whether recovery really works." },
        { id: "target", label: "System under test", tech: "Core infra", row: 0, purpose: "The infrastructure component being exercised.", why: "Testing real components is the only way to find real limits." },
        { id: "report", label: "Findings", tech: "Metrics · report", row: 0, purpose: "Captures bottlenecks, regressions, and correctness under brown-out.", why: "Findings become tickets before they become incidents." },
      ],
      edges: [
        ["scenario", "load"],
        ["scenario", "inject"],
        ["load", "target"],
        ["inject", "target"],
        ["target", "report"],
      ],
      flow: ["scenario", "load", "target", "report"],
    },
    chapters: [
      { title: "Load tells you where the limit is", body: "Driving production-shaped traffic at a component exposes where it saturates first. At GEICO that process surfaced 23 critical scalability bottlenecks in core infrastructure." },
      { title: "Fault injection tests the recovery path", body: "Recovery code rarely runs, so it's rarely trusted. Injecting failures on purpose proves that failover and retries behave — and improved brown-out resilience across GEICO's core infrastructure components." },
      { title: "Correctness while degraded", body: "At Uber the framework also checked that results stay correct during brown-outs, proactively surfacing 15 critical infrastructure vulnerabilities before deployment to core services." },
    ],
    stack: [
      { name: "Python & Go test harness", role: "Scenario definitions and high-concurrency load generation." },
      { name: "Fault injection", role: "Deliberate latency, error, and dependency failures." },
      { name: "Brown-out correctness checks", role: "Verify behavior stays right when the system is degraded." },
    ],
    state: "In production",
    links: { source: "", demo: "" },
  },
  {
    id: "security-compliance",
    title: "Multi-Tenant Security & Compliance",
    subtitle: "Isolation and audit trails built into the platform",
    role: "GEICO · Uber",
    duration: "Encryption · RBAC · Audit Logging",
    domains: ["security", "cloud"] as DomainId[],
    accent: "#c69a3c", // amber
    cover: "gateway",
    kind: "shipped",
    hero: false,
    featured: false,
    problemLine: "On a shared platform, one tenant's data and permissions have to stay invisible to every other tenant — and provably so.",
    solutionLine: "Applied multi-tenant security controls: encryption, RBAC access policies, and compliance audit logging with documented remediation.",
    impactLine: "Protected 500M+ monthly records at GEICO and $2.1B in annual transaction volume at Uber.",
    logline:
      "Security treated as a platform property — encrypted data, role-based access, and an audit trail — so compliance is something the system produces, not something people assemble before an audit.",
    results: [
      { value: "500M+", label: "monthly records protected · GEICO" },
      { value: "$2.1B", label: "annual transaction volume protected · Uber" },
      { value: "AES-256", label: "encryption · GEICO" },
    ],
    problem: {
      business:
        "Customer and financial data is the highest-stakes asset on the platform. A tenancy or access mistake is a breach, and a missing audit trail is a failed audit.",
      constraints:
        "Controls must apply uniformly across many services without slowing them, hold up in a multi-tenant environment, and generate evidence that compliance frameworks require.",
      whyExistingFailed:
        "Per-service, hand-rolled access checks drift and leave gaps; without centralized audit logging, answering \u201Cwho accessed what, and when?\u201D means reconstructing it after the fact.",
      goal:
        "Encrypt data (AES-256 at GEICO), enforce RBAC consistently, log for audit, and document every remediation so findings are tracked to closure.",
    },
    architecture: {
      nodes: [
        { id: "tenant", label: "Tenants", tech: "Multi-tenant", row: 0, purpose: "Distinct customers and teams sharing the platform.", why: "Isolation has to hold between tenants, not just between services." },
        { id: "rbac", label: "RBAC policy", tech: "Access control", row: 0, purpose: "Role-based rules deciding who can do what.", why: "Central policy gives consistent, reviewable access decisions." },
        { id: "crypto", label: "Encryption", tech: "AES-256", row: 1, purpose: "Protects data at rest and in transit.", why: "Encryption limits the blast radius of any single mistake." },
        { id: "data", label: "Protected data", tech: "500M+ records / mo", row: 0, purpose: "The records and transactions being safeguarded.", why: "Everything above exists to keep this safe and accessible only as intended." },
        { id: "audit", label: "Audit log", tech: "Compliance", row: 1, purpose: "Records access and changes for audit and remediation.", why: "Evidence turns compliance from a claim into something verifiable." },
      ],
      edges: [
        ["tenant", "rbac"],
        ["rbac", "data"],
        ["crypto", "data"],
        ["rbac", "audit"],
        ["data", "audit"],
      ],
      flow: ["tenant", "rbac", "data", "audit"],
    },
    chapters: [
      { title: "Access decisions in one place", body: "RBAC policies define roles once and are applied consistently across services, so permissions don't drift between teams and can be reviewed as a whole." },
      { title: "Encrypt by default", body: "Data is protected with strong encryption — AES-256 at GEICO — so exposure of storage or traffic alone doesn't expose records. At GEICO that covers 500M+ records a month." },
      { title: "Make compliance auditable", body: "Audit logging records who did what, and every finding gets a documented remediation plan. At Uber that governance covered $2.1B in annual transaction volume." },
    ],
    stack: [
      { name: "Encryption (AES-256)", role: "Strong encryption protecting data across the platform." },
      { name: "RBAC policies", role: "Consistent role-based access in a multi-tenant environment." },
      { name: "Compliance audit logging", role: "Evidence of access and change, ready for review." },
      { name: "Remediation documentation", role: "Every finding tracked and documented through to closure." },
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
    id: "analytics-pipeline",
    title: "Real-time Analytics Pipeline",
    subtitle: "From raw events to live dashboards",
    role: "System design",
    duration: "Event-Driven · Stream Processing · Real-Time",
    domains: ["distributed", "observability"] as DomainId[],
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
    domains: ["platform", "security"] as DomainId[],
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
    domains: ["observability", "cloud"] as DomainId[],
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

// Experience from the résumé. `focus` holds problem→solution pairs;
// `achievements` are the compact statements used in Recruiter Mode;
// `stats` are headline numbers; `stack` the technologies used.
export const seasons = [
  {
    id: "geico",
    season: "S2",
    company: "GEICO",
    role: "Software Engineer",
    period: "May 2025 — Present",
    accent: "#5f7fa8",
    logline: "A horizontally scalable compute platform that's fast, self-healing, and observable.",
    summary:
      "Architect and operate distributed compute and infrastructure platforms for enterprise-scale workloads. The work spans a Java 21 control plane orchestrating 8M+ daily transactions at sub-18ms p95, Go and Kubernetes automation that keeps 40+ production microservices at 99.98% uptime, a Linux-based container runtime platform across 500+ service instances, and the Kafka, observability, IaC, and security layers that make it all reliable — alongside SRE and platform teams in Agile sprints.",
    stats: [
      { value: "8M+", label: "daily transactions · sub-18ms p95" },
      { value: "99.98%", label: "uptime across 40+ microservices" },
      { value: "500K+", label: "Kafka events/sec · 99.97% delivery" },
      { value: "−51%", label: "MTTR via OpenTelemetry + Datadog" },
    ],
    focus: [
      {
        problem:
          "Enterprise-scale transaction volume needed a compute platform that could scale horizontally without the orchestration layer becoming the bottleneck.",
        solution:
          "Architected a horizontally scalable Java 21 distributed compute platform with a control plane and distributed state management, handling 8M+ daily transactions at sub-18ms p95.",
      },
      {
        problem:
          "Failures in production microservices depended on people noticing and responding, stretching outages and risking cascades.",
        solution:
          "Engineered a self-healing automation layer in Go on Kubernetes — automatic failover, replication, and recovery-oriented restart policies — delivering 99.98% uptime across 40+ microservices.",
      },
      {
        problem:
          "Provisioning and running workloads varied by team, slowing delivery and making operations inconsistent across hundreds of services.",
        solution:
          "Built a Linux-based container runtime management platform on Docker and Kubernetes schedulers, standardizing orchestration across 500+ containerized instances and cutting provisioning time by 63%.",
      },
      {
        problem:
          "Event data had to move at very high volume across regions without loss, and incidents had to be understood and repaired quickly.",
        solution:
          "Developed a fault-tolerant Kafka pipeline (500K+ events/sec, 99.97% delivery, zero data loss guarantees) and an OpenTelemetry + Datadog APM observability stack that cut MTTR by 51%.",
      },
    ],
    achievements: [
      "Architected a horizontally scalable Java 21 compute platform with a control plane, handling 8M+ daily transactions at sub-18ms p95.",
      "Engineered a Go/Kubernetes self-healing layer — automatic failover, replication, recovery-oriented restarts — for 99.98% uptime across 40+ microservices.",
      "Built a Linux container runtime platform standardizing 500+ containerized services and cutting provisioning time by 63%.",
      "Developed a fault-tolerant Kafka pipeline: 500K+ events/sec, 99.97% delivery reliability, zero data loss guarantees.",
      "Surfaced 23 critical scalability bottlenecks with a Python/Go load and fault-injection framework.",
      "Cut MTTR by 51% (OpenTelemetry + Datadog APM) and repeat incidents by 43% (runbooks and RCAs).",
      "Built Terraform/Helm IaC suites for 30+ services (−58% provisioning overhead) and multi-tenant security controls protecting 500M+ monthly records.",
      "Collaborated with SRE and platform teams across Agile sprints to deliver 10 reliability-critical infrastructure features.",
    ],
    stack: [
      "Java 21",
      "Go",
      "Python",
      "Kubernetes",
      "Docker",
      "Kafka",
      "Terraform",
      "Helm",
      "OpenTelemetry",
      "Datadog APM",
    ],
  },
  {
    id: "uber",
    season: "S1",
    company: "Uber",
    role: "Software Engineer",
    period: "Aug 2021 — Dec 2023",
    accent: "#c66a3c",
    logline: "Marketplace infrastructure that stays fast, correct, and up across regions.",
    summary:
      "Built compute and runtime infrastructure for Uber's marketplace: a Go-based control plane scheduling 400K+ daily marketplace events at sub-15ms p95 on Linux-based multi-region clusters, a self-healing Kubernetes runtime that cut cascading-failure incidents by 47%, and a Kafka pipeline moving 500K+ events per second with sub-5 second propagation. Also owned observability, IaC, security, and incident response — including participating in the on-call rotation for core compute and storage infrastructure.",
    stats: [
      { value: "400K+", label: "daily events · sub-15ms p95" },
      { value: "−47%", label: "cascading-failure incidents" },
      { value: "500K+", label: "Kafka events/sec · 99.94% delivery" },
      { value: "150+", label: "production incidents resolved" },
    ],
    focus: [
      {
        problem:
          "Marketplace traffic depended on a compute layer that had to schedule work quickly and span regions on Linux clusters.",
        solution:
          "Built a Go-based distributed compute infrastructure platform with control plane scheduling, processing 400K+ daily marketplace events at sub-15ms p95 across multi-region clusters.",
      },
      {
        problem:
          "A failure in one dependency could cascade across multi-region infrastructure, turning small incidents into large ones.",
        solution:
          "Engineered a self-healing Kubernetes runtime layer with automatic failover, replication, and circuit-breaker patterns, reducing cascading-failure incidents by 47%.",
      },
      {
        problem:
          "Backend workloads were scheduled inconsistently, slowing deployments, while event data had to cross regions quickly and reliably.",
        solution:
          "Developed a Linux container runtime orchestration framework (−47% deployment time across 20+ services) and a Kafka event pipeline with cross-region replication: 500K+ events/sec, sub-5s propagation, 99.94% delivery.",
      },
      {
        problem:
          "Hidden infrastructure risks and recurring incidents threatened the marketplace's reliability and security posture.",
        solution:
          "Surfaced 15 critical vulnerabilities pre-deployment with a load and brown-out test framework, and resolved 150+ production incidents annually with runbooks and RCAs that cut repeat incidents by 39%.",
      },
    ],
    achievements: [
      "Built a Go-based compute platform with control plane scheduling: 400K+ daily marketplace events at sub-15ms p95 on Linux-based multi-region clusters.",
      "Engineered a self-healing Kubernetes runtime layer that cut cascading-failure incidents by 47% across multi-region infrastructure.",
      "Developed a Linux container runtime orchestration framework, standardizing 20+ backend services and cutting deployment time by 47%.",
      "Designed a Kafka event pipeline with cross-region replication: 500K+ events/sec, sub-5s propagation, 99.94% delivery reliability.",
      "Surfaced 15 critical infrastructure vulnerabilities before deployment through a Go/Python load and brown-out test framework.",
      "Built a Datadog APM stack with custom telemetry dashboards and structured alerting: trace-level monitoring across 3M+ daily active users at sub-400ms p95 dashboard load.",
      "Applied multi-tenant security controls (encryption, RBAC, audit logging) protecting $2.1B in annual transaction volume.",
      "Resolved 150+ production incidents annually through runbooks and RCAs, reducing repeat incident rate by 39%.",
      "Participated in the on-call rotation for core compute and storage infrastructure, with zero maintenance-window customer impact across quarterly support cycles.",
    ],
    stack: ["Go", "Python", "Kubernetes", "Docker", "Kafka", "Terraform", "Datadog APM", "Linux"],
  },
] as const;

/* --- EDUCATION --------------------------------------------- */

export const education = [
  {
    id: "gmu",
    degree: "Master of Science in Computer Science",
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
  body: "That turns into a way of working. I start from the failure and design backward, so the good day takes care of itself. I'd rather ship something simple and correct than clever and occasionally wrong. And I try to leave every system more legible than I found it — explicit states, honest names, runbooks that actually get used — so the next engineer, or the next on-call, can move without fear.",
  principles: [
    { k: "01", title: "Design from the failure backward", body: "Start at what breaks under load, then work back to the architecture. The happy path takes care of itself." },
    { k: "02", title: "Correctness over cleverness", body: "Simple and right beats clever and occasionally wrong — every single time." },
    { k: "03", title: "Every dependency has a bad day", body: "Brokers, databases, whole regions — budget for their failure before it arrives, not after." },
    { k: "04", title: "Make it legible", body: "Explicit states, traceable requests, and runbooks written after every incident — so the next person can change it without fear." },
    { k: "05", title: "Latency is a feature", body: "Fast enough isn't a nice-to-have — it's part of whether the thing is usable at all." },
  ],
} as const;

/* --- CONTACT ----------------------------------------------- */

export const contact = {
  line: "Let's build something that stays calm when traffic doesn't.",
  email: siteConfig.email,
} as const;
