import { constructMetadata } from "@/lib/seo";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { Capabilities } from "@/components/sections/capabilities";
import { DemoSection } from "@/components/sections/demo-section";
import { BrandPillars } from "@/components/sections/brand-pillars";
import { Benefits } from "@/components/sections/benefits";
import { PeaceOfMind } from "@/components/sections/peace-of-mind";
import { Industries } from "@/components/sections/industries";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Results } from "@/components/sections/results";
import { Integrations } from "@/components/sections/integrations";
import { Testimonials } from "@/components/sections/testimonials";
import { CaseStudy } from "@/components/sections/case-study";
import { FAQ } from "@/components/sections/faq";
import { FinalCTA } from "@/components/sections/final-cta";
import { brand } from "@/lib/brand";

export const metadata = constructMetadata({
  title: "Every Call Finds a Harbor",
  description: `${brand.tagline} ${brand.positioning} ${brand.heroBody}`,
});

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Capabilities />
        <DemoSection />
        <BrandPillars />
        <Benefits />
        <PeaceOfMind />
        <Industries />
        <HowItWorks />
        <Results />
        <Integrations />
        <Testimonials />
        <CaseStudy />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
