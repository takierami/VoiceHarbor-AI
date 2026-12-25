import { FadeIn } from "@/components/motion/fade-in";
import { InlineDemoCTA } from "@/components/ui/cta-buttons";
import { CaseStudyHeader } from "@/components/sections/case-study/case-study-header";
import { CaseStudyNarrative } from "@/components/sections/case-study/case-study-narrative";
import { CaseStudyDashboard } from "@/components/sections/case-study/case-study-dashboard";
import { CaseStudyBeforeAfter } from "@/components/sections/case-study/case-study-before-after";
import { CaseStudyQuote } from "@/components/sections/case-study/case-study-quote";

export function CaseStudy() {
  return (
    <section id="case-study" className="scroll-mt-24 bg-white py-20 lg:py-28">
      <div className="container mx-auto px-4 lg:px-8">
        <FadeIn>
          <CaseStudyHeader />
        </FadeIn>

        <FadeIn delay={0.1}>
          <CaseStudyNarrative />
        </FadeIn>

        <FadeIn delay={0.15}>
          <CaseStudyDashboard />
        </FadeIn>

        <FadeIn delay={0.2}>
          <CaseStudyBeforeAfter />
        </FadeIn>

        <FadeIn delay={0.25}>
          <CaseStudyQuote />
        </FadeIn>

        <FadeIn className="mt-12 text-center">
          <p className="mb-4 text-muted-foreground">
            VoiceHarbor AI turns missed phone calls into captured opportunities,
            increased revenue, and measurable business growth.
          </p>
          <InlineDemoCTA />
        </FadeIn>
      </div>
    </section>
  );
}
