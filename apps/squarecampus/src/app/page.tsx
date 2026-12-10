import { GlyphField } from "@fairhelm/ui/backgrounds/glyph-field";
import { ButtonLink } from "@fairhelm/ui/components/button-link";
import Link from "next/link";
import "./home.css";
import { Reveal } from "@fairhelm/ui/components/reveal";
import { SectionShell } from "@fairhelm/ui/components/section-shell";
import { ArrowRight, Building2, Globe2, Landmark, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import { AvailabilityNote } from "@/components/site/availability-note";
import { FoundingPartnerSection } from "@/components/site/founding-partner-section";
import { HeroProductComposition } from "@/components/site/hero-product";
import { SiteFooter } from "@/components/site/site-footer";
import { SiteHeader } from "@/components/site/site-header";
import { SyntheticDataNote } from "@/components/site/synthetic-data-note";
import { heroVocabulary } from "@/content/background";
import { aicCommercial, corePlatform, deploymentSummary, product } from "@/content/commercial";
import { homepagePainIds, operationalPains } from "@/content/operational-pains";
import { ctaLabels, siteCtas } from "@/content/site-content";
import { workflows } from "@/content/workflows";
import { createAlternates, SEO_CONFIG } from "@/lib/seo";

export const metadata: Metadata = {
  title: { absolute: SEO_CONFIG.defaultTitle },
  description: SEO_CONFIG.defaultDescription,
  // Canonical plus the homepage's Markdown alternate (content/markdown-alternates.ts).
  alternates: createAlternates("/"),
};

const homeFaqs = [
  { question: "What is SquareCampus?", answer: product.shortDescription },
  {
    question: "What does the Enterprise School OS cover?",
    answer: "SquareCampus connects the daily workflows people look for in school ERP software, including admissions, attendance, fees, exams and family communication. Staff work from the same institutional record, and an exception can keep its owner, approval and history as it moves between teams.",
  },
  {
    question: "Who is SquareCampus for?",
    answer: "SquareCampus is designed for Indian schools, educational trusts and school groups. Principals and office teams manage daily work. Trust leaders can see exceptions across campuses while giving each campus responsibility for its own work within the institution's access and approval rules.",
  },
  {
    question: "How much does SquareCampus cost?",
    answer: "SquareCampus publishes annual per-student rates in INR, with progressive student-volume slabs. Every plan includes every generally available module. The pricing calculator shows the subscription alongside optional services, additional usage and GST so schools can compare the recurring and one-time charges for their own enrolment.",
    href: "/pricing/",
  },
  {
    question: "Where is SquareCampus data hosted?",
    answer: "The standard managed deployment runs on Microsoft Azure in India. Schools and trusts can ask for written details on hosting, backups, access control and data handling during evaluation. Institutions with a private deployment requirement can discuss a separately scoped proposal.",
    href: "/infrastructure/",
  },
];

const governanceMoves = [
  {
    title: "Set policy once",
    body: "Set fees, approvals, calendars and access at trust level.",
  },
  {
    title: "Give campuses room to operate",
    body: "Campus teams run daily operations within trust policy.",
  },
  {
    title: "Route exceptions to an owner",
    body: "Route attendance, fee and approval exceptions to the responsible team.",
  },
  {
    title: "Keep the decision trail",
    body: "Trace each approval and override by person, time and campus.",
  },
] as const;

const sovereigntyPillars = [
  {
    title: "Deployment on your terms",
    icon: Landmark,
    body: deploymentSummary,
  },
  {
    title: "Documented data residency",
    icon: Globe2,
    body: "The platform is designed to keep institutional data in an Indian cloud region, with the posture documented in writing during evaluation.",
  },
  {
    title: "Data ownership and exit rights",
    icon: ShieldCheck,
    body: "Role-scoped access and essential auditability across plans, with institution-owned data, supported exports and documented offboarding.",
  },
] as const;

const stages: Record<string, readonly string[]> = {
  admissions: ["Application", "Offer", "Student record"],
  attendance: ["Class register", "Absence", "Follow-up"],
  fees: ["Payment", "Receipt", "Reconciliation"],
  exams: ["Marks entry", "Moderation", "Report card"],
  communication: ["Circular", "Delivery", "Acknowledgement"],
  "multi-campus": ["Trust policy", "Campus records", "Leadership review"],
};

const attendance = [
  ["Grade 10", 96],
  ["Grade 9", 91],
  ["Grade 8", 94],
  ["Grade 7", 88],
  ["Grade 6", 97],
] as const;

function CommandCentre() {
  return (
    <figure className="bh-console">
      <figcaption className="bh-caption">
        <span>
          <Building2 aria-hidden size={18} /> Institution view
        </span>
        <SyntheticDataNote />
      </figcaption>
      <div className="bh-dashboard">
        <div>
          <h3>Attendance by grade</h3>
          <ul className="bh-bars">
            {attendance.map(([grade, pct]) => (
              <li key={grade}>
                <span>{grade}</span>
                <i aria-hidden>
                  <b style={{ width: pct + "%" }} />
                </i>
                <strong>{pct}%</strong>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3>Fee collection</h3>
          <p className="bh-number">
            72<span>%</span>
          </p>
          <p>of fees collected</p>
          <div className="bh-stack" aria-hidden>
            <i />
            <i />
            <i />
          </div>
          <p className="type-support">20% pending · 8% overdue</p>
        </div>
      </div>
    </figure>
  );
}

function Governance() {
  return (
    <div className="bh-governance">
      <figure className="bh-tree">
        <figcaption>Trust-level policy</figcaption>
        <svg viewBox="0 0 300 54" preserveAspectRatio="none" aria-hidden="true">
          <path d="M150 0V54 M50 54V26H250V54" fill="none" stroke="currentColor" strokeWidth="2" />
        </svg>
        <div>
          {["Campus A", "Campus B", "Campus C"].map((name) => (
            <span key={name}>
              <Building2 aria-hidden />
              {name}
            </span>
          ))}
        </div>
      </figure>
      <div>
        <h3>Trust-level governance. Campus-level autonomy.</h3>
        <dl className="bh-rows">
          {governanceMoves.map((item) => (
            <div key={item.title}>
              <dt>{item.title}</dt>
              <dd>{item.body}</dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

const journey = [
  [
    "Migration",
    "Plan the import around admissions, fee cycles and exams with named implementation counterparts.",
  ],
  [
    "Configuration and training",
    "Set roles and approval paths. Train each team on the workflows it owns.",
  ],
  [
    "Parallel validation",
    "Run critical workflows alongside current systems so finance, academic and admin teams can check the numbers.",
  ],
  [
    "Institutional acceptance",
    "Review evidence and outstanding issues with the institution before agreeing to go live.",
  ],
] as const;

export default function Home() {
  const [first, second] = product.positioning.split(". ");
  return (
    <div className="page-shell">
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="bh-home">
        <SectionShell className="bh-hero isolate" contentClassName="bh-hero-layout">
          <GlyphField vocabulary={heroVocabulary} />
          <div className="bh-intro">
            <h1>
              {first}. <span>{second}</span>
            </h1>
            <p>
              {product.shortDescription}
            </p>
            <div className="bh-actions">
              <ButtonLink href={siteCtas.demoHref} label={ctaLabels.demo} variant="cta" />
              <ButtonLink
                href={siteCtas.platformHref}
                label="See how it works"
                variant="secondary"
              />
            </div>
          </div>
          <div className="bh-preview">
            <HeroProductComposition />
          </div>
        </SectionShell>
        <SectionShell id="workflows" title="One record. Every school workflow.">
          <div className="bh-workflows">
            {workflows.map((item) => (
              <article key={item.id}>
                <h3>{item.title}</h3>
                <ol aria-label={item.title + " stages"}>
                  {stages[item.id].map((step, i) => (
                    <li key={step}>
                      {i > 0 && <ArrowRight aria-hidden size={13} />} {step}
                    </li>
                  ))}
                </ol>
                <details>
                  <summary>How it works</summary>
                  <p>{item.task}</p>
                  <p>{item.result}</p>
                </details>
                <Link href={item.href}>
                  {item.linkLabel} <ArrowRight aria-hidden size={15} />
                </Link>
              </article>
            ))}
          </div>
          <AvailabilityNote className="mt-4" />
        </SectionShell>
        <SectionShell id="operational-pain" className="bh-band" title="Who owns the next step?">
          <div className="bh-exceptions">
            {homepagePainIds.map((id) => {
              const item = operationalPains.find((p) => p.id === id);
              return (
                item && (
                  <details key={id}>
                    <summary>
                      {item.area}
                      <span>{item.owner}</span>
                    </summary>
                    <dl className="bh-rows">
                      <div>
                        <dt>Fragmented workflow</dt>
                        <dd>
                          {item.pain} {item.hiddenCost}
                        </dd>
                      </div>
                      <div>
                        <dt>SquareCampus workflow</dt>
                        <dd>{item.remedy}</dd>
                      </div>
                      <div>
                        <dt>Pilot measures</dt>
                        <dd>{item.measure}</dd>
                      </div>
                    </dl>
                  </details>
                )
              );
            })}
          </div>
          <div className="mt-6">
            <ButtonLink href="/what-is-squarecampus" label="What is SquareCampus?" variant="link" />
          </div>
        </SectionShell>
        <SectionShell title="The whole institution, in view.">
          <CommandCentre />
          <Governance />
        </SectionShell>
        <SectionShell
          className="bh-band"
          title="Control where your data lives and who can access it."
        >
          <div className="bh-security">
            <div>
              <h3>Reach every family. Keep one record.</h3>
              <p>
                Circulars can reach families in their preferred language. Dues and acknowledgements
                stay on the same student record.
              </p>
            </div>
            <div>
              <dl className="bh-rows">
                {sovereigntyPillars.map((item) => (
                  <div key={item.title}>
                    <dt>
                      <item.icon aria-hidden size={18} />
                      {item.title}
                    </dt>
                    <dd>{item.body}</dd>
                  </div>
                ))}
              </dl>
              <ButtonLink href="/services" label="See deployment options" variant="link" />
            </div>
          </div>
        </SectionShell>
        <SectionShell
          id="aegis-intelligence"
          className="bh-aegis"
          title={aicCommercial.headline}
          body={aicCommercial.release}
        >
          <div className="bh-analysis">
            <div>
              <h3>Ask the question. Trace the answer.</h3>
              <p>AEGIS cites the records you can access and logs each question.</p>
              <p>
                Starter, Growth and Enterprise each include a shared monthly AI Credit allowance.
                Every plan supports prepaid top-ups.
              </p>
              <div className="bh-actions">
                <ButtonLink href="/aegis/" label="Explore AEGIS" variant="secondary" />
                <ButtonLink
                  href="/pricing/#aegis-entitlements"
                  label="Compare plans"
                  variant="link"
                />
              </div>
            </div>
            <figure className="bh-response">
              <figcaption className="bh-caption">
                <span>AEGIS · Staff approval</span>
                <SyntheticDataNote variant="chip" />
              </figcaption>
              <blockquote>Which grade needs an attendance follow-up?</blockquote>
              <p>Start with Grade 7. Its attendance is the lowest across the five grades.</p>
              <ul className="bh-bars">
                {attendance
                  .filter(([grade]) => grade === "Grade 7" || grade === "Grade 9")
                  .map(([grade, pct]) => (
                    <li key={grade}>
                      {grade}
                      <i aria-hidden>
                        <b style={{ width: pct + "%" }} />
                      </i>
                      <strong>{pct}%</strong>
                    </li>
                  ))}
              </ul>
              <small>
                Source: Attendance by grade, institution view
                <br />
                Grades 6 to 10 in the example register
              </small>
            </figure>
          </div>
        </SectionShell>
        <SectionShell
          title="A rollout your institution can govern."
          body="Every plan includes standard implementation and support."
        >
          <ol className="bh-journey">
            {journey.map(([title, body]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{body}</p>
              </li>
            ))}
          </ol>
          <div className="bh-actions">
            <ButtonLink
              href={siteCtas.rolloutHref}
              label="See the rollout model"
              variant="secondary"
            />
            <ButtonLink
              href={siteCtas.securityHref}
              label="Review the trust posture"
              variant="link"
            />
          </div>
        </SectionShell>
        <div className="bh-programmes">
          <FoundingPartnerSection />
        </div>
        <SectionShell className="bh-close">
          <Reveal>
            <h2>Bring one workflow to your demo.</h2>
            <div className="bh-actions">
              <ButtonLink href={siteCtas.demoHref} label={ctaLabels.demo} variant="cta" />
              <ButtonLink href="/pricing/" label="Calculate your price" variant="secondary" />
            </div>
            <p className="type-support">{corePlatform.futureFeatures}</p>
          </Reveal>
        </SectionShell>
        <SectionShell title="SquareCampus in 30 seconds">
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "@id": `${SEO_CONFIG.baseUrl}/#faq`,
            mainEntity: homeFaqs.map(({ question, answer }) => ({
              "@type": "Question", name: question,
              acceptedAnswer: { "@type": "Answer", text: answer },
            })),
          }) }} />
          <dl className="grid gap-6 md:grid-cols-2">
            {homeFaqs.map(({ question, answer, href }) => (
              <div key={question}>
                <dt className="type-card-title">{question}</dt>
                <dd className="type-body mt-2">{answer}{href && (
                  <> <Link href={href} className="underline underline-offset-4">See details</Link></>
                )}</dd>
              </div>
            ))}
          </dl>
        </SectionShell>
      </main>
      <SiteFooter />
    </div>
  );
}
