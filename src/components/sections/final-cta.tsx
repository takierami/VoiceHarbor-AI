import { FadeIn } from "@/components/motion/fade-in";
import { PrimaryCTA, SecondaryCTA } from "@/components/ui/cta-buttons";

export function FinalCTA() {
  return (
    <section className="gradient-cta relative overflow-hidden py-20 lg:py-28">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-30" />

      <div className="container relative mx-auto px-4 text-center lg:px-8">
        <FadeIn>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Ready to Stop Missing Customers?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-blue-100/80">
            See how your 24/7 front desk can transform your business. Book a
            free demo and hear VoiceHarbor in action.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <PrimaryCTA>Book Free Demo</PrimaryCTA>
            <SecondaryCTA>Schedule Consultation</SecondaryCTA>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
