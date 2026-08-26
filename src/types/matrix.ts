/**
 * Core domain types for the Bilancia Ignition Matrix(TM) decision-support tool.
 *
 * These types intentionally separate three concerns:
 *  1. Reference data extracted from the source material (BaseMatrixEntry)
 *  2. Answers a specific investigator/student enters for a specific case (CaseAnswers)
 *  3. The computed outcome of combining the two (EvaluationResult)
 *
 * This mirrors the source material's own structure: a reference matrix that
 * records competency, and a separate, case-specific inquiry into proximity,
 * evidence, and pathway for the fire being investigated.
 */

/** A tri-state answer: known-yes, known-no, or not yet determined. */
export type TriState = "yes" | "no" | "unknown";

/**
 * Overall color classification used by the source material's legend:
 *   Red    = Competent and close
 *   Blue   = Not competent
 *   Yellow = Competent but ruled out
 *
 * "gray" is added by this application (not the source material) to represent
 * a scenario where there is not yet enough information to classify a cell,
 * rather than forcing a false classification.
 */
export type MatrixClassification =
  | "competent_close" // Red
  | "not_competent" // Blue
  | "ruled_out" // Yellow
  | "needs_data"; // Gray (application-level, not part of the original legend)

/** Which example set (as presented in the source material) an entry comes from. */
export type MatrixExample = "room" | "vehicle";

/**
 * A single annotation code from the source material, e.g. "(a)", "(c)".
 * These are preserved verbatim as notes rather than being reinterpreted,
 * since their exact scope (e.g. "if the device failed") is defined by the
 * source material's footnotes, not by this application.
 */
export interface SourceNote {
  code: string; // e.g. "a", "c", "d" or a short free-text annotation like "too far"
  meaning?: string; // The footnote definition, if it is defined in the source legend
}

/**
 * Base (reference) matrix entry: what the source material says about a
 * specific fuel / ignition-source pairing, independent of any particular case.
 *
 * Fields follow the four Bilancia assessment questions where the source
 * material documents an answer for that pairing. For the vehicle example,
 * the source material records only a competency + classification per cell
 * (no separate proximity/evidence/pathway breakdown), so those fields are
 * left as "unknown" rather than invented.
 */
export interface BaseMatrixEntry {
  id: string; // stable id, e.g. "room:candle:lace-night-table-cover"
  example: MatrixExample;
  fuel: string;
  ignitionSource: string;

  /** Q1: Is this ignition source competent to ignite this fuel? */
  competent: TriState;

  /** Q2: Is this ignition source close enough to this fuel to ignite it? */
  proximity: TriState;

  /** Q3: Is there evidence of ignition? */
  evidence: TriState;

  /** Q4: Is there a pathway from this fuel to the main fuel/damage? */
  pathway: TriState;

  /** Color-coded classification as shown in the source material. */
  classification: MatrixClassification;

  /** Notes / footnote codes exactly as they appear in the source material. */
  notes: SourceNote[];

  /** Free-text clarifying note extracted from the cell (e.g. "too far", "degrades"). */
  cellText?: string;

  /** Where this entry came from, for traceability back to the source PDF. */
  sourceReference: {
    document: string; // e.g. "Bilancia Ignition Matrix Approach (slide deck)"
    pageOrSlide: number | null; // null when a precise page/slide could not be confirmed
    exampleLabel: string; // e.g. "Room example matrix", "Vehicle example matrix"
  };
}

/**
 * Case-specific answers entered by a student/investigator during an evaluation.
 * These are deliberately independent of the base matrix so the evaluation
 * logic can distinguish "what the reference matrix says" from
 * "what this investigation has actually established."
 */
export interface CaseAnswers {
  competent: TriState;
  proximity: TriState;
  evidence: TriState;
  pathway: TriState;
}

/** The four Bilancia assessment questions, centralized so copy lives in one place. */
export interface AssessmentQuestion {
  key: keyof CaseAnswers;
  question: string;
  helpText: string;
}

/** The result of running the evaluation logic against a base entry + case answers. */
export interface EvaluationResult {
  classification: MatrixClassification;
  headline: string;
  summary: string;
  reasoning: string[]; // ordered list of the specific rules that fired
  baseEntry: BaseMatrixEntry | null; // null when no reference data exists for this pair
  caseAnswers: CaseAnswers;
}

/** A fuel or ignition source as selectable in the UI, scoped to an example set. */
export interface CatalogItem {
  id: string;
  label: string;
  example: MatrixExample;
  description?: string;
}
