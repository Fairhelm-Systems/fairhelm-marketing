# AEGIS commercial consistency review

The founder approved the Starter grant on 8 December 2026. Policy `2026-12-08.1` grants 300, 1,500 and 4,000 monthly AIC to Starter, Growth and Enterprise respectively. Each amount covers the institution’s authorised staff collectively. Growth retains its internal identifier `pro`.

## Changed surfaces

| Area | Changes |
| --- | --- |
| Shared pricing policy, fixtures and commercial content | Integer milli-AIC, approval states, release status, capability comparison and plan eligibility. The static JSON endpoint serialises the source policy directly. |
| Home, AEGIS, Enterprise | All-plan eligibility and activation conditions, plan positioning, synthetic examples and Enterprise onboarding scope. |
| Pricing, calculator and estimates | Selected plan allowance beside the selector, 14-row entitlement matrix, return links, approved wallet assumptions in print and enquiry text. Shared links carry the new version. |
| FAQ and machine-readable content | Shared questions feed both FAQ surfaces and their structured data. Updated llms.txt and regenerated Markdown and llms-full.txt. The Markdown converter expands merged cells so each plan column receives its entitlement. |
| Documentation and tests | Updated claims register, pricing studio, backend handoff, historical AIC examples, versioned fixtures and cost/eligibility regressions. Reviewed legal, blog, parent-company and social-preview surfaces. No contractual wording changed. |

## Financial checks

The generated pricing-policy.json matched the source object. A field-by-field comparison against the starting revision confirmed identical student slabs, term discounts, tax configuration, add-on charges, prepaid purchase bands and operation tariff fields. The same prepaid purchase on any plan starts at 1,000 AIC for ₹5,000 plus GST. The Enterprise-versus-Growth included-value comparison uses the same two approved pools as before.

At 1,000 students using 400 AIC a month across twelve cycles, Starter's annual shortfall is 1,200 AIC. One prepaid purchase costs ₹6,000 before GST. The ₹1,75,000 annual licence plus those credits totals ₹1,81,000. Growth and Enterprise cover this workload from their included pools. The public calculator continues to price only explicitly selected purchases.

## Verification

- All five production exports built with the repository's email-draft contact mode. Claims, content, Markdown, legal migration, link and social-preview gates passed. Page quality checked 87 canonical pages. The export graph covered 145 pages. SquareCampus passed 22 social-preview checks.
- All six workspace test tasks and twelve type-check tasks passed. The SquareCampus suite passed 159 tests.
- The in-app browser switched Starter, Growth and Enterprise and showed the correct balance for each on 390 px and 1,440 px viewports. The comparison link opened the 14-row comparison, including the phone disclosure. Its top-up link opened a minimum purchase of ₹5,000 before GST. Adding and removing the purchase worked.
- The mobile estimate placed the total below its label at both 320 px and 390 px. Document width matched viewport width at 320, 390 and 1,440 px.
- axe-core 4.14.0 reported zero WCAG 2/2.1 A/AA violations on the selected-plan allowance, mobile estimate summary and AEGIS entitlement matrix at 390 and 1,440 px. This was a scoped automated check.
- Hallmark's stylesheet sweep reported zero failures and zero warnings. Its Chromium render tier and the standalone Playwright runner could not launch Chromium under the macOS sandbox. Browser interaction, screenshots and axe checks used the in-app browser.

## Visual evidence

| View | Original calculator | Revised calculator | Revised comparison |
| --- | --- | --- | --- |
| Desktop, 1,440 px | [Before](before-1440.jpg) | [After](after-1440.jpg) | [Matrix](matrix-1440.jpg) |
| Smartphone, 390 px | [Before](before-390.jpg) | [After](after-390.jpg) | [Matrix](matrix-390.jpg) |

## Release and contractual boundaries

The three allowance amounts are approved. Tenant launch still requires readiness approval, general release and activation within the agreed scope. Platform Admin development confers no tenant or cross-tenant authority. Proactive intelligence remains future scope. Purchased-credit validity and cancellation follow the contract. Exact workflow tariffs remain subject to the accepted operation quote. Marketing tests establish the published policy and calculator behaviour. Live wallet enforcement, tenant activation and production deployment were outside this repository change.
