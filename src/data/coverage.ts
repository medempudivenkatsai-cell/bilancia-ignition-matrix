import { FUELS } from "./fuels";
import { IGNITION_SOURCES } from "./ignitionSources";
import { REFERENCES, getReference } from "./references";
import type { Fuel, IgnitionSource, Measurement, ReferenceSourceType } from "@/types/domain";

function fuelMeasurements(fuel: Fuel): Measurement[] {
  const primary = Object.values(fuel.properties).filter((v): v is Measurement => Boolean(v));
  const supplementary = (fuel.supplementaryMeasurements ?? []).map((s) => s.measurement);
  return [...primary, ...supplementary];
}

function sourceMeasurements(source: IgnitionSource): Measurement[] {
  return Object.values(source.properties).filter((v): v is Measurement => Boolean(v));
}

function sourceTypeOf(measurement: Measurement): ReferenceSourceType | "unknown" {
  const ref = getReference(measurement.sourceId);
  return ref?.sourceType ?? "unknown";
}

function tally(measurements: Measurement[]): Record<ReferenceSourceType | "unknown", number> {
  const counts: Record<string, number> = {
    handbook: 0,
    spreadsheet: 0,
    FSRI: 0,
    NIST: 0,
    expert: 0,
    ATF: 0,
    research_portal: 0,
    unknown: 0,
  };
  for (const m of measurements) {
    counts[sourceTypeOf(m)] += 1;
  }
  return counts as Record<ReferenceSourceType | "unknown", number>;
}

export interface CoverageStats {
  totalMaterials: number;
  totalHiddenNonExplosibleMaterials: number;
  totalIgnitionSources: number;
  totalFuelMeasurements: number;
  totalSourceMeasurements: number;
  totalMeasurements: number;
  byOrigin: Record<ReferenceSourceType | "unknown", number>;
  /** Fuel-side measurement counts by origin (subset of byOrigin, split out for the Sources/Coverage table). */
  fuelMeasurementsByOrigin: Record<ReferenceSourceType | "unknown", number>;
  /** Ignition-source-side measurement counts by origin. */
  sourceMeasurementsByOrigin: Record<ReferenceSourceType | "unknown", number>;
  /** Distinct Fuel records containing at least one measurement from each origin. */
  fuelRecordsByOrigin: Record<ReferenceSourceType | "unknown", number>;
  /** Distinct IgnitionSource records containing at least one measurement from each origin. */
  sourceRecordsByOrigin: Record<ReferenceSourceType | "unknown", number>;
  totalReferences: number;
  perIgnitionSourceCounts: { id: string; name: string; category: string; measurementCount: number }[];
}

function originsPresent(measurements: Measurement[]): Set<ReferenceSourceType | "unknown"> {
  return new Set(measurements.map(sourceTypeOf));
}

function emptyOriginRecord(): Record<ReferenceSourceType | "unknown", number> {
  return { handbook: 0, spreadsheet: 0, FSRI: 0, NIST: 0, expert: 0, ATF: 0, research_portal: 0, unknown: 0 };
}

export function computeCoverageStats(): CoverageStats {
  const fuelMeasurementLists = FUELS.map(fuelMeasurements);
  const sourceMeasurementLists = IGNITION_SOURCES.map(sourceMeasurements);

  const allFuelMeasurements = fuelMeasurementLists.flat();
  const allSourceMeasurements = sourceMeasurementLists.flat();
  const all = [...allFuelMeasurements, ...allSourceMeasurements];

  const fuelRecordsByOrigin = emptyOriginRecord();
  fuelMeasurementLists.forEach((measurements) => {
    for (const origin of originsPresent(measurements)) {
      fuelRecordsByOrigin[origin] += 1;
    }
  });

  const sourceRecordsByOrigin = emptyOriginRecord();
  sourceMeasurementLists.forEach((measurements) => {
    for (const origin of originsPresent(measurements)) {
      sourceRecordsByOrigin[origin] += 1;
    }
  });

  return {
    totalMaterials: FUELS.filter((f) => !f.testedNonExplosible).length,
    totalHiddenNonExplosibleMaterials: FUELS.filter((f) => f.testedNonExplosible).length,
    totalIgnitionSources: IGNITION_SOURCES.length,
    totalFuelMeasurements: allFuelMeasurements.length,
    totalSourceMeasurements: allSourceMeasurements.length,
    totalMeasurements: all.length,
    byOrigin: tally(all),
    fuelMeasurementsByOrigin: tally(allFuelMeasurements),
    sourceMeasurementsByOrigin: tally(allSourceMeasurements),
    fuelRecordsByOrigin,
    sourceRecordsByOrigin,
    totalReferences: REFERENCES.length,
    perIgnitionSourceCounts: IGNITION_SOURCES.map((s) => ({
      id: s.id,
      name: s.name,
      category: s.category,
      measurementCount: sourceMeasurements(s).length,
    })),
  };
}
