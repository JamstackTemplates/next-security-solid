# Solid Security — Next.js Static Website

A self-contained Next.js static-export website for residential and retail physical security installers (wired CCTV, dual-path smart alarms, and video intercoms), with upfront installed package specs, plain-English system architecture diagrams, live showroom hours, and an optional hosted Jamstacks site-assessment enquiry form.

## Routes

- `/` — Home: theme-matched isometric perimeter security hero illustration, three core security layers, featured Home & Shop flagship bundles, four-step commissioning process, and showroom/assessment section.
- `/packages/` — Packages & Pricing: filterable catalog of all 8 installed packages (`Property` and `System` filters) plus the optional hardware & upgrades parts schedule.
- `/systems/` — Security Systems Guide: PoE CCTV topology, dual-path Ethernet + 4G LTE alarm schematic, video intercom & door-strike wiring diagram, and native `<details>` technical FAQ.
- `/contact/` — Site Assessment: enquiry-only request form (hosted `<jamstacks-support-form>` when configured, or visible email fallback), assessment message checklist, direct dispatch details, live showroom hours, and map.
- `/404.html` — Themed "Zone not found" page.

## Common owner edits

- **Business name, description, domain, and time zone:** edit `site.config.json` (`name`, `description`, `domain`, `timeZone`). The business name is read from `site.config.json` everywhere on the site (header, footer, page titles, metadata, and JSON-LD).
- **Homepage headline and introduction, contact details, and showroom hours:** edit the literals in `content/business.ts`. Leave `publicPhone`, `mapAddress`, `serviceArea`, or `openingSchedule` blank to hide those details. Use two-letter day codes and semicolon-separated time ranges in `openingSchedule`, such as `Mo 08:00–18:00; Sa 09:00–14:00`. Omit closed days.
- **Installed packages, pricing, availability, and featured suites:** edit `content/packages.ts`. Change `installedPriceUsd`, `optionalMonitoringMonthlyUsd`, `availability` (`'available' | 'popular' | 'lead-time' | 'unavailable'`), `availabilityNote`, or `featured` — both `/` and `/packages/` update automatically.
- **Optional hardware add-ons:** edit `content/addons.ts` to update `installedPriceUsd`, `specNote`, or `available`.
- **Technical FAQ:** edit `content/faq.ts`.
- **Page-specific headings and prose:** edit the JSX copy directly in `app/page.tsx`, `app/packages/page.tsx`, `app/systems/page.tsx`, `app/contact/page.tsx`, and `app/not-found.tsx`.

## Local development & checks

```bash
npm ci
npm run dev       # Local development server on http://localhost:3000
npm run check     # Runs unit tests, TypeScript check, and static production build (out/)
npm start         # Serves the built static export from out/
```

## Connecting the hosted Jamstacks form

Set `jamstacks.siteId` in `site.config.json` (or pass `JAMSTACKS_SITE` as a build environment variable). When blank, `/contact/` renders a clean email fallback without loading any third-party script. Public email remains visible in both modes.

## Publishing to GitHub Pages

The included `.github/workflows/pages.yml` builds and publishes the static export in `out/`. Keep `site.config.json` in its standard shape (`name`, `description`, `domain`, optional `timeZone`, `jamstacks.siteId`, `jamstacks.cdnUrl`). The `jamstacks/` directory contains optional gallery metadata and can be deleted safely by site owners.
