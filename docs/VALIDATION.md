# Validation report: enterprise redesign

24 December 2026. Tested on the static build, served locally with compression, in Chrome.

## Results

| Check | Result |
| --- | --- |
| Lint, type check, static build | Pass |
| Internal links and anchors | 41 pages, 2,941 links, none broken |
| Titles, descriptions, canonicals, one h1 | Pass, no duplicates |
| Layout at 360, 390, 768, 1024 and 1280 px | 190 page views, no horizontal scrolling or clipped content |
| Automated accessibility (axe, WCAG 2.2 A and AA rules) | 152 runs in light and dark at two widths, no violations |
| Demos, menus, keyboard use, focus trap, themes | Pass |
| Enquiry form without an endpoint | Pass: says nothing was sent, prepares the email |
| Enquiry form with a mock endpoint | Pass: validation, server error, success after 2xx, spam checks |
| Build under a sub-path | Pass |
| Console errors | None |

Lighthouse, simulated mobile:

| Page | Performance | Accessibility | Best practices | SEO | LCP | CLS | Total blocking time |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Home | 100 | 100 | 100 | 100 | 0.9 s | 0 | 70 ms |
| Saakshi | 100 | 100 | 100 | 100 | 0.9 s | 0 | 50 ms |
| Ojji | 99 | 100 | 100 | 100 | 0.9 s | 0 | 140 ms |
| Security & Trust | 99 | 100 | 100 | 100 | 0.9 s | 0 | 100 ms |
| Request a demo | 100 | 100 | 100 | 100 | 0.8 s | 0 | 40 ms |

## Ojji speech AI update, 25 December 2026

Lint, build and link check pass (42 pages). axe found no WCAG A or AA violations on the Ojji page, in light and dark, at 390 and 1440 px, in each language tab. No horizontal scrolling on it from 320 to 1440 px. Lighthouse mobile performance: 95 (97 before; the difference is the Indian-script fonts, 97 KB in total). The home page scrolls sideways at 320 px; it did before this update too.

## Product page SEO, 25 December 2026

45 pages, no duplicate titles or descriptions. axe found no WCAG A or AA violations on the three product pages, the insights list and three new articles at 320, 390, 820 and 1440 px, light and dark. Lighthouse mobile performance 95 to 97, SEO 100. RBI statements were checked against RBI/2026-27/230 and RBI/2026-27/223; review them if RBI amends either.

## Not tested

- Interaction to Next Paint, which needs real visitors. Total blocking time is the lab stand-in.
- Safari, Firefox and physical devices.
- Screen readers. Automated checks don't replace a manual pass.
- External links, which the test environment could not reach.
- A real form service.

## Capabilities: evidence

| Capability | Evidence | Label on the site |
| --- | --- | --- |
| Ojji conversation, calculators, policy checks, audit record, roles, data isolation | Code reviewed. All 399 tests passed on 24 December 2026, including database integration tests | Built / Implemented |
| Ojji speech, language-model and phone providers | Adapters and contract tests only | Built, not yet live-tested |
| Ojji understanding shown in the loan conversation, five languages | Produced by the engine from text with `scripts/generate-ojji-demo.py`, 25 December 2026. Known gaps, not shown: Gujarati corrections said as "ના ના", and clock times spelled out in Kannada words | Simulated call |
| Ojji tone recognition, accent adaptation, own speech models | Not in the code. Self-hosted model slots are reserved and unimplemented (25 December 2026) | Planned |
| Ojji live transfer, CRM and loan-system links, automatic deletion | Not in the code | Planned |
| Saakshi, all features | No repository was available to check | Pilot scope or Planned |
| Winfin Nexus, all modules | Product overview document only | Planned |
| Oppuna availability | Existing site content and store link | Available |
| Certifications, regulatory approval, customers, results | None found | Stated as not held |

## Decisions

- **Same stack and hosting.** Next.js static export on GitHub Pages already meets the performance targets.
- **No new runtime dependencies.** Diagrams, demos and menus are plain React, SVG and CSS.
- **Fonts moved into the repository,** so neither builds nor visitors contact a font service.
- **Status is data.** One file defines the labels, and pages read from it.
- **Existing URLs kept.** `/services/` is now implementation services for product customers. Old `?topic=` form links still work.
- **Real product screens** are used only for Ojji, where they exist.
- **Brochures are printable pages,** so they can't drift from the site.

## Open items

1. Set `CONTACT_ENDPOINT` to receive enquiries without the visitor's email app.
2. Legal review of the privacy policy and terms, including the registered entity name and address.
3. Native-speaker review of the Ojji conversations, including the comparison and servicing examples in `src/lib/ojji.ts`.
4. Confirm Saakshi's status against its code, then update `products.ts`.
5. Founder anonymity outside the website: repository ownership, commit history, domain registration and the app store listing.
