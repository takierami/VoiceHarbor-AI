import { constructMetadata } from "@/lib/seo";
import { Hero } from "@/components/sections/hero";
import { Industries } from "@/components/sections/industries";
import { Capabilities } from "@/components/sections/capabilities";
import { DemoSection } from "@/components/sections/demo-section";
import { Calculator } from "@/components/sections/calculator";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Integrations } from "@/components/sections/integrations";
import { FAQ } from "@/components/sections/faq";
import { FinalCTA } from "@/components/sections/final-cta";
export const metadata = constructMetadata({
  title: "24/7 AI Voice Receptionist for Service Businesses",
});
export default function Home() {
  return (
    <>
      <Hero />
      <Industries />
      <Capabilities />
      <DemoSection />
      <Calculator />
      <HowItWorks />
      <Integrations />
      <FAQ />
      <FinalCTA />
    </>
  );
}
