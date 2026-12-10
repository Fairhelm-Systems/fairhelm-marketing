import { ButtonLink } from "@fairhelm/ui/components/button-link";
import { DetailsFaq } from "@fairhelm/ui/components/details-faq";
import { SectionShell } from "@fairhelm/ui/components/section-shell";
import Link from "next/link";
import { company } from "@/content/company";
import { product } from "@/content/commercial";
import { languageVariants } from "@/content/localized-search-pages";
import { publishedSearchPages } from "@/content/published-search-pages";
import { canonicalUrl, createPageMetadata } from "@/lib/seo";
import { PageSchema } from "./page-schema";

const labels = {
  "en-IN": {
    pricing: "See pricing",
    pilot: "Start a pilot",
    related: "Related workflows",
    faq: "Questions to ask",
    language: "Languages",
  },
  "hi-IN": {
    pricing: "कीमत देखें",
    pilot: "पायलट के बारे में पूछें",
    related: "और जानकारी",
    faq: "अक्सर पूछे जाने वाले सवाल",
    language: "भाषा",
  },
  "kn-IN": {
    pricing: "ದರ ನೋಡಿ",
    pilot: "ಪೈಲಟ್ ಬಗ್ಗೆ ಕೇಳಿ",
    related: "ಇನ್ನಷ್ಟು ಮಾಹಿತಿ",
    faq: "ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು",
    language: "ಭಾಷೆ",
  },
};

export function searchPageMetadata(path: string) {
  const page = searchPageAt(path);
  const metadata = createPageMetadata({ title: page.title, description: page.description, path });
  return {
    ...metadata,
    title: { absolute: page.title },
    openGraph: { ...metadata.openGraph, locale: (page.lang ?? "en-IN").replace("-", "_") },
  };
}

function searchPageAt(path: string) {
  const page = publishedSearchPages.find((entry) => entry.path === path);
  if (!page) throw new Error(`Missing search page: ${path}`);
  return page;
}

export function SearchLandingPage({ path }: { path: string }) {
  const page = searchPageAt(path);
  const lang = page.lang ?? "en-IN";
  const text = labels[lang];
  const variants = languageVariants(path);
  const faqs = page.faqs.map(([question, answer]) => ({ question, answer }));
  const nodes: object[] = [
    {
      "@type": "FAQPage",
      "@id": `${canonicalUrl(path)}#faq`,
      inLanguage: lang,
      mainEntity: faqs.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ];
  const agentSteps = [
    ["Watch", "Read the records allowed by the pilot scope."],
    ["Notify", "Send the agreed alert to assigned staff."],
    ...(page.proposal
      ? [
          ["Propose", page.proposal],
          ["Approve", "A person approves any proposed record change or guardian communication."],
        ]
      : []),
  ];
  if (page.sample) {
    nodes.push({
      "@type": "SoftwareApplication",
      "@id": `${canonicalUrl(path)}#agent`,
      name: page.title.split(" | ")[0],
      description: page.description,
      applicationCategory: "BusinessApplication",
      inLanguage: lang,
      url: canonicalUrl(path),
    });
    nodes.push({
      "@type": "HowTo",
      "@id": `${canonicalUrl(path)}#how-it-works`,
      name: "How this pilot agent works",
      step: agentSteps.map(([name, text]) => ({ "@type": "HowToStep", name, text })),
    });
  }
  if (path === "/in/karnataka/bengaluru/") {
    nodes.push({
      "@type": "ProfessionalService",
      "@id": `${canonicalUrl(path)}#office`,
      name: company.legalNameDisplay,
      url: canonicalUrl(path),
      areaServed: "Karnataka",
      address: {
        "@type": "PostalAddress",
        streetAddress: company.address.street,
        addressLocality: company.address.locality,
        addressRegion: "Karnataka",
        postalCode: "560032",
        addressCountry: "IN",
      },
    });
  }
  const pricing = lang === "en-IN" ? "/pricing/" : `/${lang.slice(0, 2)}/pricing/`;
  return (
    <main id="main-content" tabIndex={-1} lang={lang}>
      <PageSchema name={page.title} description={page.description} path={path} language={lang} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({ "@context": "https://schema.org", "@graph": nodes }),
        }}
      />
      <SectionShell className="pt-12 sm:pt-16">
        <h1 className="type-display max-w-4xl">{page.heading}</h1>
        <p className="type-body measure mt-5">{page.answer}</p>
        {lang === "en-IN" && page.answer !== product.shortDescription && (
          <p className="type-support measure mt-4">{product.shortDescription}</p>
        )}
        <div className="mt-6 flex flex-wrap gap-3">
          <ButtonLink href="/contact/" label={text.pilot} variant="cta" />
          <ButtonLink
            href={path === pricing ? "/pricing/" : pricing}
            label={text.pricing}
            variant="secondary"
          />
        </div>
        {variants && (
          <nav aria-label={text.language} className="mt-5 flex flex-wrap gap-4">
            {(["en-IN", "hi-IN", "kn-IN"] as const).map((code, index) => (
              <Link
                key={code}
                hrefLang={code}
                lang={code}
                href={variants[code]}
                aria-current={code === lang ? "page" : undefined}
                className="underline underline-offset-4"
              >
                {["English", "हिंदी", "ಕನ್ನಡ"][index]}
              </Link>
            ))}
          </nav>
        )}
        {lang === "en-IN" && (
          <p className="type-support mt-5">
            Last reviewed <time dateTime="2026-12-10">10 December 2026</time>
          </p>
        )}
      </SectionShell>
      {page.sections.map(([title, body]) => (
        <SectionShell key={title} title={title} body={body}>
          {null}
        </SectionShell>
      ))}
      {page.sample && (
        <SectionShell title="How this pilot agent works">
          <table className="type-body w-full max-w-3xl text-left">
            <caption className="sr-only">Agent responsibilities</caption>
            <tbody>
              {agentSteps.map(([step, description]) => (
                <tr key={step}>
                  <th scope="row" className="p-3">
                    {step}
                  </th>
                  <td className="p-3">{description}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <figure className="surface-quiet mt-5 max-w-3xl p-6">
            <figcaption className="type-card-title">Example using synthetic data</figcaption>
            <blockquote className="type-body mt-3">{page.sample}</blockquote>
          </figure>
          <p className="type-support measure mt-4">
            The pilot is designed to send numbers and opaque tokens to the model. SquareCampus adds
            display names in the application after the model returns its response.
          </p>
          <p className="type-support measure mt-4">
            Confirm the agent’s allowed records, recipients and current AI Credit tariff when the
            pilot scope is agreed.
          </p>
        </SectionShell>
      )}
      <SectionShell title={text.faq}>
        <DetailsFaq items={faqs} />
      </SectionShell>
      <SectionShell title={text.related}>
        <ul className="grid gap-3 sm:grid-cols-2">
          {page.links.map(([label, href]) => (
            <li key={href}>
              <Link className="underline underline-offset-4" href={href}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
        {page.sources && (
          <>
            <h3 className="type-card-title mt-6">Sources</h3>
            <ul className="mt-3 grid gap-2">
              {page.sources.map(([label, href]) => (
                <li key={href}>
                  <a className="underline underline-offset-4" href={href}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </>
        )}
      </SectionShell>
    </main>
  );
}
