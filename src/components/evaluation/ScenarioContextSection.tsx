"use client";

import { useState } from "react";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { TriStateInput } from "./TriStateInput";
import type { ScenarioContext } from "@/types/domain";

function defaultScenarioContext(): ScenarioContext {
  return {
    directContact: "unknown",
    distance: "",
    exposureDuration: "",
    orientation: "",
    sourceActiveState: "unknown",
    enclosureVentilation: "",
    fuelPhysicalForm: "",
    thicknessGeometry: "",
    moistureCondition: "",
    supportingEvidence: "",
    contradictoryEvidence: "",
    investigatorNotes: "",
  };
}

const TEXT_FIELDS: { key: keyof ScenarioContext; label: string; placeholder: string; multiline?: boolean }[] = [
  { key: "distance", label: "Source-to-fuel distance", placeholder: "e.g. \u201c~5 cm\u201d, \u201cin direct contact\u201d" },
  { key: "exposureDuration", label: "Exposure duration", placeholder: "e.g. \u201c~20 minutes unattended\u201d" },
  { key: "orientation", label: "Orientation", placeholder: "e.g. \u201csource above fuel, vertical fabric surface\u201d" },
  { key: "enclosureVentilation", label: "Enclosure / ventilation", placeholder: "e.g. \u201cclosed closet, no airflow\u201d" },
  { key: "fuelPhysicalForm", label: "Fuel physical form / state", placeholder: "e.g. \u201cloose fibers\u201d, \u201csolid sheet\u201d, \u201cliquid pool\u201d" },
  { key: "thicknessGeometry", label: "Material thickness / geometry", placeholder: "e.g. \u201c3 mm sheet\u201d, \u201cbulk pile ~30 cm deep\u201d" },
  { key: "moistureCondition", label: "Moisture / condition", placeholder: "e.g. \u201cvisibly dry\u201d, \u201cwater-damaged\u201d, \u201caged/weathered\u201d" },
];

const EVIDENCE_FIELDS: { key: keyof ScenarioContext; label: string; placeholder: string }[] = [
  { key: "supportingEvidence", label: "Supporting scene evidence", placeholder: "Physical, testimonial, or documentary evidence consistent with this hypothesis..." },
  { key: "contradictoryEvidence", label: "Contradictory evidence", placeholder: "Anything inconsistent with this hypothesis..." },
  { key: "investigatorNotes", label: "Investigator notes", placeholder: "Any other case-specific context worth recording..." },
];

/**
 * Purely descriptive: every field here is either a tri-state flag or free
 * text the investigator types themselves. Nothing in this component computes
 * a probability, cause, or competency verdict — it only records context
 * for the investigator's own determination, made separately below.
 */
export function ScenarioContextSection() {
  const [context, setContext] = useState<ScenarioContext>(defaultScenarioContext());
  const [expanded, setExpanded] = useState(false);

  function update<K extends keyof ScenarioContext>(key: K, value: ScenarioContext[K]) {
    setContext((prev) => ({ ...prev, [key]: value }));
  }

  return (
    <Card>
      <CardHeader
        eyebrow="Optional"
        title="Scenario context"
        description="Case-specific details you can record alongside the reference data above. Nothing here is scored or used to compute a result — it supports your own determination below."
      />
      <CardBody>
        {!expanded ? (
          <button
            type="button"
            onClick={() => setExpanded(true)}
            className="text-sm font-medium text-ember underline decoration-ember/30 underline-offset-4 hover:decoration-ember"
          >
            Add scenario context
          </button>
        ) : (
          <div className="space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <p className="mb-2 text-sm font-medium text-ink">Direct contact between source and fuel</p>
                <TriStateInput
                  name="Direct contact"
                  value={context.directContact}
                  onChange={(v) => update("directContact", v === "not_applicable" ? "unknown" : v)}
                />
              </div>
              <div>
                <p className="mb-2 text-sm font-medium text-ink">Source active / energized / burning</p>
                <TriStateInput
                  name="Source active state"
                  value={context.sourceActiveState}
                  onChange={(v) => update("sourceActiveState", v)}
                  allowNotApplicable
                />
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {TEXT_FIELDS.map((f) => (
                <div key={f.key}>
                  <label className="mb-1.5 block text-sm font-medium text-ink">{f.label}</label>
                  <input
                    value={context[f.key] as string}
                    onChange={(e) => update(f.key, e.target.value as never)}
                    placeholder={f.placeholder}
                    className="w-full rounded-sm border border-steel-line bg-paper px-3 py-2 text-sm text-ink outline-none placeholder:text-steel focus-visible:border-ember"
                  />
                </div>
              ))}
            </div>

            <div className="space-y-4 border-t border-steel-line pt-4">
              {EVIDENCE_FIELDS.map((f) => (
                <div key={f.key}>
                  <label className="mb-1.5 block text-sm font-medium text-ink">{f.label}</label>
                  <textarea
                    value={context[f.key] as string}
                    onChange={(e) => update(f.key, e.target.value as never)}
                    placeholder={f.placeholder}
                    rows={2}
                    className="w-full rounded-sm border border-steel-line bg-paper px-3 py-2 text-sm text-ink outline-none placeholder:text-steel focus-visible:border-ember"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </CardBody>
    </Card>
  );
}
