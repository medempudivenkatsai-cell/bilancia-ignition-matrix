import { buildEntry, type RawCell } from "./buildEntry";
import { ROOM_EXAMPLE_NOTE_DEFINITIONS } from "./legend";
import type { BaseMatrixEntry } from "@/types/matrix";

/**
 * ROOM EXAMPLE MATRIX
 * Transcribed directly from the "Bilancia Ignition Matrix Approach" slide deck,
 * the color-coded example table (fuels down the side, sources across the top).
 *
 * Source reference: slides showing the table with columns
 * Clock radio / Cell phone charger / Cigarette / Candle / Compact fluorescent
 * lamp / Plug-in room refresher, and rows Lace night table cover / Sheets or
 * covers / Curtains / Plastic decorative flowers / Lamp shade.
 *
 * Transcription rules followed:
 * - Where a numbered answer (1-4) was blank or illegible in the slide
 *   (e.g. a bare "1." or "4." with no yes/no shown), the value is recorded
 *   as "unknown" rather than guessed.
 * - "3. maybe" is recorded as evidence: "unknown" (the source material does
 *   not use "maybe" as one of its defined yes/no/blank states, so treating it
 *   as a firm yes or no would misrepresent the source).
 * - Footnote codes such as (a), (c), (d) are preserved as notes.
 * - Free-text written directly in a cell (e.g. "path", "gravity", "shade",
 *   "indirect") is preserved in cellText.
 * - Cell background color from the slide is recorded as classification.
 */

const EXAMPLE_LABEL = "Room example matrix";
// Precise slide number could not be confirmed from the supplied material;
// the room example appears across the matrix-approach and color-coding slides.
const PAGE_OR_SLIDE: number | null = null;

const rawCells: RawCell[] = [
  // --- Lace night table cover ---
  {
    fuel: "Lace night table cover",
    ignitionSource: "Clock radio",
    competent: "yes",
    proximity: "yes",
    evidence: "no",
    pathway: "yes",
    classification: "ruled_out",
    noteCodes: ["a", "d"],
    cellText: "path",
  },
  {
    fuel: "Lace night table cover",
    ignitionSource: "Cell phone charger",
    competent: "yes",
    proximity: "no",
    evidence: "unknown",
    pathway: "yes",
    classification: "ruled_out",
    noteCodes: ["a", "c"],
  },
  {
    fuel: "Lace night table cover",
    ignitionSource: "Cigarette",
    competent: "unknown",
    proximity: "yes",
    evidence: "no",
    pathway: "unknown",
    classification: "ruled_out",
  },
  {
    fuel: "Lace night table cover",
    ignitionSource: "Candle",
    competent: "yes",
    proximity: "yes",
    evidence: "unknown",
    pathway: "yes",
    classification: "competent_close",
    cellText: "maybe",
  },
  {
    fuel: "Lace night table cover",
    ignitionSource: "Compact fluorescent lamp",
    competent: "yes",
    proximity: "yes",
    evidence: "no",
    pathway: "yes",
    classification: "ruled_out",
    noteCodes: ["a", "c", "d"],
    cellText: "gravity",
  },
  {
    fuel: "Lace night table cover",
    ignitionSource: "Plug-in room refresher",
    competent: "yes",
    proximity: "no",
    evidence: "no",
    pathway: "unknown",
    classification: "ruled_out",
    noteCodes: ["a", "d"],
  },

  // --- Sheets or covers ---
  {
    fuel: "Sheets or covers",
    ignitionSource: "Clock radio",
    competent: "no",
    proximity: "no",
    evidence: "no",
    pathway: "yes",
    classification: "ruled_out",
    noteCodes: ["c", "d"],
    cellText: "gravity",
  },
  {
    fuel: "Sheets or covers",
    ignitionSource: "Cell phone charger",
    competent: "yes",
    proximity: "yes",
    evidence: "no",
    pathway: "yes",
    classification: "ruled_out",
    noteCodes: ["a", "c", "d"],
  },
  {
    fuel: "Sheets or covers",
    ignitionSource: "Cigarette",
    competent: "unknown",
    proximity: "no",
    evidence: "no",
    pathway: "unknown",
    classification: "ruled_out",
  },
  {
    fuel: "Sheets or covers",
    ignitionSource: "Candle",
    competent: "yes",
    proximity: "no",
    evidence: "unknown",
    pathway: "unknown",
    classification: "ruled_out",
  },
  {
    fuel: "Sheets or covers",
    ignitionSource: "Compact fluorescent lamp",
    competent: "yes",
    proximity: "no",
    evidence: "unknown",
    pathway: "unknown",
    classification: "ruled_out",
    noteCodes: ["a", "c"],
  },
  {
    fuel: "Sheets or covers",
    ignitionSource: "Plug-in room refresher",
    competent: "yes",
    proximity: "yes",
    evidence: "unknown",
    pathway: "unknown",
    classification: "ruled_out",
    noteCodes: ["a"],
  },

  // --- Curtains ---
  {
    fuel: "Curtains",
    ignitionSource: "Clock radio",
    competent: "no",
    proximity: "no",
    evidence: "no",
    pathway: "yes",
    classification: "ruled_out",
    noteCodes: ["c", "d"],
    cellText: "path",
  },
  {
    fuel: "Curtains",
    ignitionSource: "Cell phone charger",
    competent: "yes",
    proximity: "yes",
    evidence: "no",
    pathway: "yes",
    classification: "ruled_out",
    noteCodes: ["a", "c", "d"],
  },
  {
    fuel: "Curtains",
    ignitionSource: "Cigarette",
    competent: "unknown",
    proximity: "no",
    evidence: "no",
    pathway: "unknown",
    classification: "ruled_out",
  },
  {
    fuel: "Curtains",
    ignitionSource: "Candle",
    competent: "yes",
    proximity: "no",
    evidence: "unknown",
    pathway: "unknown",
    classification: "ruled_out",
  },
  {
    fuel: "Curtains",
    ignitionSource: "Compact fluorescent lamp",
    competent: "yes",
    proximity: "no",
    evidence: "unknown",
    pathway: "unknown",
    classification: "ruled_out",
    noteCodes: ["a", "c"],
  },
  {
    fuel: "Curtains",
    ignitionSource: "Plug-in room refresher",
    competent: "yes",
    proximity: "yes",
    evidence: "no",
    pathway: "yes",
    classification: "ruled_out",
    noteCodes: ["a", "d"],
    cellText: "shade",
  },

  // --- Plastic decorative flowers ---
  {
    fuel: "Plastic decorative flowers",
    ignitionSource: "Clock radio",
    competent: "no",
    proximity: "no",
    evidence: "no",
    pathway: "unknown",
    classification: "ruled_out",
    noteCodes: ["c", "d"],
  },
  {
    fuel: "Plastic decorative flowers",
    ignitionSource: "Cell phone charger",
    competent: "yes",
    proximity: "no",
    evidence: "no",
    pathway: "no",
    classification: "ruled_out",
    noteCodes: ["a", "c", "d"],
  },
  {
    fuel: "Plastic decorative flowers",
    ignitionSource: "Cigarette",
    competent: "no",
    proximity: "unknown",
    evidence: "no",
    pathway: "unknown",
    classification: "not_competent",
  },
  {
    fuel: "Plastic decorative flowers",
    ignitionSource: "Candle",
    competent: "yes",
    proximity: "yes",
    evidence: "unknown",
    pathway: "yes",
    classification: "competent_close",
    cellText: "maybe",
  },
  {
    fuel: "Plastic decorative flowers",
    ignitionSource: "Compact fluorescent lamp",
    competent: "no",
    proximity: "no",
    evidence: "unknown",
    pathway: "yes",
    classification: "not_competent",
    noteCodes: ["a", "c"],
    cellText: "shade",
  },
  {
    fuel: "Plastic decorative flowers",
    ignitionSource: "Plug-in room refresher",
    competent: "no",
    proximity: "no",
    evidence: "no",
    pathway: "no",
    classification: "not_competent",
    noteCodes: ["a", "c", "d"],
  },

  // --- Lamp shade ---
  {
    fuel: "Lamp shade",
    ignitionSource: "Clock radio",
    competent: "yes",
    proximity: "no",
    evidence: "no",
    pathway: "yes",
    classification: "ruled_out",
    noteCodes: ["d"],
    cellText: "path",
  },
  {
    fuel: "Lamp shade",
    ignitionSource: "Cell phone charger",
    competent: "yes",
    proximity: "no",
    evidence: "no",
    pathway: "no",
    classification: "ruled_out",
    noteCodes: ["a", "c", "d"],
  },
  {
    fuel: "Lamp shade",
    ignitionSource: "Cigarette",
    competent: "unknown",
    proximity: "no",
    evidence: "no",
    pathway: "unknown",
    classification: "ruled_out",
  },
  {
    fuel: "Lamp shade",
    ignitionSource: "Candle",
    competent: "yes",
    proximity: "no",
    evidence: "no",
    pathway: "unknown",
    classification: "ruled_out",
  },
  {
    fuel: "Lamp shade",
    ignitionSource: "Compact fluorescent lamp",
    competent: "no",
    proximity: "yes",
    evidence: "unknown",
    pathway: "yes",
    classification: "not_competent",
    noteCodes: ["a", "c"],
    cellText: "indirect / path",
  },
  {
    fuel: "Lamp shade",
    ignitionSource: "Plug-in room refresher",
    competent: "no",
    proximity: "no",
    evidence: "no",
    pathway: "no",
    classification: "not_competent",
    noteCodes: ["c", "d"],
  },
];

export const ROOM_EXAMPLE_ENTRIES: BaseMatrixEntry[] = rawCells.map((cell) =>
  buildEntry(
    "room",
    cell,
    EXAMPLE_LABEL,
    ROOM_EXAMPLE_NOTE_DEFINITIONS,
    PAGE_OR_SLIDE,
  ),
);
