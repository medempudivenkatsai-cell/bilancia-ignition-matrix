import type { FuelCategory } from "@/types/domain";

/**
 * Top-level material groups for hierarchical filtering. This is a pure
 * UI-layer grouping \u2014 it does not rename or touch any `category` value
 * stored on a Fuel record (those live in the generated files under
 * src/data/fuels/ and are left exactly as extracted). Two existing
 * categories (Polymer / plastic keeps its own group; Natural / cellulosic
 * and Textile share one group, matching the requested "Textile /
 * cellulosic" grouping) map many-to-one; every other group is 1:1.
 */
export interface MaterialCategoryGroup {
  group: string;
  categories: FuelCategory[];
}

export const MATERIAL_CATEGORY_GROUPS: MaterialCategoryGroup[] = [
  { group: "Gas / pure liquid", categories: ["Gas / liquid (pure chemical)"] },
  { group: "Commercial / industrial product", categories: ["Commercial / industrial product"] },
  { group: "Aviation fluid", categories: ["Aviation fluid"] },
  { group: "Refrigerant", categories: ["Refrigerant"] },
  { group: "Polymer / plastic", categories: ["Polymer / plastic"] },
  { group: "Textile / cellulosic", categories: ["Natural / cellulosic", "Textile"] },
  { group: "Building material", categories: ["Building material"] },
  { group: "Combustible dust", categories: ["Combustible dust"] },
  { group: "Other solid", categories: ["Other"] },
  { group: "Tested non-explosible reference", categories: ["Tested non-explosible (reference data)"] },
];

export function groupForCategory(category: string): string {
  const match = MATERIAL_CATEGORY_GROUPS.find((g) =>
    g.categories.includes(category as FuelCategory),
  );
  return match?.group ?? "Other solid";
}
