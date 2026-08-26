import type { AssessmentQuestion, MatrixClassification } from "@/types/matrix";

/**
 * All content in this file is transcribed directly from the source slide deck,
 * "Bilancia Ignition Matrix(TM) Approach" (developed by Lou Bilancia, P.E., Oregon).
 * Nothing here is inferred or invented.
 */

export const SOURCE_DOCUMENT_TITLE = "Bilancia Ignition Matrix\u2122 Approach";
export const SOURCE_DOCUMENT_AUTHOR = "Lou Bilancia, P.E. (Oregon)";

/** The four primary assessment questions, exactly as stated in the source material. */
export const ASSESSMENT_QUESTIONS: AssessmentQuestion[] = [
  {
    key: "competent",
    question: "Is this ignition source competent to ignite this fuel?",
    helpText:
      "A source is \"competent\" when it is physically capable of producing the type and amount of heat energy this fuel needs to ignite.",
  },
  {
    key: "proximity",
    question:
      "Is this ignition source close enough to this fuel to be capable of igniting it?",
    helpText:
      "Competency alone is not enough \u2014 the source must also have been positioned close enough to the fuel in this specific scene.",
  },
  {
    key: "evidence",
    question: "Is there evidence of ignition?",
    helpText:
      "Physical, testimonial, or documentary evidence that ignition actually occurred at this source/fuel pairing.",
  },
  {
    key: "pathway",
    question:
      "Is there a pathway for a fire ignited in this fuel to ignite the main fuel and lead to this level of damage?",
    helpText:
      "Even a confirmed ignition of a small first fuel must be able to spread to explain the observed damage.",
  },
];

/** Color legend exactly as given in the source material. */
export const CLASSIFICATION_LEGEND: Record<
  MatrixClassification,
  { label: string; sourceLabel: string | null; colorName: string }
> = {
  competent_close: {
    label: "Competent and close",
    sourceLabel: "Red \u2013 Competent and close",
    colorName: "red",
  },
  not_competent: {
    label: "Not competent",
    sourceLabel: "Blue \u2013 Not competent",
    colorName: "blue",
  },
  ruled_out: {
    label: "Competent but ruled out",
    sourceLabel: "Yellow \u2013 Competent but ruled out",
    colorName: "yellow",
  },
  needs_data: {
    label: "Insufficient information / further evaluation required",
    sourceLabel: null, // Not part of the original legend; added by this application.
    colorName: "gray",
  },
};

/**
 * Footnote codes shown beneath the room example matrix in the source material.
 * Only codes (a)-(d) were legible; if additional codes exist in the original
 * document they were not legible in the supplied material and are not included.
 */
export const ROOM_EXAMPLE_NOTE_DEFINITIONS: Record<string, string> = {
  a: "If the device failed",
  b: "If fuel was cellulosic with a breeze",
  c: "Only with open flame",
  d: "Device was intact",
};

/**
 * Additional single-letter codes shown in the source material's legend area.
 * These codes were not observed attached to any specific cell in the legible
 * example matrices supplied, so they are documented here for reference only.
 */
export const ADDITIONAL_SOURCE_CODES: Record<string, string> = {
  P: "Plume or flashover",
  W: "Witnessed",
  F: "Open flame",
  N: "Not energized",
};

export const DISCLAIMER_TEXT =
  "This tool is intended for educational and decision-support purposes. Matrix results should be evaluated together with scene evidence, testing, documentation, and professional fire investigation methodology.";

export const DATASET_SCOPE_NOTICE =
  "Current dataset contains example matrix information provided in the source material and may be expanded.";
