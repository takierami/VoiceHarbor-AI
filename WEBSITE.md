# VoiceHarbor AI website guide

VoiceHarbor AI markets a configurable voice receptionist to service businesses. This Next.js site is a sales and education surface, **not** a phone switch, CRM, emergency dispatch service or source of client performance data. Evaluate proposed service capabilities separately from the website. See [the implementation report](IMPLEMENTATION_REPORT.md) before publication.

## Run and check

Use Node 22.24 or compatible with npm and `package-lock.json`. Install with `npm ci`. Outside Make, `npm run dev` serves the App Router at `/`; in Make the supervised `.figma/make/dev` owns the server. The Make install hook uses npm ci and `dev.json` watches the manifests. Do not start another server in Make.

- `node --experimental-strip-types --test tests/*.test.mjs` — calculator, campaign fields, industry data and mocked microphone lifecycle.
- `node_modules/.bin/tsc --noEmit` and `npm run lint` — types and ESLint.
- `NODE_ENV=production npm run build` — production Next build; use an isolated checkout with its own dependencies when preview is running. Outside Make, `npm start` serves the production build. Prerendering is not the same as `output: 'export'`.

Next.js 16.2.9, React 19.2.4, TypeScript, Tailwind 4, shadcn/Base UI, Lucide and Framer Motion are retained. Local variable Geist Sans and its license are in `src/app/fonts`. Shared layout owns the skip link, navigation, main landmark, footer, campaign capture and Organization JSON-LD. The principal page content renders on the server; interactive controls hydrate on the client. CSS and shared motion wrappers respect reduced motion.

## Buyer journey

- `/` opens with the brand tagline, positioning, a **simulated** HVAC call preview, a booking link and `/#demo`. The six industry shortcuts on `/#industries` lead to sample workflows, not customer endorsements. `/#how-it-works` covers qualification, approved answers, optional calendar access and human handoffs. `/#calculator`, onboarding, software and data questions, `/#faq` and a final invitation follow. The brand promise is framed as a goal.
- `/industries` lists all nine pages. Append `/hvac`, `/dental`, `/healthcare`, `/legal`, `/real-estate`, `/restaurants`, `/automotive`, `/home-services` or `/property-management`. To add another, supply a unique `slug`, `name`, `title`, problem, scenario, response, capture, outcome and FAQ pairs in `src/lib/industries.ts`. The page, inquiry list, static params and sitemap derive from this file. Choose an icon in `components/sections/industries.tsx`. Medical and legal examples are administrative, not professional advice.
- `/pricing` explains quote factors, possible scope and six questions. Edit `src/lib/pricing.ts` for changes; approved public offers would need pricing fields and a renderer. `/contact?intent=quote#inquiry` selects the quote subject. `/contact#book-demo` is the primary CTA everywhere.
- `/privacy` and `/terms` are **drafts**, noindex and omitted from the sitemap. Privacy includes storage and cookie considerations. Footer email and booking URLs are centralized in `src/lib/brand.ts`. Only restore social links with confirmed profile URLs.
- `src/lib/seo.ts` constructs canonicals, Open Graph and Twitter metadata for `https://voiceharbor.ai`. Confirm the domain before launch. `public/og-image.png` is a 1200×630 graphic based on the original logo. `/robots.txt` links to `/sitemap.xml`. Check the hosting platform's indexing controls independently.

## Calculator and examples

The calculator uses whole-number inputs and fractional expected counts. Sliders cover common values; larger typed values expand the range. Caps: 100,000 calls, 100% for each proportion and USD 1,000,000 per customer. `src/lib/calculator.ts` is the single calculation source. Example: 400 calls × 15% missed = 60; × 50% qualified = 30; × 20% converted = 6; × $350 = $2,100/month; × 12 = $25,200/year. Monetary rounding is for display only. This represents potential gross revenue associated with missed calls, not incremental recoverable revenue, savings or ROI. No email gate or upload.

`public/videos/demo.mp4` is the one 35.8-second recorded dental example, shown on the homepage and dental page. Video mounts only after play. Native controls, edited English captions based on on-screen text (`dental.en.vtt`), a written summary, loading, error and retry states are available. Confirm media rights and review captions against audio. Do not represent the office in the clip as a client. Add only approved unique recordings to industry records and tailor the accompanying introduction. There is no active live microphone feature. Testimonials remain unmounted with an empty data set; portraits are archived outside `public`. Obtain permission and verify claims before adding reviews.

## Booking and inquiries

The contact page embeds `https://calendly.com/voiceharborai/30min` and always provides a direct link plus email. Its frame loads lazily. A frame load is **not** proof of booking, display or availability; cross-origin failures may be opaque. Confirm the event, time zone, owner and availability manually.

The inquiry requires name, company, email and industry; phone and message are optional. It includes a honeypot, native validation, disabled pending state, 20-second timeout, preserved values on error and positive acknowledgment only for a successful Web3Forms JSON response. Honeypots are not comprehensive abuse protection. Configure **only a publishable Web3Forms form key** as `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` in the build environment, then rebuild. Next inlines public variables into the browser. Never use a private provider secret here. Without this input, the button explicitly prepares a mailto draft; visitors must send it themselves. Long drafts and mail apps vary; direct email is also visible. No local submissions database exists.

## Attribution and privacy

`src/lib/events.ts` allowlists `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term` (1–80 basic campaign characters). Use campaign codes only, never names, addresses, patient details or sensitive values. A tagged page replaces the previous campaign in session storage; untagged internal navigation keeps it. If storage is blocked only current URL tags are available. Tags accompany form payloads, email drafts and Calendly links. Review consent requirements before outreach.

Listen for `voiceharbor:conversion` on `window`, with `detail.event` equal to `booking_clicked`, `demo_started`, `demo_completed`, `calculator_used`, `calendar_opened` (external link click), `quote_requested` (intent click) or `inquiry_sent` (Web3Forms acknowledgment). No event collector is attached; these are not verified meetings or sales. The site does not request microphone access. Loading Calendly can involve third-party storage/network requests. Obtain legal review before publishing or enabling tracking.
