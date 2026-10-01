import type { SourceFuelRelationship } from "@/types/domain";

/**
 * PRE-VETTED SOURCE-FUEL RELATIONSHIPS
 * --------------------------------------
 * This table is intentionally empty for Version 2. Per the project brief:
 * "DO NOT create relationships unless supported." No relationship in this
 * dataset has yet been reviewed and validated by Dr. Gorbett or another
 * qualified reviewer, so none are pre-asserted here.
 *
 * The Scientific Comparison shown in the app (Mode 1) is instead computed at
 * runtime, directly from each fuel's and source's Measurement data, by
 * src/lib/comparison.ts \u2014 with evidenceType "derived" and a full numeric
 * reasoning trace. That derived comparison is NOT the same thing as an
 * expert-reviewed relationship: it is a transparent, mechanical reading of
 * the numbers on file, nothing more.
 *
 * Once Dr. Gorbett (or another qualified reviewer) explicitly validates a
 * specific fuel/source pairing's assessment, add it here with
 * evidenceType "expert" (or "experimental" / "handbook" / "database" as
 * appropriate) and referenceIds pointing to the supporting citation(s). The
 * UI will then prefer this entry over the runtime-derived comparison.
 */
export const SOURCE_FUEL_RELATIONSHIPS: SourceFuelRelationship[] = [];

export function findRelationship(
  fuelId: string,
  ignitionSourceId: string,
): SourceFuelRelationship | undefined {
  return SOURCE_FUEL_RELATIONSHIPS.find(
    (r) => r.fuelId === fuelId && r.ignitionSourceId === ignitionSourceId,
  );
}
