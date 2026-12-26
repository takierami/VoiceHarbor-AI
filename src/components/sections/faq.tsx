import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
const questionsDefault = [
  [
    "What if the receptionist doesn’t know the answer?",
    "Set a fallback: ask for a callback number or try a staff transfer. Test unfamiliar questions so callers are not given guesses.",
  ],
  [
    "Can I keep my business phone number?",
    "Often forwarding is an option. Your carrier or phone administrator needs to confirm how calls can be redirected and what fees apply.",
  ],
  [
    "Can it answer only after hours or when we’re busy?",
    "Ask your phone provider about scheduled, busy or no-answer forwarding. Those options determine which calls can reach the receptionist.",
  ],
  [
    "Can I customize how it answers?",
    "Bring examples of your preferred greeting, AI disclosure, tone and phrases to avoid. Review the script during setup.",
  ],
  [
    "Can it transfer urgent calls?",
    "A transfer requires compatible phone routing and an available person. Define a backup if nobody answers. This is not emergency dispatch.",
  ],
  [
    "Can I set different escalation rules?",
    "Specify which topics, locations or times should trigger a handoff and who should be contacted in each case. Test those paths before launch.",
  ],
  [
    "Can it book or reschedule appointments?",
    "That depends on calendar access and your scheduling and verification rules. Without a confirmed connection, collect preferences for staff to review instead.",
  ],
  [
    "Does it work with my existing software?",
    "Compatibility depends on your tools, plan and permissions. Ask for a walkthrough of the exact workflow before committing.",
  ],
  [
    "What languages can callers use?",
    "Voice and language options depend on the selected provider. Request a sample in each required language before approving a setup.",
  ],
  [
    "How is customer information handled?",
    "The agreed workflow should identify what is collected, its destination, provider access and retention. Avoid sensitive information until those requirements have been reviewed.",
  ],
  [
    "Can we monitor and review calls?",
    "Ask which call logs or summaries the proposed setup supports. Recording or transcription requires separate privacy and consent review.",
  ],
  [
    "What happens during a service interruption?",
    "Discuss carrier-level fallback to a staffed number or voicemail. Availability depends on the carrier and the failure, so test a backup route.",
  ],
  [
    "How is pricing determined?",
    "Request a quote based on call volume, locations, routing, integrations and support. Confirm setup and recurring costs separately.",
  ],
  [
    "What does onboarding involve?",
    "Share your business rules, review the proposed script and connections, then test example calls and approve the activation plan. Timing depends on complexity.",
  ],
];
export function FAQ({
  title = "Frequently asked questions",
  questions = questionsDefault,
}: {
  title?: string;
  questions?: string[][];
}) {
  return (
    <section
      id="faq"
      className="wrap block-space grid items-start gap-8 lg:grid-cols-[1fr_1.65fr]"
    >
      <h2 className="title">{title}</h2>
      <Accordion>
        {questions.map(([q, a]) => (
          <AccordionItem key={q} value={q}>
            <AccordionTrigger className="gap-3 py-5 text-base font-semibold">
              {q}
            </AccordionTrigger>
            <AccordionContent className="pb-5 text-base leading-relaxed text-slate-600">
              {a}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </section>
  );
}
