"use client";

import { useEffect, useState } from "react";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { CompetencyBadge } from "@/components/ui/StatusBadge";
import type { InvestigationCase, Hypothesis } from "@/types/workspace";
import { newCase, newHypothesis, WORKSPACE_STORAGE_KEY } from "@/types/workspace";
import type { CompetencyDetermination } from "@/types/domain";

function loadCases(): InvestigationCase[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(WORKSPACE_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as InvestigationCase[]) : [];
  } catch {
    return [];
  }
}

function saveCases(cases: InvestigationCase[]) {
  try {
    window.localStorage.setItem(WORKSPACE_STORAGE_KEY, JSON.stringify(cases));
  } catch {
    // ignore - storage may be unavailable (private browsing, quota, etc.)
  }
}

const DETERMINATIONS: CompetencyDetermination[] = ["competent", "not_competent", "undetermined"];

function HypothesisEditor({
  hyp,
  onChange,
  onDelete,
}: {
  hyp: Hypothesis;
  onChange: (h: Hypothesis) => void;
  onDelete: () => void;
}) {
  function update<K extends keyof Hypothesis>(key: K, value: Hypothesis[K]) {
    onChange({ ...hyp, [key]: value });
  }

  const fields: { key: keyof Hypothesis; label: string }[] = [
    { key: "scenarioContext", label: "Scenario context" },
    { key: "supportingEvidence", label: "Supporting evidence" },
    { key: "contradictoryEvidence", label: "Contradictory evidence" },
    { key: "unknownMissingEvidence", label: "Unknown / missing evidence" },
    { key: "relevantResearchNotes", label: "Relevant research references" },
  ];

  return (
    <div className="rounded-sm border border-steel-line p-4">
      <div className="flex items-center justify-between gap-4">
        <div className="grid flex-1 gap-3 sm:grid-cols-2">
          <input
            value={hyp.candidateFuelLabel}
            onChange={(e) => update("candidateFuelLabel", e.target.value)}
            placeholder="Candidate first fuel"
            className="rounded-sm border border-steel-line bg-paper px-3 py-2 text-sm text-ink outline-none placeholder:text-steel focus-visible:border-ember"
          />
          <input
            value={hyp.candidateSourceLabel}
            onChange={(e) => update("candidateSourceLabel", e.target.value)}
            placeholder="Candidate ignition source"
            className="rounded-sm border border-steel-line bg-paper px-3 py-2 text-sm text-ink outline-none placeholder:text-steel focus-visible:border-ember"
          />
        </div>
        <button type="button" onClick={onDelete} className="shrink-0 text-xs text-steel hover:text-ember">
          Remove
        </button>
      </div>

      <div className="mt-3 space-y-2">
        {fields.map((f) => (
          <div key={f.key}>
            <label className="mb-1 block text-xs font-medium text-ink">{f.label}</label>
            <textarea
              value={hyp[f.key] as string}
              onChange={(e) => update(f.key, e.target.value as never)}
              rows={2}
              className="w-full rounded-sm border border-steel-line bg-paper px-3 py-2 text-sm text-ink outline-none focus-visible:border-ember"
            />
          </div>
        ))}
      </div>

      <div className="mt-3 border-t border-steel-line pt-3">
        <p className="mb-2 text-xs font-medium text-ink">Investigator determination</p>
        <div className="flex flex-wrap gap-2">
          {DETERMINATIONS.map((d) => (
            <button
              key={d}
              type="button"
              onClick={() => update("determination", d)}
              className={hyp.determination === d ? "" : "opacity-50"}
            >
              <CompetencyBadge determination={d} />
            </button>
          ))}
        </div>
        <textarea
          value={hyp.rationale}
          onChange={(e) => update("rationale", e.target.value)}
          placeholder="Rationale..."
          rows={2}
          className="mt-2 w-full rounded-sm border border-steel-line bg-paper px-3 py-2 text-sm text-ink outline-none placeholder:text-steel focus-visible:border-ember"
        />
      </div>
    </div>
  );
}

function CaseEditor({ c, onChange }: { c: InvestigationCase; onChange: (c: InvestigationCase) => void }) {
  function update<K extends keyof InvestigationCase>(key: K, value: InvestigationCase[K]) {
    onChange({ ...c, [key]: value, updatedAt: new Date().toISOString() });
  }

  function addHypothesis() {
    update("hypotheses", [...c.hypotheses, newHypothesis()]);
  }

  function updateHypothesis(id: string, h: Hypothesis) {
    update("hypotheses", c.hypotheses.map((x) => (x.id === id ? h : x)));
  }

  function deleteHypothesis(id: string) {
    update("hypotheses", c.hypotheses.filter((x) => x.id !== id));
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify(c, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${c.caseId || c.id}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <Card>
      <CardHeader eyebrow="Case" title={c.title || "Untitled case"} description="Local-only; not transmitted anywhere." />
      <CardBody>
        <div className="grid gap-3 sm:grid-cols-2">
          <input value={c.caseId} onChange={(e) => update("caseId", e.target.value)} placeholder="Case ID" className="rounded-sm border border-steel-line bg-paper px-3 py-2 text-sm text-ink outline-none placeholder:text-steel focus-visible:border-ember" />
          <input value={c.title} onChange={(e) => update("title", e.target.value)} placeholder="Case title" className="rounded-sm border border-steel-line bg-paper px-3 py-2 text-sm text-ink outline-none placeholder:text-steel focus-visible:border-ember" />
          <input value={c.investigator} onChange={(e) => update("investigator", e.target.value)} placeholder="Investigator" className="rounded-sm border border-steel-line bg-paper px-3 py-2 text-sm text-ink outline-none placeholder:text-steel focus-visible:border-ember" />
          <input type="date" value={c.date} onChange={(e) => update("date", e.target.value)} className="rounded-sm border border-steel-line bg-paper px-3 py-2 text-sm text-ink outline-none focus-visible:border-ember" />
          <input value={c.areaOfOrigin} onChange={(e) => update("areaOfOrigin", e.target.value)} placeholder="Area of origin" className="rounded-sm border border-steel-line bg-paper px-3 py-2 text-sm text-ink outline-none placeholder:text-steel focus-visible:border-ember sm:col-span-2" />
        </div>
        <textarea value={c.notes} onChange={(e) => update("notes", e.target.value)} placeholder="Case notes" rows={2} className="mt-3 w-full rounded-sm border border-steel-line bg-paper px-3 py-2 text-sm text-ink outline-none placeholder:text-steel focus-visible:border-ember" />

        <div className="mt-5 space-y-4 border-t border-steel-line pt-4">
          <div className="flex items-center justify-between">
            <h4 className="font-data text-xs uppercase tracking-wide text-steel">Candidate hypotheses</h4>
            <Button variant="secondary" onClick={addHypothesis}>Add hypothesis</Button>
          </div>
          {c.hypotheses.map((h) => (
            <HypothesisEditor key={h.id} hyp={h} onChange={(nh) => updateHypothesis(h.id, nh)} onDelete={() => deleteHypothesis(h.id)} />
          ))}
          {c.hypotheses.length === 0 && <p className="text-sm text-steel">No hypotheses yet.</p>}
        </div>

        <div className="mt-5 flex flex-wrap gap-3 border-t border-steel-line pt-4 print:hidden">
          <Button variant="secondary" onClick={exportJson}>Export JSON</Button>
          <Button variant="secondary" onClick={() => window.print()}>Print report</Button>
        </div>
      </CardBody>
    </Card>
  );
}

export function WorkspaceApp() {
  const [cases, setCases] = useState<InvestigationCase[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    // Loading from localStorage (an external system) on mount is the
    // documented valid use case for setState-in-effect; see
    // react.dev "Synchronizing with Effects".
    const c = loadCases();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCases(c);
    setActiveId(c.length > 0 ? c[0].id : null);
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) saveCases(cases);
  }, [cases, loaded]);

  function addCase() {
    const c = newCase();
    setCases((prev) => [...prev, c]);
    setActiveId(c.id);
  }

  function updateCase(updated: InvestigationCase) {
    setCases((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
  }

  function deleteCase(id: string) {
    setCases((prev) => prev.filter((c) => c.id !== id));
    if (activeId === id) setActiveId(null);
  }

  function importJson(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    file.text().then((text) => {
      try {
        const parsed = JSON.parse(text) as InvestigationCase;
        setCases((prev) => [...prev, { ...parsed, id: crypto.randomUUID() }]);
      } catch {
        // ignore invalid file
      }
    });
    e.target.value = "";
  }

  const active = cases.find((c) => c.id === activeId);

  if (!loaded) return null;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-3 print:hidden">
        <Button onClick={addCase}>New case</Button>
        <label className="inline-flex cursor-pointer items-center rounded-sm border border-steel-line px-5 py-3 text-sm font-medium text-ink hover:border-steel">
          Import JSON
          <input type="file" accept="application/json" onChange={importJson} className="hidden" />
        </label>
      </div>

      {cases.length > 0 && (
        <div className="flex flex-wrap gap-2 print:hidden">
          {cases.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setActiveId(c.id)}
              className={`rounded-full border px-3 py-1 text-xs ${
                activeId === c.id ? "border-ember bg-ember text-paper" : "border-steel-line text-steel"
              }`}
            >
              {c.title || "Untitled case"}
            </button>
          ))}
        </div>
      )}

      {active && (
        <>
          <CaseEditor c={active} onChange={updateCase} />
          <div className="print:hidden">
            <button type="button" onClick={() => deleteCase(active.id)} className="text-xs text-steel hover:text-ember">
              Delete this case
            </button>
          </div>
        </>
      )}

      {cases.length === 0 && <p className="text-sm text-steel">No cases yet. Click &quot;New case&quot; to start.</p>}
    </div>
  );
}
