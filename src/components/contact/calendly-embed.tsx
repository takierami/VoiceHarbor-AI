import { brand } from "@/lib/brand";

type CalendlyEmbedProps = {
  calendlyUrl?: string;
};

export function CalendlyEmbed({
  calendlyUrl = brand.calendlyUrl,
}: CalendlyEmbedProps) {
  const embedSrc = calendlyUrl.includes("?")
    ? calendlyUrl
    : `${calendlyUrl}?embed=true`;

  return (
    <div
      id="book-demo"
      className="min-h-[600px] scroll-mt-28 overflow-hidden rounded-2xl border border-border shadow-soft"
    >
      <iframe
        src={embedSrc}
        title="Schedule a demo with VoiceHarbor AI"
        allow="fullscreen"
        loading="lazy"
        className="size-full min-h-[600px] w-full border-0"
      />
    </div>
  );
}
