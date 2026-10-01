import type { IgnitionSource } from "@/types/domain";

/**
 * IGNITION SOURCE DATASET (post scientific-semantics audit)
 * -------------------------------------------------------------
 * The Ignition Handbook companion spreadsheets contain no ignition-SOURCE
 * data (they are all material/fuel property tables). Every value below is
 * paraphrased, in the reviewer's own words, from the Handbook's narrative
 * text (mainly Chapter 11, "Characteristics of external ignition sources,"
 * and Chapter 14, "The A-Z"), with short factual citations - never
 * reproduced paragraphs. Where the Handbook does not give a clearly citable
 * number for a source or a specific property, that field is simply left out
 * rather than estimated, and the source's notes explain the gap.
 *
 * Every numeric property carries, where applicable: quantityType (what
 * physical quantity it actually is), apparatusOrScenario / materialOrFuel /
 * distance / duration (what produced it), and representativeness (how
 * generalizable it is - typical, experimental example, theoretical,
 * extreme/maximum, or case-specific). A value's `excludeFromComparison`
 * flag, when set, keeps it visible in the UI but removes it from the
 * automated Mode 1 comparison engine.
 *
 * AUDIT CORRECTION: Billinge's spark-energy classification (10 J / 1 kJ /
 * >1 MJ) was previously placed under "Electrical spark." On review, that
 * classification describes FRICTION AND IMPACT ignition accidents (hand
 * tools, powered tools, major collisions), not electrical circuit sparks.
 * It has been moved to "Mechanical / friction spark" below, and "Electrical
 * spark" is now left with no numeric properties, since no genuine
 * electrical-circuit-spark energy/temperature data was found in the
 * reviewed source material.
 */

export const IGNITION_SOURCES: IgnitionSource[] = [
  {
    id: "cigarette",
    name: "Cigarette (smoldering)",
    aliases: ["lit cigarette", "smoldering cigarette", "cigarette ember"],
    category: "Smoldering",
    subcategory: "Smoking material",
    properties: {
      power: {
        value: "4-6",
        unit: "W",
        condition: "not being actively puffed",
        sourceId: "handbook-ch14-cigarettes",
        quantityType: "power",
        apparatusOrScenario: "resting (unpuffed) commercial cigarette",
        representativeness: "typical_reference_value",
      },
      temperature: {
        value: "700-750",
        unit: "\u00b0C",
        condition: "representative gas-phase temperature over the larger combustion zone, not puffed",
        sourceId: "handbook-ch14-cigarettes",
        quantityType: "gas-phase temperature",
        apparatusOrScenario: "resting (unpuffed) commercial cigarette",
        representativeness: "typical_reference_value",
        uncertainty:
          "Peak gas temperature at the very core has been reported as high as 800-850 \u00b0C; temperatures drop roughly 100 \u00b0C between puffs.",
      },
      surfaceTemperature: {
        value: "630-690",
        unit: "\u00b0C",
        condition: "at the cigarette/substrate junction, insulating material (e.g. upholstery)",
        sourceId: "handbook-ch14-cigarettes",
        quantityType: "contact/junction temperature",
        materialOrFuel: "insulating substrate (e.g. upholstery fabric)",
        representativeness: "experimental_example",
        uncertainty:
          "On a dense, hard surface (e.g. calcium silicate board) the junction temperature is lower, about 370-470 \u00b0C. On the solid glowing \u2018coal\u2019 itself while being puffed, 850-950 \u00b0C has been measured; a single unidentified-location measurement reported 1110 \u00b0C, and small (~1 mm) zones up to 1200 \u00b0C have been found optically during puffing, though the Handbook notes this last figure is likely too small in extent to be relevant to ignition.",
      },
      heatFlux: {
        value: "50-60",
        unit: "kW\u00b7m\u207b\u00b2",
        condition: "peak heat flux from the cigarette to an adjacent surface",
        sourceId: "handbook-ch14-cigarettes",
        quantityType: "peak heat flux",
        representativeness: "extreme_or_maximum_reported",
      },
      duration: {
        value: "11-18",
        unit: "min",
        condition: "typical total burn time, 22 cigarette packings tested",
        sourceId: "handbook-ch14-cigarettes",
        quantityType: "total burn duration",
        representativeness: "typical_reference_value",
      },
    },
    mechanism:
      "Smoldering (glowing) combustion without a flame; heat is transferred mainly by direct contact/conduction at the glowing coal, not by radiant or convective flame heating.",
    conditions: [
      "Reported temperatures assume a modern commercial cigarette burning in typical ambient airflow (< 1 m/s); a resting/unpuffed cigarette runs cooler than an actively puffed one.",
      "The tobacco autoignition temperature under modest airflow has been reported at 210 \u00b0C.",
      "Laboratory tests have repeatedly failed to ignite most flammable-gas/air mixtures with a cigarette; documented exceptions include acetylene, hydrogen, carbon disulfide, hydrogen sulfide, ethylene oxide, and diethyl ether \u2014 common fuels such as gasoline vapor, acetone, and methane were not ignited in the cited tests.",
      "A commercial cigarette weighs about 0.6-1.1 g, is 7.8-8.1 mm in diameter, and 60-100 mm long.",
    ],
    references: ["handbook-ch14-cigarettes"],
    notes: [
      "Data quality: paraphrased from narrative text in the Ignition Handbook, not from a structured database \u2014 treat numeric ranges as illustrative of the literature rather than as a single validated dataset.",
    ],
  },

  {
    id: "electric-arc",
    name: "Electric arc",
    aliases: ["arcing fault", "electrical arc", "arc fault"],
    category: "Electrical",
    subcategory: "Sustained arc",
    properties: {
      temperature: {
        value: "6,000-12,000",
        unit: "K",
        condition: "ambient-pressure air, typical range",
        sourceId: "handbook-ch-arc",
        quantityType: "plasma temperature",
        representativeness: "typical_reference_value",
        uncertainty: "Can reach as high as 50,000 K under some conditions; temperature is strongly current-dependent.",
      },
    },
    mechanism:
      "A sustained, continuous luminous electrical discharge across a gap (distinct from a transient spark). Current-carrying plasma reaches very high temperatures, with an empirical relationship of roughly T \u2248 6500 K for arc current \u2264 4.5 A, rising with the logarithm of current above that.",
    conditions: [
      "An arc is a sustained event, unlike a spark, which is transient \u2014 duration and repeated occurrence both affect ignition capability and are case-specific.",
      "Below about 30 A the arc is stabilized mainly by natural convection; above about 100 A, self-induced magnetic forces dominate arc behavior.",
      "Electrode material and gap distance affect voltage drop and heat distribution; minimum arc length in low-voltage circuits is on the order of 0.1 mm.",
    ],
    references: ["handbook-ch-arc"],
    notes: [
      "No structured heat-flux or energy-transfer dataset for electric arcs was available in the reviewed source material; only temperature is populated. Duration, energy, and transferred heat flux to a specific fuel are highly configuration-dependent and require scenario-specific engineering analysis, not a single tabulated value.",
    ],
  },

  {
    id: "open-flame-match-lighter",
    name: "Match / lighter flame",
    aliases: ["match", "lighter", "match flame", "cigarette lighter", "disposable lighter"],
    category: "Open flame",
    subcategory: "Hand-held flame",
    properties: {
      power: {
        value: "45-100",
        unit: "W",
        condition: "after the head has burned off; 45 W for a paper book match, ~100 W for a wood kitchen match",
        sourceId: "handbook-ch14-matches-lighters",
        quantityType: "heat release rate",
        materialOrFuel: "wood kitchen match / paper book match",
        representativeness: "typical_reference_value",
      },
      duration: {
        value: "13-52",
        unit: "s",
        condition: "total burn time of a single wooden/paper match, held head-up or head-down depending on type",
        sourceId: "handbook-ch14-matches-lighters",
        quantityType: "burn duration",
        representativeness: "typical_reference_value",
        uncertainty: "Disposable butane cigarette lighters have reported maximum burn times of 200-960 s, depending on size/design and whether limited by fuel or by the lighter becoming too hot to hold.",
      },
    },
    mechanism:
      "Small, hand-held open flame (match: burning wood/paper splint and chemical head; lighter: premixed or diffusion butane flame). Heat transfer is by direct flame contact and by radiation/convection at close range.",
    conditions: [
      "An adjacent kitchen match placed vertically head-up has been reported to autoignite by radiation from a match 8-9 mm away.",
      "A butane lighter operated in an enriched-oxygen atmosphere ignites audibly at 30% O2 and more strongly at 45% O2; ASTM F400 is the relevant lighter standard.",
      "The general adiabatic (theoretical, heat-loss-free) flame temperature for most hydrocarbon fuels burned in air is in the 2000-2500 K range \u2014 for example, butane's calculated stoichiometric adiabatic flame temperature in air is about 2280 K (~2000 \u00b0C). This is a theoretical upper bound, not a measured flame temperature for an actual match or lighter flame, which loses heat to its surroundings and entrained air.",
    ],
    references: ["handbook-ch14-matches-lighters"],
    notes: [
      "No directly-measured flame temperature for an actual match or lighter flame was found in the reviewed source material; only power and burn-time are populated as usable properties. The theoretical adiabatic flame-temperature figure is documented only in Conditions above, deliberately NOT entered as a temperature property, so it can never be mistaken for a measured value or used in the automated comparison engine.",
    ],
  },

  {
    id: "candle-flame",
    name: "Candle flame",
    aliases: ["candle", "wax candle", "tea light", "tealight"],
    category: "Open flame",
    subcategory: "Hand-held flame",
    properties: {
      temperature: {
        value: 1400,
        unit: "\u00b0C",
        condition: "peak flame temperature, measured by Gaydon and Wolfhard",
        sourceId: "handbook-ch14-candles",
        quantityType: "peak flame temperature",
        apparatusOrScenario: "single candle flame, specific candle/wick not further specified by the Handbook",
        distance: "at the hottest point within the flame zone (small in extent, not the whole flame)",
        representativeness: "extreme_or_maximum_reported",
        uncertainty: "The high-temperature zone is small in extent compared to a room fire and does not represent the temperature throughout the flame or at its surface \u2014 this is a localized peak, not a bulk or surface value.",
      },
      heatFlux: {
        value: "50-70",
        unit: "kW\u00b7m\u207b\u00b2",
        condition: "measured by Dillon",
        sourceId: "handbook-ch14-candles",
        quantityType: "radiant + convective heat flux",
        apparatusOrScenario: "21 mm diameter paraffin-wax candle, flame height 40-45 mm",
        distance: "at the flame tip",
        representativeness: "experimental_example",
        uncertainty: "Drops to about 20 kW/m\u00b2 at 200 mm above the flame tip; less than 10% of the heat flux was found to be due to radiation. Values elsewhere around the flame (sides, below the tip) were not reported and should not be assumed equal to this tip value.",
      },
      power: {
        value: "50-100",
        unit: "W",
        condition: "heat output, common candle types",
        sourceId: "handbook-ch14-candles",
        quantityType: "heat release rate",
        representativeness: "typical_reference_value",
      },
    },
    mechanism:
      "Small, sustained open diffusion flame fed by a wax pool wicked to the flame. Can persist unattended far longer than a match or lighter flame.",
    conditions: [
      "Common candle burn rate is about 25 mm per hour; candles under about 20 mm diameter burn up more rapidly.",
      "Minimum oxygen concentration reported to sustain a candle flame is about 10%.",
      "Flash points of candle waxes (Cleveland open cup) have been measured at 196, 216, and 236 \u00b0C for three different products.",
      "Even without an overt candle failure, heat can conduct through a thin metal candle holder (e.g. copper, brass) to ignite a substrate beneath it.",
      "Gel candles have a reported open-cup flash point of approximately 226 \u00b0C and fire point of 260 \u00b0C.",
    ],
    references: ["handbook-ch14-candles"],
    notes: [
      "The 1400 \u00b0C and 50-70 kW/m\u00b2 values come from two different measurement locations in/around the flame (an internal peak-temperature zone vs. the external tip heat flux) and two different studies \u2014 they should not be read as two properties of \"the same point.\"",
    ],
  },

  {
    id: "small-open-flame-burner",
    name: "Small open flame / standardized test burner",
    aliases: ["Bunsen burner", "20 mm flame test", "small burner flame", "premixed gas flame"],
    category: "Open flame",
    subcategory: "Standardized test flame",
    properties: {
      power: {
        value: 50,
        unit: "W",
        condition: "standardized 20 mm methane premixed test flame (UL 94 / ASTM D 5025 / ASTM D 5207 / IEC 60695-11)",
        sourceId: "handbook-ul94-small-flame",
        quantityType: "calibrated heat release rate",
        apparatusOrScenario: "UL 94 small-flame ignitability test apparatus, premixed methane burner",
        representativeness: "typical_reference_value",
      },
    },
    mechanism:
      "Standardized premixed gas (methane) burner flame used in small-flame ignitability testing of materials (e.g. UL 94 flammability ratings). Included here as a well-defined reference point for \"small open flame\" exposures, distinct from an uncontrolled hand-held flame.",
    conditions: [
      "UL 94 also specifies a larger 125 mm test flame for some ratings; both use the same burner construction (ASTM D 5025), operated in premixed mode.",
      "This is a standardized laboratory test exposure, not a direct measurement of an accidental-fire ignition source \u2014 useful as a reference point for \"small open flame\" severity, not as a substitute for scenario-specific flame characteristics.",
    ],
    references: ["handbook-ul94-small-flame"],
    notes: [],
  },

  {
    id: "cooking-burner-hot-surface",
    name: "Cooking appliance / hot cooking surface",
    aliases: ["stove", "range top", "oven", "cooktop", "hot plate", "stovetop"],
    category: "Hot surface / heating appliance",
    subcategory: "Cooking appliance",
    properties: {
      surfaceTemperature: {
        value: 380,
        unit: "\u00b0C",
        condition: "peak exterior surface temperature during a self-cleaning cycle; cardboard was ignited on a metal surface near the top of the unit in this specific test",
        sourceId: "handbook-ch14-cooking-appliances",
        quantityType: "peak exterior surface temperature",
        apparatusOrScenario: "self-cleaning oven, self-cleaning cycle (NOT normal cooking/baking use)",
        materialOrFuel: "cardboard (test ignition target)",
        representativeness: "case_specific_observation",
        excludeFromComparison: true,
        uncertainty: "This value is specific to a self-cleaning oven's exterior during its self-clean cycle. It is not a general stovetop, burner, or normal-baking oven-surface temperature, and should not be applied to other cooking-appliance scenarios.",
      },
      duration: {
        value: "22-28",
        unit: "min",
        condition: "time to ignition of corn oil left in a skillet on a range top set to \u2018high\u2019",
        sourceId: "handbook-ch14-cooking-appliances",
        quantityType: "time to ignition",
        apparatusOrScenario: "skillet of corn oil on a range top, burner set to \u2018high\u2019; 22 min for the gas-range test, 28 min for the electric-range test",
        materialOrFuel: "corn oil",
        representativeness: "case_specific_observation",
      },
    },
    mechanism:
      "Direct contact/conduction from a hot burner, element, or oven surface to an adjacent or overlying fuel; also radiant/convective heating of nearby combustibles.",
    conditions: [
      "The single most common cooking-appliance fire scenario documented is frying in fat with the cook absent from the kitchen.",
      "Gas and electric cooking appliances show a similar per-appliance fire risk, but field studies have found a several-times-higher fire-fatality risk associated with gas appliances.",
      "Switch or control failures have occurred where elements were thought to be off but remained heated.",
    ],
    references: ["handbook-ch14-cooking-appliances"],
    notes: [
      "No generic electric burner element or gas flame surface temperature for normal cooking use was found in the reviewed source material. The only surface-temperature figure available (380 \u00b0C) is specific to a self-cleaning oven cycle, not routine cooking, and has been excluded from the automated comparison engine for that reason \u2014 it remains visible here for reference, clearly labeled.",
    ],
  },

  {
    id: "radiant-heater",
    name: "Radiant electric heater / heating element",
    aliases: ["electric heater", "space heater", "radiant heater", "portable heater"],
    category: "Radiant",
    subcategory: "Electric radiant heater",
    properties: {
      heatFlux: {
        value: 10,
        unit: "kW\u00b7m\u207b\u00b2",
        condition: "commonly produced at the face of the heater grille; drops rapidly with distance from the heater",
        sourceId: "handbook-ch14-portable-heaters",
        quantityType: "radiant heat flux",
        apparatusOrScenario: "portable radiant electric heater (visible glowing element), normal operation",
        distance: "at the face of the grille",
        representativeness: "typical_reference_value",
      },
    },
    mechanism: "Radiant and convective heating from an electrically heated glowing element, without an open flame.",
    conditions: [
      "Unless an overt electrical failure occurs, a radiant heater is not normally considered a source of pilot (flaming) ignition \u2014 the relevant question is whether nearby materials can autoignite from radiant heat flux alone.",
      "Fabric and paper goods generally require heat fluxes well above 10 kW/m\u00b2 to autoignite, but cardboard has been reported to ignite at fluxes below 10 kW/m\u00b2.",
      "In field investigations, ignition of too-close combustibles was the predominant hazard pattern for radiant portable heaters; convection-type portable heaters showed a much lower involvement rate and were primarily linked to malfunction rather than proximity to combustibles.",
      "The 10 kW/m\u00b2 figure is specifically at the grille face \u2014 heat flux drops rapidly with increasing distance from the heater, so this value should not be applied to a fuel positioned any real distance away without adjustment.",
    ],
    references: ["handbook-ch14-portable-heaters"],
    notes: [],
  },

  {
    id: "glowing-electrical-connection",
    name: "High-resistance / glowing electrical connection",
    aliases: ["glowing connection", "loose connection", "overheated conductor", "high-resistance connection", "arcing connection"],
    category: "Electrical",
    subcategory: "Overheated connection",
    properties: {
      surfaceTemperature: {
        value: "1100-1500",
        unit: "\u00b0C",
        condition: "peak temperature at the hottest point of a glowing connection",
        sourceId: "handbook-ch11-glowing-connections",
        quantityType: "peak contact-point temperature",
        distance: "at the hottest point of the connection itself",
        representativeness: "extreme_or_maximum_reported",
        uncertainty: "Temperatures up to about 300 \u00b0C have been measured on metal parts some distance away from the hot point \u2014 the 1100-1500 \u00b0C figure applies only to the hot spot itself, not nearby conductor/housing material.",
      },
      power: {
        value: "15-50",
        unit: "W",
        condition: "power dissipated at the connection; varies by contact materials and current",
        sourceId: "handbook-ch11-glowing-connections",
        quantityType: "power dissipation",
        materialOrFuel: "copper-copper (~15 W at 1 A, ~25 W at 2.5 A); copper/brass (~50 W at 20 A); copper/iron (~35 W at 20 A)",
        representativeness: "experimental_example",
      },
      current: {
        value: "4-6",
        unit: "A",
        condition: "minimum current found necessary to start the glowing process at a freshly-made connection",
        sourceId: "handbook-ch11-glowing-connections",
        quantityType: "minimum initiating current (threshold, not a fixed operating current)",
        representativeness: "typical_reference_value",
        excludeFromComparison: true,
        uncertainty: "Smaller currents could not initiate glowing in cited tests. Once established, a connection may persist or restart at lower current than this initiating threshold \u2014 kept out of automated comparison since it describes a threshold condition, not a source characteristic comparable to a fuel property.",
      },
    },
    mechanism:
      "A connection where mating conductor surfaces are oxidized develops high electrical resistance and overheats when carrying significant current, forming a self-sustaining glowing hot spot (e.g. via a Cu2O \u2018breeding\u2019 process at copper-copper joints) that persists once established, independent of the nominal wire/contact size.",
    conditions: [
      "Once established, a glowing connection can persist and, if interrupted, may not need to be re-supplied with as much current to restart.",
      "Copper oxidizes slowly and its oxide is semiconductive; aluminum oxidizes rapidly to a nearly non-conductive oxide, so glowing at aluminum connections is comparatively unlikely due to insufficient current flow through the oxide layer.",
    ],
    references: ["handbook-ch11-glowing-connections"],
    notes: [
      "The minimum initiating current is now stored as a typed `current` property (moved out of prose per schema correction).",
    ],
  },

  {
    id: "electrical-spark",
    name: "Electrical spark",
    aliases: ["spark", "switching spark", "contact spark", "circuit spark"],
    category: "Electrical",
    subcategory: "Transient spark",
    properties: {
      temperature: {
        value: "3,000-6,000",
        unit: "K",
        condition: "stationary-arc and glow-discharge phases following the initial breakdown",
        sourceId: "handbook-ch11-electric-spark",
        quantityType: "spark channel temperature",
        apparatusOrScenario: "capacitive discharge spark, theoretical/measured phase model (Maly and Vogel)",
        representativeness: "typical_reference_value",
        uncertainty: "The brief initial breakdown phase (1-10 ns) reaches a localized peak of about 60,000 K in a ~40 um diameter channel; this is not sustained and is distinct from the ~1 us stationary-arc phase (~6,000 K) and the >1 ms glow-discharge phase (~3,000 K) that follow it.",
      },
      voltage: {
        value: "15",
        unit: "kV",
        condition: "typical voltage presented across a small gap to initiate breakdown",
        sourceId: "handbook-ch11-electric-spark",
        quantityType: "initiating voltage",
        representativeness: "typical_reference_value",
        uncertainty: "Gap voltage falls to about 50 V during the stationary-arc phase and rises again to 200-500 V during the glow-discharge phase, while current falls from roughly 200 A (breakdown) through intermediate values to below 200 mA (glow phase).",
      },
      duration: {
        value: "1",
        unit: "ms",
        condition: "approximate total duration of a short spark discharge (breakdown + arc + glow phases)",
        sourceId: "handbook-ch11-electric-spark",
        quantityType: "discharge duration",
        representativeness: "typical_reference_value",
        uncertainty: "Breakdown lasts 1-10 ns, the stationary arc phase about 1 us, and the glow-discharge phase over 1 ms; total duration is dominated by the glow phase.",
      },
    },
    mechanism:
      "A brief, transient electrical discharge across a gap in a circuit (e.g. at a switch, relay, or broken connection), distinct from a sustained arc. The discharge passes through breakdown, stationary-arc, and glow-discharge phases in rapid succession; ignition depends on a spark kernel growing large enough, fast enough, that heat generation (proportional to kernel volume) outpaces heat loss (proportional to surface area).",
    conditions: [
      "This entry describes the spark discharge itself (electrical circuit sparks, switching, contact-make/break events). For measured temperatures of mechanical friction/impact-generated sparks, see 'Mechanical / friction spark'. For electrostatic (static-charge) discharges, see 'Static electrical discharge'.",
      "A spark kernel always dies out in a non-flammable atmosphere; in a flammable one it may propagate (ignite) or die out depending on whether it grows large enough before losing too much heat to its surroundings - this is a self-heating problem, not a fixed temperature threshold.",
      "The spark channel's electrical resistance has been related to gap length and current by an empirical relation (R = 40 Ls I^-1.46, Ls in mm, I in A) for capacitive discharges; the relation is not validated for other discharge types.",
    ],
    references: ["handbook-ch11-electric-spark"],
    notes: [
      "Corrected in this pass: this entry previously had no numeric properties. The dedicated Handbook section \"The electric spark\" (Ch. 11, p. 537) was located on a fuller section-by-section review and is now the source for the values above.",
    ],
  },

  {
    id: "compression-adiabatic-ignition",
    name: "Compression (adiabatic) ignition",
    aliases: ["adiabatic compression", "diesel ignition", "rapid compression"],
    category: "Mechanical / friction",
    subcategory: "Pressure / compression",
    properties: {
      temperature: {
        value: 674,
        unit: "\u00b0C",
        condition: "achieved at an 18:1 compression ratio in an early (1806) hand-pump compression-ignition device, sufficient to ignite tinder",
        sourceId: "handbook-ch11-compression",
        quantityType: "adiabatic compression temperature",
        apparatusOrScenario: "historical hand-operated compression pump (fire piston)",
        representativeness: "experimental_example",
        uncertainty: "Modern rapid-compression-machine ignition temperatures are typically evaluated at 10-20 atm and are pressure-dependent; they are not directly comparable across different compression ratios or apparatus.",
      },
    },
    mechanism:
      "Rapid (adiabatic) compression of a gas raises its temperature with negligible heat loss, since there is little time for heat to escape; if the gas is flammable, this temperature rise alone can ignite it, as in a diesel engine or a fire piston.",
    conditions: [
      "For an ideal gas undergoing isentropic compression, final temperature follows T_f/T_o = (P_f/P_o)^((\u03b3-1)/\u03b3); for air \u03b3 = 1.4, but the relation becomes less accurate at high temperatures/pressures where gases show non-ideal behavior.",
      "Flammability limits measured under rapid compression have been found substantially wider than for stagnant mixtures (e.g. one study found a 2-75% range for methane under compression, versus the normal 5-15% range in air).",
      "Compression ignition can also occur in a liquid containing gas bubbles, where the bubbles compress more readily than the liquid and develop local hot spots.",
    ],
    references: ["handbook-ch11-compression"],
    notes: [],
  },

  {
    id: "dropped-object-impact",
    name: "Dropped object / mechanical impact (non-frictional)",
    aliases: ["impact ignition", "drop impact", "non-frictional impact"],
    category: "Mechanical / friction",
    subcategory: "Impact",
    properties: {
      temperature: {
        value: 10,
        unit: "\u00b0C",
        condition: "temperature rise at the interface for a 'normal' (non-sliding) impact at a 1 m/s closing velocity",
        sourceId: "handbook-ch11-shock-impact",
        quantityType: "temperature rise (not absolute temperature)",
        apparatusOrScenario: "Bowden and Tabor's impact studies",
        representativeness: "typical_reference_value",
        uncertainty: "If frictional sliding occurs at contact (rather than a 'normal', non-sliding impact), the interface temperature can instead reach the melting point of the lower-melting-point material \u2014 see 'Mechanical / friction spark' for that case. Drop height, impact geometry, and the target material's thermal diffusivity all strongly affect outcomes; e.g. one explosive-sensitivity study found a 400x difference in required drop height between a quartz and a gold target of otherwise similar friction coefficient.",
      },
    },
    mechanism:
      "Potential energy of a falling/dropped object converts to kinetic energy on impact, then to heat at the contact interface. Distinct from a frictional mechanical spark: a 'normal' (non-sliding) impact produces only a modest, brief temperature rise rather than an incandescent spark particle.",
    conditions: [
      "Many explosives are sensitive to initiation by dropping; drop height, impact geometry, and the colliding materials' thermal diffusivity are all significant variables.",
      "High-velocity impacting particles (at or above the speed of sound) can carry significant kinetic energy and, in some cases, ignite both the particle and the target on inelastic collision; no single characteristic temperature for this case was found in the reviewed material.",
      "Sensitive substances can also be ignited by vibration (direct mechanical, or acoustic/ultrasonic) when resonance concentrates otherwise-inefficiently-absorbed energy; a documented case involved rubber components vibrating in a compressed-air system.",
    ],
    references: ["handbook-ch11-shock-impact"],
    notes: [
      "High-velocity impacting particles and vibration-induced ignition are both documented mechanisms in this section with no single citable numeric value in the reviewed material (NASA studied high-velocity particles without a simple reportable figure; the vibration case is described qualitatively). No value has been invented for either \u2014 only the normal-impact temperature rise is populated.",
    ],
  },

  {
    id: "small-bunsen-burner-flame",
    name: "Small Bunsen-type burner flame",
    aliases: ["Bunsen burner flame", "laboratory burner flame", "natural gas burner flame"],
    category: "Open flame",
    subcategory: "Standardized test flame",
    properties: {
      temperature: {
        value: "1200-1400",
        unit: "\u00b0C",
        condition: "measured flame temperatures, natural-gas Bunsen burner, 100 mm and 150 mm flame heights, with and without an inner blue cone",
        sourceId: "handbook-ch11-burners-flames",
        quantityType: "flame temperature",
        apparatusOrScenario: "natural gas Bunsen burner, two sizes, two combustion modes",
        representativeness: "experimental_example",
      },
      power: {
        value: "5 to >300,000",
        unit: "W",
        condition: "range spanned by a NIST survey of ignition sources, from realistic igniting objects (cigarettes, matches, burning paper bags) to laboratory sources (small gas burners, wood cribs)",
        sourceId: "handbook-ch11-burners-flames",
        quantityType: "heat release rate",
        apparatusOrScenario: "NIST comparative survey of ignition-source heat release rates",
        representativeness: "typical_reference_value",
        uncertainty: "This is the overall span across many different source types in the cited study, not a single burner's output \u2014 see this application's other individual source entries (candle, cigarette, match, etc.) for source-specific values.",
      },
    },
    mechanism:
      "A small, controlled premixed or partially-premixed gas flame used as a laboratory or small-appliance ignition source; distinct from the standardized 50 W UL 94 test flame already in this dataset.",
    conditions: [
      "Heat flux, not temperature, is generally considered the more useful measure of an ignition source's severity for most practical purposes.",
    ],
    references: ["handbook-ch11-burners-flames"],
    notes: [],
  },

  {
    id: "jet-high-velocity-burner-flame",
    name: "Jet / high-velocity impinging flame",
    aliases: ["impinging flame", "jet flame", "torch flame", "blow torch flame"],
    category: "Open flame",
    subcategory: "High-velocity / impinging flame",
    properties: {
      heatFlux: {
        value: "50-400",
        unit: "kW\u00b7m\u207b\u00b2",
        condition: "typical impinging-zone heat flux for high-velocity, non-premixed jet flames and large premixed turbulent methane/air burners",
        sourceId: "handbook-ch11-burners-flames",
        quantityType: "impinging-zone heat flux",
        representativeness: "typical_reference_value",
        uncertainty: "A mild T-head burner used in upholstered-furniture testing has been measured as low as 70 kW/m2; plumbers' blow torches and commercial burners up to 140-150 kW/m2; large premixed turbulent methane/air burners 200-400 kW/m2; and premixed oxygen (methane/oxygen or propane/oxygen) flames as high as 2500 kW/m2 \u2014 these are extreme cases at the hottest zone of near-stoichiometric mixtures. Heat flux falls off rapidly moving away from the impingement zone.",
      },
    },
    mechanism:
      "A flame impinging perpendicular (or at an angle) against a solid surface generates substantially higher heat fluxes than a flame whose streamlines flow parallel to the surface, due to direct stagnation-point heat transfer.",
    conditions: [
      "Impingement angle, oxidant type (air vs. oxygen-enriched), and distance from source to target are the dominant variables; systematic practical guidance combining all of them is limited in the source material.",
    ],
    references: ["handbook-ch11-burners-flames"],
    notes: [],
  },

  {
    id: "burning-cooking-oil-pan",
    name: "Burning cooking oil (pan fire)",
    aliases: ["grease fire", "pan fire", "burning vegetable oil"],
    category: "Hot surface / heating appliance",
    subcategory: "Cooking appliance",
    properties: {
      heatFlux: {
        value: "17-40",
        unit: "kW\u00b7m\u207b\u00b2",
        condition: "heat flux to overhead objects (e.g. wooden cabinets) above a 229 mm cast-iron pan containing 0.5 L of burning vegetable oil, at distances of 0.4-0.76 m above the pan",
        sourceId: "handbook-ch11-burners-flames",
        quantityType: "radiant + convective heat flux to an overhead target",
        apparatusOrScenario: "229 mm cast-iron pan, 0.5 L burning vegetable oil",
        distance: "0.4-0.76 m above the pan",
        representativeness: "experimental_example",
        uncertainty: "Even at the greatest distance measured (0.76 m), heat flux was still 17 kW/m2; a 4 mm thick lauan plywood target at that height was noted as being affected in the cited study.",
      },
    },
    mechanism:
      "An unattended pan of burning cooking oil/fat on a stovetop radiates and convects heat upward to overhead combustibles (cabinets, etc.); the single most commonly documented cooking-appliance fire scenario in the Handbook's cited field studies.",
    conditions: [
      "Distinct from the existing 'Cooking appliance / hot cooking surface' entry, which covers appliance surface temperatures and oil ignition timing; this entry specifically addresses heat flux from an already-burning oil fire to overhead targets.",
    ],
    references: ["handbook-ch11-burners-flames"],
    notes: [],
  },

  {
    id: "burning-fabric-furniture",
    name: "Burning fabric / upholstered furniture",
    aliases: ["burning clothing", "burning upholstery", "burning textile"],
    category: "Open flame",
    subcategory: "Burning furnishings",
    properties: {
      heatFlux: {
        value: "5-17",
        unit: "kW\u00b7m\u207b\u00b2",
        condition: "heat flux measured from burning clothing textiles",
        sourceId: "handbook-ch11-burners-flames",
        quantityType: "heat flux",
        representativeness: "experimental_example",
        excludeFromComparison: true,
        uncertainty: "The Handbook itself flags these measurements as 'not likely to be reliable', since flame contact with the heat-flux meter appears to have been erratic in the cited study \u2014 excluded from automated comparison for that reason, though shown here for reference.",
      },
    },
    mechanism:
      "A burning garment or piece of upholstered furniture acts as a growing-area flaming ignition source; furniture in particular is one of the few larger-size ignition sources that has been studied, though mostly non-quantitatively (ignitable targets placed at varied distances rather than instrumented heat-flux measurement).",
    conditions: [
      "Quantitative heat-flux measurement of burning furniture is difficult because flux varies with time and with distance from the object; most furniture-as-ignition-source studies in the reviewed material are qualitative (target placement) rather than quantitative (heat flux).",
    ],
    references: ["handbook-ch11-burners-flames"],
    notes: [],
  },

  {
    id: "burning-vehicle-radiant",
    name: "Burning vehicle (radiant exposure)",
    aliases: ["burning car", "burning camper", "vehicle fire radiant heat"],
    category: "Open flame",
    subcategory: "Large burning object",
    properties: {
      heatFlux: {
        value: "5-40",
        unit: "kW\u00b7m\u207b\u00b2",
        condition: "radiant heat flux contours measured around a burning camper and a burning mobile home, at a height of 1.8 m, near peak burning time (about 10 min after ignition)",
        sourceId: "handbook-ch11-burners-flames",
        quantityType: "radiant heat flux",
        apparatusOrScenario: "Fire Research Station full-scale burning-vehicle tests",
        distance: "varies by contour, measured in a horizontal grid around the vehicle",
        representativeness: "experimental_example",
      },
    },
    mechanism:
      "A fully-involved burning vehicle radiates substantial heat to surrounding objects/structures; relevant to exposure-fire and fire-spread scenarios rather than as a small, localized ignition source.",
    conditions: [],
    references: ["handbook-ch11-burners-flames"],
    notes: [],
  },

  {
    id: "preflashover-room-heat-flux",
    name: "Pre-flashover room fire (ambient heat flux)",
    aliases: ["room fire heat flux", "hot gas layer heat flux", "pre-flashover fire"],
    category: "Open flame",
    subcategory: "Compartment fire condition",
    properties: {
      heatFlux: {
        value: "45",
        unit: "kW\u00b7m\u207b\u00b2",
        condition: "typical maximum heat flux at the center of the ceiling during a pre-flashover room fire (hot gas layer)",
        sourceId: "handbook-ch11-burners-flames",
        quantityType: "heat flux (ceiling/hot-gas-layer)",
        representativeness: "typical_reference_value",
        uncertainty: "Heat flux at floor level is always below 20 kW/m2 prior to flashover \u2014 reaching 20 kW/m2 at floor level is itself one definition of flashover. Away from the initial fire source there is essentially no heating; near a small initial source, heat fluxes are those of small flames.",
      },
    },
    mechanism:
      "Describes the ambient thermal environment within a compartment fire before flashover, rather than a specific point ignition source \u2014 useful context for whether a given object could have been additionally heated by the developing room fire itself, distinct from the original ignition source/first fuel pairing.",
    conditions: [
      "This is a general compartment-fire condition, not a specific physical ignition source \u2014 use with care when comparing against a specific fuel's ignition requirements, since it describes an evolving, spatially-varying condition rather than a fixed source.",
    ],
    references: ["handbook-ch11-burners-flames"],
    notes: [],
  },

  {
    id: "overheating-wires-connections",
    name: "Overheating wires / electrical connections (general)",
    aliases: ["overheated wire", "overloaded circuit", "wire insulation overheating"],
    category: "Electrical",
    subcategory: "Overheated conductor",
    properties: {},
    mechanism:
      "Current flow through a conductor generates resistive (I2R) heating; if insulation or surrounding material cannot dissipate this heat adequately, temperature rises until ignition of the insulation or adjacent combustibles becomes possible. Distinct from the already-documented 'High-resistance / glowing electrical connection' entry, which covers a specific self-sustaining oxidation-driven hot-spot mechanism at a poor connection.",
    conditions: [
      "It is relatively hard to ignite wire insulation merely by exceeding a conductor's current rating \u2014 a large excess current is typically required, and calculating the resulting temperature rise accurately is complex (dielectric losses, skin effect, magnetic/thermal interactions with adjacent conductors).",
      "A simplified approximation for a single insulated conductor's insulation temperature has been published (VTT researchers), expressed in terms of current, insulation thermal conductivity, and conductor/insulation geometry \u2014 no single generic numeric result is reported for a 'typical' overheated wire.",
    ],
    references: ["handbook-ch11-overheating-wires"],
    notes: [
      "No single generic temperature/power value for 'an overheating wire' was found in the reviewed material \u2014 results depend on conductor size, current, insulation type, and installation geometry via the formula referenced in Conditions, not a reportable constant. Mechanism-only entry, per instruction not to invent a number to fill a field.",
    ],
  },

  {
    id: "electrical-dendrites",
    name: "Electrical dendrites (wet-track ignition)",
    aliases: ["dendrite growth", "wet tracking", "water-bridge ignition"],
    category: "Electrical",
    subcategory: "Tracking / dendrites",
    properties: {
      voltage: {
        value: 50,
        unit: "VDC",
        condition: "voltage at which a 12 mm gap was bridged by dendrite growth in about 8 minutes, in the originating 1965 study",
        sourceId: "handbook-ch11-overheating-wires",
        quantityType: "DC voltage",
        apparatusOrScenario: "Elliot's 1965 laboratory dendrite-growth study",
        duration: "~8 minutes to bridge a 12 mm gap at this voltage",
        representativeness: "experimental_example",
      },
    },
    mechanism:
      "A thin film of water on an insulator separating two closely-spaced, bare, current-carrying conductors can enable formation of metal/metal-oxide dendrites that grow across the gap, increasing conduction and potentially leading to failure/ignition. Requires DC current (not applicable to normal AC power distribution or appliances) and occurs with most metals used in electrical devices except aluminum, gold, and platinum.",
    conditions: [
      "Growth is highly voltage-sensitive and can be surprisingly fast at higher voltages; very little ionic content in the water is needed (less than 10 ppm NaCl was sufficient in the originating study).",
    ],
    references: ["handbook-ch11-overheating-wires"],
    notes: [],
  },

  {
    id: "exploding-wire",
    name: "Exploding wire",
    aliases: ["wire vaporization", "fuse wire explosion"],
    category: "Electrical",
    subcategory: "Exploding wire",
    properties: {
      current: {
        value: "10^8-10^9",
        unit: "A\u00b7m\u207b\u00b2",
        condition: "current density at which a tiny wire (around 35 um diameter) shatters/disintegrates in the solid phase rather than fully vaporizing into plasma",
        sourceId: "handbook-ch11-overheating-wires",
        quantityType: "current density",
        apparatusOrScenario: "capacitor-discharge exploding-wire studies",
        representativeness: "typical_reference_value",
        uncertainty: "At higher current densities than this range, a plasma results instead of solid-phase disintegration. Most of the electrical energy supplied goes to the resulting plasma, not to the heating/melting/vaporization of the wire itself.",
      },
    },
    mechanism:
      "Passing a very large current through a tiny wire vaporizes the metal, creating very high temperatures and (via the resulting plasma and shock wave) a potential ignition/initiation source; historically used to detonate explosives.",
    conditions: [
      "The phenomenon is complex and, per the Handbook, 'poorly understood'; governing behavior depends strongly on the current density used.",
    ],
    references: ["handbook-ch11-overheating-wires"],
    notes: [],
  },

  {
    id: "incandescent-lamp",
    name: "Incandescent lamp",
    aliases: ["light bulb", "filament lamp"],
    category: "Hot surface / heating appliance",
    subcategory: "Lighting",
    properties: {
      temperature: {
        value: "1800-2300",
        unit: "\u00b0C",
        condition: "steady-state tungsten filament temperature in a miniature incandescent lamp",
        sourceId: "handbook-ch14-lamps",
        quantityType: "filament temperature",
        representativeness: "typical_reference_value",
        uncertainty: "Larger lamps reach around 2500 \u00b0C, and special-purpose lamps up to 3000 \u00b0C. This is the filament temperature, not the lamp's external/housing surface temperature.",
      },
      surfaceTemperature: {
        value: "224-284",
        unit: "\u00b0C",
        condition: "measured equilibrium housing/fixture temperature for 100 W and 150 W incandescent lamps respectively, in comparative CPSC laboratory testing",
        sourceId: "handbook-ch14-lamps",
        quantityType: "lamp housing/fixture surface temperature",
        apparatusOrScenario: "CPSC comparative laboratory study",
        representativeness: "experimental_example",
      },
    },
    mechanism:
      "A resistively-heated tungsten filament radiates and convects heat; well documented as a fire cause when placed in contact with low-density combustibles (towels, bedding, cellulosic insulation), and able to char through materials like plywood given enough contact time (e.g. a documented case of a 75 W lamp fully charring a plywood floor).",
    conditions: [
      "If the glass envelope breaks, the exposed filament rapidly oxidizes, can briefly flame, then burns out; an arc may then form across the resulting filament gap.",
      "Ignition probability from standard-size lamps has been found much higher than from very small (~1 W) miniature lamps in bench testing.",
    ],
    references: ["handbook-ch14-lamps"],
    notes: [],
  },

  {
    id: "halogen-lamp",
    name: "Halogen lamp",
    aliases: ["halogen torchiere", "tungsten-halogen lamp", "quartz halogen lamp"],
    category: "Hot surface / heating appliance",
    subcategory: "Lighting",
    properties: {
      surfaceTemperature: {
        value: "585-630",
        unit: "\u00b0C",
        condition: "measured equilibrium surface/fixture temperatures for 250-500 W halogen lamp fixtures in CPSC and other cited laboratory studies",
        sourceId: "handbook-ch14-lamps",
        quantityType: "lamp surface/fixture temperature",
        apparatusOrScenario: "CPSC and other cited laboratory halogen-lamp studies",
        representativeness: "typical_reference_value",
        uncertainty: "Industry sources report some halogen lamps can run as hot as 900 \u00b0C at the quartz envelope. A tempered-glass shield above a 300 W halogen lamp was separately measured at 421 \u00b0C. Paper placed directly on a hot 300 W halogen lamp ignited within seconds in one cited experiment; with the lamp switched on after paper placement, charring began within about 2 minutes.",
      },
    },
    mechanism:
      "A tungsten filament inside a quartz envelope containing halogen gas runs hotter than a standard incandescent lamp (the halogen cycle redeposits evaporated tungsten back onto the filament, allowing higher operating temperature); radiant/conductive heat transfer to nearby or contacting combustibles is the primary ignition mechanism, along with occasional envelope rupture scattering hot glass fragments.",
    conditions: [
      "CPSC-driven standard changes (UL 153) capped halogen floor lamps at 300 W (down from a former 500 W allowance) and required a mechanical guard after a series of documented fires, including bedding/carpet ignitions from exploded lamp fragments and at least one house fire attributed to a halogen lamp positioned close to a plywood-paneled ceiling.",
    ],
    references: ["handbook-ch14-lamps"],
    notes: [],
  },

  {
    id: "hid-arc-discharge-lamp",
    name: "HID / arc discharge lamp",
    aliases: ["high intensity discharge lamp", "metal halide lamp", "mercury vapor lamp", "high pressure sodium lamp"],
    category: "Electrical",
    subcategory: "Arc discharge lighting",
    properties: {
      temperature: {
        value: "600-1200",
        unit: "\u00b0C",
        condition: "internal arc-tube operating temperature by lamp type: ~600-800 \u00b0C mercury vapor, ~900-1100 \u00b0C metal-halide, up to ~1200 \u00b0C high-pressure sodium",
        sourceId: "handbook-ch14-lamps",
        quantityType: "arc tube operating temperature",
        representativeness: "typical_reference_value",
        uncertainty: "Internal arc-tube pressure can reach about 7.5 atm at operating temperature; the outer glass envelope temperature can reach as high as 400 \u00b0C. The arc tube can rupture (from manufacturing defects, ballast failure, lamp misapplication, physical damage, or old age) and shatter the outer envelope, scattering hot glass fragments and very hot arc-tube particles.",
      },
    },
    mechanism:
      "A sustained electric arc inside a fused-quartz (or, for high-pressure sodium, polycrystalline alumina) arc tube generates intense heat and light; an outer glass envelope surrounds the arc tube to block contamination and (for mercury-vapor/metal-halide types) absorb ultraviolet radiation, with a small dry-nitrogen gap between tube and envelope.",
    conditions: [
      "All discharge lamps require a ballast to start and stabilize the arc.",
      "Rupture of the arc tube, scattering hot fragments, is the primary ignition-relevant failure mode rather than normal radiant/conductive operation.",
    ],
    references: ["handbook-ch14-lamps"],
    notes: [],
  },

  {
    id: "glowing-nest-dust",
    name: "Glowing nest (smoldering mass in dust/bulk material handling)",
    aliases: ["smoldering nest", "glowing agglomeration", "hot nest"],
    category: "Self-heating",
    subcategory: "Dust/bulk-material handling",
    properties: {
      temperature: {
        value: 900,
        unit: "\u00b0C",
        condition: "minimum nest temperature found, combined with a minimum surface area of 75 cm2, able to ignite dust clouds with an AIT of 600 \u00b0C or lower (tested in a BAM oven)",
        sourceId: "handbook-ch9-glowing-nest",
        quantityType: "glowing-mass (nest) temperature",
        apparatusOrScenario: "BAM-oven dust-cloud ignition testing, per Eckhoff's survey",
        representativeness: "typical_reference_value",
        uncertainty: "Nests at 700 \u00b0C falling through a dust cloud were non-incendive in flight but caused some ignitions on landing, provided the nest weighed at least 15 g. If a nest disintegrates in free-fall it may create an igniting fireball, but such nests cannot survive conveying over any significant distance before disintegrating.",
      },
    },
    mechanism:
      "A 'glowing nest' is a self-heated, smoldering mass of organic material (formed while in layer/storage form, not as an airborne cloud) that can later be conveyed (e.g. by pneumatic tube or conveyor) into a region containing an explosible dust cloud, where it may act as an ignition source \u2014 a mechanism largely unique to dust-handling systems.",
    conditions: [
      "Minimum nest weight (about 15 g in cited tests) and minimum surface area (about 75 cm2) both matter in addition to temperature; a nest that is too small loses heat too quickly to remain incendive.",
    ],
    references: ["handbook-ch9-glowing-nest"],
    notes: [],
  },

  {
    id: "welding-hot-slag",
    name: "Welding / cutting sparks and hot slag",
    aliases: ["welding spatter", "welding spark", "cutting torch spark", "hot slag", "grinding slag"],
    category: "Hot work / welding",
    subcategory: "Welding and cutting",
    properties: {
      temperature: {
        value: 1850,
        unit: "\u00b0C",
        condition: "particle temperature measured very near the welding rod",
        sourceId: "handbook-ch11-welding-spatter",
        quantityType: "particle temperature",
        apparatusOrScenario: "arc welding operation, thermographic camera study",
        distance: "very near the welding rod (essentially at the source)",
        representativeness: "extreme_or_maximum_reported",
        uncertainty: "Temperature decreases only slowly with fall distance: about 1592 \u00b0C at 1 m below the source and about 1572 \u00b0C average at 2.8 m, in the same cited thermographic study \u2014 falling particles remain very hot over meters of travel.",
      },
      duration: {
        value: "1-8",
        unit: "s",
        condition: "time to ignition of various target fuels from welding spatter",
        sourceId: "handbook-ch11-welding-spatter",
        quantityType: "time to ignition",
        materialOrFuel: "acrylic batting, cotton wool, gasoline (<1 s); cardboard, cotton cloth, newspaper, wood shavings (4-8 s); see source notes for the full per-material table",
        representativeness: "experimental_example",
      },
    },
    mechanism:
      "Molten metal droplets (spatter) or slag ejected during welding, cutting, or grinding operations; particles remain hot and incendive for significant fall distances and travel distances.",
    conditions: [
      "The Welding Handbook notes sparks can travel horizontally up to about 35 feet (10.7 m) from their source and fall much greater distances, and can pass through cracks/holes in floors and walls.",
      "Most welding spatter particles are under 0.1-0.5 mm, though a thermographic study found the bulk in the 1-3 mm range with some up to 6-7 mm.",
      "A minimum steel-ball temperature of about 550 \u00b0C was found necessary to ignite sawdust in one cited study; moisture content strongly affects the outcome.",
    ],
    references: ["handbook-ch11-welding-spatter"],
    notes: [],
  },

  {
    id: "mechanical-friction-spark",
    name: "Mechanical / friction spark",
    aliases: ["grinding spark", "impact spark", "friction spark", "metal spark"],
    category: "Mechanical / friction",
    subcategory: "Friction and impact sparks",
    properties: {
      temperature: {
        value: "1600-2730",
        unit: "\u00b0C",
        condition: "measured temperatures of mechanical sparks in air for common material pairs",
        sourceId: "handbook-ch11-mechanical-sparks",
        quantityType: "spark particle temperature",
        materialOrFuel: "mild steel striking rusty steel: 1730-2380 \u00b0C; mild steel striking concrete: 2530-2730 \u00b0C; mild steel on a rotating grinding wheel: 1600-2130 \u00b0C \u2014 the 1600-2730 \u00b0C range shown here spans all three pairs, not one",
        representativeness: "experimental_example",
        uncertainty: "More reactive metals produce hotter sparks \u2014 titanium on rusty steel has been measured at 2030-2900 \u00b0C and magnesium sparks as high as 3700 \u00b0C. Do not treat the top of this range as typical of ordinary steel-on-steel sparking; see the material-pair breakdown above.",
      },
      energy: {
        value: "10",
        unit: "J",
        condition: "low-energy category: can be caused by hand tools (e.g. striking, dropping)",
        sourceId: "handbook-ch11-mechanical-sparks",
        quantityType: "mechanical impact/friction event energy (not electrical spark energy)",
        apparatusOrScenario: "Billinge's classification of 106 UK friction/impact ignition accidents",
        representativeness: "typical_reference_value",
        uncertainty: "Medium-energy events from powered hand tools are typically around 1 kJ; high-energy events from major collisions (land or sea) can exceed 1 MJ. These are energy categories for the mechanical event producing the spark, not a measured energy of the spark particle itself.",
      },
    },
    mechanism:
      "Small incandescent particles (typically about 0.1 mm) broken off by friction, grinding, or impact between hard materials; higher contact pressure and harder/more reactive materials produce hotter, more incendive sparks. For oxidizable metals, ongoing oxidation of the freshly-exposed particle surface can add further heating beyond the mechanical friction/impact energy itself.",
    conditions: [
      "The temperature at which sparks form is limited by the melting point of the lower-melting-point material in the rubbing pair \u2014 lower-melting-point material combinations tend to be safer.",
      "For the same material pair, grinding-wheel sparks run cooler than mechanical-impact sparks, but are generally more incendive, likely due to the much higher number of sparks produced.",
      "Metals most prone to producing large, incendive sparks include cerium, zirconium, titanium, and uranium; a thermite-type spark (rust + aluminum) is visually distinguished by a white flash rather than a small colored spark and has been shown to ignite many flammable dust mixtures.",
      "Documented accidental ignitions include ethylene, methanol, and oil vapor from grinding sparks; lean gas/vapor mixtures have been found more easily ignited by grinding sparks than rich ones.",
      "Gasoline vapor ignitions have been documented from hammers, boot nails against concrete, dropped metal tools, and similar low-energy mechanical events; propane has been ignited by a metal wrench against a pipe joint, and ethylene by unscrewing a valve.",
    ],
    references: ["handbook-ch11-mechanical-sparks"],
    notes: [
      "AUDIT CORRECTION: the energy classification here (10 J / 1 kJ / >1 MJ, from Billinge) was previously, incorrectly, filed under \u2018Electrical spark.\u2019 It describes the energy of the mechanical event (hand tool, powered tool, or collision) producing friction/impact sparks, not an electrical circuit spark \u2014 moved here on review.",
    ],
  },

  {
    id: "static-electrical-discharge",
    name: "Static electrical discharge",
    aliases: ["electrostatic discharge", "ESD", "static spark", "static shock"],
    category: "Electrical",
    subcategory: "Electrostatic discharge",
    properties: {
      capacitance: {
        value: 1100,
        unit: "pF",
        condition: "documented body capacitance for a person on ordinary footwear",
        sourceId: "handbook-ch11-static-electricity",
        quantityType: "human-body capacitance",
        representativeness: "typical_reference_value",
        excludeFromComparison: true,
        uncertainty: "Capacitance alone does not determine discharge energy \u2014 the actual spark energy also depends on the voltage reached, which is not captured here. No validated rule exists in this dataset for comparing a capacitance against a fuel's minimum ignition energy.",
      },
      resistance: {
        value: "1300-2000",
        unit: "\u03a9",
        condition: "human body resistance measured to a fingertip",
        sourceId: "handbook-ch11-static-electricity",
        quantityType: "human-body resistance",
        representativeness: "typical_reference_value",
        excludeFromComparison: true,
        uncertainty: "Lower, about 360-700 \u03a9, has been measured during an actual discharge through a grasped metallic object. Resistance alone is not an ignition-relevant energy or temperature value.",
      },
    },
    mechanism:
      "A spark discharge from a charged body (a person, apparel, or an object) to a grounded or oppositely-charged object. Charge accumulates through contact/separation (e.g. footwear on carpet, removing a layer of clothing) or through flow of insulating liquids/powders.",
    conditions: [
      "A documented table relates human PHYSIOLOGICAL RESPONSE to electrostatic discharge ENERGY: 1 mJ perceptible, 10 mJ prick, 30 mJ sharp prick, 100 mJ slight jerk, 250 mJ severe shock, >1 J possible unconsciousness, >10 J possible cardiac arrest. This describes what a person feels at a given energy \u2014 it is a physiological reference table, not a measurement of \u2018typical\u2019 ESD spark energy, and is deliberately not entered as a typed `energy` property for that reason.",
      "Electrostatic discharge from humans is described in the Handbook as a rare cause of unwanted gas/vapor ignition in practice, since people do not generally occupy flammable atmospheres.",
      "Insulating powders (resistivity greater than about 10^12 \u03a9\u00b7m) do not easily dissipate charge and are prone to spark discharge; charging is normally much higher when particles flow along a plastic surface than a metal one.",
    ],
    references: ["handbook-ch11-static-electricity"],
    notes: [
      "Capacitance and resistance are now stored as typed properties (moved out of prose per schema correction), but both remain excluded from the automated comparison engine \u2014 there is no validated scientific rule in this dataset for converting a capacitance/resistance pair into a comparable ignition energy without also knowing the charging voltage, which is not documented here. No characteristic discharge ENERGY (mJ/J) or spark TEMPERATURE for static electricity was found in the reviewed source material.",
    ],
  },

  {
    id: "self-heating-spontaneous-ignition",
    name: "Self-heating / spontaneous ignition",
    aliases: ["spontaneous combustion", "self-heating", "spontaneous ignition", "oily rags"],
    category: "Self-heating",
    subcategory: "Oxidative self-heating",
    properties: {
      duration: {
        value: "1-31",
        unit: "hours",
        condition: "time from initial exposure to flaming ignition, linseed-oil-soaked rags/cloth (multiple cited tests)",
        sourceId: "handbook-ch14-linseed-oil",
        quantityType: "time to flaming ignition (process duration, not an external-source exposure duration)",
        materialOrFuel: "linseed-oil-soaked cotton rags, towels, and jute fiber (several distinct cited tests)",
        representativeness: "case_specific_observation",
        uncertainty: "Individual reported cases: 90 min, 4-10 h, 1 h (smoke/odor) followed by 4-14 h to flaming, 2 h from a 27 \u00b0C start, 4.25 h, 4-8 h typical with one outlier at 31 h, and one field incident at 19 h. Results show substantial scatter depending on packing density, oil loading, and material.",
      },
    },
    mechanism:
      "Slow oxidation of a fuel (commonly a drying oil such as linseed oil absorbed into a high-surface-area material like rags or paper) generates heat faster than it can escape to the surroundings, causing the material's own temperature to rise over time until it reaches its ignition temperature \u2014 a process governed by the fuel's own properties, not an external heat source with a fixed temperature or power.",
    conditions: [
      "Loosely-packed rags soaked in boiled linseed oil are more prone to self-heating runaway than tightly-packed rags, which tend not to reach runaway conditions in cited laboratory tests.",
      "An old, Handbook-flagged-as-uncertain estimate gives a heat of reaction of approximately 962 kJ/kg for linseed oil oxidation.",
      "Self-heating is highly material- and condition-specific; other well-documented self-heating fuels include hay, coal, and various oil-soaked fibrous materials \u2014 each with its own critical mass/geometry/temperature behavior not captured by a single number.",
    ],
    references: ["handbook-ch14-linseed-oil"],
    notes: [
      "Unlike the other sources in this dataset, self-heating has no meaningful single \u2018temperature\u2019 or \u2018power\u2019 value \u2014 the relevant physics is a time-dependent critical mass/geometry/ambient-temperature relationship specific to each fuel, i.e. self-heating is a PROCESS, not a conventional external heat source with fixed characteristics. Only illustrative duration data for one well-documented case (linseed oil) is populated here; treat any other self-heating fuel as requiring its own literature review, not this entry's numbers.",
    ],
  },

  {
    id: "hot-exhaust-firebrand",
    name: "Hot exhaust particle / firebrand",
    aliases: ["firebrand", "flying brand", "spark shower", "ember", "hot particle"],
    category: "Atmospheric / natural",
    subcategory: "Wind-borne burning debris",
    properties: {
      heatFlux: {
        value: 4,
        unit: "kW\u00b7m\u207b\u00b2",
        condition: "supplemental radiant heat flux found to sharply reduce the wood-brand mass needed to ignite and sustain flame spread on a wood shingle roof",
        sourceId: "handbook-ch11-firebrands",
        quantityType: "supplemental radiant heat flux (not the firebrand's own output)",
        apparatusOrScenario: "wood shingle roof ignitability test; a 0.5 g brand sufficed with this flux present, versus 100 g required without it",
        materialOrFuel: "wood shingle roofing",
        representativeness: "experimental_example",
        excludeFromComparison: true,
        uncertainty: "This value is an externally-applied supplemental radiant flux used in a specific roof-ignitability test \u2014 it is not a measurement of heat flux radiating from the firebrand itself, and should not be treated as \u2018the heat flux of a firebrand.\u2019",
      },
    },
    mechanism:
      "A glowing or flaming particle of burning material (e.g. a wood ember, or debris from a burning roof) lofted, transported by wind, and deposited on a receiving fuel, which it may ignite in either a glowing or flaming state.",
    conditions: [
      "Flaming time of a firebrand increases with brand size; a correlation exists relating flaming duration to a brand's volume-to-surface ratio, developed from tests on natural vegetation, wood cylinders, and cedar shingles.",
      "After a wood brand stops flaming, it can still ignite target fuels in a glowing phase, though with progressively reduced effectiveness.",
      "Wood shingle roofs have been found to produce firebrands much more readily than asphalt shingle, built-up, or cement-asbestos roofing; wind presence dramatically increases (up to an order of magnitude) the rate of firebrand generation from a burning roof.",
    ],
    references: ["handbook-ch11-firebrands"],
    notes: [
      "No single characteristic firebrand temperature, or heat flux radiating from the firebrand itself, was found in the reviewed source material \u2014 temperature is highly dependent on the burning material, particle size, and time since lofting. The one heat-flux figure available describes an externally-applied supplemental flux in a specific test, not the firebrand's own output, so it has been excluded from the automated comparison engine and is shown here for reference only.",
    ],
  },

  {
    id: "lightning",
    name: "Lightning",
    aliases: ["lightning strike", "lightning stroke"],
    category: "Atmospheric / natural",
    subcategory: "Lightning",
    properties: {
      current: {
        value: "100-200",
        unit: "kA",
        condition: "design peak current values commonly used for lightning protection; only about 1% of strokes exceed 200 kA",
        sourceId: "handbook-ch11-lightning",
        quantityType: "peak stroke current",
        representativeness: "typical_reference_value",
        excludeFromComparison: true,
        uncertainty: "There is no validated rule in this dataset for comparing a current value against a fuel's joule-based minimum ignition energy \u2014 excluded from automated comparison for that reason, not because the value itself is uncertain.",
      },
      duration: {
        value: "30",
        unit: "\u00b5s",
        condition: "typical duration of a single lightning stroke",
        sourceId: "handbook-ch11-lightning",
        quantityType: "single-stroke duration",
        representativeness: "typical_reference_value",
        uncertainty: "A full lightning flash (comprising several strokes) lasts from 0.01 to 2 s, with 0.2-0.4 s being typical; the interval between individual strokes is around 40 ms.",
      },
    },
    mechanism:
      "A very high-current electrical discharge between a charged cloud and the ground (or another charged region), initiated by a stepped leader and completed by one or more return strokes. In electrical-circuit terms, a lightning stroke behaves approximately as a constant-current source, so energy dissipated in a struck object depends on that object's resistance as well as the stroke current.",
    conditions: [
      "Lightning becomes possible once a potential of roughly 10-100 MV relative to ground has developed between the cloud and the ground.",
      "The current from a second or subsequent stroke in a flash is typically less than half that of the first stroke.",
      "Nearby metallic objects (wiring, building beams, etc.) can have current induced in them by a nearby strike even without a direct hit.",
    ],
    references: ["handbook-ch11-lightning"],
    notes: [
      "The current field above stores lightning's design peak stroke current (kA); no single characteristic energy-in-joules value for a lightning stroke was found in the reviewed material, so no `energy` property is populated. This value is flagged excludeFromComparison since no validated rule exists in this dataset for comparing a current against a fuel's joule-based ignition energy.",
    ],
  },
];

export function getIgnitionSource(id: string): IgnitionSource | undefined {
  return IGNITION_SOURCES.find((s) => s.id === id);
}
