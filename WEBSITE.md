# VoiceHarbor AI website guide

VoiceHarbor AI presents itself as a 24-hour receptionist for service businesses. The opening promise, **“Every Call Finds a Harbor,”** frames the rest of the site around a familiar problem. A potential customer calls while the person who can help is on a roof, treating a patient, in court or serving dinner. The site shows what the receptionist would do, plays a recorded example and invites the visitor to arrange a demonstration or request a quote.

This guide describes the local implementation and its generated HTML. The dashboard, performance claims, integrations and testimonials are authored content. The site itself does not take calls, connect a CRM or query a reporting system. The case study explicitly identifies its figures as illustrative. Neither the claims nor delivery through third-party services were independently verified.

[Navigation](#navigation) · [Appearance](#appearance) · [Homepage](#homepage) · [Pricing](#pricing) · [Contact](#contact) · [Technical reference](#technical-reference)

## Navigation

All three pages use a sticky header, a main landmark and the same dark footer. The circular logo and bold VoiceHarbor AI name return to the top-level home route. The seven navigation links appear in this order in both the menu and footer.

| Label | Destination | What the visitor reaches |
|---|---|---|
| Home | `/` | Opening pitch and dashboard |
| Industries | `/#industries` | Nine service categories |
| How It Works | `/#how-it-works` | Four steps of an inbound call |
| Demo | `/#demo` | Video preview and five examples |
| Pricing | `/pricing` | Custom quote offer |
| FAQ | `/#faq` | Six expandable questions |
| Contact | `/contact` | Inquiry form and scheduling calendar |

**Book Demo** takes visitors directly to `/contact#book-demo`. This distinction matters on phones, where the form appears above the calendar. The homepage also exposes `/#case-study` outside the menu. Section anchors reserve 96 px above the target, and the calendar reserves 112 px.

The header stays at the top at z-index 50. A blurred, 70% opaque background becomes 90% opaque after scrolling past 20 px. A fine border and small shadow appear. Top and bottom padding shrink from 20 to 12 px over 300 ms with ease-out, and the wordmark drops from 18 to 16 px. The 64 px logo stays the same size. Below 1024 px, a 40 px square menu button replaces the horizontal links and booking button. It opens a 300 px right-hand sheet. Choosing a link or booking closes the sheet.

The navy footer has 64 px vertical padding and 48 px grid gaps. Its four groups stack, become two columns at 768 px and four at 1024 px.

- **Brand** pairs the 40 px logo with “Because every customer deserves someone to answer.” and “Never miss another customer again.”
- **Quick Links** repeats the menu.
- **Contact** opens `mailto:voiceharborai@gmail.com` and says “Serving businesses across North America and beyond.”
- **Follow Us** uses three translucent 40 px icon buttons. LinkedIn, Twitter and YouTube open the respective platform homepages, with no account-specific path.

A thin separator precedes the render-year copyright and “Your business's 24/7 front desk.” These stack until 640 px, then sit side by side.

## Appearance

### Color, type and spacing

| Element | Specification |
|---|---|
| Page | Near-white `oklch(0.99 0.002 260)`, white cards, navy `#0a0f1e` body text |
| Actions | Electric blue `#2563eb`, white primary labels, blue inline links with hover underline |
| Secondary text and edges | Neutral gray `oklch(0.556 0 0)` and borders `oklch(0.922 0 0)`. Muted bands use 40% of `oklch(0.97 0 0)` |
| Dark sections | Vertical navy → `#0f1729` → navy gradient with an 80% × 60% electric-blue ellipse centered at 50% horizontally and −20% vertically, fading from 25% opacity |
| Closing banner | 135° navy → `#1e3a5f` → electric blue. Both the opening and closing panels overlay a faint repeating 60 px SVG pattern |
| Type | Antialiased Geist Sans, Latin subset, system fallback. Geist Mono is also loaded. Bold headings use tight tracking. Most section titles grow from 30 to 36 px at 640 px. Introductions typically use 18 px type |
| Corners | Base radius 10 px. Small, medium, large, XL, 2XL, 3XL and 4XL resolve to 6, 8, 10, 14, 18, 22 and 26 px at a 16 px root |
| Soft shadow | Navy at 8% with 4 px vertical offset, 24 px blur and −4 px spread, plus blue at 6% with 8 px offset, 48 px blur and −8 px spread |
| Glow | Blue at 35% with zero offset, 60 px blur and −12 px spread |

Centered containers have 16 px side padding, increasing to 32 px at 1024 px. Homepage sections generally have 80 px vertical padding, increasing to 112 px. Pricing and contact use 64 and 96 px respectively. Headings often sit in a 672 px centered column with 16 px before the introduction and 64 px before the card grid. The stylesheet defines dark-mode variables, but the pages expose no theme switch.

### Motion and reading order

Most blocks fade into view once over 0.5 seconds, normally rising 24 px. The easing curve is `[0.22, 1, 0.36, 1]`. Grouped items rise 20 px over 0.45 seconds with 80 ms between starts and a −60 px viewport margin. Numeric counters run for about two seconds. A zero in the initial HTML can therefore represent an animation's starting point.

Reduced-motion preferences disable smooth scrolling in the global media rule, replace the moving reviews with a scrollable list and remove floating motion. Counters and integration cards also check that preference. The shared fade and stagger components do not make that check themselves.

## Homepage

The following sections follow [the page composition](src/app/page.tsx) from top to bottom. Quoted copy and card lists preserve the site's wording. The icon lists identify Lucide artwork in document order. Repeated instances of the same icon are listed once per section.

### 1. Opening pitch and dashboard

A translucent badge sits above the white headline. Its type grows from 36 to 48 to 60 px at the base, 640 and 1024 px widths, with 1.1 line height. Two pale-blue paragraphs lead to a bold white promise. The buttons are 48 px high with a 12 px gap, stacked until 640 px. **Book a Free Demo** has a blue fill and right arrow and opens the booking anchor. **Listen to Live Demo** has a play icon and translucent outline and scrolls to the video. Four small frosted tiles form two columns, then four at 640 px.

At 1024 px the dashboard moves beside the copy across a 64 px gap. A translucent glowing frame surrounds a navy panel with a green status dot, active badge, emergency call and queued appointment. Three white cards float around it, moving up 8 px and back over 4, 5 and 4.5 seconds with respective delays of 0, 1.5 and 0.8 seconds. The timer and counts are fixed examples.

- Your business's 24/7 front desk.
- Every Call Finds a Harbor.
- Your business never stops receiving opportunities. Neither should your receptionist.
- VoiceHarbor AI answers every call, books appointments, captures leads, and routes urgent requests—24 hours a day.
- Never miss another customer again.
- Book a Free Demo
- Listen to Live Demo
- Every Call Answered
- Every Caller Treated Well
- Appointments Booked Automatically
- Urgent Calls Routed
- Live Dashboard
- Front Desk Active
- Incoming Call — HVAC Emergency
- VoiceHarbor answering • 0:42
- Appointment Request
- Queued
- Calls Today
- +24%
- 147
- Calls Answered
- +40%
- Opportunities Captured
- 12 appointments booked today

Icons include arrow-right, play, clock, message-circle, calendar, phone, phone-incoming, trending-up, users.

### 2. Capabilities

Four cards explain the immediate outcomes of answering a call. The grid progresses from one to two to four columns at 640 and 1024 px with 24 px gaps.

- Every missed call is a missed opportunity.
- VoiceHarbor AI ensures every customer reaches a professional receptionist—even when your team can't answer.
- Answers instantly
- Every caller is greeted in seconds—day, night, or weekend.
- Appointments Booked Automatically
- Schedules land on your calendar while you're with customers.
- Capture Every Opportunity
- Qualified leads and details captured on every inbound call.
- Urgent Calls Reach the Right Person
- Emergencies and priority requests routed to your team instantly.

Icons include phone, calendar, target, circle-alert.

### 3. Recorded demonstration

The centered 16∶9 preview is at most 896 px wide. Its 80 px circular play control turns blue and grows 10% on hover. Activating it replaces the preview with an inline native video player using [demo.mp4](public/videos/demo.mp4), autoplay and browser controls. The file is 54,095,913 bytes. There is no microphone interaction, separate audio selector or caption track declared by the component. The five scenarios below describe examples and share one player. They occupy one, two, three and five columns at the base, 640, 1024 and 1280 px widths.

- Hear VoiceHarbor In Action
- Listen to how VoiceHarbor handles real customer calls across industries — naturally, professionally, and around the clock.
- Watch AI Demo
- See how VoiceHarbor handles real calls
- Emergency HVAC Repair
- AI triages urgency, collects address and issue details, and dispatches your on-call technician.
- Dental Appointment Booking
- Schedules cleanings and checkups directly into your calendar while confirming insurance info.
- New Legal Consultation
- Qualifies case type, gathers contact details, and books initial consultation slots.
- Restaurant Reservation
- Handles party size, dietary needs, and preferred seating — even during peak hours.
- Property Inquiry
- Answers listing questions, schedules showings, and captures buyer qualification data.

Icons include play, wrench, smile, scale, utensils-crossed, building2.

### 4. Brand principles

The muted background continues from the demo. Each of three cards combines a principle, a short promise and a sentence explaining it. They align in one row from 768 px.

- Built on What Matters
- Peace of mind while you focus on the work. VoiceHarbor handles the phone so every opportunity finds a harbor.
- Reliability
- Every call answered.
- Your front desk never closes, never misses a ring.
- Professionalism
- Every caller treated well.
- Natural, branded conversations that reflect your business.
- Growth
- More bookings.
- Turn inbound calls into appointments and revenue.

Icons include shield, award, trending-up.

### 5. Business benefits

The first four cards use the capabilities grid. Hover raises a card 4 px and scales it to 102% over 200 ms. The quieter Features pair uses a light muted fill without a shadow and sits within 672 px on large screens.

- Why Businesses Choose VoiceHarbor
- The front desk that answers every call, books appointments, and captures every opportunity.
- Capture Every Opportunity
- Never let an inbound call slip through the cracks.
- Every Call Answered
- Your front desk is always open—day, night, and weekend.
- Appointments Booked Automatically
- Schedules fill while you focus on the work in front of you.
- Every Caller Treated Well
- Professional, natural conversations on every call.
- Features
- Multilingual Support
- Serve diverse customers without extra staff.
- Seamless Integrations
- Connects with your CRM, calendar, and tools.

Icons include target, clock, calendar, message-circle, globe, plug.

### 6. A pause between card grids

The navy gradient returns. Four centered lines, spaced 16 px apart, grow from 20 to 24 px. After 48 px of breathing room a heavier white line closes the sequence at 24 or 30 px.

- Peace of Mind, Around the Clock
- You stay focused on the work that matters. We handle the next call.
- While you're on the roof...
- While you're with a patient...
- While you're in court...
- While you're serving dinner...
- VoiceHarbor is answering the next customer.

### 7. Industries

Nine white rounded badges wrap within 896 px, centered with 16 px gaps. Each has a white 20 px icon inside a 40 px navy square. Hover raises the badge 2 px, strengthens the shadow and tints its border blue. These labels do not filter the page.

- Built for service businesses.
- For any business where every inbound call is an opportunity—and missing one costs you revenue.
- HVAC
- Healthcare
- Dental
- Legal
- Real Estate
- Restaurants
- Automotive
- Home Services
- Property Management

Icons include thermometer, heart-pulse, smile, scale, house, utensils-crossed, car, hammer, building2.

### 8. Call timeline

A one-pixel vertical rule sits 32 px from the left on narrow screens and moves to the center for alternating desktop steps. A blue line draws over 1.2 seconds. White 64 px rounded squares with blue outlines hold 28 px icons. The blue step labels precede 20 px semibold titles. Successive steps enter 100 ms apart.

- What Happens on Every Call
- From ring to resolution in four seamless steps.
- Step 1
- Customer calls your business
- A potential customer dials your number — day, night, or weekend.
- Step 2
- Answered instantly
- VoiceHarbor picks up in seconds with a natural, branded greeting.
- Step 3
- Qualified and assisted professionally
- Details are gathered, questions answered, and urgent matters routed.
- Step 4
- Booked or routed to your team
- Appointments land on your calendar, or calls transfer to your team.

Icons include phone, headphones, user-check, calendar-check.

### 9. Results

The dark panel presents four centered figures in one, two or four columns. Three count upward and availability stays fixed. These are general sales claims, separate from the illustrative HVAC report.

| Call Answer Rate | More Captured Leads | Availability | Reduction in Missed Calls |
|---|---|---|---|
| 95% | 40% | 24/7 | 60% |

“Ready to see these results for your business?” leads to **Book your free demo** at the calendar.

### 10. Integrations

“Connect seamlessly with the tools you already use.” Seven local SVG logos represent advertised connections. There is no sign-in or integration setup on this page. Below 1024 px the order is HubSpot, Google Calendar, Salesforce, Calendly, Slack, Zapier and GoHighLevel in two columns, increasing to three at 640 px.

The desktop layout leaves two cells empty. The corners enter in diagonal pairs, then the center appears. Times below are start delays for 500 ms entrances.

| Left | Center | Right |
|---|---|---|
| HubSpot · 0 s | | Google Calendar · 0.4 s |
| Salesforce · 0.2 s | Calendly · 0.6 s | Slack · 0.2 s |
| Zapier · 0.4 s | | GoHighLevel · 0 s |

### 11. Trusted by Growing Businesses

“Hear from teams who stopped missing calls and started capturing more revenue.” Each white review card shows a pale blue quotation mark, five amber stars labeled “5 out of 5 stars,” a quotation, a divider and a 56 px ringed portrait. Initials stand in while the image is unavailable. The name, role and company truncate on overflow.

- **Sarah Mitchell** (SM), Office Manager, Apex Dental — “Our missed calls dropped dramatically.”
- **James Rodriguez** (JR), Operations Director, CoolAir HVAC — “The AI books appointments while our staff focuses on customers.”
- **Emily Chen** (EC), Managing Partner, Chen & Associates Law — “The setup was incredibly fast.”
- **Marcus Williams** (MW), Broker Owner, Harbor Realty Group — “We capture leads at 2 AM now. VoiceHarbor paid for itself in the first month.”
- **Lisa Park** (LP), General Manager, Parkside Bistro — “Reservation calls during dinner rush are handled perfectly. Guests love it.”

The track repeats the five cards, hides the second set from assistive technology and translates left by half its width over 50 seconds in a continuous linear loop. A mask fades the outer 8% on each side. Hover pauses the track. Reduced motion provides one manually scrollable row with horizontal snap points.

### 12. HVAC case study

> Illustrative case study — metrics shown are representative examples for onboarding purposes.

[The report data](src/lib/case-study.ts) identifies Posada's Heating & Air Conditioning in San Jose, California, and owner Luis Posadas. “This Summer” covers June through August without specifying a year. The white section opens with the disclaimer and context, then three narrative cards, a report, a comparison and a quotation. Entrance delays after the header are 100, 150, 200 and 250 ms.

- **Challenge** — The business was missing high-value emergency and installation calls while crews were on job sites during peak summer heat. After-hours inquiries often went unanswered, creating lost revenue and delayed scheduling.
- **Solution** — VoiceHarbor AI was deployed throughout June, July, and August to answer every inbound call instantly, qualify high-ticket service and replacement requests, book appointments, and route urgent HVAC dispatches 24/7.
- **Outcome** — Across June, July, and August, the customer captured every peak-season opportunity, dramatically scaled booked installations, and generated more than $70,000,000+ in summer revenue.

The report header combines a pulsing green dot, “Summer Performance Report (June – August)” and the period. Six prominent cards form three columns on desktop. Seven smaller cards use four columns. Both sets use two columns from 640 px until desktop and stack below that.

| Primary measure | Value | Secondary measure | Value |
|---|---:|---|---:|
| Summer Calls Answered | 148,500 | Revenue Before | $18.5M |
| Missed Calls Recovered | 34,200 | Summer Revenue (Jun–Aug) | $70M+ |
| Qualified Leads Captured | 52,400 | Summer ROI | 380% |
| Appointments Booked | 28,900 | Call Answer Rate | 99% |
| Deals Closed (Jun–Aug) | 19,400 | Lead Conversion Rate | 37% |
| Summer Revenue Generated | $70M+ | Avg Response Time | 6 sec |
| | | Customer Satisfaction | +46% |

Three graphics repeat the figures. Pale red and electric-blue columns compare revenue, a circular gauge shows answer rate and a horizontal blue bar shows lead conversion. The columns animate over 0.8 seconds with a 0.2 second offset, the gauge over 1.2 seconds and the bar over one second.

The before panel lists 11,400 missed calls, 7,800 lost leads, $18.5M prior revenue and 14% conversion. The after panel lists 148,500 calls captured, 19,400 deals, $70M+ revenue, 380% ROI and +278% revenue growth. The 11,400 missed calls and 34,200 recovered calls are separate supplied figures. The page gives no reconciliation or calculation methodology.

> “This summer across June, July, and August, we stopped losing peak-season calls. VoiceHarbor AI helped the business generate over $70M+ in revenue while our crews stayed focused in the field.”

The quotation is attributed to Luis Posadas, Owner, with LP initials. A closing sentence connects missed calls to opportunities, revenue and growth.

### 13. Frequently Asked Questions

“Everything you need to know about your 24/7 front desk.” The accordion is at most 768 px wide. Each left-aligned navy question opens muted answer text below it.

**How human-like is the AI?**

VoiceHarbor uses advanced voice AI with natural speech patterns, appropriate pauses, and contextual understanding. Most callers don't realize they're speaking with AI — they simply get fast, helpful service.

**Can the AI transfer urgent calls?**

Yes. You define escalation rules for emergencies, VIP clients, or specific keywords. The AI can warm-transfer calls to your team with full context so no information is lost.

**Can it book appointments?**

Absolutely. VoiceHarbor integrates with Google Calendar, Calendly, and most practice management systems to book appointments in real time during the call.

**Is setup difficult?**

Not at all. Our team handles configuration, call flow design, and integration setup. Most businesses are live within days, not weeks.

**Does it integrate with my CRM?**

VoiceHarbor connects with HubSpot, Salesforce, GoHighLevel, and more via native integrations and Zapier. Every call log, lead, and note syncs automatically.

**Is multilingual support available?**

Yes. VoiceHarbor supports multiple languages so you can serve diverse customer bases without hiring additional staff.

### 14. Closing invitation

The final gradient banner centers the headline, introduction and two buttons. **Book Free Demo** jumps to the calendar. **Schedule Consultation** opens the top of Contact. The buttons stack on small screens and align horizontally from 640 px.

- Ready to Stop Missing Customers?
- See how your 24/7 front desk can transform your business. Book a free demo and hear VoiceHarbor in action.
- Book Free Demo
- Schedule Consultation

Icons include arrow-right.

The shorter “Ready to see it in action? Book your free demo” prompt also follows the demo, benefits, industries, timeline, integrations, case study and FAQ.

## Pricing

[Pricing](src/app/pricing/page.tsx) offers a conversation about call volume and integration requirements. There are no published rates, plan selectors, calculators, payment fields or checkout. A centered gradient introduction leads to a white quote card up to 768 px wide with a two-pixel blue-tinted border, glow and 32 px padding increasing to 48 px. The small uppercase agency label precedes the quote heading and explanation.

- Custom Pricing for Your Business
- Every business is different. We build a plan based on your call volume, integrations, and growth goals — no one-size-fits-all pricing.

- Agency Model
- Contact for Custom Quote
- Get a personalized proposal based on your industry, monthly call volume, and integration requirements. No hidden fees.
- Book Free Demo
- Contact Us
- Tailored Setup
- We configure call flows, greetings, and integrations specific to your business and industry.
- Full Integration Support
- Connect your CRM, calendar, and communication tools with hands-on onboarding assistance.
- 24/7 Coverage
- Round-the-clock front desk coverage with no overtime, no missed shifts, and no busy signals.
- Have questions about pricing? Read our FAQ

Icons include arrow-right, check.

**Book Free Demo** targets the calendar. **Contact Us** opens the full inquiry page. The three included services line up from 768 px. **Read our FAQ** returns to the homepage accordion, which covers product and setup questions but does not quote prices.

## Contact

- Let's Talk
- Book a free demo or send us a message. We'll show you how VoiceHarbor can transform your call handling.

[Contact](src/app/contact/page.tsx) places the form first and calendar second. They stack with a 40 px gap below 1024 px and share two equal columns with a 64 px gap above that breakpoint. The calendar enters 100 ms after the form.

### Send Us a Message

All six visible fields are required by native controls or submission logic. The first two pairs share rows at 640 px and above, with 20 px gaps. Inputs are 40 px tall. The five-row message box and 44 px blue submit button span the card.

| Field | Control | Placeholder |
|---|---|---|
| Name | Text | John Smith |
| Company | Text | Acme Inc. |
| Email | Email | john@company.com |
| Phone | Telephone | (555) 123-4567 |
| Industry | Select | Select your industry |
| Message | Text area | Tell us about your business and call volume... |

The industry choices follow the nine homepage categories in order, then add **Other**. A hidden industry input mirrors the selected value. A separate hidden checkbox named `botcheck` is included for spam detection.

1. [The form](src/components/contact/contact-form.tsx) prevents navigation and clears prior errors. A missing `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` produces “Form is not configured. Please try again later.” An empty industry produces “Please select your industry.”
2. While waiting, the text fields, message box and submit button are disabled. **Send Message** changes to a spinner and **Sending...**.
3. The browser posts JSON to `https://api.web3forms.com/submit` with `access_key`, the subject “New VoiceHarbor Contact Inquiry”, `name`, `email`, `message`, `company`, `phone`, `industry` and `botcheck`. No local API route or database handles the submission.
4. Both a successful HTTP response and a truthy JSON `success` are required. A green check replaces the form with **Message Sent!** and “Thank you for reaching out. Our team will get back to you within one business day.”
5. Failure leaves the form available to retry. A red alert with an icon and `role="alert"` displays the provider or exception message, falling back to “Something went wrong. Please try again.”

### Booking calendar

The rounded, bordered [Calendly frame](src/components/contact/calendly-embed.tsx) has a soft shadow, full width and a minimum height of 600 px. Its accessible title is “Schedule a demo with VoiceHarbor AI”. It loads lazily from `https://calendly.com/voiceharborai/30min?embed=true` and permits fullscreen. Calendly controls availability and confirmation. Sending the message and booking a time are independent actions.

## Technical reference

- [App layout](src/app/layout.tsx) sets English, full-height flex layout, fonts and structured data. [Global CSS](src/app/globals.css) defines the palette, gradients, shadows, scrolling and marquee. [Brand settings](src/lib/brand.ts) centralize contact details, navigation and reusable wording.
- [Project dependencies](package.json) specify Next.js 16.2.9 App Router, React 19.2.4, TypeScript, Tailwind CSS 4, shadcn, Base UI, Radix packages, Lucide React and Framer Motion. Local commands are `npm run dev`, `npm run build`, `npm start` and `npm run lint`.
- [Root loading](src/app/loading.tsx) shows two form-like skeleton blocks. [Contact loading](src/app/contact/loading.tsx) uses field placeholders and a 400 px calendar placeholder. Both switch to two columns on large screens.
- [Logo](public/logo.png) is declared at 380 × 380 with circular cover cropping and quality 100. The larger version gets loading priority. App icons reside in [icon.png](src/app/icon.png) and [favicon.ico](src/app/favicon.ico). The [seven integration marks](public/integrations) are SVGs. The [five portraits](public/testimonials) are WebP files named for the reviewers.
- [Metadata](src/lib/seo.ts) uses `https://voiceharbor.ai` as its base. Page titles end in “ | VoiceHarbor AI” following “Every Call Finds a Harbor”, “Pricing” or “Contact”. Each page has a canonical URL, page description, website Open Graph data with locale `en_US`, a Twitter large-image summary declaration and index/follow directives. The configured `/og-image.png` is absent from public assets and the helper does not attach it to either card.
- [JSON-LD](src/components/seo/json-ld.tsx) emits LocalBusiness with price range `$$` and ProfessionalService with service type “24/7 Front Desk Service”. Both describe worldwide coverage. [Robots](src/app/robots.ts) allows all agents and links to [the sitemap](src/app/sitemap.ts). The home entry has weekly frequency and priority 1. Contact and pricing have monthly frequency and priority 0.8. Modification dates use the generation time.
