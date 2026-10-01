import type { Measurement } from "@/types/domain";

/**
 * FSRI batch 2 patches: safe-match materials (exact primary-name equality
 * with exactly one existing Handbook record) — Asphalt shingle, Gypsum
 * wallboard, OSB, PET. Same rule as fsriPatches.ts: adds to
 * supplementaryMeasurements only, never overwrites/averages a Handbook
 * `properties.*` value.
 */
export interface FsriPatch {
  targetFuelId: string;
  supplementaryMeasurements: { label: string; measurement: Measurement }[];
}

export const FSRI_BATCH2_PATCHES: FsriPatch[] = [
  {
    targetFuelId: "solid-asphalt-shingle",
    supplementaryMeasurements: [
    { label: "Time to sustained ignition, cone calorimeter, 25 kW/m²", measurement: { value: "86.0-88.75", unit: "seconds", testMethod: "Cone Calorimeter", condition: "n=3 replicates: 86.0, 88.5, 88.75 s", sourceId: "fsri-materials-database", quantityType: "time to sustained ignition" } },
    { label: "Time to sustained ignition, cone calorimeter, 50 kW/m²", measurement: { value: "26.0-28.75", unit: "seconds", testMethod: "Cone Calorimeter", condition: "n=3 replicates: 26.0, 26.0, 28.75 s", sourceId: "fsri-materials-database", quantityType: "time to sustained ignition" } },
    { label: "Time to sustained ignition, cone calorimeter, 75 kW/m²", measurement: { value: "14.0-15.0", unit: "seconds", testMethod: "Cone Calorimeter", condition: "n=3 replicates: 14.0, 14.75, 15.0 s", sourceId: "fsri-materials-database", quantityType: "time to sustained ignition" } },
    { label: "Peak heat release rate per unit area, cone calorimeter, 25 kW/m²", measurement: { value: 231.9, unit: "kW/m²", testMethod: "Cone Calorimeter", condition: "mean of replicate tests", sourceId: "fsri-materials-database", quantityType: "peak HRRPUA" } },
    { label: "Peak heat release rate per unit area, cone calorimeter, 50 kW/m²", measurement: { value: 676.4, unit: "kW/m²", testMethod: "Cone Calorimeter", condition: "mean of replicate tests", sourceId: "fsri-materials-database", quantityType: "peak HRRPUA" } },
    { label: "Peak heat release rate per unit area, cone calorimeter, 75 kW/m²", measurement: { value: 832.1, unit: "kW/m²", testMethod: "Cone Calorimeter", condition: "mean of replicate tests", sourceId: "fsri-materials-database", quantityType: "peak HRRPUA" } },
    { label: "Thermal conductivity", measurement: { value: 0.082, unit: "W·m⁻¹·K⁻¹", testMethod: "Heat Flow Meter", sourceId: "fsri-materials-database", quantityType: "thermal conductivity" } },
    { label: "Heat capacity", measurement: { value: 1007.0, unit: "J·kg⁻¹·K⁻¹", testMethod: "Heat Flow Meter", sourceId: "fsri-materials-database", quantityType: "heat capacity" } },
    ],
  },
  {
    targetFuelId: "solid-gypsum-wallboard",
    supplementaryMeasurements: [
    { label: "Time to sustained ignition, cone calorimeter, 25 kW/m²", measurement: { value: "0.0-0.0", unit: "seconds", testMethod: "Cone Calorimeter", condition: "n=3 replicates: 0.0, 0.0, 0.0 s", sourceId: "fsri-materials-database", quantityType: "time to sustained ignition" } },
    { label: "Time to sustained ignition, cone calorimeter, 50 kW/m²", measurement: { value: "33.0-45.5", unit: "seconds", testMethod: "Cone Calorimeter", condition: "n=3 replicates: 33.0, 44.75, 45.5 s", sourceId: "fsri-materials-database", quantityType: "time to sustained ignition" } },
    { label: "Time to sustained ignition, cone calorimeter, 75 kW/m²", measurement: { value: "3.75-18.5", unit: "seconds", testMethod: "Cone Calorimeter", condition: "n=3 replicates: 3.75, 17.0, 18.5 s", sourceId: "fsri-materials-database", quantityType: "time to sustained ignition" } },
    { label: "Peak heat release rate per unit area, cone calorimeter, 50 kW/m²", measurement: { value: 169.2, unit: "kW/m²", testMethod: "Cone Calorimeter", condition: "mean of replicate tests", sourceId: "fsri-materials-database", quantityType: "peak HRRPUA" } },
    { label: "Peak heat release rate per unit area, cone calorimeter, 75 kW/m²", measurement: { value: 128.8, unit: "kW/m²", testMethod: "Cone Calorimeter", condition: "mean of replicate tests", sourceId: "fsri-materials-database", quantityType: "peak HRRPUA" } },
    { label: "Thermal conductivity", measurement: { value: 0.153, unit: "W·m⁻¹·K⁻¹", testMethod: "Heat Flow Meter", sourceId: "fsri-materials-database", quantityType: "thermal conductivity" } },
    { label: "Heat capacity", measurement: { value: 1316.0, unit: "J·kg⁻¹·K⁻¹", testMethod: "Heat Flow Meter", sourceId: "fsri-materials-database", quantityType: "heat capacity" } },
    ],
  },
  {
    targetFuelId: "solid-oriented-strand-board",
    supplementaryMeasurements: [
    { label: "Time to sustained ignition, cone calorimeter, 25 kW/m²", measurement: { value: "134.5-174.25", unit: "seconds", testMethod: "Cone Calorimeter", condition: "n=3 replicates: 134.5, 173.75, 174.25 s", sourceId: "fsri-materials-database", quantityType: "time to sustained ignition" } },
    { label: "Time to sustained ignition, cone calorimeter, 50 kW/m²", measurement: { value: "21.0-25.5", unit: "seconds", testMethod: "Cone Calorimeter", condition: "n=3 replicates: 21.0, 22.25, 25.5 s", sourceId: "fsri-materials-database", quantityType: "time to sustained ignition" } },
    { label: "Time to sustained ignition, cone calorimeter, 75 kW/m²", measurement: { value: "7.5-12.25", unit: "seconds", testMethod: "Cone Calorimeter", condition: "n=3 replicates: 7.5, 10.25, 12.25 s", sourceId: "fsri-materials-database", quantityType: "time to sustained ignition" } },
    { label: "Peak heat release rate per unit area, cone calorimeter, 25 kW/m²", measurement: { value: 228.5, unit: "kW/m²", testMethod: "Cone Calorimeter", condition: "mean of replicate tests", sourceId: "fsri-materials-database", quantityType: "peak HRRPUA" } },
    { label: "Peak heat release rate per unit area, cone calorimeter, 50 kW/m²", measurement: { value: 272.0, unit: "kW/m²", testMethod: "Cone Calorimeter", condition: "mean of replicate tests", sourceId: "fsri-materials-database", quantityType: "peak HRRPUA" } },
    { label: "Peak heat release rate per unit area, cone calorimeter, 75 kW/m²", measurement: { value: 367.2, unit: "kW/m²", testMethod: "Cone Calorimeter", condition: "mean of replicate tests", sourceId: "fsri-materials-database", quantityType: "peak HRRPUA" } },
    ],
  },
  {
    targetFuelId: "solid-polyethylene-terephthalate-pet",
    supplementaryMeasurements: [
    { label: "Time to sustained ignition, cone calorimeter, 25 kW/m²", measurement: { value: "295.0-1102.5", unit: "seconds", testMethod: "Cone Calorimeter", condition: "n=5 replicates: 295.0, 343.5, 380.0, 659.25, 1102.5 s", sourceId: "fsri-materials-database", quantityType: "time to sustained ignition" } },
    { label: "Time to sustained ignition, cone calorimeter, 50 kW/m²", measurement: { value: "81.75-88.5", unit: "seconds", testMethod: "Cone Calorimeter", condition: "n=3 replicates: 81.75, 84.25, 88.5 s", sourceId: "fsri-materials-database", quantityType: "time to sustained ignition" } },
    { label: "Time to sustained ignition, cone calorimeter, 75 kW/m²", measurement: { value: "36.5-42.25", unit: "seconds", testMethod: "Cone Calorimeter", condition: "n=3 replicates: 36.5, 39.75, 42.25 s", sourceId: "fsri-materials-database", quantityType: "time to sustained ignition" } },
    { label: "Peak heat release rate per unit area, cone calorimeter, 25 kW/m²", measurement: { value: 563.3, unit: "kW/m²", testMethod: "Cone Calorimeter", condition: "mean of replicate tests", sourceId: "fsri-materials-database", quantityType: "peak HRRPUA" } },
    { label: "Peak heat release rate per unit area, cone calorimeter, 50 kW/m²", measurement: { value: 827.5, unit: "kW/m²", testMethod: "Cone Calorimeter", condition: "mean of replicate tests", sourceId: "fsri-materials-database", quantityType: "peak HRRPUA" } },
    { label: "Peak heat release rate per unit area, cone calorimeter, 75 kW/m²", measurement: { value: 712.3, unit: "kW/m²", testMethod: "Cone Calorimeter", condition: "mean of replicate tests", sourceId: "fsri-materials-database", quantityType: "peak HRRPUA" } },
    { label: "Thermal conductivity", measurement: { value: 0.194, unit: "W·m⁻¹·K⁻¹", testMethod: "Heat Flow Meter", sourceId: "fsri-materials-database", quantityType: "thermal conductivity" } },
    { label: "Heat capacity", measurement: { value: 1248.0, unit: "J·kg⁻¹·K⁻¹", testMethod: "Heat Flow Meter", sourceId: "fsri-materials-database", quantityType: "heat capacity" } },
    ],
  },
];
