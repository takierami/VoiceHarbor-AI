"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { cn } from "@/lib/utils";

type DemoVideoProps = {
  embedUrl?: string;
  videoSrc?: string;
  posterSrc?: string;
  className?: string;
};

export function DemoVideo({
  embedUrl,
  videoSrc,
  posterSrc,
  className,
}: DemoVideoProps) {
  const [playing, setPlaying] = useState(false);
  const hasSource = Boolean(embedUrl || videoSrc);

  if (playing && videoSrc) {
    return (
      <div
        className={cn(
          "relative aspect-video overflow-hidden rounded-2xl border border-border bg-navy shadow-soft",
          className
        )}
      >
        <video
          src={videoSrc}
          poster={posterSrc}
          controls
          autoPlay
          playsInline
          className="absolute inset-0 size-full object-cover"
        />
      </div>
    );
  }

  if (playing && embedUrl) {
    return (
      <div
        className={cn(
          "relative aspect-video overflow-hidden rounded-2xl border border-border bg-navy shadow-soft",
          className
        )}
      >
        <iframe
          src={`${embedUrl}?autoplay=1`}
          title="VoiceHarbor AI Demo"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => hasSource && setPlaying(true)}
      disabled={!hasSource}
      className={cn(
        "group relative aspect-video w-full overflow-hidden rounded-2xl border border-border shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric focus-visible:ring-offset-2",
        !hasSource && "cursor-default",
        className
      )}
      aria-label="Play demo video"
    >
      <div className="absolute inset-0 gradient-hero" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(37,99,235,0.3),transparent_70%)]" />

      <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
        <div className="flex size-20 items-center justify-center rounded-full bg-white/10 backdrop-blur-sm transition-transform group-hover:scale-110 group-hover:bg-electric">
          <Play className="size-8 fill-white text-white" />
        </div>
        <div className="text-center">
          <p className="text-lg font-semibold text-white">Watch AI Demo</p>
          <p className="text-sm text-blue-100/70">
            See how VoiceHarbor handles real calls
          </p>
        </div>
      </div>

      {!hasSource && (
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-navy/80 to-transparent p-6">
          <div className="flex items-center gap-3">
            <div className="size-2 animate-pulse rounded-full bg-green-400" />
            <span className="text-sm text-blue-100/80">
              Add your demo video to public/videos/demo.mp4
            </span>
          </div>
        </div>
      )}
    </button>
  );
}
