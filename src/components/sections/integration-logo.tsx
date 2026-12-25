import { cn } from "@/lib/utils";

type IntegrationLogoProps = {
  name: string;
  src: string;
  className?: string;
};

export function IntegrationLogo({ name, src, className }: IntegrationLogoProps) {
  return (
    <div
      className={cn(
        "flex min-h-[120px] flex-col items-center justify-center gap-3 rounded-xl border border-border/60 bg-white p-6 shadow-soft transition-shadow hover:shadow-md",
        className
      )}
    >
      <div className="flex h-10 w-full items-center justify-center">
        {/* Native img required — next/image does not reliably render static SVGs */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={src}
          alt={`${name} logo`}
          width={120}
          height={32}
          className="h-8 w-auto max-w-[120px] object-contain"
          loading="lazy"
          decoding="async"
        />
      </div>
      <span className="text-center text-xs font-medium text-muted-foreground">
        {name}
      </span>
    </div>
  );
}
