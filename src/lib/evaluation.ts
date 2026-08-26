import type {
  BaseMatrixEntry,
  CaseAnswers,
  EvaluationResult,
  MatrixClassification,
  TriState,
} from "@/types/matrix";
import { CLASSIFICATION_LEGEND } from "@/data/legend";

/**
 * EVALUATION LOGIC
 * ----------------
 * This module is the only place classification decisions are made. It is a
 * plain, transparent decision cascade over the four Bilancia questions -
 * no scoring, weighting, probability, or machine learning is involved, so
 * every result can be traced back to a specific, named rule.
 *
 * Two inputs are kept distinct throughout, matching the source material:
 *   - `baseEntry`: what the reference matrix says about this fuel/ignition
 *     source pairing in general (may be null if no reference data exists yet).
 *   - `caseAnswers`: what the student/investigator has determined for THIS
 *     specific case, which may agree or disagree with the reference matrix.
 *
 * The case-specific answers drive the classification, because the reference
 * matrix describes a different (example) scene, and a real case must be
 * judged on its own evidence. The reference entry is used to (a) pre-fill
 * a sensible default competency answer when one exists, and (b) generate an
 * explicit comparison note when the case diverges from the reference example.
 */

function classifyFromAnswers(answers: CaseAnswers): {
  classification: MatrixClassification;
  reasoning: string[];
} {
  const reasoning: string[] = [];

  if (answers.competent === "no") {
    reasoning.push(
      "Rule: competency = No \u2192 classified Not competent, regardless of proximity, evidence, or pathway.",
    );
    return { classification: "not_competent", reasoning };
  }

  if (answers.competent === "unknown") {
    reasoning.push(
      "Rule: competency has not been established yet, so no classification can be made until Question 1 is answered.",
    );
    return { classification: "needs_data", reasoning };
  }

  // competent === "yes" from here on
  reasoning.push(
    "Rule: competency = Yes \u2192 proceed to evaluate proximity.",
  );

  if (answers.proximity === "no") {
    reasoning.push(
      "Rule: competent, but proximity = No \u2192 classified Competent but ruled out (the source could ignite this fuel in principle, but was not close enough to it in this case).",
    );
    return { classification: "ruled_out", reasoning };
  }

  if (answers.proximity === "unknown") {
    reasoning.push(
      "Rule: competent, but proximity has not been established yet, so no classification can be made until Question 2 is answered.",
    );
    return { classification: "needs_data", reasoning };
  }

  // proximity === "yes"
  reasoning.push(
    "Rule: competent and close \u2192 proceed to evaluate evidence of ignition.",
  );

  if (answers.evidence === "no") {
    reasoning.push(
      "Rule: competent and close, but evidence = No \u2192 classified Competent but ruled out (the pairing is physically plausible, but there is no evidence it actually ignited).",
    );
    return { classification: "ruled_out", reasoning };
  }

  if (answers.evidence === "unknown") {
    reasoning.push(
      "Rule: competent and close, but evidence of ignition has not been established yet, so no classification can be made until Question 3 is answered.",
    );
    return { classification: "needs_data", reasoning };
  }

  // evidence === "yes"
  reasoning.push(
    "Rule: competent, close, and evidence of ignition is present \u2192 proceed to evaluate pathway.",
  );

  if (answers.pathway === "no") {
    reasoning.push(
      "Rule: ignition supported, but pathway = No \u2192 classified Competent but ruled out (ignition of this fuel is supported, but there is no pathway from it to the main fuel/damage observed).",
    );
    return { classification: "ruled_out", reasoning };
  }

  if (answers.pathway === "unknown") {
    reasoning.push(
      "Rule: ignition supported, but the pathway to the main fuel has not been established yet, so no classification can be made until Question 4 is answered.",
    );
    return { classification: "needs_data", reasoning };
  }

  // pathway === "yes"
  reasoning.push(
    "Rule: competent, close, evidence present, and a pathway to the main fuel exists \u2192 classified Competent and close.",
  );
  return { classification: "competent_close", reasoning };
}

function compareToReference(
  baseEntry: BaseMatrixEntry,
  answers: CaseAnswers,
): string[] {
  const notes: string[] = [];
  const fields: { key: keyof CaseAnswers; label: string }[] = [
    { key: "competent", label: "competency" },
    { key: "proximity", label: "proximity" },
    { key: "evidence", label: "evidence" },
    { key: "pathway", label: "pathway" },
  ];

  for (const field of fields) {
    const referenceValue: TriState = baseEntry[field.key];
    const caseValue = answers[field.key];
    if (referenceValue === "unknown" || caseValue === "unknown") continue;
    if (referenceValue !== caseValue) {
      notes.push(
        `This case's ${field.label} answer (${caseValue}) differs from the reference example's recorded ${field.label} (${referenceValue}) for this exact pairing. That is expected \u2014 this case may not be the same scene as the reference example \u2014 but is worth double-checking.`,
      );
    }
  }

  if (notes.length === 0) {
    notes.push(
      "This case's answers are consistent with the reference example's recorded values where both are known.",
    );
  }

  return notes;
}

function headlineFor(classification: MatrixClassification): string {
  switch (classification) {
    case "competent_close":
      return "Possible ignition scenario \u2014 competent and close";
    case "not_competent":
      return "Not competent as an ignition source for this fuel";
    case "ruled_out":
      return "Competent but ruled out";
    case "needs_data":
      return "Additional evidence required";
  }
}

function summaryFor(classification: MatrixClassification): string {
  switch (classification) {
    case "competent_close":
      return "Based on the answers provided, this ignition source and first fuel form a compatible combination that has not been ruled out. This indicates a possible ignition scenario for further investigation \u2014 it does not establish the actual cause of the fire.";
    case "not_competent":
      return "Based on the answers provided, this ignition source is not competent to ignite this fuel, so this combination is not a viable ignition scenario.";
    case "ruled_out":
      return "This ignition source is competent to ignite this fuel in principle, but the case-specific answers rule this combination out as the explanation for this fire.";
    case "needs_data":
      return "There is not yet enough case-specific information to classify this combination. Answer the remaining assessment questions to reach a classification.";
  }
}

export function evaluate(
  baseEntry: BaseMatrixEntry | null,
  caseAnswers: CaseAnswers,
): EvaluationResult {
  const { classification, reasoning } = classifyFromAnswers(caseAnswers);

  if (baseEntry) {
    reasoning.push(...compareToReference(baseEntry, caseAnswers));
  } else {
    reasoning.push(
      "No reference matrix entry exists yet for this exact fuel / ignition source pairing \u2014 this classification is based solely on the case-specific answers entered above.",
    );
  }

  return {
    classification,
    headline: headlineFor(classification),
    summary: summaryFor(classification),
    reasoning,
    baseEntry,
    caseAnswers,
  };
}

/**
 * Produces a sensible starting point for the case-answers form: pre-fills
 * with the reference entry's known values (kept as separate state so the
 * user can freely override them), or all-unknown if there is no reference
 * entry / the field was not recorded in the source.
 */
export function defaultCaseAnswers(baseEntry: BaseMatrixEntry | null): CaseAnswers {
  if (!baseEntry) {
    return { competent: "unknown", proximity: "unknown", evidence: "unknown", pathway: "unknown" };
  }
  return {
    competent: baseEntry.competent,
    proximity: baseEntry.proximity,
    evidence: baseEntry.evidence,
    pathway: baseEntry.pathway,
  };
}

export function classificationLabel(classification: MatrixClassification): string {
  return CLASSIFICATION_LEGEND[classification].label;
}
