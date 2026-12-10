import policy from "@fairhelm/squarecampus-content/pricing-policy.json";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import { pricingFaqs } from "@/content/pricing";
import {
  canonicalUrl,
  createBreadcrumbSchema,
  SCHEMA_IDS,
  createPageMetadata,
  createWebPageSchema,
  SEO_CONFIG,
} from "@/lib/seo";

export const metadata: Metadata = createPageMetadata({
  title: "SquareCampus Pricing | Enterprise School OS",
  description:
    "Calculate annual pricing in INR for SquareCampus, the Enterprise School OS. Every plan includes every module. Compare allowances and optional services.",
  path: "/pricing",
  ogImage: "https://squarecampus.com/og/pricing.png",
  ogTitle: "The Enterprise School OS | SquareCampus Pricing",
  ogDescription:
    "Compare annual INR allowances and services for the Enterprise School OS. Every plan includes every module. Additional usage and GST are separate.",
});

const pricingUrl = canonicalUrl("/pricing");
const firstSlab = policy.studentSlabs[0];
const slabPrices = policy.studentSlabs.flatMap((slab) => Object.values(slab.ratesPaise));
const planOffers = Object.entries(policy.plans).map(([key, plan]) => {
  const price = String(firstSlab.ratesPaise[key as keyof typeof firstSlab.ratesPaise] / 100);
  return {
    "@type": "Offer",
    name: plan.name,
    price,
    priceCurrency: policy.currency,
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price,
      priceCurrency: policy.currency,
      unitText: "student per year",
      referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitText: "student" },
      valueAddedTaxIncluded: !policy.tax.pricesExcludeGst,
    },
  };
});

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    createWebPageSchema({
      name: "SquareCampus Pricing | Enterprise School OS",
      description:
        "Public annual INR pricing for the SquareCampus Enterprise School OS. A deterministic calculator applies progressive student slabs and separates recurring services, one-time branding, GST and additional usage.",
      url: `${SEO_CONFIG.baseUrl}/pricing`,
    }),
    createBreadcrumbSchema([
      { name: "Home", url: SEO_CONFIG.baseUrl },
      { name: "Pricing", url: `${SEO_CONFIG.baseUrl}/pricing` },
    ]),
    {
      "@id": SCHEMA_IDS.software,
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: policy.currency,
        lowPrice: String(Math.min(...slabPrices) / 100),
        highPrice: String(Math.max(...slabPrices) / 100),
        offerCount: planOffers.length,
        url: pricingUrl,
        offers: planOffers,
      },
    },
    {
      "@type": "FAQPage",
      "@id": `${pricingUrl}#faqpage`,
      mainEntity: pricingFaqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ],
};

export default function PricingLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      {children}
    </>
  );
}
