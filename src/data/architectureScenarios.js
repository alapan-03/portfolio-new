const node = (id, type, title, description, detail = {}) => ({
  id,
  type,
  title,
  description,
  detail: {
    responsibility: description,
    why: detail.why || "This boundary keeps one responsibility explicit in the system.",
    failure: detail.failure || "Failure at this boundary can affect the next stage in the flow.",
    tradeoff: detail.tradeoff || "The boundary improves clarity while adding coordination work.",
  },
  ...detail,
});

export const architectureScenarios = [
  {
    id: "production-scaling",
    number: "01",
    navLabel: "Production Scaling & Reliability",
    project: "Production platform / Daphnis Labs",
    domain: "Production reliability",
    title: "When horizontal scaling amplified a production outage.",
    summary: "Request-serving capacity and background execution were coupled. Adding API replicas also multiplied analytics and CRM work, increasing duplicate processing and MongoDB pressure.",
    defaultMode: "compare",
    modes: [
      {
        id: "compare",
        label: "Compare",
        panels: [
          {
            id: "scaling-before",
            label: "Before",
            state: "failure",
            annotation: "Illustrative replicas show the scaling behavior—not the actual production replica count.",
            flows: [
              {
                label: "Coupled request and job path",
                steps: [
                  node("traffic-before", "external", "Incoming traffic", "Customer and application requests increase under load.", {
                    why: "Traffic triggers horizontal API scaling.",
                    failure: "The traffic itself was not the only source of database pressure.",
                    tradeoff: "Horizontal scaling improves request capacity only when unrelated workloads do not scale accidentally.",
                  }),
                  node("replicas-before", "service", "API replicas × 3", "Each illustrative replica serves requests and also runs analytics / CRM jobs.", {
                    tone: "failure",
                    items: ["API + job", "API + job", "API + job"],
                    why: "Background work was coupled to the API process lifecycle.",
                    failure: "Replica growth also multiplied background execution and duplicate database work.",
                    tradeoff: "A simple deployment model hid two workloads with different scaling needs.",
                  }),
                  node("mongo-before", "database", "MongoDB", "Expensive and duplicated operations converge on the same database.", {
                    tone: "risk",
                    badges: ["CPU pressure", "duplicate work"],
                    why: "Both request traffic and repeated jobs depended on the database.",
                    failure: "CPU pressure contributed to production instability during traffic surges.",
                    tradeoff: "More API capacity cannot correct duplicated database work.",
                  }),
                ],
              },
            ],
          },
          {
            id: "scaling-after",
            label: "After",
            state: "improved",
            annotation: "Background execution is isolated from API replica count.",
            flows: [
              {
                label: "Request path",
                steps: [
                  node("traffic-after", "external", "Incoming traffic", "Customer and application requests.", {
                    why: "The API tier can scale for request demand.",
                    failure: "Request traffic still needs bounded database access.",
                    tradeoff: "API scaling remains independent from job concurrency.",
                  }),
                  node("replicas-after", "service", "Scalable API replicas", "Replicas focus on request-serving responsibilities.", {
                    tone: "success",
                    items: ["API", "API", "API"],
                    why: "Request-serving capacity can scale without creating more background workers.",
                    failure: "Poor queries could still pressure the database, so query work also mattered.",
                    tradeoff: "The API and worker lifecycles now require separate operational ownership.",
                  }),
                  node("mongo-api-after", "database", "MongoDB", "Optimized request-facing database operations.", {
                    tone: "success",
                    why: "The database remains the shared persistence boundary.",
                    failure: "Unbounded access can still produce load under high traffic.",
                    tradeoff: "Database efficiency must be addressed alongside workload isolation.",
                  }),
                ],
              },
              {
                label: "Background path",
                steps: [
                  node("background-trigger", "external", "Background execution", "Analytics and CRM work starts independently from API scaling.", {
                    why: "Background frequency should not be determined by API replica count.",
                    failure: "Uncontrolled starts could still overlap.",
                    tradeoff: "A separate responsibility needs explicit runtime coordination.",
                  }),
                  node("dedicated-worker", "worker", "Dedicated worker responsibility", "One bounded execution path owns background processing.", {
                    tone: "success",
                    badges: ["locking", "bounded batches", "query optimization"],
                    why: "Isolation makes concurrency, locking, and batch size controllable.",
                    failure: "Oversized batches or missing locking can reintroduce database pressure.",
                    tradeoff: "Safer execution requires explicit worker monitoring and recovery.",
                  }),
                  node("mongo-worker-after", "database", "MongoDB", "Controlled background writes and reads reach persistence.", {
                    tone: "success",
                    why: "Bounded processing reduces the conditions behind duplicated load.",
                    failure: "Database constraints still define safe throughput.",
                    tradeoff: "Throughput is intentionally bounded to protect reliability.",
                  }),
                ],
              },
            ],
          },
        ],
      },
      {
        id: "before",
        label: "Before only",
        panelRefs: ["scaling-before"],
      },
      {
        id: "after",
        label: "After only",
        panelRefs: ["scaling-after"],
      },
    ],
    outcome: {
      label: "Verified result",
      text: "Resolved a production scaling incident by addressing duplicate background execution and database load instead of relying only on additional infrastructure capacity.",
    },
    concepts: ["Workload isolation", "Horizontal scaling", "Concurrency", "Locking", "MongoDB query optimization", "Bounded batching", "Incident investigation"],
    details: [
      "Three replicas are used only to make the multiplication effect visible.",
      "No external queue, scheduler, lock implementation, or exact cloud topology is implied.",
      "The architectural change and database optimizations were both part of addressing the failure mode.",
    ],
  },
  {
    id: "distributed-ai",
    number: "02",
    navLabel: "Distributed AI Architecture",
    project: "SpotYourIdea",
    domain: "AI systems",
    title: "Turning unstructured feedback into product intelligence.",
    summary: "Expensive AI work is separated from normal result retrieval so model latency, retries, and processing cost do not dominate every request-serving path.",
    defaultMode: "async",
    modes: [
      {
        id: "ingestion",
        label: "Research ingestion",
        panels: [
          {
            id: "ai-ingestion",
            label: "Research ingestion path",
            state: "neutral",
            annotation: "Source references remain connected to structured findings.",
            flows: [
              {
                label: "Evidence to reusable records",
                steps: [
                  node("research-sources", "external", "Discussions + app reviews", "Customer complaints, feature requests, and product feedback.", {
                    why: "The product starts from observable demand signals rather than generic idea generation.",
                    failure: "Source text is noisy, inconsistent, and easy to over-interpret.",
                    tradeoff: "Useful breadth requires source attribution and quality checks.",
                  }),
                  node("research-ingestion", "service", "Ingestion + pain-point processing", "Collect, normalize, and prepare research inputs.", {
                    why: "Input preparation keeps source-specific behavior away from model output consumers.",
                    failure: "Poor normalization can distort the evidence sent for analysis.",
                    tradeoff: "More preprocessing creates additional contracts to maintain.",
                  }),
                  node("research-gemini", "ai", "Gemini structured analysis", "Extract pain points, product gaps, and recommendations.", {
                    why: "Structured output can be reused by multiple product features.",
                    failure: "Model output can be incomplete or unsupported by the source.",
                    tradeoff: "AI speed and breadth require validation and visible source context.",
                  }),
                  node("research-firestore", "database", "Firestore research records", "Persist structured findings and source references.", {
                    why: "Stored research can serve feeds, comparisons, plans, and public pages.",
                    failure: "Schema drift can make older records incompatible with new readers.",
                    tradeoff: "Flexible documents still require explicit versioning discipline.",
                  }),
                ],
              },
            ],
          },
        ],
      },
      {
        id: "async",
        label: "Async AI processing",
        panels: [
          {
            id: "ai-async",
            label: "Asynchronous AI path",
            state: "improved",
            annotation: "Comparisons and prototype-plan generation cross an asynchronous boundary.",
            flows: [
              {
                label: "Submit, process, persist",
                steps: [
                  node("async-frontend", "client", "Next.js frontend", "A user requests an expensive analysis workflow."),
                  node("async-read-api", "service", "Read / request API", "Validate the request and submit background work.", {
                    why: "Normal API responsiveness should not wait for long model processing.",
                    failure: "A synchronous request can time out or repeat work when retried.",
                    tradeoff: "Async submission requires visible job state for the user.",
                  }),
                  node("async-pubsub", "queue", "Google Cloud Pub/Sub", "Carry work across the asynchronous processing boundary.", {
                    tone: "async",
                    why: "Request serving and AI processing have different latency and scaling profiles.",
                    failure: "Messages can be redelivered, so consumers must consider retry consistency.",
                    tradeoff: "Decoupling adds job state, acknowledgement, and recovery concerns.",
                  }),
                  node("async-ai-service", "worker", "Dedicated AI service", "Subscribers own comparison and prototype-planning jobs.", {
                    why: "Expensive work can scale and fail independently from read traffic.",
                    failure: "Partial processing needs a recoverable job state.",
                    tradeoff: "Operational boundaries increase deployment coordination.",
                  }),
                  node("async-gemini", "ai", "Gemini", "Generate structured comparison or plan output."),
                  node("async-firestore", "database", "Firestore", "Persist job state and reusable results."),
                ],
              },
            ],
          },
        ],
      },
      {
        id: "read",
        label: "Data retrieval",
        panels: [
          {
            id: "ai-read",
            label: "Read path",
            state: "neutral",
            annotation: "Persisted analysis can be read without repeating model work.",
            flows: [
              {
                label: "Fast retrieval path",
                steps: [
                  node("read-frontend", "client", "Next.js frontend", "Render stored research and job results."),
                  node("read-service", "service", "Read service", "Retrieve categories, ideas, comparisons, and analysis results.", {
                    why: "Read traffic should remain independent from ingestion and model processing.",
                    failure: "Unbounded queries can increase cost and memory pressure.",
                    tradeoff: "Stable reads depend on compatible stored-record contracts.",
                  }),
                  node("read-cache", "cache", "Redis cache", "Serve frequently requested results when available.", {
                    why: "Caching reduces repeated Firestore reads and response work.",
                    failure: "Reconnect and offline-queue behavior can become a memory risk.",
                    tradeoff: "Cache failure needs a bounded, safe database fallback.",
                  }),
                  node("read-firestore", "database", "Firestore", "Source of truth for research and processing state."),
                ],
              },
            ],
            supporting: [
              node("support-auth", "support", "Authentication service", "Identity, sessions, and protected access."),
              node("support-payment", "support", "Payment service", "Razorpay verification, entitlements, and credits."),
            ],
          },
        ],
      },
    ],
    outcome: {
      label: "Functional outcome",
      text: "The same structured research can support browsing, competitor analysis, prototype planning, and public product surfaces without running every AI workflow inside a normal HTTP request.",
    },
    concepts: ["Service boundaries", "Pub/Sub", "Asynchronous processing", "Structured AI outputs", "Firestore", "Redis caching", "Retry consistency"],
    details: [
      "The diagram is a logical container view, not an exact deployment or service-to-service call graph.",
      "Message redelivery, idempotent consumption, and result consistency are architectural considerations; exact safeguards are not claimed here.",
      "Authentication and payment are supporting systems rather than part of every research flow.",
    ],
  },
  {
    id: "payment-integrity",
    number: "03",
    navLabel: "Payment & Transaction Integrity",
    project: "SpotYourIdea",
    domain: "Transactional correctness",
    title: "A captured payment still needs reliable in-app fulfillment.",
    summary: "A browser callback is not a durable source of truth. Razorpay webhooks provide a server-to-server recovery signal, while idempotency and reconciliation protect credits, entitlement, ledger, and payment state when delivery is delayed, duplicated, or interrupted.",
    defaultMode: "normal",
    modes: [
      {
        id: "normal",
        label: "Verified checkout",
        panels: [
          {
            id: "payment-normal",
            label: "Confirmed verification path",
            state: "neutral",
            annotation: "Solid connectors represent confirmed implemented verification responsibilities.",
            flows: [
              {
                label: "Trust boundary",
                steps: [
                  node("payment-customer", "client", "Customer", "Selects an offer and begins checkout."),
                  node("payment-razorpay", "external", "Razorpay checkout", "External payment collection and captured status."),
                  node("payment-verify", "service", "Server-side verification", "Verify the payment before trusting the client result.", {
                    badges: ["HMAC signature", "ownership", "amount", "captured status", "server pricing"],
                    why: "The checkout UI cannot establish payment truth or entitlement.",
                    failure: "Weak validation can grant value for the wrong payment, user, or amount.",
                    tradeoff: "Correct verification needs server-owned offer and order state.",
                  }),
                  node("payment-id", "service", "Payment identifier check", "Recognize a repeated payment or order verification.", {
                    why: "Retries are normal after network or process interruption.",
                    failure: "A repeated request can repeat fulfillment.",
                    tradeoff: "Idempotency needs durable identifiers and stored outcomes.",
                  }),
                  node("payment-fulfillment", "database", "Application fulfillment", "Coordinate credits, access, transaction, and payment state.", {
                    badges: ["credit balance", "entitlement", "transaction", "order state"],
                    why: "These records represent one business outcome to the user.",
                    failure: "Partial updates create mismatched application state.",
                    tradeoff: "Consistency and recovery require more than a successful provider response.",
                  }),
                ],
              },
            ],
            supporting: [
              node("payment-webhook-signal", "support", "Razorpay webhook signal", "An independent provider event can recover fulfillment when the browser callback is lost.", {
                tone: "target",
                badges: ["server-to-server", "recovery signal"],
                why: "The customer can close the tab or lose connectivity after the provider captures payment.",
                failure: "Without a durable event path, captured payment can remain unfulfilled inside the application.",
                tradeoff: "Webhook handling adds signature validation, deduplication, durable state, and reconciliation responsibilities.",
              }),
            ],
          },
        ],
      },
      {
        id: "interrupted",
        label: "Webhook recovery",
        panels: [
          {
            id: "payment-failure",
            label: "Callback-dependent failure mode",
            state: "failure",
            annotation: "The interruption occurs after external success but before consistent internal completion.",
            flows: [
              {
                label: "Where correctness can split",
                steps: [
                  node("retry-paid", "external", "Payment captured", "Razorpay records a successful external payment."),
                  node("retry-interrupt", "risk", "Callback lost or server interrupted", "The browser may close, the network may fail, or the server may stop mid-fulfillment.", {
                    tone: "failure",
                    why: "External and internal state do not commit as one automatic operation.",
                    failure: "The customer has paid while access or credits may still appear inactive in the application.",
                    tradeoff: "Failure recovery must be designed, not inferred from the checkout result.",
                  }),
                  node("retry-pending", "database", "Application state pending", "Payment, entitlement, credit balance, ledger, and order status can disagree."),
                  node("retry-race", "risk", "Retry and webhook race", "A client retry and provider webhook may arrive together, late, or more than once."),
                  node("retry-risk", "risk", "Duplicate or missing fulfillment", "An unsafe handler can grant twice; a missing recovery path can grant nothing.", {
                    tone: "failure",
                  }),
                ],
              },
            ],
          },
          {
            id: "payment-target",
            label: "Webhook-driven recovery target",
            state: "target",
            annotation: "Dashed connectors mark the target recovery model where final deployment evidence is incomplete.",
            flows: [
              {
                label: "Server-to-server recovery path",
                connector: "dashed",
                steps: [
                  node("target-webhook", "external", "Razorpay webhook", "Receive the captured-payment event independently of the browser session.", {
                    tone: "target",
                    why: "Provider delivery can recover a payment after the client callback disappears.",
                    failure: "Webhook delivery can be delayed, duplicated, replayed, or arrive alongside client verification.",
                    tradeoff: "The handler must tolerate at-least-once delivery instead of assuming one event.",
                  }),
                  node("target-verify", "service", "Verify event and payment", "Validate HMAC signature, captured status, amount, currency, ownership, and server pricing."),
                  node("target-idempotency", "service", "Idempotency gate", "Use durable event, payment, and order identifiers to load or create one fulfillment outcome."),
                  node("target-atomic", "database", "Consistent fulfillment", "Update entitlement, credits, ledger, and transaction state together.", {
                    tone: "target",
                    why: "A retry should return the existing outcome rather than minting value again.",
                    failure: "Incomplete atomicity still needs reconciliation after a crash.",
                    tradeoff: "A robust model adds transaction boundaries, state transitions, and recovery operations.",
                  }),
                  node("target-repeat", "support", "Acknowledge and reconcile", "Return the recorded outcome for repeats and keep unresolved captured payments visible for recovery."),
                ],
              },
            ],
          },
        ],
      },
    ],
    outcome: {
      label: "Evidence status",
      text: "The supplied audit supports server-controlled pricing plus signature, ownership, amount, and captured-status checks. Later summaries report idempotent duplicate-grant protection. Fully atomic fulfillment, webhook reconciliation, and final concurrency coverage remain a target design until the final payment-service revision confirms them.",
    },
    concepts: ["Razorpay webhooks", "HMAC verification", "At-least-once delivery", "Idempotency", "Replay protection", "Race conditions", "Credit accounting", "Reconciliation"],
    details: [
      "Solid paths show confirmed verification responsibilities; dashed paths show the intended recovery model.",
      "Edge cases considered: a closed browser or lost callback, delayed or duplicate webhooks, event replay, webhook and client verification racing, and a crash between granting value and recording completion.",
      "Verification must reject an invalid signature, unexpected amount or currency, wrong user/order ownership, or a payment that is not captured.",
      "A captured provider payment with pending internal state needs durable reconciliation; the explorer does not claim exactly-once delivery or fully verified webhook recovery.",
    ],
  },
  {
    id: "memory-processing",
    number: "04",
    navLabel: "Memory-Efficient Data Processing",
    project: "SpotYourIdea",
    domain: "Performance engineering",
    title: "Fixing memory-heavy workloads through bounded processing.",
    summary: "The read service was not showing a simple continuous leak. Particular routes could create large request-triggered allocations by fetching, retaining, and buffering too much work at once.",
    defaultMode: "compare",
    modes: [
      {
        id: "compare",
        label: "Compare",
        panels: [
          {
            id: "memory-before",
            label: "Before",
            state: "failure",
            annotation: "Conceptual accumulation—not live memory telemetry.",
            flows: [
              {
                label: "Buffered generation",
                steps: [
                  node("memory-crawler-before", "external", "Crawler request", "A sitemap request reaches the read service."),
                  node("memory-read-before", "service", "Read service", "One request owns the full generation workload."),
                  node("memory-firestore-before", "database", "Large Firestore retrieval", "Many documents are loaded for public URLs.", {
                    tone: "risk",
                  }),
                  node("memory-array-before", "risk", "In-memory arrays", "Documents remain retained while output is assembled.", {
                    tone: "failure",
                    why: "The route accumulated source data and generated output in one process.",
                    failure: "Request-specific RSS spikes can exceed a constrained container limit.",
                    tradeoff: "Simple buffering is easy to implement but scales memory with dataset size.",
                  }),
                  node("memory-xml-before", "risk", "Buffered XML", "The complete response is built before delivery.", {
                    tone: "failure",
                  }),
                ],
              },
            ],
          },
          {
            id: "memory-after",
            label: "After",
            state: "improved",
            annotation: "Bounded work limits how much source data and generated output are retained together.",
            flows: [
              {
                label: "Incremental generation",
                steps: [
                  node("memory-crawler-after", "external", "Crawler request", "A sitemap request starts bounded generation."),
                  node("memory-bounded-query", "database", "Bounded Firestore queries", "Retrieve smaller controlled document sets.", {
                    tone: "success",
                    badges: ["smaller batches", "bounded reads"],
                    why: "Memory use should not grow with an entire catalog loaded at once.",
                    failure: "Oversized or unbounded queries can reintroduce pressure.",
                    tradeoff: "Pagination and continuation state add implementation complexity.",
                  }),
                  node("memory-incremental", "worker", "Incremental XML generation", "Transform each bounded batch without retaining the full result.", {
                    tone: "success",
                    why: "Streaming reduces simultaneous source and output retention.",
                    failure: "Streaming errors need a safe partial-response strategy.",
                    tradeoff: "Backpressure and error handling become explicit concerns.",
                  }),
                  node("memory-stream", "service", "Streamed / sharded output", "Deliver smaller sitemap units incrementally.", {
                    tone: "success",
                    why: "Sharding keeps individual generation jobs and responses bounded.",
                    failure: "Index and shard consistency must remain correct for crawlers.",
                    tradeoff: "More artifacts are managed in exchange for predictable resource use.",
                  }),
                ],
              },
            ],
          },
        ],
      },
      {
        id: "before",
        label: "Before only",
        panelRefs: ["memory-before"],
      },
      {
        id: "after",
        label: "After only",
        panelRefs: ["memory-after"],
      },
    ],
    outcome: {
      label: "Isolated local benchmark",
      text: "The tested candidate reduced the sitemap benchmark from 151.5 MiB to 91.9 MiB—approximately 39.3%—with 26 regression tests passing. This is not production-wide memory telemetry.",
      metrics: [
        { label: "Before", value: "151.5", unit: "MiB" },
        { label: "After", value: "91.9", unit: "MiB" },
        { label: "Reduction", value: "39.3", unit: "%" },
        { label: "Regression tests", value: "26", unit: "passed" },
      ],
    },
    concepts: ["Node.js RSS", "Heap vs native memory", "Firestore query boundaries", "Streaming", "Batching", "Container constraints", "Regression testing"],
    details: [
      "The benchmark is historical evidence from an isolated local/staging candidate.",
      "Final deployment behavior under sustained production load is not confirmed by the supplied records.",
      "Sharp native memory and Redis reconnect behavior were also investigated, but the diagram focuses on sitemap generation.",
    ],
  },
];

export function resolveScenarioMode(scenario, modeId) {
  const requestedMode = scenario.modes.find((mode) => mode.id === modeId) || scenario.modes[0];
  if (requestedMode.panels) return requestedMode;

  const sourcePanels = scenario.modes.flatMap((mode) => mode.panels || []);
  return {
    ...requestedMode,
    panels: requestedMode.panelRefs
      .map((panelId) => sourcePanels.find((panel) => panel.id === panelId))
      .filter(Boolean),
  };
}

export function getModeNodes(mode) {
  return mode.panels.flatMap((panel) => [
    ...panel.flows.flatMap((flow) => flow.steps),
    ...(panel.supporting || []),
  ]);
}
