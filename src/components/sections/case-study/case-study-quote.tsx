import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { caseStudy } from "@/lib/case-study";
import { Quote, Thermometer } from "lucide-react";

export function CaseStudyQuote() {
  return (
    <div className="mt-16 rounded-2xl border border-border/60 bg-white p-8 shadow-soft sm:p-10">
      <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-4">
          <div className="flex size-16 items-center justify-center rounded-2xl border border-border/60 bg-muted/30">
            <Thermometer className="size-8 text-electric" />
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground">
              HVAC Partner
            </p>
            <p className="text-sm text-muted-foreground">
              {caseStudy.location}
            </p>
            <Badge variant="outline" className="mt-2 border-electric/30 text-electric">
              This Summer — June, July &amp; August
            </Badge>
          </div>
        </div>

        <div className="max-w-2xl flex-1">
          <Quote className="size-8 text-electric/25" aria-hidden="true" />
          <blockquote className="mt-3 text-lg leading-relaxed text-navy sm:text-xl">
            &ldquo;{caseStudy.quote}&rdquo;
          </blockquote>
          <div className="mt-6 flex items-center gap-3">
            <Avatar className="size-11 ring-2 ring-electric/20">
              <AvatarFallback className="bg-electric/10 font-semibold text-electric">
                LP
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold text-navy">
                {caseStudy.contact.name}
              </p>
              <p className="text-sm text-muted-foreground">
                {caseStudy.contact.role}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
