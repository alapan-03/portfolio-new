# Portfolio Evidence Register

Internal working document. This file is not published by the React application.

## Production scaling outage

- **Existing evidence:** Résumé states that analytics/CRM jobs were isolated from API replicas and MongoDB queries, locking, and batching were optimized to prevent duplicate work and CPU spikes during traffic surges.
- **Confirmed details:** Daphnis Labs; production outage; API replicas; MongoDB; background jobs; duplicate work; CPU spikes.
- **Missing details:** Incident date, monitoring signals, exact topology, measured before/after database load, validation window, and whether every proposed remediation shipped together.
- **Metrics requiring verification:** Peak CPU, error rate, request latency, outage duration, and recurrence window.
- **Confidentiality:** Keep client identity, endpoints, dashboards, traffic, and infrastructure identifiers sanitized.
- **Questions:** Which evidence first connected job execution to replica count? What regression test or alert now protects this path?
- **Publication readiness:** Ready as a concise sanitized case; deeper incident report needs answers above.

## Core Web Vitals improvement

- **Existing evidence:** Résumé confirms hero assets reduced from 5.22 MB to 43 KB and local median LCP improved by 11.7%.
- **Confirmed details:** Daphnis Labs; Core Web Vitals; asset optimization; local measurement.
- **Missing details:** Test device, network profile, sample size, exact image formats, deployment result, and field data.
- **Metrics requiring verification:** Production p75 LCP and before/after monitoring period.
- **Confidentiality:** Screenshots and product identity require approval.
- **Questions:** Was the 11.7% measurement isolated to the hero change or the full performance workstream?
- **Publication readiness:** Ready with explicit “local median” qualifier.

## Technical SEO

- **Existing evidence:** Résumé confirms ownership of index controls, crawlable links, semantic HTML, and alt text.
- **Confirmed details:** Technical SEO and accessibility-oriented implementation.
- **Missing details:** Pages affected, indexing outcomes, audit method, and production verification.
- **Metrics requiring verification:** Coverage changes, crawl errors, impressions, and accessibility audit changes.
- **Confidentiality:** Avoid client search data without authorization.
- **Questions:** Which rendering constraints or router behavior made crawlability difficult?
- **Publication readiness:** Ready as capability evidence; not yet a quantified case study.

## SpotYourIdea

- **Existing evidence:** Résumé, recovered technical breakdown, prior repository reviews, live product link, and current project descriptions.
- **Confirmed details:** Modular Node.js/Firestore architecture; Reddit and app-review research; Gemini; Pub/Sub subscribers and clients in AI paths; Redis caching; authentication and payment services; public SEO routes; prototype planning; bookmarks; billing and credit workflows.
- **Concrete performance evidence:** A historical local/staging candidate reduced an isolated sitemap benchmark from 151.5 MiB to 91.9 MiB using streaming, sharding, and smaller Firestore batches. Twenty-six regression tests passed. This is not production monitoring and final deployment under sustained load is not confirmed.
- **Reported, not independently verified:** Complete payment idempotency, transactional credit reservations, full OAuth/session hardening, and final security remediation.
- **Missing details:** Repository links, active user/product metrics, model evaluation set, request volumes, final payment concurrency tests, Pub/Sub retry configuration, security-remediation evidence, and exact deployment topology.
- **Metrics requiring verification:** Usage, conversion, AI output accuracy, latency, costs, and index coverage.
- **Confidentiality:** Never publish secrets, internal prompts, tokens, or user records.
- **Questions:** Which flows are live today versus planned? What observability and reconciliation jobs are deployed?
- **Publication readiness:** Ready as a compact flagship portfolio section. The standalone long-form case study has been intentionally removed. Keep product-impact claims qualitative and label the memory benchmark as local/staging-candidate evidence.

## HireVeda recruitment automation

- **Existing evidence:** Résumé confirms JavaScript extraction/processing utilities and backend candidate-evaluation/insight workflows.
- **Confirmed details:** Back-End Developer Intern; Jan–Feb 2025; automated manual recruitment work.
- **Missing details:** Source formats, pipeline architecture, team boundary, applicant count, processing time, and review mechanism.
- **Metrics requiring verification:** “500+ applicants,” time saved, accuracy, and throughput are not confirmed by the current résumé.
- **Confidentiality:** Do not expose applicant data, evaluation rules, or internal hiring information.
- **Questions:** How many records were processed and which stages did Alapan personally implement?
- **Publication readiness:** Ready as a career-timeline entry only. Needs evidence for a full case study.

## Invoice digitization / InvoSync

- **Existing evidence:** Existing project JSON claims 150+ invoices, 90%+ accuracy, and 70% manual-entry reduction.
- **Confirmed details:** A prior portfolio entry describes Gemini-based extraction, inline editing, CSV export, and invoice PDF generation.
- **Missing details:** Test set, accuracy definition, validation method, source/repository, ownership boundary, and measurement evidence.
- **Metrics requiring verification:** Every numerical claim above.
- **Confidentiality:** Use synthetic invoices only.
- **Questions:** Is this project still live and should it be called InvoSync or Invoice Digitization & Generation Web App?
- **Publication readiness:** Omitted from the public rebuild until metrics and ownership are verified.

## PatternRecall

- **Existing evidence:** Résumé confirms failed-problem tracking, pattern identification, recommendations, and review workflows.
- **Confirmed details:** Independent DSA learning platform built with React/Node-era stack in existing project material.
- **Missing details:** Repository, live status, recommendation logic, test evidence, and usage.
- **Metrics requiring verification:** The previous 30–40% retention claim is unsupported and is not published.
- **Confidentiality:** None identified beyond user data.
- **Questions:** Is the live link current and which parts are actively maintained?
- **Publication readiness:** Ready as a supporting project without outcome metrics.
