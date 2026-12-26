"use client";
import { useRef, useState } from "react";
import { Play } from "lucide-react";
import { track } from "@/lib/events";
import type { Industry } from "@/lib/industries";
export function DemoVideo({
  recording,
}: {
  recording: NonNullable<Industry["recording"]>;
}) {
  const [state, setState] = useState<"idle" | "loading" | "ready" | "error">(
    "idle",
  );
  const started = useRef(false);
  return (
    <div className="relative grid aspect-video place-items-center overflow-hidden rounded-2xl bg-navy text-white shadow-soft">
      {state === "idle" || state === "error" ? (
        <div className="flex flex-col items-center gap-3 p-3 text-center">
          {state === "error" && (
            <p role="alert" className="text-sm">
              Video unavailable. Read the call summary instead.
            </p>
          )}
          <button
            onClick={() => setState("loading")}
            className="flex flex-col items-center gap-3 font-semibold"
          >
            <span className="grid size-12 place-items-center rounded-full bg-electric sm:size-16">
              <Play className="fill-white" />
            </span>
            {state === "error"
              ? "Retry video"
              : `Play recorded demo · ${recording.duration}`}
          </button>
        </div>
      ) : (
        <>
          <video
            aria-label={recording.title}
            className="absolute inset-0 size-full"
            controls
            onLoadedMetadata={(event) =>
              event.currentTarget.focus({ preventScroll: true })
            }
            playsInline
            autoPlay
            src={recording.src}
            onWaiting={() => setState("loading")}
            onCanPlay={() => setState("ready")}
            onError={() => setState("error")}
            onPlaying={() => {
              setState("ready");
              if (!started.current) {
                track("demo_started");
                started.current = true;
              }
            }}
            onEnded={() => {
              track("demo_completed");
              started.current = false;
            }}
          >
            {recording.captions && (
              <track
                kind="captions"
                src={recording.captions}
                srcLang="en"
                label="English (adapted from on-screen text)"
              />
            )}
          </video>
          {state === "loading" && (
            <span
              role="status"
              className="pointer-events-none z-10 rounded bg-navy p-2"
            >
              Loading video…
            </span>
          )}
        </>
      )}
    </div>
  );
}
