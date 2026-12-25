import { FadeIn } from "@/components/motion/fade-in";
import {
  StaggerChildren,
  StaggerItem,
} from "@/components/motion/stagger-children";
import { peaceOfMindCloser, peaceOfMindScenarios } from "@/lib/brand";

export function PeaceOfMind() {
  return (
    <section className="gradient-hero py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Peace of Mind, Around the Clock
          </h2>
          <p className="mt-4 text-lg text-blue-100/80">
            You stay focused on the work that matters. We handle the next call.
          </p>
        </FadeIn>

        <StaggerChildren className="mx-auto mt-16 max-w-2xl space-y-4">
          {peaceOfMindScenarios.map((scenario) => (
            <StaggerItem key={scenario}>
              <p className="text-center text-xl font-medium text-blue-100/90 sm:text-2xl">
                {scenario}
              </p>
            </StaggerItem>
          ))}
        </StaggerChildren>

        <FadeIn className="mt-12 text-center">
          <p className="text-2xl font-bold text-white sm:text-3xl">
            {peaceOfMindCloser}
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
