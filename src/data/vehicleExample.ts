import { buildEntry, type RawCell } from "./buildEntry";
import type { BaseMatrixEntry } from "@/types/matrix";

/**
 * VEHICLE EXAMPLE MATRIX
 * Transcribed directly from the "Vehicle example" slide in the source deck.
 *
 * Important extraction note: unlike the room example, this table only records
 * a competency call ("Comp" / "Not comp", sometimes with a short qualifier
 * like "too far" or "degrades") plus a cell background color. It does NOT
 * separately break out proximity / evidence / pathway answers the way the
 * room example does. To avoid inventing data the source does not contain:
 *   - `competent` is set from the explicit "Comp" / "Not comp" text.
 *   - `proximity`, `evidence`, and `pathway` are all recorded as "unknown"
 *     for every vehicle-example entry.
 *   - Qualifiers written in the cell (e.g. "too far", "degrades") are kept
 *     verbatim in `cellText` so that context is not lost, even though they
 *     read as informal proximity/degradation notes.
 * - Cell background color from the slide is recorded as classification.
 */

const EXAMPLE_LABEL = "Vehicle example matrix";
const PAGE_OR_SLIDE: number | null = null; // Final slide of the supplied deck; exact numbering not printed.

const IGNITION_SOURCES = [
  "Locked brakes",
  "Seized bearing",
  "Exhaust manifold",
  "Catalytic converter",
  "Ignition sparks",
  "Static discharge",
  "12V arc (fused)",
  "12V arc (unfused)",
  "PVC insulation open flame",
  "Metal to metal impact",
  "Stone to metal impact",
  "Glowing 16AWG wire",
] as const;

type Cls = "competent_close" | "not_competent" | "ruled_out";

interface VehicleRow {
  fuel: string;
  cells: {
    competent: boolean;
    classification: Cls;
    cellText?: string;
  }[]; // one entry per IGNITION_SOURCES, in order
}

const rows: VehicleRow[] = [
  {
    fuel: "Brake fluid (non-DOT4)",
    cells: [
      { competent: true, classification: "ruled_out" }, // Locked brakes
      { competent: true, classification: "ruled_out" }, // Seized bearing
      { competent: true, classification: "ruled_out" }, // Exhaust manifold
      { competent: true, classification: "ruled_out" }, // Catalytic converter
      { competent: false, classification: "not_competent" }, // Ignition sparks
      { competent: false, classification: "not_competent" }, // Static discharge
      { competent: false, classification: "not_competent" }, // 12V arc (fused)
      { competent: false, classification: "not_competent" }, // 12V arc (unfused)
      { competent: true, classification: "competent_close" }, // PVC insulation open flame
      { competent: false, classification: "not_competent" }, // Metal to metal impact
      { competent: false, classification: "not_competent" }, // Stone to metal impact
      { competent: false, classification: "not_competent" }, // Glowing 16AWG wire
    ],
  },
  {
    fuel: "Brake fluid (DOT4)",
    cells: [
      { competent: false, classification: "not_competent" },
      { competent: false, classification: "not_competent" },
      { competent: false, classification: "not_competent" },
      { competent: false, classification: "not_competent" },
      { competent: false, classification: "not_competent" },
      { competent: false, classification: "not_competent" },
      { competent: false, classification: "not_competent" },
      { competent: false, classification: "not_competent" },
      { competent: true, classification: "competent_close" },
      { competent: false, classification: "not_competent" },
      { competent: false, classification: "not_competent" },
      { competent: true, classification: "ruled_out" },
    ],
  },
  {
    fuel: "Motor oil",
    cells: [
      { competent: true, classification: "ruled_out" },
      { competent: true, classification: "ruled_out" },
      { competent: true, classification: "ruled_out" },
      { competent: true, classification: "ruled_out" },
      { competent: false, classification: "not_competent" },
      { competent: false, classification: "not_competent" },
      { competent: false, classification: "not_competent" },
      { competent: false, classification: "not_competent" },
      { competent: true, classification: "competent_close" },
      { competent: false, classification: "not_competent" },
      { competent: false, classification: "not_competent" },
      { competent: false, classification: "not_competent" },
    ],
  },
  {
    fuel: "Gasoline",
    cells: [
      { competent: true, classification: "ruled_out" },
      { competent: true, classification: "ruled_out" },
      { competent: true, classification: "ruled_out" },
      { competent: true, classification: "ruled_out" },
      { competent: true, classification: "ruled_out" },
      { competent: true, classification: "ruled_out" },
      { competent: true, classification: "ruled_out" },
      { competent: true, classification: "ruled_out" },
      { competent: true, classification: "competent_close" },
      { competent: true, classification: "ruled_out" },
      { competent: true, classification: "ruled_out" },
      { competent: false, classification: "not_competent" },
    ],
  },
  {
    fuel: "Propane hose",
    cells: [
      { competent: false, classification: "not_competent", cellText: "too far" },
      { competent: false, classification: "not_competent", cellText: "too far" },
      { competent: false, classification: "not_competent", cellText: "degrades" },
      { competent: false, classification: "not_competent", cellText: "degrades" },
      { competent: false, classification: "not_competent" },
      { competent: false, classification: "not_competent" },
      { competent: false, classification: "not_competent" },
      { competent: false, classification: "not_competent" },
      { competent: true, classification: "competent_close" },
      { competent: false, classification: "not_competent" },
      { competent: false, classification: "not_competent" },
      { competent: false, classification: "not_competent", cellText: "degrades" },
    ],
  },
  {
    fuel: "PVC insulation",
    cells: [
      { competent: true, classification: "ruled_out", cellText: "too far" },
      { competent: true, classification: "ruled_out", cellText: "too far" },
      { competent: true, classification: "ruled_out" },
      { competent: true, classification: "ruled_out", cellText: "too far" },
      { competent: false, classification: "not_competent" },
      { competent: false, classification: "not_competent" },
      { competent: false, classification: "not_competent" },
      { competent: false, classification: "not_competent" },
      { competent: true, classification: "competent_close" },
      { competent: false, classification: "not_competent" },
      { competent: false, classification: "not_competent" },
      { competent: true, classification: "competent_close" },
    ],
  },
  {
    fuel: "Plastic wheel inner fender",
    cells: [
      { competent: true, classification: "ruled_out", cellText: "too far" },
      { competent: true, classification: "ruled_out", cellText: "too far" },
      { competent: true, classification: "ruled_out", cellText: "too far" },
      { competent: true, classification: "ruled_out", cellText: "too far" },
      { competent: false, classification: "not_competent" },
      { competent: false, classification: "not_competent" },
      { competent: false, classification: "not_competent" },
      { competent: false, classification: "not_competent" },
      { competent: true, classification: "competent_close" },
      { competent: false, classification: "not_competent" },
      { competent: false, classification: "not_competent" },
      { competent: true, classification: "competent_close" },
    ],
  },
];

const rawCells: RawCell[] = rows.flatMap((row) =>
  row.cells.map((cell, i) => ({
    fuel: row.fuel,
    ignitionSource: IGNITION_SOURCES[i],
    competent: (cell.competent ? "yes" : "no") as "yes" | "no",
    proximity: "unknown" as const,
    evidence: "unknown" as const,
    pathway: "unknown" as const,
    classification: cell.classification,
    cellText: cell.cellText,
  })),
);

export const VEHICLE_EXAMPLE_ENTRIES: BaseMatrixEntry[] = rawCells.map((cell) =>
  buildEntry("vehicle", cell, EXAMPLE_LABEL, {}, PAGE_OR_SLIDE),
);
