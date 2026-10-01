import type {
  ComparisonDataStatus,
  Fuel,
  IgnitionSource,
  Measurement,
} from "@/types/domain";
import { parseNumericRange, toCelsius, toKwPerM2 } from "./units";
import { findRelationship } from "@/data/sourceFuelRelationships";

/**
 * SCIENTIFIC COMPARISON ENGINE (Mode 1)
 * -----------------------------------------
 * Per Dr. Gorbett's guidance: this engine does NOT decide whether a source
 * is "competent" to ignite a fuel. Ignition is scenario-dependent \u2014 it
 * depends on contact, duration, geometry, ventilation, material condition,
 * and test-apparatus configuration, none of which this reference data alone
 * captures. Automatically declaring "supports possible competency" from a
 * temperature/flux comparison would overstate what the numbers actually
 * establish.
 *
 * Instead, this module does two things, and nothing more:
 *   1. Reports how much of the numeric reference data needed for a
 *      comparison is actually available (ComparisonDataStatus).
 *   2. States the raw factual relationship between the numbers on file
 *      ("the reported source value exceeds the reported fuel value"), with
 *      full units, test methods, and citations \u2014 without characterizing
 *      what that means for competency in the actual fire scenario.
 *
 * The competency judgment itself belongs to the investigator, recorded
 * explicitly (see src/lib/investigatorAssessment.ts and the
 * CompetencyDeterminationControl component) \u2014 or, for a specific pairing a
 * qualified reviewer has already validated, in
 * src/data/sourceFuelRelationships.ts.
 */

export interface ComparisonCheck {
  label: string;
  outcome: "exceeds" | "below" | "overlap" | "unavailable";
  detail: string;
}

export interface ComparisonResult {
  dataStatus: ComparisonDataStatus;
  statusLabel: string;
  checks: ComparisonCheck[];
  interpretationNote: string;
  expertReviewed: {
    assessment: "competent" | "not_competent" | "undetermined";
    explanation: string;
    conditions: string[];
  } | null;
}

const STATUS_LABELS: Record<ComparisonDataStatus, string> = {
  full_comparison_available: "Comparison data available",
  partial_comparison_available: "Partial comparison data available",
  insufficient_data: "Insufficient data",
};

const INTERPRETATION_NOTE =
  "This comparison does not establish source competency in the actual fire scenario. Competency depends on contact, exposure duration, geometry, ventilation, material condition, and other scene-specific evidence, none of which is captured by a reference-property comparison alone. Evaluate the scenario, then record your own determination below.";

function bestFuelIgnitionTemperature(
  fuel: Fuel,
): { measurement: Measurement; label: string } | null {
  if (fuel.properties.pilotedIgnitionTemperature && !fuel.properties.pilotedIgnitionTemperature.excludeFromComparison) {
    return { measurement: fuel.properties.pilotedIgnitionTemperature, label: "piloted ignition temperature" };
  }
  if (fuel.properties.ignitionTemperature && !fuel.properties.ignitionTemperature.excludeFromComparison) {
    return { measurement: fuel.properties.ignitionTemperature, label: "ignition temperature" };
  }
  if (fuel.properties.autoIgnitionTemperature && !fuel.properties.autoIgnitionTemperature.excludeFromComparison) {
    return { measurement: fuel.properties.autoIgnitionTemperature, label: "auto-ignition temperature" };
  }
  return null;
}

function bestSourceTemperature(
  source: IgnitionSource,
): { measurement: Measurement; label: string } | null {
  if (source.properties.surfaceTemperature && !source.properties.surfaceTemperature.excludeFromComparison) {
    return { measurement: source.properties.surfaceTemperature, label: "surface/contact temperature" };
  }
  if (source.properties.temperature && !source.properties.temperature.excludeFromComparison) {
    return { measurement: source.properties.temperature, label: "temperature" };
  }
  return null;
}

function temperatureCheck(fuel: Fuel, source: IgnitionSource): ComparisonCheck {
  const fuelTemp = bestFuelIgnitionTemperature(fuel);
  const sourceTemp = bestSourceTemperature(source);

  if (!fuelTemp || !sourceTemp) {
    return {
      label: "Temperature",
      outcome: "unavailable",
      detail: !fuelTemp && !sourceTemp
        ? "No ignition-temperature data is on file for this fuel, and no temperature data is on file for this source."
        : !fuelTemp
          ? "No ignition-temperature data is on file for this fuel."
          : "No temperature data is on file for this source.",
    };
  }

  const fuelRangeRaw = parseNumericRange(fuelTemp.measurement.value);
  const sourceRangeRaw = parseNumericRange(sourceTemp.measurement.value);
  const detailBase = `Fuel ${fuelTemp.label}: ${fuelTemp.measurement.value} ${fuelTemp.measurement.unit} (${fuelTemp.measurement.testMethod ?? "method not recorded"}). Source ${sourceTemp.label}: ${sourceTemp.measurement.value} ${sourceTemp.measurement.unit} (${sourceTemp.measurement.condition ?? "condition not recorded"}).`;

  if (!fuelRangeRaw || !sourceRangeRaw) {
    return {
      label: "Temperature",
      outcome: "unavailable",
      detail: `${detailBase} The recorded value could not be parsed as a simple numeric range for automated comparison.`,
    };
  }

  const fuelC0 = toCelsius(fuelRangeRaw[0], fuelTemp.measurement.unit);
  const fuelC1 = toCelsius(fuelRangeRaw[1], fuelTemp.measurement.unit);
  const sourceC0 = toCelsius(sourceRangeRaw[0], sourceTemp.measurement.unit);
  const sourceC1 = toCelsius(sourceRangeRaw[1], sourceTemp.measurement.unit);

  if (fuelC0 === null || fuelC1 === null || sourceC0 === null || sourceC1 === null) {
    return {
      label: "Temperature",
      outcome: "unavailable",
      detail: `${detailBase} One of the recorded values is not in a recognized temperature unit, so a like-for-like comparison could not be made automatically.`,
    };
  }

  if (sourceC0 > fuelC1) {
    return {
      label: "Temperature",
      outcome: "exceeds",
      detail: `${detailBase} The reported source temperature range is entirely above the reported fuel ignition-temperature range under these cited test conditions.`,
    };
  }
  if (sourceC1 < fuelC0) {
    return {
      label: "Temperature",
      outcome: "below",
      detail: `${detailBase} The reported source temperature range is entirely below the reported fuel ignition-temperature range under these cited test conditions.`,
    };
  }
  return {
    label: "Temperature",
    outcome: "overlap",
    detail: `${detailBase} The two reported ranges overlap under these cited test conditions.`,
  };
}

function heatFluxCheck(fuel: Fuel, source: IgnitionSource): ComparisonCheck {
  const fuelFluxRaw = fuel.properties.criticalHeatFlux ?? fuel.properties.minimumHeatFlux;
  const fuelFlux = fuelFluxRaw && !fuelFluxRaw.excludeFromComparison ? fuelFluxRaw : undefined;
  const sourceFluxRaw = source.properties.heatFlux;
  const sourceFlux = sourceFluxRaw && !sourceFluxRaw.excludeFromComparison ? sourceFluxRaw : undefined;

  if (!fuelFlux || !sourceFlux) {
    return {
      label: "Heat flux",
      outcome: "unavailable",
      detail: !fuelFlux && !sourceFlux
        ? "No heat-flux data is on file for this fuel or this source."
        : !fuelFlux
          ? "No critical/minimum heat-flux data is on file for this fuel."
          : "No heat-flux data is on file for this source.",
    };
  }

  const fuelRange = parseNumericRange(fuelFlux.value);
  const sourceRange = parseNumericRange(sourceFlux.value);
  const detailBase = `Fuel minimum/critical heat flux: ${fuelFlux.value} ${fuelFlux.unit}. Source heat flux: ${sourceFlux.value} ${sourceFlux.unit} (${sourceFlux.condition ?? "condition not recorded"}).`;

  if (!fuelRange || !sourceRange) {
    return {
      label: "Heat flux",
      outcome: "unavailable",
      detail: `${detailBase} The recorded value could not be parsed as a simple numeric range for automated comparison.`,
    };
  }

  const fuelKw0 = toKwPerM2(fuelRange[0], fuelFlux.unit);
  const fuelKw1 = toKwPerM2(fuelRange[1], fuelFlux.unit);
  const sourceKw0 = toKwPerM2(sourceRange[0], sourceFlux.unit);
  const sourceKw1 = toKwPerM2(sourceRange[1], sourceFlux.unit);

  if (fuelKw0 === null || fuelKw1 === null || sourceKw0 === null || sourceKw1 === null) {
    return {
      label: "Heat flux",
      outcome: "unavailable",
      detail: `${detailBase} One of the recorded values is not in a recognized heat-flux unit.`,
    };
  }

  if (sourceKw0 > fuelKw1) {
    return {
      label: "Heat flux",
      outcome: "exceeds",
      detail: `${detailBase} The reported source heat flux exceeds the reported fuel minimum/critical heat flux under these cited test conditions.`,
    };
  }
  if (sourceKw1 < fuelKw0) {
    return {
      label: "Heat flux",
      outcome: "below",
      detail: `${detailBase} The reported source heat flux is below the reported fuel minimum/critical heat flux under these cited test conditions.`,
    };
  }
  return {
    label: "Heat flux",
    outcome: "overlap",
    detail: `${detailBase} The two reported ranges overlap under these cited test conditions.`,
  };
}

function dataStatusFor(checks: ComparisonCheck[]): ComparisonDataStatus {
  const ran = checks.filter((c) => c.outcome !== "unavailable").length;
  if (ran === 0) return "insufficient_data";
  if (ran === checks.length) return "full_comparison_available";
  return "partial_comparison_available";
}

export function comparePair(fuel: Fuel, source: IgnitionSource): ComparisonResult {
  const checks = [temperatureCheck(fuel, source), heatFluxCheck(fuel, source)];
  const dataStatus = dataStatusFor(checks);
  const preVetted = findRelationship(fuel.id, source.id);

  return {
    dataStatus,
    statusLabel: STATUS_LABELS[dataStatus],
    checks,
    interpretationNote:
      dataStatus === "insufficient_data"
        ? "Neither a temperature nor a heat-flux comparison could be completed from the reference data currently on file for this pairing. This is not evidence of low competency \u2014 it means the data simply is not in this application yet. Investigator evaluation, and likely further literature research, is required."
        : INTERPRETATION_NOTE,
    expertReviewed: preVetted
      ? {
          assessment: preVetted.assessment,
          explanation: preVetted.explanation,
          conditions: preVetted.conditions,
        }
      : null,
  };
}
