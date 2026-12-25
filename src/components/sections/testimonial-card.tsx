import { Quote, Star } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";
import type { Testimonial } from "@/lib/testimonials";

type TestimonialCardProps = {
  testimonial: Testimonial;
  className?: string;
};

export function TestimonialCard({ testimonial, className }: TestimonialCardProps) {
  return (
    <article
      className={cn(
        "flex w-[340px] shrink-0 flex-col rounded-2xl border border-border/60 border-t-2 border-t-electric/30 bg-white p-6 shadow-soft transition-shadow hover:shadow-md sm:w-[380px]",
        className
      )}
    >
      <div className="flex items-center justify-between">
        <Quote className="size-7 text-electric/25" aria-hidden="true" />
        <div className="flex gap-0.5" aria-label="5 out of 5 stars">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className="size-3.5 fill-amber-400 text-amber-400"
              aria-hidden="true"
            />
          ))}
        </div>
      </div>

      <blockquote className="mt-4 flex-1 text-base leading-relaxed text-navy sm:text-lg">
        &ldquo;{testimonial.quote}&rdquo;
      </blockquote>

      <div className="mt-6 flex items-center gap-3.5 border-t border-border/60 pt-5">
        <Avatar className="size-14 ring-2 ring-electric/20 ring-offset-2">
          <AvatarImage
            src={testimonial.avatar}
            alt={`${testimonial.name}, ${testimonial.role} at ${testimonial.company}`}
          />
          <AvatarFallback className="bg-electric/10 font-semibold text-electric">
            {testimonial.initials}
          </AvatarFallback>
        </Avatar>
        <div className="min-w-0">
          <p className="truncate font-semibold text-navy">{testimonial.name}</p>
          <p className="truncate text-sm text-muted-foreground">
            {testimonial.role}
          </p>
          <p className="truncate text-sm font-medium text-electric/80">
            {testimonial.company}
          </p>
        </div>
      </div>
    </article>
  );
}
