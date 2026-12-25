import { FadeIn } from "@/components/motion/fade-in";
import { InlineDemoCTA } from "@/components/ui/cta-buttons";
import { IntegrationGrid } from "@/components/sections/integration-grid";

export function Integrations() {
  return (
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            Integrations
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Connect seamlessly with the tools you already use.
          </p>
        </FadeIn>

        <IntegrationGrid />

        <FadeIn className="mt-12 text-center">
          <InlineDemoCTA />
        </FadeIn>
      </div>
    </section>
  );
}
