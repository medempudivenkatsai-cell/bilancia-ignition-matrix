import type { TriState, TriStateNA } from "@/types/domain";

/**
 * INVESTIGATOR ASSESSMENT ENGINE (Mode 2)
 * ------------------------------------------
 * Separate from the Scientific Comparison engine (src/lib/comparison.ts).
 * This engine never says "the cause was..." \u2014 it only characterizes how
 * the investigator's own case-specific answers affect the viability of the
 * hypothesis "this source ignited this fuel." Every contributing answer is
 * named explicitly in the output; nothing is scored or hidden.
 */

export interface InvestigatorAnswers {
  presentAtOrigin: TriState; // Q1
  sourceActive: TriStateNA; // Q2
  fuelPresent: TriState; // Q3
  closeEnoughToTransferEnergy: TriState; // Q4
  supportingEvidence: TriState; // Q5
  contradictingEvidence: TriState; // Q6
  plausiblePathway: TriState; // Q7
}

export type HypothesisStatus = "viable" | "weakened" | "excluded" | "insufficient";

export interface InvestigatorSummary {
  status: HypothesisStatus;
  statusLabel: string;
  reasoning: string[];
  openItems: string[];
}

const STATUS_LABELS: Record<HypothesisStatus, string> = {
  viable: "Hypothesis remains viable",
  weakened: "Hypothesis is weakened",
  excluded: "Hypothesis may be excluded",
  insufficient: "Insufficient information",
};

export const INVESTIGATOR_QUESTIONS: {
  key: keyof InvestigatorAnswers;
  question: string;
  allowNotApplicable?: boolean;
}[] = [
  { key: "presentAtOrigin", question: "Was the potential ignition source present at the area of origin?" },
  {
    key: "sourceActive",
    question: "Was the source energized, operating, burning, hot, or otherwise active?",
    allowNotApplicable: true,
  },
  { key: "fuelPresent", question: "Was the potential first fuel present?" },
  {
    key: "closeEnoughToTransferEnergy",
    question: "Was the source sufficiently close or in a configuration capable of transferring energy to the fuel?",
  },
  { key: "supportingEvidence", question: "Is there physical or testimonial evidence supporting ignition at this location?" },
  { key: "contradictingEvidence", question: "Is there evidence contradicting this ignition hypothesis?" },
  { key: "plausiblePathway", question: "Is there a plausible pathway from the proposed first fuel to subsequent fire growth/damage?" },
];

export function summarizeInvestigatorAssessment(answers: InvestigatorAnswers): InvestigatorSummary {
  const reasoning: string[] = [];
  const openItems: string[] = [];

  for (const q of INVESTIGATOR_QUESTIONS) {
    if (answers[q.key] === "unknown") {
      openItems.push(q.question);
    }
  }

  // Hard exclusion checks: the source or fuel itself was not established as present.
  if (answers.presentAtOrigin === "no") {
    reasoning.push(
      "The potential ignition source was not established as present at the area of origin \u2014 this alone substantially undermines the hypothesis.",
    );
  }
  if (answers.fuelPresent === "no") {
    reasoning.push(
      "The potential first fuel was not established as present \u2014 this alone substantially undermines the hypothesis.",
    );
  }
  if (answers.presentAtOrigin === "no" || answers.fuelPresent === "no") {
    return {
      status: "excluded",
      statusLabel: STATUS_LABELS.excluded,
      reasoning,
      openItems,
    };
  }

  // Weakening factors.
  const weakenReasons: string[] = [];
  if (answers.sourceActive === "no") {
    weakenReasons.push(
      "The source was not established as energized/active \u2014 an inactive source generally cannot supply ignition energy.",
    );
  }
  if (answers.closeEnoughToTransferEnergy === "no") {
    weakenReasons.push(
      "The source was not established as close enough, or in a configuration capable of, transferring energy to the fuel.",
    );
  }
  if (answers.contradictingEvidence === "yes") {
    weakenReasons.push("Evidence contradicting this ignition hypothesis was identified.");
  }
  if (answers.supportingEvidence === "no" && answers.plausiblePathway === "no") {
    weakenReasons.push(
      "No supporting evidence was identified, and no plausible pathway from this fuel to the observed fire growth/damage was identified.",
    );
  }

  // Supporting factors.
  const supportReasons: string[] = [];
  if (answers.supportingEvidence === "yes") {
    supportReasons.push("Physical or testimonial evidence supporting ignition at this location was identified.");
  }
  if (answers.plausiblePathway === "yes") {
    supportReasons.push("A plausible pathway from this fuel to subsequent fire growth/damage was identified.");
  }

  reasoning.push(...weakenReasons, ...supportReasons);

  // If most answers are still unknown, don't lean either way regardless of
  // the few that were answered.
  const unknownCount = INVESTIGATOR_QUESTIONS.filter(
    (q) => answers[q.key] === "unknown",
  ).length;
  if (unknownCount >= 4 && weakenReasons.length === 0) {
    reasoning.push(
      `${unknownCount} of 7 questions remain unanswered ("unknown") \u2014 too little is established either way to characterize this hypothesis as viable or weakened.`,
    );
    return { status: "insufficient", statusLabel: STATUS_LABELS.insufficient, reasoning, openItems };
  }

  if (weakenReasons.length > 0) {
    if (supportReasons.length > 0) {
      reasoning.push(
        "Note: some factors support the hypothesis while others weaken it \u2014 the weakening factors are treated as controlling here, but this conflict itself is worth further investigation.",
      );
    }
    return { status: "weakened", statusLabel: STATUS_LABELS.weakened, reasoning, openItems };
  }

  if (supportReasons.length > 0) {
    return { status: "viable", statusLabel: STATUS_LABELS.viable, reasoning, openItems };
  }

  reasoning.push("No factors were identified that either support or weaken the hypothesis based on the answers given.");
  return { status: "insufficient", statusLabel: STATUS_LABELS.insufficient, reasoning, openItems };
}

export function defaultInvestigatorAnswers(): InvestigatorAnswers {
  return {
    presentAtOrigin: "unknown",
    sourceActive: "unknown",
    fuelPresent: "unknown",
    closeEnoughToTransferEnergy: "unknown",
    supportingEvidence: "unknown",
    contradictingEvidence: "unknown",
    plausiblePathway: "unknown",
  };
}
