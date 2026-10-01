/**
 * Core domain types for the Ignition Source\u2013Fuel Evaluation Tool.
 *
 * Design principle: every scientific value is a Measurement, not a bare
 * number. A Measurement always carries its unit, and (where known) the test
 * method/condition it was measured under and the reference it came from.
 * This is a direct reflection of the Ignition Handbook's central caution:
 * ignition-related values depend strongly on test configuration, so a number
 * without that context is close to meaningless for forensic use.
 *
 * "Not available" is an explicit state, never a silently dropped field.
 * Components must only render a property if it is actually present \u2014
 * never a placeholder/fake empty row.
 */

/** How confident/well-supported a piece of data is, shown alongside the value. */
export type DataQuality = "measured" | "estimated" | "literature_range" | "unverified";

/**
 * A single scientific value with full traceability. `value` may be a string
 * when the source reports a range (e.g. "443-491") rather than a single
 * number \u2014 ranges are preserved verbatim, never averaged or guessed into
 * a midpoint.
 */
/**
 * How representative/generalizable a value is, distinguishing an
 * everyday-typical figure from a one-off experimental result, a theoretical
 * calculation, an extreme/maximum reported case, or a specific incident
 * observation. Required reading before comparing two values against each
 * other \u2014 e.g. a "theoretical" adiabatic flame temperature is not the same
 * kind of number as a "typical" measured surface temperature.
 */
export type Representativeness =
  | "typical_reference_value"
  | "experimental_example"
  | "theoretical_value"
  | "extreme_or_maximum_reported"
  | "case_specific_observation";

export interface Measurement {
  value: number | string;
  unit: string;
  testMethod?: string; // e.g. "ASTM D 1929", "Cone calorimeter", "LIFT"
  condition?: string; // e.g. "piloted", "dust cloud", "20 kW/m2 flux"
  sourceId: string; // Reference.id
  uncertainty?: string; // free text, e.g. "\u00b120 \u00b0C" or "range across 3 studies"
  quality?: DataQuality;
  /** What was actually measured/observed and how, in plain language, beyond what testMethod/condition already capture. */
  measurementContext?: string;
  /** Distance between source and measurement point / target, where relevant (e.g. "at flame tip", "1 m below source"). */
  distance?: string;
  /** Duration associated with this specific value, where distinct from a fixed condition (e.g. "single stroke", "steady-state after 10 min"). */
  duration?: string;
  /** The specific material, fuel, or target involved in producing this value (e.g. "mild steel striking rusty steel", "corn oil in a skillet"). */
  materialOrFuel?: string;
  /** The apparatus or real-world scenario this value comes from (e.g. "self-cleaning oven cycle", "21 mm paraffin-wax candle", "cone calorimeter"). */
  apparatusOrScenario?: string;
  /** The physical quantity this value actually represents, spelled out to prevent unit/quantity confusion (e.g. "peak current", not "energy", for a lightning stroke expressed in kA). */
  quantityType?: string;
  /** How generalizable this value is \u2014 see Representativeness. */
  representativeness?: Representativeness;
  /**
   * Set to true to exclude this specific value from the automated Mode 1
   * comparison engine (src/lib/comparison.ts) while still displaying it and
   * its full context in the UI. Use when a value's applicability is too
   * scenario-specific or ambiguous to compare numerically against another
   * material/source without the reader's own judgment.
   */
  excludeFromComparison?: boolean;
}

export type FuelCategory =
  | "Gas / liquid (pure chemical)"
  | "Refrigerant"
  | "Commercial / industrial product"
  | "Aviation fluid"
  | "Combustible dust"
  | "Tested non-explosible (reference data)"
  | "Polymer / plastic"
  | "Natural / cellulosic"
  | "Textile"
  | "Building material"
  | "Other";

export interface FuelProperties {
  ignitionTemperature?: Measurement;
  pilotedIgnitionTemperature?: Measurement;
  autoIgnitionTemperature?: Measurement;
  criticalHeatFlux?: Measurement;
  minimumHeatFlux?: Measurement;
  heatReleaseRate?: Measurement;
  heatOfCombustion?: Measurement;
  meltingTemperature?: Measurement;
  decompositionTemperature?: Measurement;
  flashPoint?: Measurement;
  firePoint?: Measurement;
  lowerFlammabilityLimit?: Measurement;
  upperFlammabilityLimit?: Measurement;
  thermalConductivity?: Measurement;
  heatCapacity?: Measurement;
  density?: Measurement;
  minimumIgnitionEnergy?: Measurement;
}

export interface Fuel {
  id: string;
  name: string;
  aliases: string[];
  category: FuelCategory;
  /** Finer-grained grouping within a category, e.g. sheet name or material family, for search/filter UI. */
  subcategory?: string;
  properties: FuelProperties;
  /** Additional measurements at specific test conditions (e.g. time-to-ignition at a given flux) that don't fit the fixed property shape above. */
  supplementaryMeasurements?: { label: string; measurement: Measurement }[];
  references: string[]; // Reference ids
  notes: string[];
  /** True only for entries from the "Non-explosible" dust sheet: negative/reference data (tested and found NOT to form an explosible dust cloud), not a set of ignition properties. Hidden from the default First Fuel selector. */
  testedNonExplosible?: boolean;
}

export type IgnitionSourceCategory =
  | "Open flame"
  | "Smoldering"
  | "Electrical"
  | "Hot surface / heating appliance"
  | "Radiant"
  | "Mechanical / friction"
  | "Hot work / welding"
  | "Self-heating"
  | "Atmospheric / natural"
  | "Other";

export interface IgnitionSourceProperties {
  temperature?: Measurement;
  surfaceTemperature?: Measurement;
  heatFlux?: Measurement;
  energy?: Measurement;
  power?: Measurement;
  duration?: Measurement;
  /** Electrical current (e.g. lightning peak stroke current, a glowing connection's initiating current). Never treated as energy. */
  current?: Measurement;
  /** Electrical potential difference. */
  voltage?: Measurement;
  /** Electrical resistance (e.g. human-body resistance for static discharge). */
  resistance?: Measurement;
  /** Electrical capacitance (e.g. human-body capacitance for static discharge). */
  capacitance?: Measurement;
}

export interface IgnitionSource {
  id: string;
  name: string;
  aliases: string[];
  category: IgnitionSourceCategory;
  /** Finer-grained grouping within a category, for search/filter UI. */
  subcategory?: string;
  properties: IgnitionSourceProperties;
  /** Brief, paraphrased description of how the source transfers energy (not copied from any source text). */
  mechanism?: string;
  /** Known conditions/qualifiers, e.g. "not while actively being puffed", "sustained event, unlike a spark". */
  conditions: string[];
  references: string[]; // Reference ids
  notes: string[];
}

/**
 * The data-availability status shown in Mode 1 (Scientific Comparison). This
 * is deliberately NOT a competency verdict \u2014 it only describes how much
 * numeric reference data could be compared for this pairing. Per Dr.
 * Gorbett's guidance, the application must never automatically classify a
 * pairing as competent/not competent; it surfaces the numbers and lets the
 * investigator make that judgment (see CompetencyDetermination below).
 */
export type ComparisonDataStatus =
  | "full_comparison_available"
  | "partial_comparison_available"
  | "insufficient_data";

/**
 * The investigator's own recorded competency judgment \u2014 the ONLY place in
 * this application a competency call is made. Set explicitly by a human,
 * either as a pre-vetted SourceFuelRelationship (reviewed by a qualified
 * investigator ahead of time) or interactively in the Investigator
 * Assessment section of a comparison.
 */
export type CompetencyDetermination = "competent" | "not_competent" | "undetermined";

export type EvidenceType = "experimental" | "handbook" | "database" | "expert" | "derived";

/**
 * A pre-vetted, human-reviewed statement about a specific fuel/source pairing.
 * This table is intentionally sparse: an entry should only exist here if a
 * qualified reviewer (e.g. Dr. Gorbett) has explicitly validated it. Absent
 * an entry, the app shows only the neutral, data-availability comparison in
 * src/lib/comparison.ts and prompts the investigator to record their own
 * determination \u2014 it never assumes "no data" means "not competent."
 */
export interface SourceFuelRelationship {
  fuelId: string;
  ignitionSourceId: string;
  assessment: CompetencyDetermination;
  explanation: string;
  conditions: string[];
  evidenceType: EvidenceType;
  referenceIds: string[];
}

export type ReferenceSourceType =
  | "handbook"
  | "spreadsheet"
  | "FSRI"
  | "NIST"
  | "expert"
  | "ATF"
  | "research_portal";

export interface Reference {
  id: string;
  title: string;
  author?: string;
  organization?: string;
  year?: number;
  url?: string;
  page?: string;
  table?: string;
  citation?: string;
  sourceType: ReferenceSourceType;
}

/** A fuel or ignition source as selectable in a searchable dropdown. */
export interface CatalogItem {
  id: string;
  label: string;
  aliases: string[];
  category: string;
  subcategory?: string;
}

export type TriState = "yes" | "no" | "unknown";
/** Same as TriState but with an explicit "not applicable" option, used by Q2 of the investigator assessment. */
export type TriStateNA = "yes" | "no" | "unknown" | "not_applicable";

/**
 * SCENARIO CONTEXT
 * ------------------
 * Optional, investigator-entered case details shown after the Scientific
 * Comparison and before the Investigator Determination. Every field is
 * free-form description or a tri-state flag \u2014 there is no scoring,
 * weighting, or derived output anywhere in this type or the component that
 * renders it. It exists purely to let the investigator record the
 * scene-specific context they are weighing, alongside the reference data,
 * as they form their own competency determination.
 */
export interface ScenarioContext {
  directContact: TriState;
  distance: string;
  exposureDuration: string;
  orientation: string;
  sourceActiveState: TriStateNA; // energized / operating / burning at the relevant time
  enclosureVentilation: string;
  fuelPhysicalForm: string;
  thicknessGeometry: string;
  moistureCondition: string;
  supportingEvidence: string;
  contradictoryEvidence: string;
  investigatorNotes: string;
}
