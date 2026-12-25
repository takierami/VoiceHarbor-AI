"use client";

import { testimonials } from "@/lib/testimonials";
import { TestimonialCard } from "@/components/sections/testimonial-card";
import { cn } from "@/lib/utils";

export function TestimonialMarquee() {
  const track = [...testimonials, ...testimonials];

  return (
    <div className="mt-16">
      <div
        className="marquee-mask relative overflow-hidden motion-reduce:hidden"
        aria-label="Customer testimonials"
      >
        <div className="marquee-track flex w-max gap-5 hover:[animation-play-state:paused] motion-reduce:animate-none">
          {track.map((testimonial, index) => (
            <div
              key={`${testimonial.id}-${index}`}
              aria-hidden={index >= testimonials.length ? true : undefined}
            >
              <TestimonialCard
                testimonial={testimonial}
                className="marquee-card hover:[animation-play-state:paused]"
              />
            </div>
          ))}
        </div>
      </div>

      <div
        className={cn(
          "mt-6 hidden gap-4 overflow-x-auto pb-2 motion-reduce:flex",
          "snap-x snap-mandatory scrollbar-thin"
        )}
        aria-label="Customer testimonials scrollable list"
      >
        {testimonials.map((testimonial) => (
          <TestimonialCard
            key={testimonial.id}
            testimonial={testimonial}
            className="snap-center"
          />
        ))}
      </div>
    </div>
  );
}
