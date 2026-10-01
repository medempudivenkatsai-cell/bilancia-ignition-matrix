import type { Fuel } from "@/types/domain";
import { GASES_LIQUIDS } from "./gasesLiquids";
import { REFRIGERANTS } from "./refrigerants";
import { COMMERCIAL_PRODUCTS } from "./commercialProducts";
import { AVIATION_FLUIDS } from "./aviationFluids";
import { COMBUSTIBLE_DUSTS } from "./combustibleDusts";
import { TESTED_NON_EXPLOSIBLE } from "./testedNonExplosible";
import { SOLIDS } from "./solids";
import { FSRI_PATCHES } from "./fsriPatches";
import { FSRI_ONLY_FUELS } from "./fsriOnlyFuels";
import { FSRI_BATCH2_PATCHES } from "./fsriBatch2Patches";
import { FSRI_BATCH2_FUELS } from "./fsriBatch2Fuels";
import { FSRI_BATCH3_FUELS } from "./fsriBatch3Fuels";

const HANDBOOK_FUELS: Fuel[] = [
  ...GASES_LIQUIDS,
  ...REFRIGERANTS,
  ...COMMERCIAL_PRODUCTS,
  ...AVIATION_FLUIDS,
  ...COMBUSTIBLE_DUSTS,
  ...TESTED_NON_EXPLOSIBLE,
  ...SOLIDS,
];

/**
 * Applies FSRI patches to matched Handbook fuels WITHOUT mutating the
 * generated Handbook data files. Each patch only ever ADDS to
 * supplementaryMeasurements and references \u2014 it never touches or replaces
 * an existing `properties.*` value, per the "FSRI supplements, never
 * overwrites or averages with Handbook data" requirement.
 */
function applyFsriPatches(fuels: Fuel[]): Fuel[] {
  const allPatches = [...FSRI_PATCHES, ...FSRI_BATCH2_PATCHES];
  return fuels.map((fuel) => {
    const patches = allPatches.filter((p) => p.targetFuelId === fuel.id);
    if (patches.length === 0) return fuel;
    return {
      ...fuel,
      supplementaryMeasurements: [
        ...(fuel.supplementaryMeasurements ?? []),
        ...patches.flatMap((p) => p.supplementaryMeasurements),
      ],
      references: Array.from(new Set([...fuel.references, "fsri-materials-database"])),
    };
  });
}

/**
 * Combined fuel dataset: Handbook-derived fuels (see DATA_IMPORT.md for the
 * extraction/merge methodology) with FSRI Materials and Products Database
 * measurements layered on top of matched materials, plus FSRI-only fuels
 * with no Handbook counterpart. See FSRI_IMPORT.md for the FSRI-specific
 * integration report.
 */
export const FUELS: Fuel[] = [...applyFsriPatches(HANDBOOK_FUELS), ...FSRI_ONLY_FUELS, ...FSRI_BATCH2_FUELS, ...FSRI_BATCH3_FUELS];

export function getFuel(id: string): Fuel | undefined {
  return FUELS.find((f) => f.id === id);
}
