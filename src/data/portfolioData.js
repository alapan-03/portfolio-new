// export const impactItems = [
//   {
//     value: "99%",
//     label: "lighter hero media",
//     detail: "5.22 MB reduced to 43 KB during Core Web Vitals work.",
//     href: "#production-work",
//   },
//   {
//     value: "11.7%",
//     label: "local median LCP improvement",
//     detail: "Measured while leading focused loading-performance fixes.",
//     href: "#production-work",
//   },
//   {
//     value: "PROD",
//     label: "systems under real traffic",
//     detail: "API replicas, analytics jobs, MongoDB load, and customer-facing delivery.",
//     href: "#experience",
//   },
//   {
//     value: "0→1",
//     label: "independent product ownership",
//     detail: "SpotYourIdea from service boundaries and AI flows through access and billing.",
//     href: "#spotyouridea",
//   },
// ];

// export const productionCases = [
//   {
//     eyebrow: "Reliability · production",
//     title: "When background work became an API scaling problem",
//     problem: "Traffic surges exposed duplicate analytics and CRM work across API replicas, contributing to database CPU spikes and an outage.",
//     contribution: "I separated background jobs from API replicas and improved MongoDB query behavior, locking, and batching.",
//     result: "The change removed replica-driven duplicate work and addressed the load pattern behind the incident.",
//     evidence: ["Node.js", "MongoDB", "Concurrency", "Production debugging"],
//     href: "#debugging",
//   },
//   {
//     eyebrow: "Performance · frontend",
//     title: "Making the first screen materially lighter",
//     problem: "Heavy hero media was delaying meaningful content and weakening Core Web Vitals.",
//     contribution: "I led focused asset and loading-path improvements, reducing a 5.22 MB hero payload to 43 KB.",
//     result: "The work produced a measured 11.7% improvement in local median LCP.",
//     evidence: ["React", "Core Web Vitals", "Asset delivery", "Measurement"],
//     href: "#impact",
//   },
//   {
//     eyebrow: "Discovery · technical SEO",
//     title: "Turning rendered UI into crawlable product surfaces",
//     problem: "A usable interface is not automatically understandable to crawlers or assistive technology.",
//     contribution: "I owned index controls, crawlable links, semantic HTML, and alt-text improvements.",
//     result: "Search accessibility became an engineering concern with explicit controls instead of an afterthought.",
//     evidence: ["Technical SEO", "Semantic HTML", "Accessibility", "React"],
//     href: "#capabilities",
//   },
// ];

// export const decisions = [
//   {
//     id: "adr-01",
//     topic: "Workload isolation",
//     title: "Keep read traffic separate from expensive AI work",
//     context: "Browsing stored research is frequent and comparatively light. Comparisons and prototype generation depend on slower external model calls.",
//     choice: "Separate read, AI, auth, payment, ingestion, and pain-point responsibilities; use Pub/Sub for asynchronous AI paths.",
//     tradeoff: "Failure and scaling boundaries become clearer, but deployment, message redelivery, and service coordination become explicit concerns.",
//   },
//   {
//     id: "adr-02",
//     topic: "Data modelling",
//     title: "Store AI output as inspectable fields, not one prose blob",
//     context: "Feeds, comparisons, public pages, and prototype planning need different slices of the same research.",
//     choice: "Persist pain points, requested features, source references, products, and scoring signals as structured records.",
//     tradeoff: "The model becomes a product contract and needs validation as prompts and model behavior change.",
//   },
//   {
//     id: "adr-03",
//     topic: "Memory efficiency",
//     title: "Stream and shard large sitemap work",
//     context: "Building large public sitemaps by loading Firestore records and buffering XML created route-specific memory spikes in a constrained container.",
//     choice: "Test streaming and sharded sitemap generation with smaller Firestore batches and bounded processing.",
//     tradeoff: "The delivery path becomes more complex, but the isolated benchmark fell from 151.5 MiB to 91.9 MiB and retained 26 passing regression tests.",
//   },
// ];

// export const capabilities = [
//   {
//     name: "Backend engineering",
//     tools: "Node.js · Express · REST · service boundaries",
//     evidence: "Production APIs, isolated job execution, SpotYourIdea read/write services.",
//     type: "Professional + independent",
//   },
//   {
//     name: "Frontend systems",
//     tools: "React · rendering · performance · semantic UI",
//     evidence: "Customer-facing delivery, Core Web Vitals, technical SEO, this portfolio.",
//     type: "Professional",
//   },
//   {
//     name: "Data and persistence",
//     tools: "MongoDB · SQL · Firestore · Redis",
//     evidence: "MongoDB production investigation and structured research persistence.",
//     type: "Professional + independent",
//   },
//   {
//     name: "Reliability",
//     tools: "Logs · concurrency · batching · validation",
//     evidence: "Scaling outage investigation, duplicate-work prevention, regression thinking.",
//     type: "Professional",
//   },
//   {
//     name: "AI engineering",
//     tools: "Gemini · structured outputs · research pipelines",
//     evidence: "Discussion analysis, app-review analysis, opportunity and plan generation.",
//     type: "Independent",
//   },
//   {
//     name: "Security and payments",
//     tools: "JWT · RBAC · OAuth · Razorpay",
//     evidence: "Server-side payment checks, credit accounting, Google OAuth validation, and session-hardening work.",
//     type: "Independent",
//   },
//   {
//     name: "Delivery infrastructure",
//     tools: "Docker · Linux · Nginx · PM2 · Git",
//     evidence: "Production-grade backend deployment and runtime workflows.",
//     type: "Professional + independent",
//   },
// ];

// export const career = [
//   {
//     date: "Jan — Feb 2025",
//     role: "Back-End Developer Intern",
//     company: "HireVeda",
//     detail: "Built JavaScript utilities for applicant extraction, candidate evaluation, and recruitment insight workflows.",
//   },
//   {
//     date: "Oct 2025 — Apr 2026",
//     role: "Full Stack Developer Intern",
//     company: "Daphnis Labs",
//     detail: "Moved into live product work across frontend, backend, performance, SEO, and production maintenance.",
//   },
//   {
//     date: "May 2026 — Present",
//     role: "Full Stack Engineer",
//     company: "Daphnis Labs",
//     detail: "Owns increasingly complex production changes, including reliability investigations and cross-system delivery.",
//   },
//   {
//     date: "Independent · ongoing",
//     role: "Product engineer",
//     company: "SpotYourIdea",
//     detail: "Designed and built the product, service boundaries, data model, AI workflows, access control, and payments.",
//   },
// ];





export const impactItems = [
  {
    value: "99%",
    label: "Reduction in hero media payload",
    detail:
      "Reduced a 5.22 MB hero asset to 43 KB, contributing to an 11.7% improvement in local median LCP.",
    href: "#production-work",
  },
  {
    value: "39%",
    label: "Lower peak memory usage",
    detail:
      "Reduced SpotYourIdea's sitemap benchmark from 151.5 MiB to 91.9 MiB through streaming, sharding, and bounded Firestore reads. Validated locally with 26 passing regression tests.",
    href: "#spotyouridea",
  },
  {
    value: "PROD",
    label: "Production reliability engineering",
    detail:
      "Resolved a scaling outage involving duplicate background jobs, autoscaling API replicas, and MongoDB CPU pressure.",
    href: "#production-work",
  },
  {
    value: "0→1",
    label: "Independent SaaS engineering",
    detail:
      "Architected and built SpotYourIdea with distributed backend services, asynchronous AI pipelines, authentication, payments, and credit accounting.",
    href: "#spotyouridea",
  },
];

export const productionCases = [
  {
    eyebrow: "01 · Distributed systems · Production incident",
    title:
      "When horizontal scaling amplified a production outage",
    problem:
      "During traffic surges, scaling API replicas also multiplied background analytics and CRM execution. Duplicate processing and expensive database operations increased MongoDB CPU pressure, contributing to a production outage.",
    contribution:
      "Investigated the interaction between application scaling, background execution, and database load. Separated analytics and CRM jobs from request-serving API replicas, optimized MongoDB queries, and introduced locking and bounded batch processing to prevent duplicate work.",
    result:
      "Resolved the scaling incident by addressing the workload architecture rather than treating infrastructure capacity as the only solution. Decoupled background execution from API scaling and reduced the conditions responsible for duplicate database work.",
    evidence: [
      "Node.js",
      "MongoDB",
      "AWS ECS",
      "Horizontal scaling",
      "Concurrency control",
      "Workload isolation",
      "Production incident response",
    ],
    href: "#debugging",
  },
  {
    eyebrow: "02 · Transaction integrity · Live payments",
    title:
      "Debugging inconsistencies between purchases, credits, and analytics",
    problem:
      "Successful customer purchases were not always reflected correctly in downstream systems. Incorrect package crediting and missing purchase events created inconsistencies between payment-related workflows, player entitlements, and analytics.",
    contribution:
      "Investigated purchase-processing flows across backend services, traced package and crediting logic, and corrected inconsistencies affecting transaction fulfillment and purchase-event delivery.",
    result:
      "Fixed identified incorrect-crediting and missing-event scenarios, improving the correctness of financially sensitive workflows on a live gaming platform.",
    evidence: [
      "Node.js",
      "MongoDB",
      "Payment workflows",
      "Transaction integrity",
      "Event processing",
      "Cross-service debugging",
    ],
    href: "#debugging",
  },
  {
    eyebrow: "03 · Performance engineering · Core Web Vitals",
    title:
      "Reducing a multi-megabyte loading bottleneck to kilobytes",
    problem:
      "Heavy hero media increased the cost of the initial page load and delayed meaningful content rendering, particularly under constrained network conditions.",
    contribution:
      "Analyzed the critical loading path, identified oversized media as a major bottleneck, and led focused asset-delivery and rendering improvements. Reduced a 5.22 MB hero payload to 43 KB.",
    result:
      "Achieved approximately 99% media-payload reduction and an 11.7% improvement in local median Largest Contentful Paint. Performance changes were evaluated through comparative measurements rather than visual assessment alone.",
    evidence: [
      "React",
      "Lighthouse",
      "Core Web Vitals",
      "LCP",
      "Network performance",
      "Asset optimization",
      "Performance benchmarking",
    ],
    href: "#impact",
  },
  {
    eyebrow: "04 · Technical SEO · Web architecture",
    title:
      "Making a JavaScript application discoverable beyond its interface",
    problem:
      "Client-rendered interfaces, inconsistent index controls, and non-crawlable navigation can prevent search engines from understanding otherwise functional application pages.",
    contribution:
      "Owned technical SEO improvements across indexing directives, crawlable navigation, semantic HTML, accessibility attributes, metadata, and sitemap investigations.",
    result:
      "Established explicit controls for search discoverability and semantic accessibility. Development-environment Lighthouse SEO testing reached 100/100 during the optimization work.",
    evidence: [
      "React",
      "Technical SEO",
      "Lighthouse",
      "Semantic HTML",
      "Sitemaps",
      "Robots directives",
      "Accessibility",
    ],
    href: "#capabilities",
  },
  {
    eyebrow: "05 · Full-stack ownership · Customer-facing systems",
    title:
      "Delivering features across interconnected production services",
    problem:
      "Features involving VIP purchases, rewards, analytics, and administrative workflows must remain consistent across customer-facing interfaces and backend business logic.",
    contribution:
      "Developed and maintained end-to-end functionality spanning frontend experiences, backend APIs, purchase workflows, rewards, analytics integrations, and administrative tooling.",
    result:
      "Delivered customer-facing functionality while addressing integration defects and maintaining existing business behavior in a live application environment.",
    evidence: [
      "React",
      "Node.js",
      "REST APIs",
      "MongoDB",
      "Business logic",
      "Integration debugging",
      "Production delivery",
    ],
    href: "#experience",
  },
];

export const decisions = [
  {
    id: "adr-01",
    topic: "Distributed architecture",
    title:
      "Isolate request-serving APIs from expensive AI workloads",
    context:
      "Browsing stored research requires responsive APIs, while competitor comparisons, app-review analysis, and prototype planning involve slower external requests and unpredictable model-processing time.",
    choice:
      "Designed separate backend responsibilities for authentication, reads, AI processing, payments, ingestion, and pain-point analysis. Used Google Cloud Pub/Sub to decouple asynchronous comparison and prototype-generation workloads from request-serving APIs.",
    tradeoff:
      "Independent workload boundaries improve scalability and failure isolation, but introduce message-redelivery, retry, state-consistency, and deployment-coordination concerns.",
  },
  {
    id: "adr-02",
    topic: "AI engineering",
    title:
      "Transform unstructured customer feedback into structured product intelligence",
    context:
      "Reddit discussions and application reviews contain valuable customer problems, but their raw text is inconsistent and difficult to search, compare, or convert into actionable research.",
    choice:
      "Integrated Gemini into a research pipeline that transforms source discussions and reviews into structured pain points, feature requests, categories, scoring signals, competitor insights, and prototype recommendations persisted in Firestore.",
    tradeoff:
      "Structured output makes AI-generated research reusable across multiple product features, but requires stable data contracts, output validation, source attribution, and awareness of model-generated inaccuracies.",
  },
  {
    id: "adr-03",
    topic: "Memory efficiency",
    title:
      "Replace memory-heavy sitemap generation with bounded streaming",
    context:
      "A resource-constrained Northflank container experienced out-of-memory failures. Investigation identified request-triggered memory pressure from large Firestore reads, buffered sitemap XML, and resource-intensive processing.",
    choice:
      "Investigated process RSS, SDK overhead, Redis reconnect behavior, and route-specific workloads. Tested streaming and sharded sitemap generation with smaller Firestore batches and bounded data processing.",
    tradeoff:
      "Streaming introduces a more complex data-delivery path, but the isolated benchmark reduced peak memory from 151.5 MiB to 91.9 MiB, approximately 39%, with 26 regression tests passing locally.",
  },
  {
    id: "adr-04",
    topic: "Payment integrity",
    title:
      "Treat payment verification and fulfillment as separate correctness problems",
    context:
      "A payment can succeed externally while the application fails during credit allocation or premium-access activation. Retried verification requests can otherwise create duplicate grants or incomplete entitlements.",
    choice:
      "Implemented server-side Razorpay verification, server-controlled pricing, payment-ownership checks, captured-status validation, and idempotent credit-flow protections. Investigated atomic fulfillment and recovery patterns for interrupted payment processing.",
    tradeoff:
      "Reliable fulfillment requires additional transaction state, consistency checks, and recovery logic. A successful payment response alone is insufficient evidence that application-level fulfillment completed correctly.",
  },
  {
    id: "adr-05",
    topic: "Authentication and authorization",
    title:
      "Design authentication around identity proof and session lifecycle",
    context:
      "A paid multi-service application must protect user identities, private research, premium access, payment history, and credit balances. Authentication failures can affect multiple independent backend services.",
    choice:
      "Implemented JWT-based authentication, Google OAuth integration, short-lived access tokens, HttpOnly refresh cookies, hashed refresh tokens, and token-rotation workflows. Worked on stronger identity-provider validation and replay protection.",
    tradeoff:
      "Custom session management provides greater control over authentication behavior, but requires careful handling of token revocation, concurrent refresh requests, authorization boundaries, and compromised credentials.",
  },
  {
    id: "adr-06",
    topic: "Data consistency",
    title:
      "Model AI credits as transactional application state",
    context:
      "Concurrent AI requests can create a race condition where multiple operations observe the same available balance. Failed processing and repeated requests can also produce incorrect deductions.",
    choice:
      "Designed usage-based credit accounting around server-side balance validation, purchase identifiers, and duplicate-grant protection. Evaluated atomic reservation, settlement, and refund patterns for asynchronous AI workloads.",
    tradeoff:
      "Transactional accounting introduces more complexity than directly updating a balance field, but provides a stronger foundation for financial correctness, retry safety, and AI-cost control.",
  },
  {
    id: "adr-07",
    topic: "Caching and resilience",
    title:
      "Use caching to reduce database work without making it a failure dependency",
    context:
      "Repeated research and category requests increase Firestore reads, while cache outages can retain pending requests and amplify memory pressure if retry behavior is unbounded.",
    choice:
      "Integrated Redis caching into the read-service architecture and investigated cache failure behavior, unbounded database queries, offline command queues, and eager SDK initialization.",
    tradeoff:
      "Caching reduces repeated database access but creates additional failure modes. Cache availability, invalidation, bounded queries, connection handling, and fallback behavior must be considered alongside normal request performance.",
  },
  {
    id: "adr-08",
    topic: "Public data delivery",
    title:
      "Separate search discoverability from premium-data authorization",
    context:
      "SpotYourIdea exposes idea, application, and problem pages for organic discovery while offering deeper research through authenticated and paid workflows.",
    choice:
      "Built programmatic SEO surfaces backed by structured research data, including public routes and sitemap generation. Investigated public response boundaries and explicit field-level allowlists to prevent premium-data exposure.",
    tradeoff:
      "Programmatic SEO creates discoverable product surfaces, but public APIs must balance crawler accessibility, database costs, scalability, and server-side authorization.",
  },
];

export const capabilities = [
  {
    name: "Backend & distributed systems",
    tools:
      "Node.js · Express · REST APIs · Pub/Sub · Service architecture",
    evidence:
      "Designed modular backend services and asynchronous processing pipelines. Resolved production workload-scaling issues by separating background execution from API replicas.",
    type: "Professional + independent",
  },
  {
    name: "Production reliability & debugging",
    tools:
      "Incident investigation · Logs · Concurrency · Memory profiling · Failure analysis",
    evidence:
      "Investigated production scaling outages, MongoDB CPU pressure, duplicate job execution, payment inconsistencies, and request-triggered out-of-memory failures.",
    type: "Professional + independent",
  },
  {
    name: "Database engineering",
    tools:
      "MongoDB · Firestore · Redis · SQL · Transactions · Query optimization",
    evidence:
      "Optimized production MongoDB queries, locking, and batching. Designed structured Firestore persistence for AI research, analyzed unbounded reads, and tested memory-efficient data retrieval.",
    type: "Professional + independent",
  },
  {
    name: "AI application engineering",
    tools:
      "Gemini API · Pub/Sub · Structured outputs · Asynchronous pipelines",
    evidence:
      "Built an evidence-driven product-intelligence platform that converts Reddit discussions and application reviews into scored opportunities, competitor insights, pain points, and prototype recommendations.",
    type: "Independent",
  },
  {
    name: "Payments & transaction integrity",
    tools:
      "Razorpay · HMAC verification · Idempotency · Credit accounting · Entitlements",
    evidence:
      "Implemented server-side payment verification and credit-purchase workflows for SpotYourIdea. Investigated and fixed incorrect purchase crediting and event-delivery issues in professional production systems.",
    type: "Professional + independent",
  },
  {
    name: "Authentication & application security",
    tools:
      "JWT · Google OAuth · Firebase Auth · RBAC · Refresh tokens",
    evidence:
      "Built authentication and session-management workflows, including token rotation, hashed refresh tokens, identity-provider validation, and server-side access protections. Investigated security risks across public and private service boundaries.",
    type: "Independent",
  },
  {
    name: "Frontend & performance engineering",
    tools:
      "React · Next.js · Lighthouse · Core Web Vitals · Semantic HTML",
    evidence:
      "Developed customer-facing interfaces and optimized critical loading paths. Reduced hero media by approximately 99%, improved local median LCP by 11.7%, and implemented technical SEO and accessibility improvements.",
    type: "Professional + independent",
  },
  {
    name: "Cloud & deployment infrastructure",
    tools:
      "AWS ECS · Docker · Linux · Nginx · PM2 · Northflank · Vercel · Git",
    evidence:
      "Worked with production service deployment, containerized applications, runtime configuration, workload isolation, health checks, and cloud-hosted backend troubleshooting.",
    type: "Professional + independent",
  },
  {
    name: "Testing & engineering validation",
    tools:
      "Regression testing · Benchmarking · API validation · Git workflows",
    evidence:
      "Validated changes through focused regression tests, reproducible performance measurements, source-level reviews, and failure-mode analysis rather than relying solely on successful happy-path execution.",
    type: "Professional + independent",
  },
];

export const career = [
  {
    date: "Jan — Feb 2025",
    role: "Back-End Developer Intern",
    company: "HireVeda",
    detail:
      "Built JavaScript-based applicant data extraction and processing utilities, automated recruitment workflows, and developed backend tooling for candidate evaluation and insight generation.",
  },
  {
    date: "Oct 2025 — Apr 2026",
    role: "Full Stack Developer Intern",
    company: "Daphnis Labs",
    detail:
      "Contributed to a live gaming platform across React interfaces, Node.js APIs, MongoDB-backed business logic, customer-facing features, technical SEO, and production maintenance. Progressed from feature development into cross-system debugging and operational responsibilities.",
  },
  {
    date: "May 2026 — Present",
    role: "Full Stack Engineer",
    company: "Daphnis Labs",
    detail:
      "Engineering customer-facing and backend systems for a live consumer platform. Resolved production scaling issues involving API replicas, background jobs, and MongoDB load; fixed purchase and analytics inconsistencies; delivered VIP, reward, payment, and administrative functionality; and led measurable web-performance improvements.",
  },
  {
    date: "Independent · Ongoing",
    role: "Founder & Product Engineer",
    company: "SpotYourIdea",
    detail:
      "Independently architected and built an AI-powered product-intelligence SaaS using Next.js, modular Node.js services, Firestore, Redis, Gemini, Google Cloud Pub/Sub, and Razorpay. Owned the system from research ingestion and asynchronous AI processing through authentication, monetization, SEO, deployment, and infrastructure debugging.",
  },
];
