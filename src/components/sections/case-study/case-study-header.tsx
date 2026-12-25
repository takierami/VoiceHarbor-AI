import { Badge } from "@/components/ui/badge";
import { caseStudy } from "@/lib/case-study";
import { Thermometer, Info } from "lucide-react";

export function CaseStudyHeader() {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <div className="flex flex-wrap items-center justify-center gap-2">
        <Badge className="bg-electric/10 text-electric hover:bg-electric/10">
          This Summer Success Story
        </Badge>
        <Badge variant="outline" className="border-navy/20 text-navy">
          <Thermometer className="mr-1 size-3" />
          {caseStudy.industry} Industry
        </Badge>
        <Badge variant="outline" className="border-navy/20 text-navy">
          June, July &amp; August
        </Badge>
      </div>

      <h2 className="mt-6 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
        $70M+ in Revenue Generated This Summer
      </h2>

      <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
        {caseStudy.intro}
      </p>

      <div className="mx-auto mt-4 flex max-w-2xl items-start justify-center gap-2 rounded-lg border border-amber-200/60 bg-amber-50/80 px-4 py-3 text-left text-sm text-amber-900">
        <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
        <p>{caseStudy.illustrativeDisclaimer}</p>
      </div>
    </div>
  );
}
