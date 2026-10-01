import type { Fuel } from "@/types/domain";

/**
 * FSRI-only fuel records: materials with no counterpart in the Ignition
 * Handbook companion spreadsheets. All data sourced from the FSRI Materials
 * and Products Database (see src/data/references.ts).
 */
export const FSRI_ONLY_FUELS: Fuel[] = [
  {
    id: "fsri-luan-panel",
    name: "Luan panel",
    aliases: ["luan", "lauan", "luan plywood underlayment", "lauan plywood underlayment"],
    category: "Natural / cellulosic",
    subcategory: "Engineered wood / interior finish",
    properties: {
      thermalConductivity: { value: 0.073, unit: "W·m⁻¹·K⁻¹", testMethod: "Heat Flow Meter", sourceId: "fsri-materials-database" },
      heatCapacity: { value: 1578.0, unit: "J·kg⁻¹·K⁻¹", testMethod: "Heat Flow Meter", sourceId: "fsri-materials-database" },
      density: { value: 343.0, unit: "kg/m³", testMethod: "FSRI reported bulk density", sourceId: "fsri-materials-database" },
    },
    supplementaryMeasurements: [
    { label: "Time to sustained ignition, cone calorimeter, 25 kW/m²", measurement: { value: "73.5-80.75", unit: "seconds", testMethod: "Cone Calorimeter", condition: "n=3 replicates", sourceId: "fsri-materials-database" } },
    { label: "Time to sustained ignition, cone calorimeter, 50 kW/m²", measurement: { value: "12.5-16.0", unit: "seconds", testMethod: "Cone Calorimeter", condition: "n=4 replicates", sourceId: "fsri-materials-database" } },
    { label: "Time to sustained ignition, cone calorimeter, 75 kW/m²", measurement: { value: "6.75-7.75", unit: "seconds", testMethod: "Cone Calorimeter", condition: "n=3 replicates", sourceId: "fsri-materials-database" } },
    { label: "Peak heat release rate per unit area, cone calorimeter, 25 kW/m²", measurement: { value: 174.4, unit: "kW/m²", testMethod: "Cone Calorimeter", condition: "mean of replicate tests", sourceId: "fsri-materials-database" } },
    { label: "Peak heat release rate per unit area, cone calorimeter, 50 kW/m²", measurement: { value: 278.8, unit: "kW/m²", testMethod: "Cone Calorimeter", condition: "mean of replicate tests", sourceId: "fsri-materials-database" } },
    { label: "Peak heat release rate per unit area, cone calorimeter, 75 kW/m²", measurement: { value: 382.5, unit: "kW/m²", testMethod: "Cone Calorimeter", condition: "mean of replicate tests", sourceId: "fsri-materials-database" } },
    ],
    references: ["fsri-materials-database"],
    notes: ["No matching material exists in the Ignition Handbook companion spreadsheets; all data for this record comes solely from the FSRI Materials and Products Database, not the Handbook."],
  },
  {
    id: "fsri-cellulose-insulation",
    name: "Cellulose insulation",
    aliases: ["blow-in insulation", "blow-in cellulose insulation"],
    category: "Natural / cellulosic",
    subcategory: "Insulation",
    properties: {
      density: { value: 68.0, unit: "kg/m³", testMethod: "FSRI reported bulk density", sourceId: "fsri-materials-database" },
    },
    supplementaryMeasurements: [
    { label: "Time to sustained ignition, cone calorimeter, 25 kW/m²", measurement: { value: "9.25-12.0", unit: "seconds", testMethod: "Cone Calorimeter", condition: "n=3 replicates", sourceId: "fsri-materials-database" } },
    { label: "Time to sustained ignition, cone calorimeter, 50 kW/m²", measurement: { value: "1.25-2.25", unit: "seconds", testMethod: "Cone Calorimeter", condition: "n=3 replicates", sourceId: "fsri-materials-database" } },
    { label: "Time to sustained ignition, cone calorimeter, 75 kW/m²", measurement: { value: "1.5-2.0", unit: "seconds", testMethod: "Cone Calorimeter", condition: "n=3 replicates", sourceId: "fsri-materials-database" } },
    { label: "Peak heat release rate per unit area, cone calorimeter, 25 kW/m²", measurement: { value: 125.3, unit: "kW/m²", testMethod: "Cone Calorimeter", condition: "mean of replicate tests", sourceId: "fsri-materials-database" } },
    { label: "Peak heat release rate per unit area, cone calorimeter, 50 kW/m²", measurement: { value: 185.5, unit: "kW/m²", testMethod: "Cone Calorimeter", condition: "mean of replicate tests", sourceId: "fsri-materials-database" } },
    { label: "Peak heat release rate per unit area, cone calorimeter, 75 kW/m²", measurement: { value: 265.5, unit: "kW/m²", testMethod: "Cone Calorimeter", condition: "mean of replicate tests", sourceId: "fsri-materials-database" } },
    ],
    references: ["fsri-materials-database"],
    notes: ["No matching material exists in the Ignition Handbook companion spreadsheets; all data for this record comes solely from the FSRI Materials and Products Database, not the Handbook."],
  },
];