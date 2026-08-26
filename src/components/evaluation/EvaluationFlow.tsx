"use client";

import { useMemo, useState } from "react";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { SearchableSelect } from "./SearchableSelect";
import { TriStateInput } from "./TriStateInput";
import { ResultPanel } from "./ResultPanel";
import { ClassificationBadge } from "@/components/ui/ClassificationBadge";
import {
  EXAMPLE_SETS,
  findEntry,
  getFuelCatalog,
  getIgnitionSourceCatalog,
} from "@/data";
import { ASSESSMENT_QUESTIONS } from "@/data/legend";
import { defaultCaseAnswers, evaluate } from "@/lib/evaluation";
import type { CaseAnswers, MatrixExample } from "@/types/matrix";

export function EvaluationFlow({
  initialExample = "room",
  initialFuel,
  initialSource,
}: {
  initialExample?: MatrixExample;
  initialFuel?: string;
  initialSource?: string;
}) {
  const [example, setExample] = useState<MatrixExample>(initialExample);
  const [fuel, setFuel] = useState<string | null>(initialFuel ?? null);
  const [ignitionSource, setIgnitionSource] = useState<string | null>(
    initialSource ?? null,
  );
  const [answers, setAnswers] = useState<CaseAnswers | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const fuelCatalog = useMemo(() => getFuelCatalog(example), [example]);
  const sourceCatalog = useMemo(() => getIgnitionSourceCatalog(example), [example]);

  const baseEntry = useMemo(
    () => (fuel && ignitionSource ? findEntry(example, fuel, ignitionSource) : null),
    [example, fuel, ignitionSource],
  );

  const currentAnswers = answers ?? defaultCaseAnswers(baseEntry);

  function updateAnswer(key: keyof CaseAnswers, value: CaseAnswers[keyof CaseAnswers]) {
    setSubmitted(false);
    setAnswers({ ...currentAnswers, [key]: value });
  }

  function resetSelection() {
    setFuel(null);
    setIgnitionSource(null);
    setAnswers(null);
    setSubmitted(false);
  }

  const result = submitted ? evaluate(baseEntry, currentAnswers) : null;

  return (
    <div className="space-y-8">
      {/* Dataset switcher */}
      <div className="flex flex-wrap items-center gap-3">
        <span className="text-sm font-medium text-ink">Example dataset:</span>
        {EXAMPLE_SETS.map((ex) => (
          <button
            key={ex.id}
            onClick={() => {
              setExample(ex.id);
              resetSelection();
            }}
            className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
              example === ex.id
                ? "border-ink bg-ink text-paper"
                : "border-steel-line text-steel hover:border-steel"
            }`}
          >
            {ex.label}
          </button>
        ))}
      </div>

      {/* Step 1 + 2: selection */}
      <Card>
        <CardHeader
          eyebrow="Step 1 & 2"
          title="Select a first fuel and an ignition source"
          description="Choose the two items you want to evaluate as a pairing. Lists are scoped to the selected example dataset."
        />
        <CardBody>
          <div className="grid gap-6 sm:grid-cols-2">
            <SearchableSelect
              label="First fuel"
              placeholder="Select a fuel..."
              items={fuelCatalog}
              value={fuel}
              onChange={(id) => {
                setFuel(id);
                setAnswers(null);
                setSubmitted(false);
              }}
            />
            <SearchableSelect
              label="Ignition source"
              placeholder="Select an ignition source..."
              items={sourceCatalog}
              value={ignitionSource}
              onChange={(id) => {
                setIgnitionSource(id);
                setAnswers(null);
                setSubmitted(false);
              }}
            />
          </div>
        </CardBody>
      </Card>

      {/* Step 3: known compatibility info */}
      {fuel && ignitionSource && (
        <Card>
          <CardHeader
            eyebrow="Step 3"
            title="Known reference information"
            description="What the reference matrix records for this exact pairing, if anything."
          />
          <CardBody>
            {baseEntry ? (
              <div className="flex flex-wrap items-center gap-4">
                <ClassificationBadge classification={baseEntry.classification} />
                <p className="text-sm text-steel">
                  Recorded in {baseEntry.sourceReference.exampleLabel}. Competency:{" "}
                  <span className="font-data text-ink">{baseEntry.competent}</span>,
                  proximity:{" "}
                  <span className="font-data text-ink">{baseEntry.proximity}</span>,
                  evidence:{" "}
                  <span className="font-data text-ink">{baseEntry.evidence}</span>,
                  pathway:{" "}
                  <span className="font-data text-ink">{baseEntry.pathway}</span>.
                </p>
              </div>
            ) : (
              <p className="text-sm text-steel">
                No reference entry exists yet for this exact pairing. You can still
                evaluate it — the assessment below will rely entirely on your
                case-specific answers, and the dataset can be expanded later with
                this pairing.
              </p>
            )}
          </CardBody>
        </Card>
      )}

      {/* Step 4: the four questions */}
      {fuel && ignitionSource && (
        <Card>
          <CardHeader
            eyebrow="Step 4"
            title="Answer the four assessment questions for this case"
            description="These answers describe THIS investigation, not the reference example. Choose Unknown where evidence does not yet exist."
          />
          <CardBody className="space-y-6">
            {ASSESSMENT_QUESTIONS.map((q) => (
              <div
                key={q.key}
                className="flex flex-col gap-3 border-b border-steel-line pb-5 last:border-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="max-w-lg">
                  <p className="text-sm font-medium text-ink">{q.question}</p>
                  <p className="mt-1 text-xs text-steel">{q.helpText}</p>
                </div>
                <TriStateInput
                  name={q.question}
                  value={currentAnswers[q.key]}
                  onChange={(value) => updateAnswer(q.key, value)}
                />
              </div>
            ))}

            <div className="flex justify-end pt-2">
              <Button onClick={() => setSubmitted(true)}>Evaluate combination</Button>
            </div>
          </CardBody>
        </Card>
      )}

      {/* Result panel */}
      {result && fuel && ignitionSource && (
        <ResultPanel
          result={result}
          fuel={fuel}
          ignitionSource={ignitionSource}
          example={example}
        />
      )}
    </div>
  );
}
