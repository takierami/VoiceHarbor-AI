import { FadeIn } from "@/components/motion/fade-in";
import { InlineDemoCTA } from "@/components/ui/cta-buttons";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "How human-like is the AI?",
    answer:
      "VoiceHarbor uses advanced voice AI with natural speech patterns, appropriate pauses, and contextual understanding. Most callers don't realize they're speaking with AI — they simply get fast, helpful service.",
  },
  {
    question: "Can the AI transfer urgent calls?",
    answer:
      "Yes. You define escalation rules for emergencies, VIP clients, or specific keywords. The AI can warm-transfer calls to your team with full context so no information is lost.",
  },
  {
    question: "Can it book appointments?",
    answer:
      "Absolutely. VoiceHarbor integrates with Google Calendar, Calendly, and most practice management systems to book appointments in real time during the call.",
  },
  {
    question: "Is setup difficult?",
    answer:
      "Not at all. Our team handles configuration, call flow design, and integration setup. Most businesses are live within days, not weeks.",
  },
  {
    question: "Does it integrate with my CRM?",
    answer:
      "VoiceHarbor connects with HubSpot, Salesforce, GoHighLevel, and more via native integrations and Zapier. Every call log, lead, and note syncs automatically.",
  },
  {
    question: "Is multilingual support available?",
    answer:
      "Yes. VoiceHarbor supports multiple languages so you can serve diverse customer bases without hiring additional staff.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="scroll-mt-24 py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Everything you need to know about your 24/7 front desk.
          </p>
        </FadeIn>

        <FadeIn className="mx-auto mt-12 max-w-3xl">
          <Accordion className="w-full">
            {faqs.map((faq, index) => (
              <AccordionItem key={faq.question} value={`item-${index}`}>
                <AccordionTrigger className="text-left text-base font-medium text-navy">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </FadeIn>

        <FadeIn className="mt-10 text-center">
          <InlineDemoCTA />
        </FadeIn>
      </div>
    </section>
  );
}
