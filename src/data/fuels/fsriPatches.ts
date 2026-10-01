import type { Measurement } from "@/types/domain";

/**
 * FSRI Materials and Products Database integration (Phase: FSRI).
 * Source: McKinnon et al., Materials and Products Database, FSRI/UL Research
 * Institutes (2023) — see src/data/references.ts id "fsri-materials-database".
 *
 * Values here are extracted directly from the repository's own reduced-data
 * CSV files (Cone calorimeter scalar summaries and HRRPUA time-series, Heat
 * Flow Meter summaries) — not scraped from the website, not recomputed beyond
 * taking the maximum of FSRI's own already-averaged HRRPUA curve.
 *
 * FSRI data SUPPLEMENTS existing Handbook measurements; it never overwrites
 * or is averaged with them. Patches below add to a matched fuel's
 * supplementaryMeasurements and references arrays only — applied at
 * runtime in fuels/index.ts, never by editing the generated Handbook files.
 */

export interface FsriPatch {
  targetFuelId: string;
  supplementaryMeasurements: { label: string; measurement: Measurement }[];
}

export const FSRI_PATCHES: FsriPatch[] = [
  {
    targetFuelId: "solid-pvc-unspecified-grade",
    supplementaryMeasurements: [
    { label: "PVC (FSRI test specimen: 0.33 cm cast sheet) — Time to sustained ignition, cone calorimeter, 25 kW/m²", measurement: { value: "204.75-321.0", unit: "seconds", testMethod: "Cone Calorimeter", condition: "n=3 replicates", sourceId: "fsri-materials-database" } },
    { label: "PVC (FSRI test specimen: 0.33 cm cast sheet) — Time to sustained ignition, cone calorimeter, 50 kW/m²", measurement: { value: "42.0-48.75", unit: "seconds", testMethod: "Cone Calorimeter", condition: "n=3 replicates", sourceId: "fsri-materials-database" } },
    { label: "PVC (FSRI test specimen: 0.33 cm cast sheet) — Time to sustained ignition, cone calorimeter, 75 kW/m²", measurement: { value: "23.25-24.5", unit: "seconds", testMethod: "Cone Calorimeter", condition: "n=3 replicates", sourceId: "fsri-materials-database" } },
    { label: "PVC (FSRI test specimen: 0.33 cm cast sheet) — Peak heat release rate per unit area, cone calorimeter, 25 kW/m²", measurement: { value: 99.8, unit: "kW/m²", testMethod: "Cone Calorimeter", condition: "mean of replicate tests", sourceId: "fsri-materials-database" } },
    { label: "PVC (FSRI test specimen: 0.33 cm cast sheet) — Peak heat release rate per unit area, cone calorimeter, 50 kW/m²", measurement: { value: 224.3, unit: "kW/m²", testMethod: "Cone Calorimeter", condition: "mean of replicate tests", sourceId: "fsri-materials-database" } },
    { label: "PVC (FSRI test specimen: 0.33 cm cast sheet) — Peak heat release rate per unit area, cone calorimeter, 75 kW/m²", measurement: { value: 307.8, unit: "kW/m²", testMethod: "Cone Calorimeter", condition: "mean of replicate tests", sourceId: "fsri-materials-database" } },
    { label: "PVC (FSRI test specimen: 0.33 cm cast sheet) — Thermal conductivity", measurement: { value: 0.143, unit: "W·m⁻¹·K⁻¹", testMethod: "Heat Flow Meter", sourceId: "fsri-materials-database" } },
    { label: "PVC (FSRI test specimen: 0.33 cm cast sheet) — Heat capacity", measurement: { value: 1076.0, unit: "J·kg⁻¹·K⁻¹", testMethod: "Heat Flow Meter", sourceId: "fsri-materials-database" } },
    ],
  },
  {
    targetFuelId: "solid-polyethylene",
    supplementaryMeasurements: [
    { label: "High-density PE (FSRI, HDPE grade) — Time to sustained ignition, cone calorimeter, 25 kW/m²", measurement: { value: "150.25-197.0", unit: "seconds", testMethod: "Cone Calorimeter", condition: "n=6 replicates", sourceId: "fsri-materials-database" } },
    { label: "High-density PE (FSRI, HDPE grade) — Time to sustained ignition, cone calorimeter, 50 kW/m²", measurement: { value: "52.75-59.25", unit: "seconds", testMethod: "Cone Calorimeter", condition: "n=4 replicates", sourceId: "fsri-materials-database" } },
    { label: "High-density PE (FSRI, HDPE grade) — Time to sustained ignition, cone calorimeter, 75 kW/m²", measurement: { value: "28.5-29.75", unit: "seconds", testMethod: "Cone Calorimeter", condition: "n=3 replicates", sourceId: "fsri-materials-database" } },
    { label: "High-density PE (FSRI, HDPE grade) — Peak heat release rate per unit area, cone calorimeter, 25 kW/m²", measurement: { value: 958.2, unit: "kW/m²", testMethod: "Cone Calorimeter", condition: "mean of replicate tests", sourceId: "fsri-materials-database" } },
    { label: "High-density PE (FSRI, HDPE grade) — Peak heat release rate per unit area, cone calorimeter, 50 kW/m²", measurement: { value: 2235.5, unit: "kW/m²", testMethod: "Cone Calorimeter", condition: "mean of replicate tests", sourceId: "fsri-materials-database" } },
    { label: "High-density PE (FSRI, HDPE grade) — Peak heat release rate per unit area, cone calorimeter, 75 kW/m²", measurement: { value: 2842.2, unit: "kW/m²", testMethod: "Cone Calorimeter", condition: "mean of replicate tests", sourceId: "fsri-materials-database" } },
    ],
  },
  {
    targetFuelId: "solid-particleboard",
    supplementaryMeasurements: [
    { label: "Time to sustained ignition, cone calorimeter, 25 kW/m²", measurement: { value: "138.5-150.5", unit: "seconds", testMethod: "Cone Calorimeter", condition: "n=4 replicates", sourceId: "fsri-materials-database" } },
    { label: "Time to sustained ignition, cone calorimeter, 50 kW/m²", measurement: { value: "31.75-35.75", unit: "seconds", testMethod: "Cone Calorimeter", condition: "n=3 replicates", sourceId: "fsri-materials-database" } },
    { label: "Time to sustained ignition, cone calorimeter, 75 kW/m²", measurement: { value: "14.5-15.75", unit: "seconds", testMethod: "Cone Calorimeter", condition: "n=3 replicates", sourceId: "fsri-materials-database" } },
    { label: "Peak heat release rate per unit area, cone calorimeter, 25 kW/m²", measurement: { value: 200.8, unit: "kW/m²", testMethod: "Cone Calorimeter", condition: "mean of replicate tests", sourceId: "fsri-materials-database" } },
    { label: "Peak heat release rate per unit area, cone calorimeter, 50 kW/m²", measurement: { value: 310.0, unit: "kW/m²", testMethod: "Cone Calorimeter", condition: "mean of replicate tests", sourceId: "fsri-materials-database" } },
    { label: "Peak heat release rate per unit area, cone calorimeter, 75 kW/m²", measurement: { value: 434.8, unit: "kW/m²", testMethod: "Cone Calorimeter", condition: "mean of replicate tests", sourceId: "fsri-materials-database" } },
    ],
  },
  {
    targetFuelId: "solid-plywood",
    supplementaryMeasurements: [
    { label: "Time to sustained ignition, cone calorimeter, 35 kW/m²", measurement: { value: "68.75-80.0", unit: "seconds", testMethod: "Cone Calorimeter", condition: "n=3 replicates", sourceId: "fsri-materials-database" } },
    { label: "Peak heat release rate per unit area, cone calorimeter, 35 kW/m²", measurement: { value: 159.3, unit: "kW/m²", testMethod: "Cone Calorimeter", condition: "mean of replicate tests", sourceId: "fsri-materials-database" } },
    ],
  },
];