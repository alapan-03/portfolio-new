import { useEffect } from 'react';
import './FlowPopSite.css';

const SITE_URL = 'https://portfolio-flowpop.netlify.app';
const SUPPORT_EMAIL = 'kalx.alapankar.1748395@gmail.com';

export function PageMeta({ title, description, path }) {
  useEffect(() => {
    document.title = title;

    let descriptionTag = document.querySelector('meta[name="description"]');
    if (!descriptionTag) {
      descriptionTag = document.createElement('meta');
      descriptionTag.setAttribute('name', 'description');
      document.head.appendChild(descriptionTag);
    }
    descriptionTag.setAttribute('content', description);

    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', `${SITE_URL}${path}`);

    const socialTags = [
      ['property', 'og:title', title],
      ['property', 'og:description', description],
      ['property', 'og:url', `${SITE_URL}${path}`],
      ['property', 'og:type', 'website'],
      ['name', 'twitter:card', 'summary'],
    ];
    socialTags.forEach(([attribute, key, content]) => {
      let tag = document.querySelector(`meta[${attribute}="${key}"]`);
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attribute, key);
        document.head.appendChild(tag);
      }
      tag.setAttribute('content', content);
    });
  }, [description, path, title]);

  return null;
}

function ProductMark() {
  return (
    <svg className="flowpop-mark" viewBox="0 0 48 48" aria-hidden="true">
      <rect x="5" y="5" width="17" height="17" rx="5" />
      <rect x="26" y="5" width="17" height="17" rx="5" />
      <rect x="5" y="26" width="17" height="17" rx="5" />
      <circle cx="34.5" cy="34.5" r="8.5" />
    </svg>
  );
}

function FlowPopShell({ children, current }) {
  return (
    <div className="flowpop-site">
      <a className="flowpop-skip" href="#flowpop-main">Skip to main content</a>
      <header className="flowpop-header">
        <a className="flowpop-brand" href="/apps/flowpop" aria-label="FlowPop product page">
          <ProductMark />
          <span>ALAPAN / FLOWPOP</span>
        </a>
        <nav aria-label="FlowPop pages">
          <a aria-current={current === 'product' ? 'page' : undefined} href="/apps/flowpop">Product</a>
          <a aria-current={current === 'privacy' ? 'page' : undefined} href="/apps/flowpop/privacy">Privacy</a>
          <a aria-current={current === 'terms' ? 'page' : undefined} href="/apps/flowpop/terms">Terms</a>
          <a aria-current={current === 'support' ? 'page' : undefined} href="/apps/flowpop/support">Support</a>
        </nav>
        <a className="flowpop-portfolio-link" href="/">Portfolio</a>
      </header>
      <main id="flowpop-main">{children}</main>
      <footer className="flowpop-footer">
        <div><ProductMark /><strong>FlowPop</strong><span>by Alapan, individual developer</span></div>
        <nav aria-label="FlowPop footer links">
          <a href="/apps/flowpop/privacy">Privacy</a>
          <a href="/apps/flowpop/terms">Terms</a>
          <a href="/apps/flowpop/support">Support</a>
          <a href={`mailto:${SUPPORT_EMAIL}`}>Email</a>
        </nav>
        <p>Android package: <code>com.flowpop.game</code></p>
      </footer>
    </div>
  );
}

function StatusNote({ children, tone = 'default' }) {
  return <aside className={`flowpop-status flowpop-status--${tone}`}>{children}</aside>;
}

export function FlowPopShowcase() {
  return (
    <FlowPopShell current="product">
      <PageMeta
        title="FlowPop for Android | Two games, one calm collection"
        description="Meet FlowPop and UpFlow: two handcrafted offline games of logic, rhythm, precision and flow by independent developer Alapan."
        path="/apps/flowpop"
      />

      <section className="flowpop-hero" aria-labelledby="flowpop-title">
        <div className="flowpop-hero-grid" aria-hidden="true" />
        <div className="flowpop-hero-copy">
          <p className="flowpop-kicker"><span />Android game collection · Made by Alapan</p>
          <h1 id="flowpop-title">Two ways to<br /><em>find the flow.</em></h1>
          <p className="flowpop-hero-intro">FlowPop pairs thoughtful tile logic with UpFlow’s precise vertical rhythm. Learn gently, read each rule, then master 200 handcrafted campaign levels—entirely offline.</p>
          <div className="flowpop-actions">
            <a className="flowpop-button flowpop-button--primary" href="#games">Explore the games</a>
            <a className="flowpop-button flowpop-button--quiet" href="/apps/flowpop/support">Get support</a>
          </div>
          <p className="flowpop-release-note">Google Play listing in preparation. No unofficial download link is provided.</p>
        </div>
        <div className="flowpop-hero-art" aria-hidden="true">
          <div className="flowpop-orbit flowpop-orbit--one" />
          <div className="flowpop-orbit flowpop-orbit--two" />
          <div className="flowpop-tile flowpop-tile--one">4</div>
          <div className="flowpop-tile flowpop-tile--two">7</div>
          <div className="flowpop-platform" />
          <div className="flowpop-ball" />
        </div>
      </section>

      <section className="flowpop-facts" aria-label="FlowPop product facts">
        <div><strong>02</strong><span>distinct games</span></div>
        <div><strong>200</strong><span>campaign levels</span></div>
        <div><strong>Offline</strong><span>no account required</span></div>
        <div><strong>₹99</strong><span>planned one-time ad removal</span></div>
      </section>

      <section className="flowpop-games" id="games" aria-labelledby="games-title">
        <header className="flowpop-section-heading">
          <p>Inside the collection</p>
          <h2 id="games-title">Different mechanics.<br />The same quiet focus.</h2>
        </header>

        <article className="flowpop-game-panel">
          <div className="flowpop-game-copy">
            <p className="flowpop-game-index">FLOWPOP · LOGIC</p>
            <h3>Read the rule.<br />Build the pattern.</h3>
            <p>Move through a 100-level campaign of exact matches, colour and shape rules, ordered sequences, memory, chains and shifting boards. Zen and Rush modes offer two different ways to return.</p>
            <ul>
              <li>Deterministic, rule-led puzzles</li>
              <li>Connected paths and evolving boards</li>
              <li>Light, dark and system appearance</li>
            </ul>
          </div>
          <figure className="flowpop-shot flowpop-shot--light">
            <img src="/apps/flowpop/flowpop-gameplay.png" alt="FlowPop level First Mark showing a three-by-three board of coloured numbered tiles" width="1902" height="984" loading="lazy" decoding="async" />
            <figcaption>Actual FlowPop gameplay from the current application build.</figcaption>
          </figure>
        </article>

        <article className="flowpop-game-panel flowpop-game-panel--reverse">
          <div className="flowpop-game-copy">
            <p className="flowpop-game-index">UPFLOW · PRECISION</p>
            <h3>Steer every bounce.<br />Climb with intent.</h3>
            <p>Guide an automatically bouncing ball through 100 vertical stages. Hold left or right, release to settle, land with precision and adapt to moving, fragile and rule-driven platforms.</p>
            <ul>
              <li>Press-and-hold directional control</li>
              <li>Precision movement and changing rules</li>
              <li>Saved local progress across ten worlds</li>
            </ul>
          </div>
          <figure className="flowpop-shot flowpop-shot--light">
            <img src="/apps/flowpop/upflow-preview.png" alt="UpFlow welcome screen showing the bouncing ball and platform motif" width="1902" height="984" loading="lazy" decoding="async" />
            <figcaption>Actual UpFlow screen from the current application build.</figcaption>
          </figure>
        </article>
      </section>

      <section className="flowpop-feature-band" aria-labelledby="features-title">
        <header className="flowpop-section-heading flowpop-section-heading--light">
          <p>Designed to stay out of the way</p>
          <h2 id="features-title">Calm systems.<br />Meaningful challenge.</h2>
        </header>
        <div className="flowpop-feature-grid">
          <article><span>01</span><h3>Offline-first</h3><p>Core gameplay and saved progress stay on the device. No account or constant connection is required.</p></article>
          <article><span>02</span><h3>Comfort controls</h3><p>Sound, music, haptics, reduced motion, enhanced markings and appearance are independently adjustable.</p></article>
          <article><span>03</span><h3>Built for mastery</h3><p>Both journeys begin with clear fundamentals and grow into layered logic, timing and precision.</p></article>
          <article><span>04</span><h3>Respectful monetization</h3><p>The planned release remains free to play, with limited automatic ads, optional rewarded ads and no subscription.</p></article>
        </div>
      </section>

      <section className="flowpop-monetization" aria-labelledby="monetization-title">
        <div>
          <p className="flowpop-kicker flowpop-kicker--dark"><span />Commercial-release plan</p>
          <h2 id="monetization-title">Free play.<br />Clear choices.</h2>
        </div>
        <div className="flowpop-pricing-card">
          <p className="flowpop-planned-label">PLANNED · NOT IN THE CURRENT PREVIEW</p>
          <strong>₹99</strong>
          <h3>Remove forced advertisements once.</h3>
          <p>A one-time Google Play purchase is planned to permanently remove automatic interstitial advertising for the purchasing account. Optional rewarded ads remain available by choice. There is no subscription.</p>
          <a href="/apps/flowpop/terms">Read purchase terms</a>
        </div>
      </section>

      <section className="flowpop-trust" aria-labelledby="trust-title">
        <div>
          <p className="flowpop-kicker flowpop-kicker--dark"><span />Before you play</p>
          <h2 id="trust-title">Plain-language<br />product information.</h2>
        </div>
        <div className="flowpop-trust-links">
          <a href="/apps/flowpop/privacy"><span>Privacy policy</span><small>Local data, planned advertising and consent</small></a>
          <a href="/apps/flowpop/terms"><span>Terms and purchases</span><small>Free access, ₹99 ad removal and refunds</small></a>
          <a href="/apps/flowpop/support"><span>Application support</span><small>Troubleshooting, progress and purchase help</small></a>
        </div>
      </section>

      <section className="flowpop-download" aria-labelledby="download-title">
        <p>GOOGLE PLAY</p>
        <h2 id="download-title">The official listing is not live yet.</h2>
        <span>A verified Google Play download button will appear here only after a valid listing exists.</span>
      </section>
    </FlowPopShell>
  );
}

function LegalHero({ eyebrow, title, intro, status }) {
  return (
    <header className="flowpop-legal-hero">
      <p>{eyebrow}</p>
      <h1>{title}</h1>
      <div className="flowpop-legal-intro"><p>{intro}</p><span>{status}</span></div>
    </header>
  );
}

function LegalSection({ id, title, children }) {
  return <section className="flowpop-legal-section" id={id}><h2>{title}</h2><div>{children}</div></section>;
}

export function FlowPopPrivacy() {
  return (
    <FlowPopShell current="privacy">
      <PageMeta
        title="FlowPop Privacy Policy | Alapan"
        description="Privacy disclosures for FlowPop and UpFlow, including local gameplay data and planned AdMob, consent and Google Play Billing integrations."
        path="/apps/flowpop/privacy"
      />
      <article className="flowpop-legal">
        <LegalHero eyebrow="FLOWPOP / PRIVACY" title="Privacy policy." intro="How the current offline application handles data, and what will change before advertising and billing are released." status="Draft updated 2 December 2026 · Effective date pending approval" />
        <StatusNote tone="warning"><strong>Pre-release disclosure.</strong> The current preview build does not contain AdMob, Google UMP or Google Play Billing. Sections marked “planned” describe the approved commercial model and must be re-verified against the final signed release before publication.</StatusNote>

        <LegalSection id="developer" title="Developer and scope">
          <p>FlowPop is provided by Alapan, an individual developer. The application includes the FlowPop and UpFlow games and uses Android package identifier <code>com.flowpop.game</code>.</p>
          <p>This policy applies to the Android application. Questions may be sent to <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>. The address is already publicly listed on Alapan’s portfolio; it still requires final confirmation as the official application support and privacy contact.</p>
        </LegalSection>

        <LegalSection id="current-data" title="Current application: local data only">
          <p>The inspected preview application has no account, login, backend, analytics, advertising, attribution, cloud save, in-app purchase or external crash-reporting integration. It does not send gameplay data to the developer.</p>
          <p>It stores the following information locally on the device so the games can operate and resume:</p>
          <ul>
            <li>FlowPop and UpFlow level progress, stars, collectibles, scores and aggregate gameplay statistics.</li>
            <li>Unfinished local game state where resume functionality is available.</li>
            <li>Onboarding state and unlocked mechanics or cosmetic milestones.</li>
            <li>Appearance, sound, music, haptic, accessibility and reduced-motion preferences.</li>
          </ul>
          <p>The local records are non-sensitive JSON stored with Android application storage. Android cloud backup is disabled. They remain until an applicable in-game reset, Android “Clear storage” action or application uninstall removes them.</p>
        </LegalSection>

        <LegalSection id="offline" title="Offline operation and device features">
          <p>Core gameplay is designed to work offline and does not require an account. The current app uses local audio and may use device haptics for feedback. It does not request access to the microphone, camera, precise location, contacts or media library.</p>
          <p>Future advertising, consent checks, purchase verification and restoration will require an internet connection. Offline gameplay should remain available, subject to final integration testing.</p>
        </LegalSection>

        <LegalSection id="advertising" title="Planned advertising and AdMob data practices">
          <p>The commercial release is planned to offer limited interstitial advertisements and optional rewarded advertisements through Google AdMob. This integration is <strong>not present in the current source</strong>. The approved publisher identifier is <code>pub-3883640691080764</code>.</p>
          <p>Google states that its Mobile Ads SDK automatically collects and shares IP address, user-product interactions such as app launches, taps and video views, diagnostic information such as crash or performance data, and device or account identifiers such as the Android advertising ID and app set ID. Google describes the purposes as advertising, analytics and fraud prevention and states that the information is encrypted in transit.</p>
          <p>The exact SDK version, configuration, ad-serving mode, identifier behavior, mediation partners and Google Play Data safety answers must be audited again after implementation. FlowPop will not use a mediation partner unless that provider is separately disclosed here.</p>
          <p><a href="https://developers.google.com/admob/android/privacy/play-data-disclosure">Google Mobile Ads SDK data disclosure</a> · <a href="https://policies.google.com/privacy">Google Privacy Policy</a></p>
        </LegalSection>

        <LegalSection id="consent" title="Planned consent management and privacy choices">
          <p>Google User Messaging Platform (UMP) is planned for regions and message types where consent or another privacy choice is required. The final app must refresh consent information at launch, show the appropriate Google-provided message where required, and request advertisements only when the SDK reports that ads may be requested.</p>
          <p>Where required, Settings must include a visible privacy-options entry point so a user can review or change available advertising choices. Users may also reset or delete the Android advertising ID through Android settings. Withdrawing consent may change which ads can be served; it will not remove local gameplay progress.</p>
          <p><a href="https://developers.google.com/admob/android/privacy">Google UMP documentation</a></p>
        </LegalSection>

        <LegalSection id="billing" title="Planned Google Play Billing">
          <p>A one-time ₹99 Google Play product is planned to remove forced or automatic advertisements. It is not a subscription. Optional rewarded advertisements may remain available after purchase because the user chooses whether to view them.</p>
          <p>Google Play will process the payment under Google’s own terms and privacy policy. To verify, acknowledge, restore and prevent duplicate fulfilment, the final application or a secure verification service may process purchase state, product identifier, purchase token, order status and acknowledgement state. The final architecture and retention period are not yet implemented and must be added to this policy before release.</p>
          <p>Entitlement will be granted only for a verified purchased state. Pending, cancelled, refunded, revoked or otherwise invalid purchases must not retain the ad-removal entitlement. The final release must support restoration using the Google Play account and purchase-query mechanisms supported by the implemented Billing Library.</p>
          <p><a href="https://developer.android.com/google/play/billing/integrate">Google Play Billing documentation</a> · <a href="https://policies.google.com/privacy">Google Privacy Policy</a></p>
        </LegalSection>

        <LegalSection id="refunds" title="Refunds and revocations">
          <p>Purchase requests and eligible refunds are handled through Google Play and are subject to Google Play’s procedures and applicable law. A refunded or revoked purchase may cause the ad-removal entitlement to be withdrawn after the updated purchase state is verified. Gameplay progress is separate from this purchase entitlement.</p>
          <p><a href="https://support.google.com/googleplay/answer/2479637">Google Play refund information</a></p>
        </LegalSection>

        <LegalSection id="retention" title="Retention, deletion and support messages">
          <p>Current gameplay data remains only on the device until reset, clear-storage or uninstall. Because there is no app account or server-side gameplay profile, the developer cannot recover or remotely delete local progress.</p>
          <p>AdMob and Google Play retain information under their respective policies. Any future purchase-verification service must document its specific records, security controls and retention schedule before launch.</p>
          <p>If a user contacts support by email, the message and address are processed by the developer’s email provider. A support-message retention and deletion procedure has not yet been approved. Users may request deletion of support correspondence by emailing the address above; the final policy must state the verified handling period.</p>
        </LegalSection>

        <LegalSection id="children" title="Children’s privacy and target audience">
          <p>FlowPop’s final Google Play target-audience decision has not yet been approved. The current source does not designate the application as child-directed, and the developer does not knowingly collect personal information from children through current offline gameplay.</p>
          <p>Advertising must not be enabled until the intended age groups, content rating and applicable Google Play Families requirements are confirmed. If children are included in the target audience, advertising configuration, consent flows, SDK eligibility, disclosures and store declarations must be reviewed and updated before release.</p>
        </LegalSection>

        <LegalSection id="providers" title="Third-party providers">
          <ul>
            <li><strong>Google AdMob and UMP</strong> — planned advertising, consent messages, measurement, diagnostics and fraud prevention.</li>
            <li><strong>Google Play and Google Play Billing</strong> — application distribution, payments, purchase status, restoration, refunds and revocations.</li>
            <li><strong>Expo Application Services</strong> — developer-controlled application build processing; it is not a gameplay-data backend.</li>
          </ul>
          <p>Provider behavior can change. The final signed artifact, provider documentation and Google Play SDK Index must be reviewed before each material release.</p>
        </LegalSection>

        <LegalSection id="updates" title="Required update before monetized release">
          <ol>
            <li>Approve an effective date, official support/privacy contact and target age groups.</li>
            <li>Implement and audit AdMob and UMP, including consent withdrawal and limited-ad behavior.</li>
            <li>Implement and audit Play Billing verification, acknowledgement, restoration, refunds and revocations.</li>
            <li>Document any verification backend and exact retention/deletion periods.</li>
            <li>Reconcile this policy with the final signed AAB permissions, SDKs and Google Play Data safety form.</li>
          </ol>
        </LegalSection>

        <LegalSection id="contact" title="Contact">
          <p>Alapan · Individual developer<br /><a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a><br /><a href={`${SITE_URL}/apps/flowpop/support`}>{SITE_URL}/apps/flowpop/support</a></p>
        </LegalSection>
      </article>
    </FlowPopShell>
  );
}

export function FlowPopTerms() {
  return (
    <FlowPopShell current="terms">
      <PageMeta title="FlowPop Terms and Purchase Information | Alapan" description="Plain-language terms for FlowPop, including free gameplay, planned advertisements, ₹99 ad removal, restoration and Google Play refunds." path="/apps/flowpop/terms" />
      <article className="flowpop-legal">
        <LegalHero eyebrow="FLOWPOP / TERMS" title="Terms and purchase information." intro="A concise explanation of access, progress, advertisements and the planned one-time purchase." status="Pre-release draft · Updated 2 December 2026" />
        <StatusNote tone="warning"><strong>Not yet effective.</strong> Advertising and Google Play Billing are planned but are not implemented in the current preview. These terms require final owner review and an effective date before commercial release.</StatusNote>

        <LegalSection title="Core gameplay">
          <p>FlowPop includes the FlowPop and UpFlow games. Core gameplay is intended to remain available without a subscription. Features, balancing and presentation may receive reasonable updates, but the developer will not intentionally remove a verified permanent ad-removal entitlement without a valid refund, revocation or fraud-related reason.</p>
        </LegalSection>
        <LegalSection title="Planned advertisements">
          <p>The commercial release is planned to contain limited automatic interstitial advertisements and optional rewarded advertisements. Rewarded advertisements are voluntary: the user chooses whether to view an ad in exchange for the clearly described in-app reward.</p>
          <p>The developer should avoid placing automatic advertisements where they interrupt active precision input or obscure essential controls. Actual placements must be verified in the final application.</p>
        </LegalSection>
        <LegalSection title="One-time ₹99 ad-removal purchase">
          <p>A one-time ₹99 Google Play purchase is planned to permanently remove forced or automatic advertisements for the purchasing Google Play account, subject to successful verification and Google Play’s purchase state. It is not a subscription and does not renew.</p>
          <p>Optional rewarded advertisements may remain available after purchase because they are initiated by the user. The purchase does not grant currency, cloud storage, ownership of the application or a promise of new content.</p>
        </LegalSection>
        <LegalSection title="Purchase verification and restoration">
          <p>The final app must verify that a purchase is completed and valid before enabling ad removal. An eligible non-consumable purchase should be restorable through the same Google Play account using the restoration or purchase-query flow provided in the application.</p>
          <p>Restoring ad removal does not restore gameplay progress. Progress and preferences are stored locally and are not currently linked to a Google account.</p>
        </LegalSection>
        <LegalSection title="Payments, refunds and revocations">
          <p>Google Play processes payment. Refund requests should be made through Google Play’s available procedures and are governed by Google Play’s rules and applicable law. If Google Play reports that a purchase was refunded, revoked, cancelled or otherwise invalid, FlowPop may remove the associated ad-removal entitlement.</p>
          <p><a href="https://support.google.com/googleplay/answer/2479637">Request or review a Google Play refund</a></p>
        </LegalSection>
        <LegalSection title="Local progress and device changes">
          <p>Gameplay progress, scores and settings are stored on the device. Android backup is disabled and there is no cloud-save account. Clearing application storage or uninstalling may permanently remove progress. The developer cannot remotely restore data that never left the device.</p>
        </LegalSection>
        <LegalSection title="Intellectual property">
          <p>The application’s code, original artwork, interface, level design, audio and FlowPop/UpFlow product presentation are owned by the developer or used under their applicable licences. Installing the application grants a personal right to use it; it does not transfer ownership or permission to copy, resell or misrepresent the application.</p>
        </LegalSection>
        <LegalSection title="Fair expectations">
          <p>The developer will make reasonable efforts to keep advertised core functionality available and to fix confirmed defects. Device compatibility, Google Play availability and third-party services can change. Nothing here limits rights that cannot legally be limited under applicable consumer law.</p>
        </LegalSection>
        <LegalSection title="Support">
          <p>For purchase or application support, visit <a href="/apps/flowpop/support">FlowPop Support</a> or email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>. The email requires final confirmation as the official application support address before these terms are deployed.</p>
        </LegalSection>
      </article>
    </FlowPopShell>
  );
}

const faqs = [
  ['Where can I install FlowPop?', 'A public Google Play listing does not exist yet. This site will show an official Play button only after the listing is valid. Avoid APK links that are not supplied through an approved release channel.'],
  ['Does the game need an internet connection?', 'Core FlowPop and UpFlow gameplay is designed to work offline. Planned consent, advertising, purchase and restoration operations will require a connection.'],
  ['How do I control UpFlow?', 'The ball bounces automatically. Press and hold the left or right side to steer, then release to settle. Later levels combine precision movement with colour, number and platform rules.'],
  ['How does FlowPop work?', 'Read the current rule, then select the matching tile, pair, sequence or connected path. The campaign introduces each rule before combining it with changing boards and tighter limits.'],
  ['Can my progress be recovered after uninstalling?', 'Usually not. Progress is stored locally, Android backup is disabled and there is no cloud-save account. Clearing app storage or uninstalling can permanently remove progress.'],
  ['Why am I not seeing advertisements or a purchase option?', 'The current preview does not include AdMob, UMP or Google Play Billing. Those integrations are planned for the commercial release and must be tested and disclosed before launch.'],
  ['What will “Remove ads” include?', 'The planned one-time ₹99 purchase removes forced or automatic advertisements after successful verification. Optional rewarded advertisements may remain available when you choose to view one. There is no subscription.'],
  ['How will I restore premium?', 'After Billing is implemented, use the in-app restore option while signed in to the same Google Play account that completed the purchase. Restoration will recover the ad-removal entitlement, not local game progress.'],
  ['What if an advertisement or reward fails?', 'First reconnect to the internet and restart the app. Do not repeatedly trigger the same rewarded action. If the issue continues, contact support with the app version, Android version and a description—never send payment passwords or full financial details.'],
];

export function FlowPopSupport() {
  return (
    <FlowPopShell current="support">
      <PageMeta title="FlowPop Support | Installation, gameplay and purchases" description="Support for FlowPop and UpFlow: installation, gameplay, local progress, planned ads and Google Play purchase restoration." path="/apps/flowpop/support" />
      <article className="flowpop-legal flowpop-support-page">
        <LegalHero eyebrow="FLOWPOP / SUPPORT" title="Application support." intro="Practical help for installation, gameplay, local progress, advertisements and the planned premium purchase." status="Package · com.flowpop.game" />
        <section className="flowpop-contact-card" aria-labelledby="contact-support-title">
          <div><p>DIRECT SUPPORT</p><h2 id="contact-support-title">Tell me what happened.</h2><span>Include the application version, Android version, device model and steps that reproduce the issue. Do not send passwords, purchase card details or sensitive personal information.</span></div>
          <a className="flowpop-button flowpop-button--primary" href={`mailto:${SUPPORT_EMAIL}?subject=FlowPop%20support`}>Email support</a>
        </section>
        <StatusNote><strong>Contact pending owner confirmation.</strong> <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> is verified as the public portfolio email but must be approved as the official support and privacy address before deployment.</StatusNote>
        <section className="flowpop-faqs" aria-labelledby="faq-title">
          <header><p>FREQUENTLY ASKED QUESTIONS</p><h2 id="faq-title">Clear answers,<br />without the runaround.</h2></header>
          <div>{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>
        </section>
        <LegalSection title="Installation troubleshooting">
          <ol>
            <li>Install only from the future official Google Play listing or an explicitly approved test channel.</li>
            <li>Confirm the device has sufficient storage and a supported Android version.</li>
            <li>Restart the device and retry the download through Google Play.</li>
            <li>If updating, try installing over the existing app first so local progress is preserved.</li>
            <li>Do not uninstall as a first troubleshooting step; uninstalling can erase local progress.</li>
          </ol>
        </LegalSection>
        <LegalSection title="When contacting support">
          <p>Email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> with a concise description and screenshots where useful. For purchase problems, include the Google Play order identifier only if requested through the verified support channel. Never provide a Google password, one-time code or complete card information.</p>
          <p>For privacy questions, review the <a href="/apps/flowpop/privacy">FlowPop Privacy Policy</a>. For payment terms and refunds, review <a href="/apps/flowpop/terms">Terms and Purchase Information</a>.</p>
        </LegalSection>
      </article>
    </FlowPopShell>
  );
}
