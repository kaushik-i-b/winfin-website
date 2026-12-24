# Winfin Technologies website

Corporate website for Winfin Technologies, an AI product company for financial institutions. Winfin is the primary brand. Saakshi, Ojji and Winfin Nexus are its finance products. Oppuna is a separate consumer product.

Built with Next.js 16 (App Router, static export), TypeScript and Tailwind CSS 4. No other runtime dependencies.

## Run locally

Requires Node.js 20.9 or later (22 LTS recommended).

```bash
npm install
npm run dev      # http://localhost:3000
npm run lint
npm run build    # static site in out/
npm run check    # links, anchors, titles, descriptions, headings in out/
```

`BLOCKED_NAMES="First Last,handle" npm run check` also fails if any of those names appears in the built site. The names are not stored.

## Rules for content

1. **Founders stay anonymous.** No names, photographs, biographies or personal profiles, including in structured data, article bylines and file metadata.
2. **Status needs evidence.** Labels are defined in `src/lib/status.ts`. "Built" needs code and automated tests. "Available" needs a product someone can use.
3. **No invented proof.** No customers, testimonials, results, partnerships, certifications or regulatory approvals unless independently verified.
4. **Demonstrations are labelled** as illustrative, and use fictional data only.
5. **AI marks, people decide.** Never suggest that a product determines compliance.

## Where things are

| To change | Edit |
| --- | --- |
| Product names, summaries, status and capabilities | `src/lib/products.ts` |
| Trust Centre controls | `src/lib/trust.ts` (update `reviewed` too) |
| Industry pages | `src/lib/industries.ts` |
| Homepage operations list | `src/lib/operations.ts` |
| Lines in the homepage diagram | `edges` in `src/components/ecosystem-map.tsx` |
| Integration list | `src/app/technology/integration/page.tsx` |
| FAQs | `src/lib/faqs.ts`, `src/lib/saakshi.ts` |
| Articles | `src/lib/insights.ts` |
| Menus | `src/lib/nav.ts` |
| Contact details | `src/lib/site.ts` |
| Enquiry form options and validation | `src/lib/enquiry.ts` |
| Demo data | `src/lib/demo/` |

`src/lib/demo/ojji.ts` is written by `scripts/generate-ojji-demo.py`, which runs everyday customer sentences through Ojji's conversation engine and records what it understood. Change the sentences there and re-run it from a checkout of the Ojji repository.

Content for the rest of the Ojji page is in `src/lib/ojji.ts`: style examples, capabilities with their status, the illustrative servicing call and use cases. That call is hand-written, not engine output, and is labelled so. Raise a status only when the product repository shows evidence.

Pages live in `src/app`, shared components in `src/components`, Ojji page sections in `src/components/ojji`, demos in `src/components/demo`.

## Design system

- **Tokens** are in `src/app/globals.css` (`@theme`): colour, corner radius and shadow. Components use token names, not hex values. Dark values appear in two blocks that must stay in sync.
- **Colour:** midnight navy, institutional navy, cobalt, silver and pearl. Product accents: cobalt (Saakshi), teal (Ojji), ink (Nexus), lavender (Oppuna).
- **Type:** IBM Plex Sans for headings, Inter for text and interface, IBM Plex Mono for identifiers and timestamps. Noto Sans Kannada, Devanagari and Gujarati cover Indian scripts and download only on pages that use them. All are self-hosted in `src/fonts` under the Open Font License.
- **Brand mark:** a W made of three ledger bars, the last one rising (`logo.tsx`). Product glyphs in `glyph.tsx` use the same slanted bar.
- **Status markers:** solid square (exists), half (scoped or untested), outline (not built). Always shown with a text label.
- **Main components** in `ui.tsx`: `Section`, `SectionHead`, `Ledger`, `ButtonLink`, `TextLink`, `CapabilityTag`, `ProductStatusTag`, `Illustrative`, `PageHeader`. Product pages also use `product-page.tsx`.
- **Motion** is limited to connection lines, small state changes and Oppuna's breathing example. All of it stops under `prefers-reduced-motion`.

## Configuration

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Site URL for canonicals, social tags and the sitemap. Defaults to `https://winfintechnologies.com`. |
| `NEXT_PUBLIC_BASE_PATH` | Subpath when not on its own domain. |
| `ALLOW_INDEXING` | `true` only for production. Otherwise every page is `noindex`. |
| `NEXT_PUBLIC_CONTACT_ENDPOINT` | Form service that accepts a JSON `POST` and answers 2xx. In GitHub, set the repository variable `CONTACT_ENDPOINT`. |

### Enquiry form

- **No endpoint:** after validation, the form says nothing has been sent and offers a prepared email.
- **Endpoint set:** the form posts JSON and shows success only after a 2xx response. Failures say so and offer email.
- **Spam:** a hidden field and a minimum time on the form. Blocked attempts are never shown as sent. Turn on the form service's own spam filter as well.
- The privacy policy adjusts its wording to match which mode is built.

### Security headers

GitHub Pages can't send custom headers. A Content Security Policy and referrer policy are set with `<meta>` tags in `layout.tsx`, and the form endpoint is added to the policy automatically. `frame-ancestors`, HSTS settings and `Permissions-Policy` need a host or proxy that sends headers.

## Deploy: GitHub Pages

Every push to `main` runs `.github/workflows/deploy.yml`: lint, static build, then deploy to GitHub Pages. The build reads three **repository variables** (Settings → Secrets and variables → Actions → Variables):

| Variable | github.io address | winfintechnologies.com |
| --- | --- | --- |
| `SITE_URL` | `https://<account>.github.io/winfin-website` | `https://winfintechnologies.com` (or delete it; this is the default) |
| `BASE_PATH` | `/winfin-website` | delete it |
| `ALLOW_INDEXING` | `false` (keeps the temporary address out of search) | `true` (or delete it; this is the default) |
| `CONTACT_ENDPOINT` | optional form-service URL, e.g. Formspree | same |

### Moving to winfintechnologies.com

These steps need the repository owner, and DNS access for the domain.

1. At your DNS provider for `winfintechnologies.com`, replace the existing records with:
   - `A` records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - Optional `AAAA` records for `@`: `2606:50c0:8000::153`, `2606:50c0:8001::153`, `2606:50c0:8002::153`, `2606:50c0:8003::153`
   - A `CNAME` record from `www` to `<account>.github.io`
2. Update the repository variables: delete `BASE_PATH`, set `SITE_URL=https://winfintechnologies.com` and `ALLOW_INDEXING=true`.
3. In **Settings → Pages**, set **Custom domain** to `winfintechnologies.com`. Once the certificate is issued, tick **Enforce HTTPS**.
4. Re-run the "Deploy to GitHub Pages" workflow from the **Actions** tab. GitHub then redirects github.io and `www` to the apex domain.
5. Recommended: verify the domain under your GitHub account's **Settings → Pages → Verified domains**.

GitHub Pages redirects `/saakshi` to `/saakshi/` and serves `404.html` for unknown URLs. The old `/home/` and `/vaani/` URLs are static `noindex` pages that redirect to `/` and `/ojji/`. `/products/` is a real page again.

To preview the static build locally: `npm run build && npx serve out` (or any static file server).

## SEO

Every page sets its title, description, canonical and social image through `pageMetadata()` in `src/lib/seo.ts`. Add new pages to `src/app/sitemap.ts`. Structured data: `Organization` and `WebSite` everywhere, breadcrumbs on inner pages, `Article` for insights, `FAQPage` for the FAQ page and `SoftwareApplication` for Oppuna only, because it is the only released product.

After a release, submit `https://winfintechnologies.com/sitemap.xml` in Google Search Console and inspect the main product pages.

See [docs/VALIDATION.md](docs/VALIDATION.md) for test results, verified and unverified capabilities, decisions and open items.
