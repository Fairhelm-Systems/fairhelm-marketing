import { RetentionPointer } from "@/components/pricing/retention-pointer";
import { ComparisonRow } from "@fairhelm/ui/components/marketing";

import {
  aegisComparisonRows,
  aicCommercial,
  corePlatform,
  monthlyAic,
  planComparisonRows,
} from "@/content/commercial";
import { plans } from "@/content/pricing";

/**
 * At-a-glance comparison for procurement readers.
 *
 * A real <table> with row headers and column headers, so the relationship
 * between a dimension and a plan survives screen-reader navigation. It is
 * available at every width, alongside the stacked plan bands.
 */

function ComparisonRows({ rows }: { rows: typeof planComparisonRows }) {
  return (
    <tbody>
      {rows.map((row) =>
        row.starter === row.pro && row.pro === row.enterprise ? (
          <tr key={row.label} className="border-t border-(--line)">
            <th scope="row" className="py-4 pr-6 align-top text-sm font-medium">
              {row.label}
            </th>
            <td
              colSpan={3}
              data-label="Every plan"
              className="py-4 align-top text-sm leading-6 text-muted-foreground"
            >
              <span className="hidden sm:inline">Every plan: </span>
              {row.starter}
            </td>
          </tr>
        ) : (
          <ComparisonRow
            key={row.label}
            label={row.label}
            values={plans.map((plan) => ({
              key: plan.id,
              content: row[plan.id],
              label: plan.name,
            }))}
          />
        )
      )}
    </tbody>
  );
}

export function PlanMatrix() {
  return (
    <div id="model" className="mt-8">
      <details className="pricing-compare-sheet" data-md-include>
        <summary>
          <span className="type-card-title">Compare plan inclusions</span>
          <span className="type-support">Operations, deployment and support</span>
        </summary>
        <section
          className="pricing-compare-content"
          aria-label="Plan comparison, scroll horizontally on smaller screens"
        >
          <table className="compare-stack w-full border-collapse text-left sm:min-w-[46rem]">
            <caption className="sr-only">
              SquareCampus plan comparison across operational scope, visibility, accountability,
              structure, integrations, intelligence, deployment and support. Annual rates and
              progressive student slabs are public. Optional services and additional usage are
              separate.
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
            <ComparisonRows
              rows={planComparisonRows.filter((row) => !aegisComparisonRows.includes(row))}
            />
          </table>
        </section>
      </details>
      <details className="pricing-compare-sheet" data-md-include>
        <summary id="aegis-entitlements">
          <span id="aegis-entitlement-heading" className="type-card-title">
            Compare AEGIS allowances
          </span>
          <span className="type-support">
            {plans.map((plan) => `${plan.name} ${monthlyAic(plan.id)}`).join(" · ")} AIC per month
          </span>
        </summary>
        <div className="pricing-compare-content">
          <p className="type-support my-4 max-w-prose">
            Every plan includes AEGIS. Staff share the monthly AI Credits shown below. You can buy
            more credits on any plan. {aicCommercial.release}
          </p>
          <table
            aria-labelledby="aegis-entitlement-heading"
            className="compare-stack w-full border-collapse text-left sm:min-w-[46rem]"
          >
            <thead>
              <tr>
                <th scope="col">What staff can do</th>
                {plans.map((plan) => (
                  <th scope="col" key={plan.id}>
                    {plan.name}
                  </th>
                ))}
              </tr>
            </thead>
            <ComparisonRows rows={aegisComparisonRows} />
          </table>
          <div className="mt-5 flex flex-wrap gap-4">
            <a href="#pricing-studio" className="underline underline-offset-4">
              Return to calculator
            </a>
            <a href="#aic-packs" className="underline underline-offset-4">
              Explore prepaid AIC
            </a>
          </div>
        </div>
      </details>
      <div className="pricing-plan-notes">
        <section aria-labelledby="pricing-plan-scope-heading">
          <h4 id="pricing-plan-scope-heading">Plan scope</h4>
          <p className="type-support">{corePlatform.multiCampus}</p>
          <p className="type-support">{corePlatform.availability}</p>
        </section>
        <section aria-labelledby="pricing-plan-retention-heading">
          <h4 id="pricing-plan-retention-heading">Shared usage and retention</h4>
          <p className="type-support">
            AIC allowances are tenant-wide monthly pools shared by all authorised staff.
          </p>
          <RetentionPointer />
        </section>
      </div>
    </div>
  );
}
