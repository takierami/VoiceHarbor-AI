import { Suspense } from "react";
import { constructMetadata } from "@/lib/seo";
import { ContactForm } from "@/components/contact/contact-form";
import { CalendlyEmbed } from "@/components/contact/calendly-embed";
export const metadata = constructMetadata({
  title: "Contact and free personalized demo",
  path: "/contact",
  description:
    "Schedule a personalized VoiceHarbor AI demo or ask about a custom quote for your business phone workflow.",
});
export default function Contact() {
  return (
    <div className="wrap block-space">
      <h1 className="title">Let’s talk about your calls.</h1>
      <p className="lead">
        Bring an example of a call you’d like handled differently. Book a
        walkthrough or send a question. You don’t need to do both.
      </p>
      <div className="mt-12 grid items-start gap-12 lg:grid-cols-2">
        <CalendlyEmbed />
        <Suspense fallback={<div id="inquiry">Loading inquiry form…</div>}>
          <ContactForm />
        </Suspense>
      </div>
    </div>
  );
}
