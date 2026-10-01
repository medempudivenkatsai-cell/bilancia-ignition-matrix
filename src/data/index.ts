import { FUELS, getFuel } from "./fuels";
import { IGNITION_SOURCES, getIgnitionSource } from "./ignitionSources";
import type { CatalogItem } from "@/types/domain";

export { FUELS, getFuel, IGNITION_SOURCES, getIgnitionSource };
export { REFERENCES, getReference } from "./references";
export { SOURCE_FUEL_RELATIONSHIPS, findRelationship } from "./sourceFuelRelationships";

export const DISCLAIMER_TEXT =
  "This application is an educational and investigative decision-support tool. It does not independently determine fire cause or replace professional fire-investigation judgment. Ignition behavior depends on material properties, source characteristics, geometry, duration, environment, and test conditions. Reference data should be interpreted in the context of the specific fire scenario.";

export const VERSION_LABEL = "Research Prototype";

/**
 * The default First Fuel selector excludes "tested non-explosible" entries
 * (negative/reference data \u2014 dusts tested and found NOT to form an
 * explosible cloud) since they carry no ignition properties and would
 * clutter the normal fuel-selection workflow. Pass includeNonExplosible to
 * surface them (e.g. for a dedicated reference lookup).
 */
export function getFuelCatalog(options?: { includeNonExplosible?: boolean }): CatalogItem[] {
  return FUELS.filter((f) => options?.includeNonExplosible || !f.testedNonExplosible).map((f) => ({
    id: f.id,
    label: f.name,
    aliases: f.aliases,
    category: f.category,
    subcategory: f.subcategory,
  }));
}

export function getIgnitionSourceCatalog(): CatalogItem[] {
  return IGNITION_SOURCES.map((s) => ({
    id: s.id,
    label: s.name,
    aliases: s.aliases,
    category: s.category,
  }));
}

/** Distinct fuel categories present in the dataset, for filter UI. Excludes the hidden non-explosible reference set by default. */
export function getFuelCategories(options?: { includeNonExplosible?: boolean }): string[] {
  const cats = new Set(
    FUELS.filter((f) => options?.includeNonExplosible || !f.testedNonExplosible).map((f) => f.category),
  );
  return Array.from(cats).sort();
}

/** Coverage counts for display, e.g. "1,046 materials / 4 ignition-source types available." Always computed live, never hardcoded, so they can't go stale. */
export const COVERAGE = {
  fuelCount: FUELS.filter((f) => !f.testedNonExplosible).length,
  nonExplosibleReferenceCount: FUELS.filter((f) => f.testedNonExplosible).length,
  ignitionSourceCount: IGNITION_SOURCES.length,
};

/**
 * Known gaps and limitations in this dataset, tracked explicitly so the
 * application never silently pretends to have more information than it
 * actually does. Shown in-app on the About / Methodology page.
 */
export const DATA_LIMITATIONS: string[] = [
  `This dataset was mechanically extracted from the Ignition Handbook companion spreadsheets: ${COVERAGE.fuelCount.toLocaleString()} fuel/material records (plus ${COVERAGE.nonExplosibleReferenceCount} dust materials tested and found non-explosible, kept as hidden reference data) across gases/liquids, refrigerants, commercial products, aviation fluids, combustible dusts, and solids (polymers, natural/cellulosic materials, textiles, building materials). DOT-forbidden/unstable substances and dust explosives were excluded from import entirely. See DATA_IMPORT.md at the project root for the full extraction methodology and data-quality report.`,
  "Materials were merged into a single record only when their name matched another record's name exactly (byte-for-byte, case-insensitive). Different grades, formulations, FR/non-FR variants, and similarly-named-but-distinct materials (e.g. the 13 reported polystyrene grades, or the 17 reported PVC formulations) were deliberately kept as SEPARATE records rather than merged \u2014 see the ambiguous-merge-candidates list in DATA_IMPORT.md.",
  "Where a material has multiple, materially different reported values for the same property across studies (e.g. ABS's auto-ignition temperature, reported from 398\u2013530 \u00b0C across 4 studies with no grade information to explain the spread), the first-reported study becomes the primary value shown, and every other study's value is preserved verbatim as a labeled supplementary measurement \u2014 never averaged or silently dropped.",
  "The spreadsheets contain fuel/material property data only. No ignition-SOURCE data source was provided, so ignition-source characteristics (e.g. cigarette, electric arc) are paraphrased from the Ignition Handbook's narrative text and cited accordingly \u2014 only 2 of the 4 seeded ignition sources currently have structured numeric properties; the other 2 are intentionally left as \"insufficient data\" placeholders. Expanding this catalog (open flame, electrical, hot surface, self-heating, etc.) is the next planned step.",
  "FSRI (materials.fsri.org) and NIST (data.nist.gov) data are not yet imported. The data model and Reference type fully support both source types; this is a recommended future expansion.",
  "The Ignition Handbook itself (the narrative text/PDF) is used only for short, paraphrased facts with citations \u2014 no paragraphs, figures, or tables are reproduced, in keeping with its copyright.",
  "No source-fuel relationship in this version has been reviewed or validated by a qualified fire investigator. Mode 1 (Scientific Comparison) shows only neutral, factual data-availability and raw numeric comparisons \u2014 it never assigns a competency verdict. Competency is recorded explicitly by the investigator (or, once validated, by a qualified reviewer in sourceFuelRelationships.ts).",
];
