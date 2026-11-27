import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap/dist/gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";
import profileImage from "../Hero/assets/hero-face.jpg";
import ArchitectureExplorer from "../ArchitectureExplorer/ArchitectureExplorer";
import {
  capabilities,
  career,
  decisions,
  impactItems,
  productionCases,
} from "../../data/portfolioData";
import "./Portfolio.css";

gsap.registerPlugin(ScrollTrigger);

const links = {
  github: "https://github.com/alapan-03",
  linkedin: "https://www.linkedin.com/in/alapan-kar-b7075b166/",
  email: "mailto:kalx.alapankar.1748395@gmail.com",
  patternRecall: "https://dsa-pattern-app-fe.vercel.app/",
};

const shippingStages = [
  {
    number: "01",
    title: "Trace the behavior",
    description: "Map inputs, state changes, ownership boundaries, and failure modes before changing code.",
    evidence: "Production incident: traffic → API replicas → duplicated jobs → MongoDB pressure.",
  },
  {
    number: "02",
    title: "Change the responsible boundary",
    description: "Constrain the change to the workload, query, integration, or rendering path that owns the behavior.",
    evidence: "Background jobs were isolated from API scaling; query, locking, and batch behavior were tightened.",
  },
  {
    number: "03",
    title: "Prove the result",
    description: "Pair regression coverage with measurements and explicit failure cases instead of relying on the happy path.",
    evidence: "Hero media: 5.22 MB → 43 KB. Memory candidate: 151.5 → 91.9 MiB with 26 regression tests passing.",
  },
  {
    number: "04",
    title: "Deliver, then observe",
    description: "Review the rollout boundary, preserve recovery options, and keep watching logs, errors, and user-visible behavior.",
    evidence: "Delivery includes deployment follow-through, Sentry/log review, performance signals, and production troubleshooting.",
  },
];

function SectionHeading({ label, title, copy, invert = false }) {
  return (
    <header className={`section-heading ${invert ? "section-heading--invert" : ""}`} data-reveal>
      <p className="section-kicker"><span />{label}</p>
      <h2>{title}</h2>
      {copy && <p className="section-copy">{copy}</p>}
    </header>
  );
}

function SignalMark() {
  return (
    <svg className="signal-mark" viewBox="0 0 48 48" aria-hidden="true">
      <path d="M7 32 20 8l4 31L37 16l4 16" />
    </svg>
  );
}

function Portfolio() {
  const root = useRef(null);
  const shippingModal = useRef(null);
  const spotDemoVideo = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [shippingOpen, setShippingOpen] = useState(false);

  useEffect(() => {
    if (!shippingOpen) return undefined;

    const previouslyFocused = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    const modal = shippingModal.current;
    const getFocusable = () => [...(modal?.querySelectorAll("button, a[href]") || [])];
    const focusable = getFocusable();
    focusable[0]?.focus();
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setShippingOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const items = getFocusable();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
      previouslyFocused?.focus?.();
    };
  }, [shippingOpen]);

  useLayoutEffect(() => {
    if (process.env.NODE_ENV === "test") return undefined;
    const reducedMotion = typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return undefined;

    const context = gsap.context(() => {
      gsap.timeline({ defaults: { ease: "power4.out" } })
        .from(".site-header", { y: -32, opacity: 0, duration: 0.8 })
        .from(".hero-kicker", { y: 22, opacity: 0, duration: 0.7 }, "-=0.45")
        .from(".hero-word-inner", { yPercent: 112, duration: 1.05, stagger: 0.1 }, "-=0.45")
        .from(".hero-summary, .hero-actions, .hero-portrait", { y: 34, opacity: 0, duration: 0.8, stagger: 0.1 }, "-=0.7");

      gsap.to(".hero-orbit--one", {
        rotate: 160,
        yPercent: 20,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1.2 },
      });

      gsap.to(".hero-orbit--two", {
        rotate: -120,
        xPercent: -18,
        ease: "none",
        scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1.2 },
      });

      gsap.utils.toArray("[data-reveal]").forEach((element) => {
        gsap.from(element, {
          y: 72,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 86%", once: true },
        });
      });

      gsap.utils.toArray("[data-stagger]").forEach((container) => {
        gsap.from(container.children, {
          y: 58,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: { trigger: container, start: "top 82%", once: true },
        });
      });

      gsap.fromTo(".workflow-line-fill", { scaleX: 0 }, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: { trigger: ".shipping-flow", start: "top 75%", end: "bottom 55%", scrub: true },
      });

      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => root.current?.style.setProperty("--scroll-progress", self.progress),
      });

      ScrollTrigger.matchMedia({
        "(min-width: 840px) and (min-height: 560px)": () => {
          const track = document.querySelector(".work-track");
          const shell = document.querySelector(".work-track-window");
          if (!track || !shell) return undefined;
          const cards = gsap.utils.toArray(".work-card", track);
          const sizeCards = () => {
            const cardWidth = Math.min(620, shell.clientWidth);
            gsap.set(cards, { width: cardWidth, flexBasis: cardWidth });
          };

          sizeCards();
          ScrollTrigger.addEventListener("refreshInit", sizeCards);

          const getDistance = () => Math.max(0, track.scrollWidth - shell.clientWidth);
          const getCardOffset = (card) => Math.min(card.offsetLeft, getDistance());
          const getVerticalDistance = (card) => Math.max(0, card.offsetHeight - shell.clientHeight);
          const tween = gsap.timeline({
            scrollTrigger: {
              trigger: ".work-showcase",
              start: "top top",
              end: () => {
                const verticalReadingDistance = cards.reduce((total, card) => total + getVerticalDistance(card), 0);
                return `+=${cards.length * Math.max(window.innerHeight, 680) * 1.35 + verticalReadingDistance}`;
              },
              pin: true,
              scrub: 0.65,
              invalidateOnRefresh: true,
              anticipatePin: 1,
            },
          });

          cards.forEach((card, index) => {
            tween.to({}, { duration: index === 0 ? 1.35 : 0.9 });
            tween.to(card, {
              y: () => -getVerticalDistance(card),
              duration: 0.75,
              ease: "none",
            });
            tween.to({}, { duration: 0.85 });

            const nextCard = cards[index + 1];
            if (nextCard) {
              tween.to(track, {
                x: () => -getCardOffset(nextCard),
                duration: 0.7,
                ease: "power1.inOut",
              });
            }
          });

          return () => {
            ScrollTrigger.removeEventListener("refreshInit", sizeCards);
            tween.scrollTrigger?.kill();
            tween.kill();
            gsap.set(track, { clearProps: "transform" });
            gsap.set(cards, { clearProps: "transform,width,flexBasis" });
          };
        },
      });
    }, root);

    return () => context.revert();
  }, []);

  return (
    <div className="portfolio" ref={root}>
      <a className="skip-link" href="#main">Skip to main content</a>
      <div className="scroll-progress" aria-hidden="true"><span /></div>

      <header className="site-header">
        <a className="brand" href="#top" aria-label="Alapan Kar home"><SignalMark /><span>ALAPAN / KAR</span></a>
        <nav className={menuOpen ? "nav nav--open" : "nav"} aria-label="Primary navigation">
          <a href="#work" onClick={() => setMenuOpen(false)}>Work</a>
          <a href="#architecture" onClick={() => setMenuOpen(false)}>Systems</a>
          <a href="#spotyouridea" onClick={() => setMenuOpen(false)}>SpotYourIdea</a>
          <a href="#debugging" onClick={() => setMenuOpen(false)}>Debugging</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
        </nav>
        <a className="header-cta" href="/resume.pdf" target="_blank" rel="noreferrer">Résumé</a>
        <button className="menu-button" type="button" aria-expanded={menuOpen} aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>
          <span /><span />
        </button>
      </header>

      <main id="main">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-orbit hero-orbit--one" aria-hidden="true" />
          <div className="hero-orbit hero-orbit--two" aria-hidden="true" />

          <div className="hero-topline">
            <p className="hero-kicker"><span className="live-dot" />Full Stack Engineer · Kolkata, India</p>
            <p className="hero-note">Production systems / independent products / careful delivery</p>
          </div>

          <h1 className="hero-title" id="hero-title">
            <span className="hero-word"><span className="hero-word-inner">I BUILD.</span></span>
            <span className="hero-word hero-word--outline"><span className="hero-word-inner">I INVESTIGATE.</span></span>
            <span className="hero-word"><span className="hero-word-inner">I ENGINEER.</span></span>
            <span className="hero-word hero-word--accent"><span className="hero-word-inner">I DELIVER.</span></span>
          </h1>

          <div className="hero-bottom">
            <p className="hero-summary">I build full-stack products and work inside live systems where performance, data, integrations, and failure modes matter. Currently growing from production contributor into end-to-end owner at Daphnis Labs.</p>
            <div className="hero-actions">
              <a className="button button--primary" href="#work">Explore engineering work</a>
              <a className="button button--ghost" href={links.email}>Start a conversation</a>
            </div>
            <figure className="hero-portrait">
              <img src={profileImage} alt="Alapan Kar" />
              <figcaption><span>AK</span><small>Engineer / builder / investigator</small></figcaption>
            </figure>
          </div>
        </section>

        <div className="signal-ticker" aria-label="Engineering focus">
          <div className="ticker-track">
            <span>PRODUCTION RELIABILITY</span><i />
            <span>FULL-STACK DELIVERY</span><i />
            <span>AI WORKFLOWS</span><i />
            <span>PAYMENT CORRECTNESS</span><i />
            <span>PERFORMANCE</span><i />
            <span>PRODUCTION RELIABILITY</span><i />
            <span>FULL-STACK DELIVERY</span><i />
            <span>AI WORKFLOWS</span><i />
          </div>
        </div>

        <section className="journeys section-shell" aria-labelledby="journey-title">
          <SectionHeading label="Choose your depth" title="One portfolio. Three useful entry points." copy="No gatekeeping and no duplicated pages—just direct routes into the evidence each reviewer needs." />
          <div className="journey-grid" data-stagger>
            <a className="journey-card" href="#impact"><span>Recruiters</span><h3>60-second signal</h3><p>Experience, verified impact, progression, résumé.</p><b>View the concise path</b></a>
            <a className="journey-card journey-card--violet" href="#architecture"><span>Technical interviewers</span><h3>Follow the reasoning</h3><p>System behavior, failure modes, architecture, and engineering decisions.</p><b>Inspect technical depth</b></a>
            <a className="journey-card journey-card--orange" href="#spotyouridea"><span>Founders & managers</span><h3>See what I can own</h3><p>Product judgment, business constraints, and end-to-end delivery.</p><b>Explore product ownership</b></a>
          </div>
        </section>

        <section className="impact section-shell" id="impact" aria-labelledby="impact-title">
          <SectionHeading label="Proof index" title="Impact at a glance." copy="Every signal below points to the work behind it. No skill bars. No vanity counters." />
          <div className="impact-grid" data-stagger>
            {impactItems.map((item) => (
              <a className="impact-card" href={item.href} key={item.label}>
                <strong>{item.value}</strong>
                <h3>{item.label}</h3>
                <p>{item.detail}</p>
                <span>Inspect evidence</span>
              </a>
            ))}
          </div>
        </section>

        <section className="experience section-shell" id="experience" aria-labelledby="experience-title">
          <div className="experience-copy">
            <SectionHeading label="Production engineering" title="Responsibility that moved closer to the system." copy="At Daphnis Labs, I progressed from full-stack intern to full-time engineer while working across customer-facing UI, backend behavior, production reliability, performance, and search accessibility." />
            <div className="responsibility-list" data-stagger>
              <div><span>01</span><p><strong>Understand the live path.</strong> Trace how frontend requests, API replicas, background work, persistence, and delivery infrastructure affect one another.</p></div>
              <div><span>02</span><p><strong>Change the smallest responsible boundary.</strong> Isolate work, tighten queries, reduce payload, or make rendering semantics explicit.</p></div>
              <div><span>03</span><p><strong>Verify the result.</strong> Measure what can be measured, preserve the qualifier, and follow production behavior after delivery.</p></div>
            </div>
          </div>
          <figure className="contribution-map" data-reveal>
            <figcaption><span>Sanitized contribution map</span><small>Highlighted nodes are areas I have worked in</small></figcaption>
            <div className="map-layer map-layer--client"><span>Customer-facing React</span><b>UI · performance · semantic delivery</b></div>
            <div className="map-connector" aria-hidden="true"><i /><i /><i /></div>
            <div className="map-services">
              <div className="map-layer"><span>API services</span><b>Node.js · business flows</b></div>
              <div className="map-layer"><span>Background work</span><b>Analytics · CRM jobs</b></div>
            </div>
            <div className="map-connector" aria-hidden="true"><i /><i /><i /></div>
            <div className="map-services">
              <div className="map-layer"><span>Persistence</span><b>MongoDB · locking · batching</b></div>
              <div className="map-layer map-layer--context"><span>Wider system</span><b>providers · runtime · delivery</b></div>
            </div>
            <p className="map-legend"><i /> Direct contribution <i /> System context</p>
          </figure>
        </section>

        <section className="work-showcase" id="work" aria-labelledby="work-title">
          <div className="work-pin">
            <div className="work-intro">
              <p className="section-kicker section-kicker--light"><span />Selected production work</p>
              <h2 id="work-title">Problems, not project labels.</h2>
              <p>Explore five concise cases. Each starts with the system behavior that mattered.</p>
            </div>
            <div className="work-track-window">
              <div className="work-track">
                {productionCases.map((item, index) => (
                  <article className="work-card" key={item.title}>
                    <div className="work-card-top"><p>{item.eyebrow}</p><span>0{index + 1}</span></div>
                    <h3>{item.title}</h3>
                    <dl>
                      <div><dt>Problem</dt><dd>{item.problem}</dd></div>
                      <div><dt>My contribution</dt><dd>{item.contribution}</dd></div>
                      <div><dt>Outcome</dt><dd>{item.result}</dd></div>
                    </dl>
                    <div className="evidence-tags">{item.evidence.map((tag) => <span key={tag}>{tag}</span>)}</div>
                    <a href={item.href}>Open supporting evidence</a>
                  </article>
                ))}
                <article className="work-card work-card--closing">
                  <p className="section-kicker section-kicker--light"><span />The pattern</p>
                  <h3>Build the feature. Investigate the behavior. Own the follow-through.</h3>
                  <button className="work-card-action" type="button" onClick={() => setShippingOpen(true)}>See how I ship software</button>
                </article>
              </div>
            </div>
          </div>
        </section>

        <ArchitectureExplorer />

        <section className="spot section-shell" id="spotyouridea" aria-labelledby="spot-title">
          <div className="spot-header" data-reveal>
            <p className="section-kicker"><span />Flagship independent product</p>
            <h2 id="spot-title">SPOT<br />YOUR<br /><em>IDEA.</em></h2>
            <div className="spot-summary">
              <p>Evidence before implementation.</p>
              <p>SpotYourIdea is an AI-powered product-opportunity platform for founders and developers. It turns recurring complaints from discussions and app reviews into structured pain points, competitor intelligence, opportunity scores, and prototype plans.</p>
              <div className="spot-actions">
                <button
                  className="button button--primary"
                  type="button"
                  aria-controls="spot-demo-video"
                  onClick={() => {
                    spotDemoVideo.current?.scrollIntoView({ behavior: "smooth", block: "center" });
                    spotDemoVideo.current?.play().catch(() => {});
                  }}
                >
                  Watch the 2:25 product demo
                </button>
              </div>
            </div>
          </div>

          <figure className="spot-demo" data-reveal>
            <div className="spot-demo-toolbar" aria-hidden="true">
              <span className="spot-demo-dots"><i /><i /><i /></span>
              <span className="spot-demo-address">RECORDED PRODUCT WALKTHROUGH</span>
              <span className="spot-demo-status"><i /> DEMO</span>
            </div>
            <div className="spot-demo-screen">
              <video
                id="spot-demo-video"
                ref={spotDemoVideo}
                controls
                playsInline
                preload="metadata"
                aria-label="SpotYourIdea product demonstration"
              >
                <source src="/media/spot-your-idea-demo.mp4" type="video/mp4" />
                Your browser does not support embedded video.
              </video>
            </div>
            <figcaption>
              <span>Product tour / 02:25</span>
              <p>A recorded walkthrough of the research experience, presented here while the live product is unavailable.</p>
              <strong>Play inline · Fullscreen supported</strong>
            </figcaption>
          </figure>

          <div className="ownership-grid" data-stagger>
            <div><span>Product intelligence</span><p>Idea discovery, pain-point analysis, opportunity scoring, competitor research, and prototype planning.</p></div>
            <div><span>Distributed workflows</span><p>Pub/Sub moves expensive model work outside normal HTTP request timing and introduces explicit retry concerns.</p></div>
            <div><span>Full-stack SaaS</span><p>Authenticated workflows, bookmarks, billing history, paid access, and usage-based AI features.</p></div>
            <div><span>Engineering ownership</span><p>Frontend, modular APIs, Firestore, caching, AI integration, deployment, performance investigation, and testing.</p></div>
          </div>
        </section>

        <section className="debugging" id="debugging" aria-labelledby="debug-title">
          <div className="section-shell debugging-inner">
            <SectionHeading invert label="Beyond the happy path" title="An investigation starts with uncertainty." copy="A sanitized production chronicle: how a traffic-linked outage became a problem of job placement, database work, and replica behavior." />
            <div className="incident-grid">
              <div className="incident-brief" data-reveal>
                <p className="incident-status"><span />Resolved · production reliability</p>
                <h3>API capacity scaled. The background work scaled with it.</h3>
                <p>During traffic surges, analytics and CRM work could multiply across API replicas. Duplicate execution and expensive database behavior contributed to MongoDB CPU spikes and service instability.</p>
                <dl><div><dt>Signal</dt><dd>Traffic-linked instability and database pressure</dd></div><div><dt>Constraint</dt><dd>Existing production paths had to keep serving users</dd></div><div><dt>Resolution</dt><dd>Isolated jobs, tighter queries, locking, and batching</dd></div></dl>
              </div>
              <div className="hypothesis-tree" data-reveal>
                <p>Follow the hypothesis tree</p>
                <div className="hypothesis-root">Observed: database CPU rises during traffic surges</div>
                <div className="hypothesis-branches">
                  <div><span>Read path?</span><small>Inspect query behavior</small></div>
                  <div><span>Replica effect?</span><small>Compare job execution with API scale</small></div>
                  <div><span>Batch behavior?</span><small>Inspect work size and locking</small></div>
                </div>
                <div className="hypothesis-finding"><small>Confirmed system behavior</small><strong>Background work was coupled to horizontally scaled API replicas.</strong><p>The fix addressed both placement and the database work performed by each job.</p></div>
              </div>
            </div>
          </div>
        </section>

        <section className="decisions section-shell" id="decisions" aria-labelledby="decision-title">
          <SectionHeading label="Engineering decision journal" title="Good architecture is a set of explicit trade-offs." copy="Concise records from SpotYourIdea—what changed, why the boundary exists, and what the choice costs." />
          <div className="decision-list" data-stagger>
            {decisions.map((decision, index) => (
              <details className="decision" key={decision.id} open={index === 0}>
                <summary><span>{decision.topic}</span><h3>{decision.title}</h3><i aria-hidden="true" /></summary>
                <div className="decision-body"><p><b>Context</b>{decision.context}</p><p><b>Decision</b>{decision.choice}</p><p><b>Trade-off</b>{decision.tradeoff}</p></div>
              </details>
            ))}
          </div>
        </section>

        <section className="capabilities section-shell" id="capabilities" aria-labelledby="capability-title">
          <SectionHeading label="Capability matrix" title="Technology, connected to evidence." copy="The question is not whether a logo appears in my toolkit. It is where I used the capability and what responsibility it carried." />
          <div className="capability-table" data-stagger>
            {capabilities.map((capability) => (
              <article key={capability.name}><span>{capability.type}</span><h3>{capability.name}</h3><p>{capability.tools}</p><small>{capability.evidence}</small></article>
            ))}
          </div>
        </section>

        <section className="other-work section-shell" aria-labelledby="other-title">
          <SectionHeading label="Supporting work" title="Different problems. Deliberately less spotlight." copy="These entries add evidence without competing with the flagship product or production work." />
          <div className="other-grid" data-stagger>
            <article><span>01 · Workflow automation</span><h3>HireVeda</h3><p>I built JavaScript backend utilities for applicant extraction, processing, candidate evaluation, and insight generation during a backend engineering internship.</p><div><b>Backend workflows</b><b>JavaScript</b><b>Automation</b></div><a href="#career">See it in the career timeline</a></article>
            <article><span>02 · Learning system</span><h3>PatternRecall</h3><p>A DSA practice product that records failed problems, identifies recurring patterns, and recommends review work to reinforce algorithmic thinking.</p><div><b>React</b><b>Node.js</b><b>Recommendation logic</b></div><a href={links.patternRecall} target="_blank" rel="noreferrer">Open the live project</a></article>
          </div>
        </section>

        <section className="shipping" id="shipping" aria-labelledby="shipping-title">
          <div className="section-shell">
            <SectionHeading invert label="How I ship software" title="Ownership continues after the merge." copy="The workflow is iterative, but the responsibility is continuous: understand the path, make the change, validate it, and observe the result." />
            <div className="shipping-flow" data-stagger>
              <div className="workflow-line" aria-hidden="true"><i className="workflow-line-fill" /></div>
              {["Understand", "Investigate", "Constrain", "Implement", "Validate", "Review", "Deliver", "Observe"].map((step) => <div key={step}><span />{step}</div>)}
            </div>
          </div>
        </section>

        <section className="career section-shell" id="career" aria-labelledby="career-title">
          <SectionHeading label="Career progression" title="A short timeline with increasing system exposure." copy="Education supports the story. Production responsibility leads it." />
          <div className="career-layout">
            <div className="career-timeline" data-stagger>
              {career.map((item) => <article key={`${item.company}-${item.date}`}><time>{item.date}</time><div><span>{item.company}</span><h3>{item.role}</h3><p>{item.detail}</p></div></article>)}
            </div>
            <aside data-reveal><span>Education</span><h3>B.Tech · Computer Science & Engineering</h3><p>University of Engineering and Management, Kolkata</p><time>2022 — 2026</time><small>Core grounding in DSA, OOP, DBMS, operating systems, and computer networks.</small></aside>
          </div>
        </section>

        <section className="contact" id="contact" aria-labelledby="contact-title">
          <div className="contact-orbit" aria-hidden="true" />
          <p className="section-kicker section-kicker--light"><span />Available for the right engineering team</p>
          <h2 id="contact-title">LET’S BUILD<br />THE THING<br /><em>THAT MATTERS.</em></h2>
          <p>I’m interested in backend and full-stack roles where I can work close to product behavior, production reliability, and end-to-end delivery.</p>
          <div className="contact-links">
            <a href={links.email}>Email Alapan</a>
            <a href={links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={links.github} target="_blank" rel="noreferrer">GitHub</a>
            <a href="/resume.pdf" target="_blank" rel="noreferrer">Download résumé</a>
          </div>
          <footer><span>ALAPAN KAR · FULL STACK ENGINEER</span><span>KOLKATA / INDIA · 2026</span></footer>
        </section>
      </main>

      {shippingOpen && (
        <div className="shipping-modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setShippingOpen(false); }}>
          <section
            className="shipping-modal"
            ref={shippingModal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="shipping-modal-title"
          >
            <header className="shipping-modal-header">
              <div>
                <span>Delivery system / evidence-backed</span>
                <h2 id="shipping-modal-title">How I ship software.</h2>
                <p>A change is not finished at merge. I follow the behavior from problem framing through validation, release, and observation.</p>
              </div>
              <button type="button" className="shipping-modal-close" onClick={() => setShippingOpen(false)} aria-label="Close how I ship software dialog">Close</button>
            </header>

            <div className="shipping-modal-stages">
              {shippingStages.map((stage) => (
                <article key={stage.number}>
                  <span>{stage.number}</span>
                  <h3>{stage.title}</h3>
                  <p>{stage.description}</p>
                  <small>{stage.evidence}</small>
                </article>
              ))}
            </div>

            <footer className="shipping-modal-footer">
              <p><strong>The operating principle:</strong> understand the system, reduce uncertainty, make the smallest responsible change, and verify the result after delivery.</p>
              <button type="button" onClick={() => setShippingOpen(false)}>Return to selected work</button>
            </footer>
          </section>
        </div>
      )}
    </div>
  );
}

export default Portfolio;
