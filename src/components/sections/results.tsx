import Link from "next/link";
import { AnimatedCounter } from "@/components/motion/animated-counter";
import { FadeIn } from "@/components/motion/fade-in";

const stats = [
  { value: 95, suffix: "%", label: "Call Answer Rate" },
  { value: 40, suffix: "%", label: "More Captured Leads" },
  { value: 0, suffix: "", label: "Availability", isText: true, displayText: "24/7" },
  { value: 60, suffix: "%", label: "Reduction in Missed Calls" },
];

export function Results() {
  return (
    <section className="gradient-hero py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Real Business Impact
          </h2>
          <p className="mt-4 text-lg text-blue-100/80">
            Measurable results that transform how businesses handle inbound calls.
          </p>
        </FadeIn>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <FadeIn key={stat.label}>
              <AnimatedCounter
                value={stat.value}
                suffix={stat.suffix}
                label={stat.label}
                isText={stat.isText}
                displayText={stat.displayText}
              />
            </FadeIn>
          ))}
        </div>

        <FadeIn className="mt-12 text-center">
          <p className="text-sm text-blue-100/70">
            Ready to see these results for your business?{" "}
            <Link
              href="/contact#book-demo"
              className="font-medium text-white underline-offset-4 hover:underline"
            >
              Book your free demo
            </Link>
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
