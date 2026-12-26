import Link from "next/link";
import { ArrowRight, CirclePlay } from "lucide-react";
import { brand } from "@/lib/brand";
export function PrimaryCTA({
  children = "Book a Free Demo",
  href = brand.booking,
}: {
  children?: React.ReactNode;
  href?: string;
}) {
  return (
    <Link href={href} className="primary inline-flex">
      {children}
      <ArrowRight size={19} />
    </Link>
  );
}
export function CTAButtons() {
  return (
    <div className="flex flex-col gap-3 min-[510px]:flex-row min-[510px]:flex-wrap">
      <PrimaryCTA />
      <Link className="secondary inline-flex" href="/#demo">
        <CirclePlay className="text-electric" size={21} />
        Hear It in Action
      </Link>
    </div>
  );
}
