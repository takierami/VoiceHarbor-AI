import { testimonials } from "@/lib/testimonials";
import { TestimonialMarquee } from "./testimonial-marquee";
export function Testimonials() {
  if (!testimonials.length) return null;
  return (
    <section className="block-space">
      <h2 className="title text-center">Customer reviews</h2>
      <TestimonialMarquee />
    </section>
  );
}
