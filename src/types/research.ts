/**
 * RESEARCH EVIDENCE DATA MODEL
 * ------------------------------
 * Deliberately separate from Fuel/IgnitionSource/Measurement. Full-scale
 * experiments and research studies are not material-property data, and must
 * never be mixed into the fuel/source comparison engine or presented as
 * "proving" a hypothesis. This model stores metadata, short paraphrased
 * summaries, and citations/links - never downloaded or reproduced reports.
 */

export type ResearchTopic =
  | "ventilation"
  | "fire_patterns"
  | "electrical"
  | "ignition"
  | "material"
  | "heat_transfer"
  | "full_scale"
  | "appliance"
  | "smoldering"
  | "hot_surface";

export type ResearchScale = "bench" | "compartment" | "full_scale" | "field_case" | "other";

export interface ExperimentalCondition {
  parameter: string; // e.g. "ventilation", "fuel package", "ignition source"
  value: string;
  unit?: string;
  notes?: string;
}

export interface Observation {
  id: string;
  category:
    | "fire_pattern"
    | "electrical_damage"
    | "temperature"
    | "heat_flux"
    | "timing"
    | "ventilation_effect"
    | "other";
  statement: string; // factual, paraphrased, attributed
  location?: string;
  attributedTo: string; // Reference id
  limitations?: string;
}

export interface Experiment {
  id: string;
  studyId: string;
  label: string;
  description: string; // paraphrased
  conditions: ExperimentalCondition[];
  observations: Observation[];
  dataLinks: { label: string; url: string; kind: "portal" | "report" | "video" | "dataset" }[];
  referenceIds: string[];
}

export type ResearchStudyStatus = "indexed_metadata_only" | "summary_added" | "reviewed_by_investigator";

export interface ResearchStudy {
  id: string;
  title: string;
  organization: string;
  fundingOrProgram?: string;
  years?: string;
  summary: string; // short paraphrase, not copied text
  topics: ResearchTopic[];
  scale: ResearchScale;
  sourceUrl?: string;
  accessNotes: string;
  licenseOrUseNotes: string;
  experiments: Experiment[];
  referenceIds: string[];
  status: ResearchStudyStatus;
}

export const RESEARCH_EVIDENCE_BANNER =
  "Relevant experiments are provided for scientific reference and are not interpreted as supporting or disproving any specific case hypothesis.";
