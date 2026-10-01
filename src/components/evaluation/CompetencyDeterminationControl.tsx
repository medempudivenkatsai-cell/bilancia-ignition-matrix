"use client";

import { useState } from "react";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { CompetencyBadge } from "@/components/ui/StatusBadge";
import type { CompetencyDetermination } from "@/types/domain";

const OPTIONS: { value: CompetencyDetermination; label: string; description: string }[] = [
  {
    value: "competent",
    label: "Competent",
    description: "Based on the scenario evidence, this source could reasonably have ignited this fuel.",
  },
  {
    value: "not_competent",
    label: "Not competent",
    description: "Based on the scenario evidence, this source could not reasonably have ignited this fuel.",
  },
  {
    value: "undetermined",
    label: "Undetermined",
    description: "The available evidence does not yet support a determination either way.",
  },
];

/**
 * This is the ONLY place in Mode 1 where a competency judgment is recorded
 * — and it is always recorded by the investigator, never computed. The
 * Scientific Comparison above only ever shows neutral reference data.
 */
export function CompetencyDeterminationControl({
  fuelName,
  sourceName,
}: {
  fuelName: string;
  sourceName: string;
}) {
  const [selected, setSelected] = useState<CompetencyDetermination | null>(null);
  const [rationale, setRationale] = useState("");
  const [recorded, setRecorded] = useState<{ determination: CompetencyDetermination; rationale: string } | null>(null);

  return (
    <Card>
      <CardHeader
        eyebrow="Investigator determination"
        title="Record your competency assessment"
        description={`Based on the reference data above and your knowledge of the actual scenario, is ${sourceName} a competent ignition source for ${fuelName}?`}
      />
      <CardBody>
        <div className="grid gap-3 sm:grid-cols-3">
          {OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setSelected(opt.value)}
              className={`rounded-sm border p-4 text-left transition-colors ${
                selected === opt.value
                  ? "border-ember bg-ember/[0.06]"
                  : "border-steel-line hover:border-steel"
              }`}
            >
              <p className="text-sm font-medium text-ink">{opt.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-steel">{opt.description}</p>
            </button>
          ))}
        </div>

        <div className="mt-4">
          <label className="mb-1.5 block text-sm font-medium text-ink">Rationale / notes (optional)</label>
          <textarea
            value={rationale}
            onChange={(e) => setRationale(e.target.value)}
            placeholder="Why you reached this determination, referencing the reference data and/or scenario context above..."
            rows={3}
            className="w-full rounded-sm border border-steel-line bg-paper px-3 py-2 text-sm text-ink outline-none placeholder:text-steel focus-visible:border-ember"
          />
        </div>

        <div className="mt-5 flex items-center justify-between gap-4">
          <p className="text-xs text-steel">
            This determination is recorded by you, the investigator — the application does not compute it.
          </p>
          <Button
            variant="secondary"
            disabled={!selected}
            onClick={() => selected && setRecorded({ determination: selected, rationale })}
          >
            Record Investigator Assessment
          </Button>
        </div>

        {recorded && (
          <div className="mt-5 space-y-2 border-t border-steel-line pt-4">
            <div className="flex items-center gap-3">
              <span className="text-sm text-steel">Recorded:</span>
              <CompetencyBadge determination={recorded.determination} size="lg" />
            </div>
            {recorded.rationale && (
              <p className="text-sm leading-relaxed text-graphite">{recorded.rationale}</p>
            )}
          </div>
        )}
      </CardBody>
    </Card>
  );
}
