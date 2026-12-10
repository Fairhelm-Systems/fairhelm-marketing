import { ButtonLink } from "@fairhelm/ui/components/button-link";
import { SectionShell } from "@fairhelm/ui/components/section-shell";
import Link from "next/link";
import { PageSchema } from "@/components/site/page-schema";
import { COMPARISON_AS_OF, comparisonChoices } from "@/content/comparisons";
import { canonicalUrl, createPageMetadata } from "@/lib/seo";

const path = "/compare/best-school-management-software-india/";
const title = "Best School Management Software in India: Buyer’s Matrix";
const description =
  "Compare school software in India by use case, from governance to classroom hardware. Check how each option fits your school’s needs.";

const options = [
  {
    name: "SquareCampus",
    label: "Cross-campus oversight and accountable workflows",
    path: "/platform/",
    url: canonicalUrl("/platform/"),
    source: "Enterprise School OS and pilot scope",
  },
  ...comparisonChoices,
  {
    name: "Schoolites",
    label: "A Bengaluru-focused evaluation including a Kannada parent app",
    path: null,
    url: "https://schoolites.com/school-management-software-bengaluru",
    source: "Schoolites Bengaluru product page",
  },
];

export const metadata = createPageMetadata({ title, description, path });

export default function BuyerMatrix() {
  return (
    <main id="main-content" tabIndex={-1}>
      <PageSchema
        name={title}
        description={description}
        path={path}
        parents={[{ name: "Compare", path: "/compare/" }]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            itemListOrder: "https://schema.org/ItemListUnordered",
            itemListElement: options.map((option, index) => ({
              "@type": "ListItem",
              position: index + 1,
              item: { "@type": "SoftwareApplication", name: option.name, url: option.url },
            })),
          }),
        }}
      />
      <SectionShell className="pt-12">
        <h1 className="type-display max-w-4xl">Best school management software in India?</h1>
        <p className="type-body measure mt-5">
          Choose them if their published workflows fit the work your school needs to do. Use this
          table to shortlist software by priority, from classroom teaching to fee operations and
          trust oversight. Ask each vendor to demonstrate the same scenario and confirm what the
          written quote includes.
        </p>
        <p className="type-support mt-4">
          This guide is written by SquareCampus, which is included in the table. Information as of{" "}
          {COMPARISON_AS_OF}. Verify current terms with each vendor.
        </p>
        <p className="type-support mt-2">
          Vendors can{" "}
          <a className="underline" href="mailto:contact@squarecampus.com">
            send a correction
          </a>{" "}
          with a public source.
        </p>
      </SectionShell>
      <SectionShell title="Compare by your school’s priority">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr>
                <th scope="col" className="p-3">
                  Option
                </th>
                <th scope="col" className="p-3">
                  Best fit to evaluate
                </th>
                <th scope="col" className="p-3">
                  Public source
                </th>
              </tr>
            </thead>
            <tbody>
              {options.map((option) => (
                <tr key={option.name} className="border-t border-(--line)">
                  <th scope="row" className="p-3">
                    {option.path ? (
                      <Link className="underline" href={option.path}>
                        {option.name}
                      </Link>
                    ) : (
                      option.name
                    )}
                  </th>
                  <td className="p-3">{option.label}</td>
                  <td className="p-3">
                    <a className="underline" href={option.url}>
                      {option.source}
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </SectionShell>
      <SectionShell
        title="Take the same checklist to each vendor"
        body="Bring one real admissions case, one fee correction, one attendance exception and one example export. Ask who completes each hand-off, who approves a change, how data is retained and what the first year costs."
      >
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/pricing/" label="See SquareCampus pricing" variant="secondary" />
          <ButtonLink href="/contact/" label="Start a pilot" variant="cta" />
        </div>
      </SectionShell>
    </main>
  );
}
