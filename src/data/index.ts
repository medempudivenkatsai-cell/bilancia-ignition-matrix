import { ROOM_EXAMPLE_ENTRIES } from "./roomExample";
import { VEHICLE_EXAMPLE_ENTRIES } from "./vehicleExample";
import type { BaseMatrixEntry, CatalogItem, MatrixExample } from "@/types/matrix";

/**
 * This is the single source of truth for reference matrix data in the app.
 *
 * TO ADD OR EDIT DATA:
 *  - Room-example cells live in ./roomExample.ts
 *  - Vehicle-example cells live in ./vehicleExample.ts
 *  - Add a brand-new example set by creating a new file following the same
 *    pattern (a RawCell[] plus buildEntry()) and importing it here.
 * No component or evaluation logic file should ever contain matrix data directly.
 */
export const ALL_ENTRIES: BaseMatrixEntry[] = [
  ...ROOM_EXAMPLE_ENTRIES,
  ...VEHICLE_EXAMPLE_ENTRIES,
];

export function getEntriesByExample(example: MatrixExample): BaseMatrixEntry[] {
  return ALL_ENTRIES.filter((entry) => entry.example === example);
}

export function findEntry(
  example: MatrixExample,
  fuel: string,
  ignitionSource: string,
): BaseMatrixEntry | null {
  return (
    ALL_ENTRIES.find(
      (entry) =>
        entry.example === example &&
        entry.fuel === fuel &&
        entry.ignitionSource === ignitionSource,
    ) ?? null
  );
}

function uniqueInOrder(values: string[]): string[] {
  return Array.from(new Set(values));
}

export function getFuelCatalog(example: MatrixExample): CatalogItem[] {
  const fuels = uniqueInOrder(
    getEntriesByExample(example).map((entry) => entry.fuel),
  );
  return fuels.map((fuel) => ({
    id: fuel,
    label: fuel,
    example,
  }));
}

export function getIgnitionSourceCatalog(example: MatrixExample): CatalogItem[] {
  const sources = uniqueInOrder(
    getEntriesByExample(example).map((entry) => entry.ignitionSource),
  );
  return sources.map((source) => ({
    id: source,
    label: source,
    example,
  }));
}

export const EXAMPLE_SETS: { id: MatrixExample; label: string; description: string }[] = [
  {
    id: "room",
    label: "Room example",
    description:
      "Bedroom-style first fuels (lace night table cover, sheets, curtains, plastic decorative flowers, lamp shade) evaluated against common household ignition sources.",
  },
  {
    id: "vehicle",
    label: "Vehicle example",
    description:
      "Vehicle-related first fuels (brake fluid, motor oil, gasoline, propane hose, PVC insulation, plastic trim) evaluated against vehicle-related ignition sources.",
  },
];

/**
 * Known gaps and limitations in this extraction, tracked explicitly so the
 * application never silently pretends to have more information than the
 * source material actually provided. Shown in the About / Methodology page.
 */
export const EXTRACTION_LIMITATIONS: string[] = [
  "The supplied source material contains two worked examples (a room/bedroom example and a vehicle example), not a single master matrix covering all fuels and ignition sources. This dataset should be treated as a seed, not a complete reference matrix.",
  "In the room example, several individual cells left the competency (Q1) or pathway (Q4) answer blank or illegible in the source slide (e.g. a bare \"1.\" with no yes/no). Those values are recorded as \"unknown\" rather than guessed.",
  "A small number of room-example cells used the word \"maybe\" for evidence of ignition. Since \"maybe\" is not one of the source material's defined yes/no states, it is recorded as \"unknown\" and the original word is preserved as a note.",
  "The vehicle example records only a competency call and a color classification per cell \u2014 it does not separately document proximity, evidence, or pathway the way the room example does. Those three fields are therefore recorded as \"unknown\" for every vehicle-example entry, not inferred from the classification color.",
  "Kitchen-example photos in the source material (fuels and ignition sources circled in kitchen photographs) identify candidate items visually but do not include a legible pair-wise matrix, so no matrix entries were extracted from them. They are referenced narratively in the About page only.",
  "Exact page/slide numbers for each example could not be confirmed from the supplied material and are recorded as null (not guessed) in each entry's source reference.",
  "Additional single-letter codes (P, W, F, N) appear in the source legend but were not observed attached to any specific cell in the supplied examples, so they are documented for reference only and not applied to any entry.",
];
