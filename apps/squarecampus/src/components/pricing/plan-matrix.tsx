import { pricingPolicy } from "@fairhelm/squarecampus-content/pricing";
import { ComparisonRow } from "@fairhelm/ui/components/marketing";
import { RetentionPointer } from "@/components/pricing/retention-pointer";
import { aicCommercial, corePlatform, planComparisonRows } from "@/content/commercial";
import { plans } from "@/content/pricing";
import { workflows } from "@/content/workflows";

const modules = [
  ...workflows.map(({ linkLabel }) => linkLabel),
  "Governance and approvals",
  "Analytics and reporting",
  "Authorised data and audit exports",
  "Standard mobile apps",
  "AEGIS",
];

export function PlanMatrix() {
  return (
    <div id="model" className="mt-8">
      <details className="pricing-compare-sheet" data-md-include>
        <summary>
          <span className="type-card-title">Compare plan inclusions</span>
          <span className="type-support">Modules, allowances and services</span>
        </summary>
        <section
          className="pricing-compare-content"
          aria-label="Plan comparison, scroll horizontally on smaller screens"
        >
          <table className="compare-stack w-full border-collapse sm:table-fixed text-left sm:min-w-[46rem]">
            <caption className="sr-only">
              SquareCampus modules, allowances and services by plan.
            </caption>
            <thead>
              <tr>
                <th scope="col" className="w-[15rem] pb-5 pr-6 align-bottom">
                  <span>Included scope</span>
                </th>
                {plans.map((plan) => (
                  <th key={plan.id} scope="col" className="pb-5 pr-6 align-bottom last:pr-0">
                    <span className="mt-2 block font-display text-xl tracking-[-0.04em] text-[color:var(--foreground)]">
                      {plan.name}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody aria-labelledby="pricing-modules">
              <tr>
                <th id="pricing-modules" scope="rowgroup" colSpan={4} className="py-3 text-lg">
                  Modules
                </th>
              </tr>
              {modules.map((label) => (
                <ComparisonRow
                  key={label}
                  label={label}
                  values={plans.map((plan) => ({
                    key: plan.id,
                    label: plan.name,
                    content: (
                      <>
                        <span aria-hidden="true">✓</span>
                        <span className="sr-only">Included</span>
                      </>
                    ),
                  }))}
                />
              ))}
            </tbody>
            <tbody aria-labelledby="pricing-allowances">
              <tr>
                <th id="pricing-allowances" scope="rowgroup" colSpan={4} className="py-3 text-lg">
                  Allowances &amp; services
                </th>
              </tr>
              {planComparisonRows.map((row) => (
                <ComparisonRow
                  key={row.label}
                  label={row.label}
                  values={plans.map((plan) => ({
                    key: plan.id,
                    label: plan.name,
                    content: row[plan.id],
                  }))}
                />
              ))}
            </tbody>
          </table>
        </section>
      </details>
      <div id="aegis-entitlements" className="pricing-plan-notes">
        <section aria-labelledby="aegis-entitlement-heading">
          <h4 id="aegis-entitlement-heading">AEGIS · {aicCommercial.release}</h4>
          <p className="type-support">{aicCommercial.agents}</p>
          <p className="type-support">
            {aicCommercial.trust} Staff share a monthly AI Credit pool and can buy more credits on
            any plan.
          </p>
          <details data-md-include>
            <summary>What staff can do with AEGIS</summary>
            <ul className="type-support list-disc pl-5">
              {[
                ...pricingPolicy.aegis.standardCapabilities,
                ...pricingPolicy.aegis.meteredCapabilities,
              ].map((capability) => (
                <li key={capability}>{capability}</li>
              ))}
            </ul>
          </details>
        </section>
        <section aria-labelledby="pricing-plan-scope-heading">
          <h4 id="pricing-plan-scope-heading">Plan scope</h4>
          <p className="type-support">{corePlatform.multiCampus}</p>
          <p className="type-support">{corePlatform.availability}</p>
          <h4 className="mt-4">Shared usage and retention</h4>
          <p className="type-support">
            AIC allowances are tenant-wide monthly pools shared by all authorised staff.
          </p>
          <RetentionPointer />
        </section>
      </div>
    </div>
  );
}
