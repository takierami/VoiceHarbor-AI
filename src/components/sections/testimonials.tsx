import { FadeIn } from "@/components/motion/fade-in";
import { TestimonialMarquee } from "@/components/sections/testimonial-marquee";

export function Testimonials() {
  return (
    <section className="overflow-hidden bg-muted/40 py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-navy sm:text-4xl">
            Trusted by Growing Businesses
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Hear from teams who stopped missing calls and started capturing more
            revenue.
          </p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <TestimonialMarquee />
        </FadeIn>
      </div>
    </section>
  );
}
