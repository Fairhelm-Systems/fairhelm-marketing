"use client";

import {
  calculateAicPurchase,
  maxAicPurchaseCredits,
  pricingPolicy,
} from "@fairhelm/squarecampus-content/pricing";
import { Checkbox } from "@fairhelm/ui/components/checkbox";
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@fairhelm/ui/components/field";
import { InfoPopover } from "@fairhelm/ui/components/info-popover";
import { QuantityField } from "@/components/pricing/quantity-field";
import { formatInr, formatInrRatio } from "@/lib/pricing-estimate";

export function AicPurchasePicker({
  credits,
  error,
  onChange,
}: {
  credits: string;
  error?: string;
  onChange: (credits: string) => void;
}) {
  const purchase = error ? null : calculateAicPurchase(Number(credits));
  const enabled = credits !== "0";
  const minimum = pricingPolicy.aic.minimumPurchaseCredits;
  return (
    <FieldSet id="aic-packs">
      <FieldLegend>Buy the AIC you need</FieldLegend>
      <Field orientation="horizontal">
        <Checkbox
          id="pricing-buy-aic"
          aria-labelledby="pricing-buy-aic-label"
          checked={enabled}
          onCheckedChange={(checked) => onChange(checked ? String(minimum) : "0")}
        />
        <FieldContent>
          <FieldLabel id="pricing-buy-aic-label" htmlFor="pricing-buy-aic">
            Add prepaid AIC
          </FieldLabel>
          <FieldDescription>
            Choose at least {minimum.toLocaleString("en-IN")} whole AIC at{" "}
            {formatInr(pricingPolicy.aic.volumeBands[0].unitPricePaise)} per AIC. GST is additional.
          </FieldDescription>
        </FieldContent>
      </Field>
      {enabled && (
        <QuantityField
          id="pricing-prepaid-aic"
          label="Extra prepaid AIC"
          value={credits}
          minimum={minimum}
          maximum={maxAicPurchaseCredits}
          initialMaximum={250000}
          hint={`Minimum purchase ${minimum.toLocaleString("en-IN")} whole AIC. Edit the quantity or clear Add prepaid AIC to remove the purchase.`}
          error={error}
          onChange={onChange}
          onCommit={(raw) => {
            if (raw === "" || (Number(raw) >= 0 && Number(raw) < minimum))
              onChange(String(minimum));
          }}
        />
      )}
      {purchase && purchase.credits > 0 && (
        <dl className="pricing-aic-purchase-summary" data-testid="aic-purchase-price">
          <div>
            <dt>Prepaid purchase before GST</dt>
            <dd>{formatInr(purchase.totalPaise)}</dd>
          </div>
          <div>
            <dt>Effective price per AIC</dt>
            <dd>{formatInrRatio(purchase.totalPaise, purchase.credits)}</dd>
          </div>
        </dl>
      )}
      <InfoPopover id="aic-volume-rates" label="View prepaid AIC terms">
        <p>
          Minimum purchase {pricingPolicy.aic.minimumPurchaseCredits.toLocaleString("en-IN")} AIC.
          Included credits expire monthly. Purchased credits carry forward. Validity and
          cancellation terms are on your order form.
        </p>
      </InfoPopover>
      <a className="aic-examples-link" href="#aic-examples">
        What uses AIC?
      </a>
    </FieldSet>
  );
}
