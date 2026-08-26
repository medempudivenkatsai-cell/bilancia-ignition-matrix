import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { ClassificationBadge } from "@/components/ui/ClassificationBadge";
import type { EvaluationResult, MatrixExample } from "@/types/matrix";

const QUESTION_LABELS: Record<string, string> = {
  competent: "Ignition competency",
  proximity: "Proximity",
  evidence: "Evidence of ignition",
  pathway: "Fuel pathway",
};

function AnswerRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between border-b border-steel-line py-2.5 last:border-0">
      <span className="text-sm text-steel">{label}</span>
      <span className="font-data text-sm capitalize text-ink">{value}</span>
    </div>
  );
}

export function ResultPanel({
  result,
  fuel,
  ignitionSource,
  example,
}: {
  result: EvaluationResult;
  fuel: string;
  ignitionSource: string;
  example: MatrixExample;
}) {
  const { classification, headline, summary, reasoning, baseEntry, caseAnswers } = result;

  return (
    <Card>
      <CardHeader
        eyebrow={example === "room" ? "Room example dataset" : "Vehicle example dataset"}
        title={`${fuel} \u00d7 ${ignitionSource}`}
      />
      <CardBody>
        <div className="flex flex-wrap items-center gap-3">
          <ClassificationBadge classification={classification} size="lg" />
        </div>
        <h4 className="mt-4 text-lg text-ink">{headline}</h4>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-steel">{summary}</p>

        <div className="mt-6 grid gap-8 sm:grid-cols-2">
          <div>
            <h5 className="font-data text-xs uppercase tracking-wide text-steel">
              Case-specific answers entered
            </h5>
            <div className="mt-2">
              {Object.entries(caseAnswers).map(([key, value]) => (
                <AnswerRow key={key} label={QUESTION_LABELS[key]} value={value} />
              ))}
            </div>
          </div>

          <div>
            <h5 className="font-data text-xs uppercase tracking-wide text-steel">
              Reference matrix entry
            </h5>
            {baseEntry ? (
              <>
                <div className="mt-2">
                  <AnswerRow label="Ignition competency" value={baseEntry.competent} />
                  <AnswerRow label="Proximity" value={baseEntry.proximity} />
                  <AnswerRow label="Evidence of ignition" value={baseEntry.evidence} />
                  <AnswerRow label="Fuel pathway" value={baseEntry.pathway} />
                </div>
                {baseEntry.cellText && (
                  <p className="mt-2 text-xs italic text-steel">
                    Source annotation: &ldquo;{baseEntry.cellText}&rdquo;
                  </p>
                )}
                {baseEntry.notes.length > 0 && (
                  <ul className="mt-2 space-y-1 text-xs text-steel">
                    {baseEntry.notes.map((note) => (
                      <li key={note.code}>
                        <span className="font-data">({note.code})</span>
                        {note.meaning ? ` \u2014 ${note.meaning}` : ""}
                      </li>
                    ))}
                  </ul>
                )}
                <p className="mt-3 text-xs text-steel">
                  Source: {baseEntry.sourceReference.exampleLabel}
                  {baseEntry.sourceReference.pageOrSlide
                    ? `, p. ${baseEntry.sourceReference.pageOrSlide}`
                    : " (exact page/slide not confirmed)"}
                </p>
              </>
            ) : (
              <p className="mt-2 text-sm text-steel">
                No reference matrix entry exists yet for this exact pairing.
              </p>
            )}
          </div>
        </div>

        <div className="mt-8 border-t border-steel-line pt-6">
          <h5 className="font-data text-xs uppercase tracking-wide text-steel">
            Why this result was produced
          </h5>
          <ol className="mt-3 space-y-2">
            {reasoning.map((line, i) => (
              <li key={i} className="flex gap-3 text-sm leading-relaxed text-graphite">
                <span className="font-data text-xs text-ember">{i + 1}.</span>
                <span>{line}</span>
              </li>
            ))}
          </ol>
        </div>
      </CardBody>
    </Card>
  );
}
