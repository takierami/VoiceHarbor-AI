# VoiceHarbor AI — implementation and review report

## Executive summary

The existing Next.js site now leads with a clear service description and personalized demo, a labeled call preview, one real recording and buyer-controlled estimates. It has nine shareable industry pages and an honest fallback for unconfigured inquiries. No campaign launched, booking made, message sent, paid service enabled or deployment performed. Conversion lift has not been measured.

## Audit, priorities and implementation

| Priority | Finding | Change |
| --- | --- | --- |
| P0 | Unverified named reviews, portraits, named HVAC results, outcome percentages, instant answering, unsupported partnerships and fixed support promises | Retired results and case-study code, emptied review data, retained review components, archived portraits, removed generic social links and replaced unsupported claims with conditional descriptions. |
| P0 | Missing key caused form failure; no independent calendar fallback | Explicit email-draft path, native validation, retry and provider acknowledgment, direct calendar and email links. |
| P1 | Repeated feature grids, overlapping animated numbers, a “live” label on one recording | Consolidated the homepage, added an illustrative call timeline, recorded dental example, adjustable estimator, realistic handoffs, onboarding, transparent pricing and buyer questions. Kept a compact sticky header instead of an obstructive bottom CTA. |
| P2 | Three pages, missing share graphic, unsupported local business price range, no campaign handoff or notices | Added directory and nine specific workflows, canonical and social tags, Organization JSON-LD, updated sitemap, not-found content, session attribution and draft notices. |
| P3 | No voice runtime or analytics infrastructure | Added local event interface and unmounted voice adapter contract only. No simulated live sales experience or tracker. |

**Integration audit:** Website Calendly scheduling and Web3Forms POST logic exist. Neither proves that the receptionist can write to a customer's calendar or CRM. HubSpot, Google Calendar, Salesforce, Calendly as a receptionist integration, Slack, Zapier and GoHighLevel are all **unverified**. No repository evidence establishes native, provider-supplied, third-party automation or planned support. Require a test in the owner's target system before marketing any of these.

## Change inventory

- Setup: `.figma/make/{install,dev,dev.json}`. No dependency or lockfile changes.
- `src/app`: root layout, home, loading, globals, contact and pricing; new industries index and `[slug]`, privacy, terms, not-found and fonts; updated sitemap. Existing robots logic retained.
- `src/components`: shared layout, CTA, sheet, accordion consumer, reduced-motion fade/stagger, SEO, attribution, contact, demo and active homepage sections. Replaced overlapping benefits, pillars, results, peace-of-mind, integration grid/logo and case-study sections. Kept testimonial display code inactive.
- `src/lib`: brand, SEO, review data, calculator, events, industries, pricing and voice-demo contract; removed obsolete case-study data. `tests/business.test.mjs` covers key logic.
- `public/og-image.png`, `public/videos/{demo.mp4,dental.en.vtt}`, `archive/testimonials/`, `WEBSITE.md` and this report.

## Measurements and verification

- `figma make verify-bootstrap`: passed npm ci and supervised Next startup. Confirmed homepage styles and both logo images in the managed preview. Initial import contained only mise and site configuration, not lifecycle scripts.
- `node_modules/.bin/tsc --noEmit`, `npm run lint` and all six Node tests passed. No existing test script was present. Node issued a non-fatal ESM type-detection warning for the strip-types runner.
- Production `npm run build` in an isolated source/dependency copy initially hit an inherited nonstandard NODE_ENV and prerender error. `NODE_ENV=production npm run build` passed (21/21 generated entries). No writes to the running preview build directory. No publication. Figma deploy-preview verification skipped: server hosting not enabled for this Next project. Deploy dry-run reported a missing deploy script. Do not label `.next` as a static export. Choose Next-compatible hosting or enable supported server hosting separately.
- Chromium via temporary Playwright tooling: all 15 pages checked at 320, 375, 390, 414, 768, 1024, 1440 and 1920 CSS px without measured page-width overflow. Inspected rendered desktop and narrow screenshots. Fixed stale component styling and late anchor positioning. At 390px demo, booking and quote targets landed about 80px below the viewport top. Mobile menu open/Escape, accordion Enter, slider/number sync, default reset, required vs optional form checks and campaign transfer to the iframe passed. External frame and form requests blocked in automated checks. Standalone Calendly URL returned HTTP 200 only. No evidence of delivery or confirmed availability.
- 15 unique titles and descriptions, one H1 per page, canonical paths, social image references, Organization data, 13 sitemap URLs and 36 unique internal path/fragment destinations checked. Logo, OG file and robots returned 200. Unknown site and industry paths returned 404.
- Automated axe baseline: five prohibited ARIA attribute nodes inside the original homepage main. Final scans reported no violations on home, directory, HVAC, pricing, contact and both draft pages at desktop and on home at mobile, excluding Next dev tools. This does **not** certify WCAG compliance or cover cross-origin content. Screen-reader, physical device and Safari testing remain.
- Homepage main descendants measured in Chromium dev: 1,297 → 430. MP4: 54,095,913 → 14,252,286 bytes (73.7% smaller), 1080p/30 fps H.264 fast-start, copied AAC, FFmpeg SSIM 0.9912. No MP4 request before play. Desktop playback advanced; mobile emulation recovered from a blocked request via retry and loaded all 13 edited cues. No Lighthouse score, field performance, sales or delivery measurements claimed.

## Founder decisions before launch

1. Confirm site domain, email ownership, Calendly URL/event availability and approved Web3Forms public key/recipient. Authorize a controlled test separately. Confirm quote scope, geography, operating hours, phone rules, actual languages, integrations and support. Verify demo media/portrait and brand rights; review adapted captions with audio. Add only authorized evidence.
2. Get professional review of the draft notices: legal operator/contact details, relevant jurisdictions, lawful grounds, vendor/subprocessor data flows, retention, security, cookie and session-storage consent, transfer and rights procedures, acceptable use, liability and contract terms. Determine if Calendly or campaign storage needs consent gating or a separate cookie policy. Confirm provider settings before outreach. Review Make indexing settings versus production SEO.
3. Choose hosting and approve deployment separately. Test actual iOS/Android, keyboard and screen-reader journeys, calendar sizing and scheduling, mail clients and a production Lighthouse run. Later compare qualified bookings against outreach cohorts with permission; local events are not persisted.
4. Optional live demo: select an approved browser voice provider (for example Retell AI, not an asserted partner), a test agent, server-only API key and agent ID. Build a backend session endpoint for short-lived scoped tokens, quotas, rate limits, origin checks, session expiration and cost caps. Never expose provider keys. Disclose the audio recipient, processing, recording/retention choices and cancellation before explicit opt-in; supply stop, permission, connection, active, disconnected and error UI. The unmounted `voiceSession` contract handles consent gating, abort and track release; no backend, provider or live UI was activated. Budget illustration only: 100 two-minute demos at an assumed $0.10–$0.30/minute would cost $20–$60 plus any hosting, model, carrier and minimum fees. Obtain actual vendor quotes and approval first.
