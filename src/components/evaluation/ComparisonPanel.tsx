import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { DataStatusBadge, CompetencyBadge } from "@/components/ui/StatusBadge";
import type { ComparisonResult } from "@/lib/comparison";
import { ArrowDown, ArrowUp, CircleDashed, Info } from "lucide-react";

const CHECK_ICON = {
  exceeds: ArrowUp,
  below: ArrowDown,
  overlap: CircleDashed,
  unavailable: CircleDashed,
};

export function ComparisonPanel({ result }: { result: ComparisonResult }) {
  return (
    <Card>
      <CardHeader
        eyebrow="Scientific comparison"
        title="Available reference data"
        description="A factual reading of the numbers on file. This is not a competency verdict."
      />
      <CardBody>
        <DataStatusBadge status={result.dataStatus} size="lg" />

        {result.checks.length > 0 && (
          <div className="mt-6 space-y-3 border-t border-steel-line pt-4">
            {result.checks.map((check, i) => {
              const Icon = CHECK_ICON[check.outcome];
              return (
                <div key={i} className="flex gap-3">
                  <Icon size={16} strokeWidth={2} className="mt-0.5 shrink-0 text-steel" aria-hidden />
                  <div>
                    <p className="text-sm font-medium text-ink">{check.label}</p>
                    <p className="mt-0.5 text-xs leading-relaxed text-steel">{check.detail}</p>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <div className="mt-6 flex gap-3 rounded-sm border border-steel-line bg-paper-dim px-4 py-3">
          <Info size={16} className="mt-0.5 shrink-0 text-steel" aria-hidden />
          <p className="text-sm leading-relaxed text-graphite">
            <span className="font-medium">Interpretation: </span>
            {result.interpretationNote}
          </p>
        </div>

        {result.expertReviewed && (
          <div className="mt-6 border-t border-steel-line pt-4">
            <p className="font-data text-xs uppercase tracking-wide text-steel">
              Expert-reviewed determination on file for this exact pairing
            </p>
            <div className="mt-2 flex items-center gap-3">
              <CompetencyBadge determination={result.expertReviewed.assessment} />
            </div>
            <p className="mt-2 text-sm leading-relaxed text-graphite">
              {result.expertReviewed.explanation}
            </p>
            {result.expertReviewed.conditions.length > 0 && (
              <ul className="mt-2 list-disc space-y-1 pl-5 text-xs text-steel">
                {result.expertReviewed.conditions.map((c, i) => (
                  <li key={i}>{c}</li>
                ))}
              </ul>
            )}
          </div>
        )}
      </CardBody>
    </Card>
  );
}
