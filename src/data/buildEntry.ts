import type {
  BaseMatrixEntry,
  MatrixClassification,
  MatrixExample,
  SourceNote,
  TriState,
} from "@/types/matrix";

/**
 * Compact, literal transcription of a single matrix cell.
 * This shape exists purely to make the raw transcription in roomExample.ts /
 * vehicleExample.ts readable and easy to compare against the source slides
 * cell-by-cell. It is expanded into the full BaseMatrixEntry shape by
 * buildEntry() below. No values are inferred here beyond what is written.
 */
export interface RawCell {
  fuel: string;
  ignitionSource: string;
  competent: TriState;
  proximity: TriState;
  evidence: TriState;
  pathway: TriState;
  classification: MatrixClassification;
  /** Footnote codes exactly as printed, e.g. ["a", "c"]. */
  noteCodes?: string[];
  /** Any free-text annotation written directly in the cell, e.g. "too far". */
  cellText?: string;
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export function buildEntry(
  example: MatrixExample,
  cell: RawCell,
  exampleLabel: string,
  noteDefinitions: Record<string, string>,
  pageOrSlide: number | null,
): BaseMatrixEntry {
  const notes: SourceNote[] = (cell.noteCodes ?? []).map((code) => ({
    code,
    meaning: noteDefinitions[code],
  }));

  return {
    id: `${example}:${slugify(cell.fuel)}:${slugify(cell.ignitionSource)}`,
    example,
    fuel: cell.fuel,
    ignitionSource: cell.ignitionSource,
    competent: cell.competent,
    proximity: cell.proximity,
    evidence: cell.evidence,
    pathway: cell.pathway,
    classification: cell.classification,
    notes,
    cellText: cell.cellText,
    sourceReference: {
      document: "Bilancia Ignition Matrix\u2122 Approach (slide deck)",
      pageOrSlide,
      exampleLabel,
    },
  };
}
