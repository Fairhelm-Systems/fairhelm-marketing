# SquareCampus homepage review

The change lives in the homepage server component and its route stylesheet. The preview uses the maintained synthetic command-centre illustration, attendance series and collections example. No verified tenant screenshot was available for this review. No deployment was performed.

## Visual comparisons

Each linked capture is a full-page production export. The overview sheets compare the first viewport at each size.

| Viewport | Before, light | After, light | Before, dark | After, dark |
|---|---|---|---|---|
| 360 × 800 | [View](before-light-360.jpg) | [View](after-light-360.jpg) | [View](before-dark-360.jpg) | [View](after-dark-360.jpg) |
| 390 × 844 | [View](before-light-390.jpg) | [View](after-light-390.jpg) | [View](before-dark-390.jpg) | [View](after-dark-390.jpg) |
| 768 × 1024 | [View](before-light-768.jpg) | [View](after-light-768.jpg) | [View](before-dark-768.jpg) | [View](after-dark-768.jpg) |
| 1024 × 768 | [View](before-light-1024.jpg) | [View](after-light-1024.jpg) | [View](before-dark-1024.jpg) | [View](after-dark-1024.jpg) |
| 1440 × 900 | [View](before-light-1440.jpg) | [View](after-light-1440.jpg) | [View](before-dark-1440.jpg) | [View](after-dark-1440.jpg) |
| 1920 × 1080 | [View](before-light-1920.jpg) | [View](after-light-1920.jpg) | [View](before-dark-1920.jpg) | [View](after-dark-1920.jpg) |

[Before overview](before-overview.jpg) · [After overview](after-overview.jpg)

## Changes by section

| Section | Design and content |
|---|---|
| Hero | The original positioning leads in two typographic parts. Both actions precede the command-centre illustration on phones. The synthetic-data label stays beside the device. |
| School workflows | Six linked workflows share an asymmetric desktop layout and a single-column phone layout. Each shows its handovers. Native disclosures retain the original task and outcome. |
| Exceptions | The owner sits beside each exception. Opening the row reveals the fragmented process, the governed response and what a pilot would measure. |
| Command centre | A wide register pairs grade attendance with the collected, pending and overdue fee split. Every plotted value also appears as text. |
| Trust governance | An SVG connects trust policy to three campus teams. The accompanying text identifies local responsibility, escalation and audit history. |
| Sovereignty | A ruled editorial list carries the deployment, India-region, access and exit qualifications. Family communication has a separate short explanation. |
| AEGIS | A read-only question points to the synthetic attendance register, its grade range and comparative values. All three plans are named. The canonical release qualifier remains visible on phones. |
| Rollout | An ordered journey covers migration, configuration and training, parallel validation and institutional acceptance. |
| Pilots | Two distinct programmes use existing terms and application links, including the upfront paid founding pilot and the selected complimentary pilot. |
| Closing action | A one-line invitation leads to demo and pricing. The standard-feature licence commitment remains below it. |

The homepage uses the existing blue colour tokens, Sora typography, SectionShell, GlyphField, Reveal, TiltStage, LaptopDevice, ButtonLink, header and footer. The new visualisations are server-rendered HTML and SVG. No new client component or runtime dependency was added. The exported homepage Markdown fell from 1,534 to 1,244 whitespace-delimited words including links and disclosures. Raw HTML fell from 336,421 to 256,665 bytes.

## Browser and accessibility evidence

Both themes passed axe-core WCAG 2 A/AA and 2.1 A/AA checks at all six widths. The document width matched the viewport throughout. The primary CTA ended at 515 CSS pixels on the 360-pixel phone and 437 on the 390-pixel phone. Tested desktop menu entry with Enter and dismissal with Escape, native workflow disclosure with Enter and Space, and smartphone menu opening, dismissal and navigation to the admissions solution. [Viewport and axe results](accessibility.json)

The new animations are opt-in through the CSS no-preference motion query. The governance diagram has a static fallback where scroll timelines are unavailable. The shared Reveal component handles reduced motion and TiltStage renders a stationary device. Live reduced-motion emulation remains unverified. The browser declined the raw DevTools permission required for that check. Automated accessibility results do not constitute a screen-reader audit.

## Performance

Production static exports were served locally in the in-app Chromium browser. Each light-mode viewport had three unthrottled loads per version. The table uses medians observed three seconds after load. CLS is the summed layout-shift value excluding recent inputs within that window. [Before and after load samples](lab.json)

| Viewport | Before LCP | After LCP | Before CLS | After CLS |
|---|---:|---:|---:|---:|
| 390 × 844 | 48 ms | 56 ms | 0 | 0.00145 |
| 1440 × 900 | 52 ms | 56 ms | 0.08403 | 0.00655 |

A separate dark-mode comparison used identical final HTML and assets. The control disabled only the two new CSS animations using a test-only rule. Three interleaved loads per condition per viewport measured the first workflow disclosure click, its Event Timing duration and frame timestamps for the following 250 ms. A 160 ms transition introduces the opened details. The governance trace follows entry into view, with the underlying text visible throughout. The frame figures below measure the disclosure interaction only. [Motion experiment samples](motion-lab.json)

| Viewport | Motion | Median LCP | Median CLS | Median click duration | Longest observed frame interval |
|---|---|---:|---:|---:|---:|
| 390 | Off | 52 ms | 0.00145 | 24 ms | 10.3 ms |
| 390 | On | 48 ms | 0.00145 | 24 ms | 9.8 ms |
| 1440 | Off | 64 ms | 0.00084 | 24 ms | 10.1 ms |
| 1440 | On | 56 ms | 0.00667 | 24 ms | 10.3 ms |

These small local samples met the specified LCP and CLS thresholds. They cannot establish a speed advantage for motion. Production field LCP, CLS and INP were unavailable. Single interaction timings do not establish site-wide INP or performance on a physical low-end phone.

## Repository verification

Workspace boundaries passed. All 12 type-check tasks, six test tasks, nine lint tasks and five production builds passed. The SquareCampus tests reported 159 passes. Lint retained warnings. The production build ran the commercial claims, content, social preview, Markdown and static export gates. The page-quality gate checked 87 canonical pages. The export graph checked 145 pages and 10,861 owned links and assets. Both returned zero failures. Hallmark source lint returned zero findings.

Homepage SEO tags and alternate links and its JSON-LD matched the baseline. The pricing policy, llms.txt, sitemap and robots.txt remained byte-identical. The homepage Markdown was regenerated with the revised content. Commercial and deployment policy files were outside this homepage change.
