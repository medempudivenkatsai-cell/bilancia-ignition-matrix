/**
 * INVESTIGATOR WORKSPACE
 * -------------------------
 * Local-only (browser localStorage) structured case notes. Never calculates
 * cause, probability, or competency - the investigator records their own
 * determination per hypothesis. No server, no accounts.
 */
import type { CompetencyDetermination } from "./domain";

export interface Hypothesis {
  id: string;
  candidateFuelId: string | null;
  candidateFuelLabel: string;
  candidateSourceId: string | null;
  candidateSourceLabel: string;
  scenarioContext: string;
  supportingEvidence: string;
  contradictoryEvidence: string;
  unknownMissingEvidence: string;
  relevantResearchNotes: string;
  determination: CompetencyDetermination | null;
  rationale: string;
}

export interface InvestigationCase {
  id: string;
  caseId: string;
  title: string;
  investigator: string;
  date: string;
  areaOfOrigin: string;
  notes: string;
  hypotheses: Hypothesis[];
  createdAt: string;
  updatedAt: string;
}

export function newHypothesis(): Hypothesis {
  return {
    id: crypto.randomUUID(),
    candidateFuelId: null,
    candidateFuelLabel: "",
    candidateSourceId: null,
    candidateSourceLabel: "",
    scenarioContext: "",
    supportingEvidence: "",
    contradictoryEvidence: "",
    unknownMissingEvidence: "",
    relevantResearchNotes: "",
    determination: null,
    rationale: "",
  };
}

export function newCase(): InvestigationCase {
  const now = new Date().toISOString();
  return {
    id: crypto.randomUUID(),
    caseId: "",
    title: "Untitled case",
    investigator: "",
    date: now.slice(0, 10),
    areaOfOrigin: "",
    notes: "",
    hypotheses: [],
    createdAt: now,
    updatedAt: now,
  };
}

export const WORKSPACE_STORAGE_KEY = "ignition-tool-investigator-cases-v1";
