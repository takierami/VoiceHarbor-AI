import { PrimaryCTA } from "@/components/ui/cta-buttons";
import { brand } from "@/lib/brand";
export function FinalCTA() {
  return (
    <section className="block-space bg-[#101f40] text-center text-white">
      <div className="wrap">
        <p className="mb-4 text-blue-200">Our goal for your business</p>
        <h2 className="title">{brand.primaryMessage}</h2>
        <p className="mx-auto my-6 max-w-xl leading-7 text-slate-200">
          Bring one call your team often misses. We’ll walk through how your
          receptionist could handle it.
        </p>
        <PrimaryCTA />
      </div>
    </section>
  );
}
