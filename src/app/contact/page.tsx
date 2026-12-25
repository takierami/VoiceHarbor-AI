import type { Metadata } from "next";
import { constructMetadata } from "@/lib/seo";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { ContactForm } from "@/components/contact/contact-form";
import { CalendlyEmbed } from "@/components/contact/calendly-embed";
import { FadeIn } from "@/components/motion/fade-in";
import { brand } from "@/lib/brand";

export const metadata: Metadata = constructMetadata({
  title: "Contact",
  description: `Get in touch with ${brand.name}. Book a free demo or send us a message about your 24/7 front desk.`,
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="gradient-hero py-16 lg:py-24">
          <div className="container mx-auto px-4 text-center lg:px-8">
            <FadeIn>
              <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Let&apos;s Talk
              </h1>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-blue-100/80">
                Book a free demo or send us a message. We&apos;ll show you how
                VoiceHarbor can transform your call handling.
              </p>
            </FadeIn>
          </div>
        </section>

        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4 lg:px-8">
            <div className="grid gap-10 lg:grid-cols-2 lg:gap-16">
              <FadeIn>
                <ContactForm />
              </FadeIn>
              <FadeIn delay={0.1}>
                <CalendlyEmbed calendlyUrl={brand.calendlyUrl} />
              </FadeIn>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
