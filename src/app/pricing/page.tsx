import type { Metadata } from "next";
import Link from "next/link";
import { Check, ArrowRight } from "lucide-react";
import { constructMetadata } from "@/lib/seo";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { FadeIn } from "@/components/motion/fade-in";
import { PrimaryCTA, SecondaryCTA } from "@/components/ui/cta-buttons";
import { Card, CardContent } from "@/components/ui/card";
import { brand } from "@/lib/brand";

export const metadata: Metadata = constructMetadata({
  title: "Pricing",
  description: `Custom front desk pricing from ${brand.name}. Tailored plans based on your call volume and business needs.`,
  path: "/pricing",
});

const valueProps = [
  {
    title: "Tailored Setup",
    description:
      "We configure call flows, greetings, and integrations specific to your business and industry.",
  },
  {
    title: "Full Integration Support",
    description:
      "Connect your CRM, calendar, and communication tools with hands-on onboarding assistance.",
  },
  {
    title: "24/7 Coverage",
    description:
      "Round-the-clock front desk coverage with no overtime, no missed shifts, and no busy signals.",
  },
];

export default function PricingPage() {
  return (
    <>
      <Navbar />
      <main>
        <section className="gradient-hero py-16 lg:py-24">
          <div className="container mx-auto px-4 text-center lg:px-8">
            <FadeIn>
              <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                Custom Pricing for Your Business
              </h1>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-blue-100/80">
                Every business is different. We build a plan based on your call
                volume, integrations, and growth goals — no one-size-fits-all
                pricing.
              </p>
            </FadeIn>
          </div>
        </section>

        <section className="py-16 lg:py-24">
          <div className="container mx-auto px-4 lg:px-8">
            <FadeIn className="mx-auto max-w-3xl">
              <Card className="border-2 border-electric/20 shadow-glow">
                <CardContent className="p-8 text-center sm:p-12">
                  <p className="text-sm font-semibold uppercase tracking-wider text-electric">
                    Agency Model
                  </p>
                  <h2 className="mt-4 text-3xl font-bold text-navy sm:text-4xl">
                    Contact for Custom Quote
                  </h2>
                  <p className="mx-auto mt-4 max-w-lg text-muted-foreground">
                    Get a personalized proposal based on your industry, monthly
                    call volume, and integration requirements. No hidden fees.
                  </p>
                  <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
                    <PrimaryCTA>Book Free Demo</PrimaryCTA>
                    <SecondaryCTA
                      href="/contact"
                      className="border-navy/20 text-navy hover:bg-navy/5 hover:text-navy"
                    >
                      Contact Us
                    </SecondaryCTA>
                  </div>
                </CardContent>
              </Card>
            </FadeIn>

            <div className="mt-16 grid gap-6 md:grid-cols-3">
              {valueProps.map((prop, index) => (
                <FadeIn key={prop.title} delay={index * 0.1}>
                  <Card className="h-full border-border/60 shadow-soft">
                    <CardContent className="p-6">
                      <div className="mb-4 flex size-10 items-center justify-center rounded-lg bg-electric/10">
                        <Check className="size-5 text-electric" />
                      </div>
                      <h3 className="font-semibold text-navy">{prop.title}</h3>
                      <p className="mt-2 text-sm text-muted-foreground">
                        {prop.description}
                      </p>
                    </CardContent>
                  </Card>
                </FadeIn>
              ))}
            </div>

            <FadeIn className="mt-16 text-center">
              <p className="text-muted-foreground">
                Have questions about pricing?{" "}
                <Link
                  href="/#faq"
                  className="inline-flex items-center font-medium text-electric underline-offset-4 hover:underline"
                >
                  Read our FAQ
                  <ArrowRight className="ml-1 size-4" />
                </Link>
              </p>
            </FadeIn>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
