import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type CTAButtonsProps = {
  className?: string;
  size?: "default" | "lg";
  layout?: "row" | "col";
};

export function CTAButtons({
  className,
  size = "lg",
  layout = "row",
}: CTAButtonsProps) {
  const btnSize = size === "lg" ? "lg" : "default";

  return (
    <div
      className={cn(
        "flex gap-3",
        layout === "col" ? "flex-col" : "flex-col sm:flex-row",
        className
      )}
    >
      <Button
        size={btnSize}
        nativeButton={false}
        className="h-12 bg-electric px-6 text-base font-semibold text-white hover:bg-electric/90"
        render={<Link href="/contact#book-demo" />}
      >
        Book a Free Demo
        <ArrowRight className="ml-1 size-4" />
      </Button>
      <Button
        variant="outline"
        size={btnSize}
        nativeButton={false}
        className="h-12 border-white/20 bg-white/5 px-6 text-base text-white hover:bg-white/10 hover:text-white"
        render={<Link href="/#demo" />}
      >
        <Play className="mr-1 size-4 fill-current" />
        Listen to Live Demo
      </Button>
    </div>
  );
}

export function PrimaryCTA({
  children = "Book a Free Demo",
  href = "/contact#book-demo",
  className,
}: {
  children?: string;
  href?: string;
  className?: string;
}) {
  return (
    <Button
      size="lg"
      nativeButton={false}
      className={cn(
        "h-12 bg-electric px-6 text-base font-semibold text-white hover:bg-electric/90",
        className
      )}
      render={<Link href={href} />}
    >
      {children}
      <ArrowRight className="ml-1 size-4" />
    </Button>
  );
}

export function SecondaryCTA({
  children = "Schedule Consultation",
  href = "/contact",
  className,
}: {
  children?: string;
  href?: string;
  className?: string;
}) {
  return (
    <Button
      variant="outline"
      size="lg"
      nativeButton={false}
      className={cn(
        "h-12 border-white/30 bg-transparent px-6 text-base text-white hover:bg-white/10 hover:text-white",
        className
      )}
      render={<Link href={href} />}
    >
      {children}
    </Button>
  );
}

export function InlineDemoCTA({ className }: { className?: string }) {
  return (
    <p className={cn("text-sm text-muted-foreground", className)}>
      Ready to see it in action?{" "}
      <Link
        href="/contact#book-demo"
        className="font-medium text-electric underline-offset-4 hover:underline"
      >
        Book your free demo
      </Link>
    </p>
  );
}
