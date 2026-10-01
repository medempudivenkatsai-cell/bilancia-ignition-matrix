import type { Reference } from "@/types/domain";

/**
 * Every Measurement in this application points to an entry here by id.
 * Generated in part from the Ignition Handbook companion spreadsheets'
 * own citation index (the "Misc. refs." sheet, 32 entries) plus one
 * per-sheet reference for data that carries no more specific citation.
 */
export const REFERENCES: Reference[] = [
  {
    id: "handbook-ch-arc",
    title: "Ignition Handbook, section: The Electric Arc",
    author: "Babrauskas, Vytenis",
    sourceType: "handbook",
    citation:
      "Babrauskas, V., Ignition Handbook, section \"The Electric Arc,\" citing Lowke's theoretical arc-temperature model and an empirical data fit derived from Pflanz and Matsumoto's measurements.",
  },
  {
    id: "handbook-ch14-cigarettes",
    title: "Ignition Handbook, Chapter 14: The A-Z, entry \"Cigarettes and cigars\"",
    author: "Babrauskas, Vytenis",
    page: "716-717 (approximate)",
    sourceType: "handbook",
    citation:
      "Babrauskas, V., Ignition Handbook, Chapter 14, entry \"Cigarettes and cigars,\" citing multiple underlying cigarette-temperature studies referenced therein.",
  },
  {
    id: "handbook-ch14-candles",
    title: "Ignition Handbook, Chapter 14: The A-Z, entry \"Candles\"",
    author: "Babrauskas, Vytenis",
    page: "703-704 (approximate)",
    sourceType: "handbook",
    citation:
      "Babrauskas, V., Ignition Handbook, Chapter 14, entry \"Candles,\" citing Gaydon and Wolfhard's flame-temperature measurements and Dillon's heat-flux measurements above a 21 mm paraffin-wax candle.",
  },
  {
    id: "handbook-ch14-matches-lighters",
    title: "Ignition Handbook, Chapter 14: The A-Z, entries \"Matches\" and \"Lighters\"",
    author: "Babrauskas, Vytenis",
    page: "868-870 (approximate)",
    sourceType: "handbook",
    citation:
      "Babrauskas, V., Ignition Handbook, Chapter 14, entries \"Matches\" and \"Lighters,\" citing Sale, Latham, and a Canadian consumer-protection agency study, among others referenced therein.",
  },
  {
    id: "handbook-ul94-small-flame",
    title: "Ignition Handbook, section on UL 94 / small-flame ignitability test methods",
    author: "Babrauskas, Vytenis",
    sourceType: "handbook",
    citation:
      "Babrauskas, V., Ignition Handbook, section on UL 94 and related small-flame test methods, describing the standardized 20 mm (50 W) and 125 mm premixed Bunsen-burner test flames specified in ASTM D 5025 and ASTM D 5207.",
  },
  {
    id: "handbook-ch14-cooking-appliances",
    title: "Ignition Handbook, Chapter 14: The A-Z, entry \"Cooking appliances\"",
    author: "Babrauskas, Vytenis",
    page: "728-729 (approximate)",
    sourceType: "handbook",
    citation:
      "Babrauskas, V., Ignition Handbook, Chapter 14, entry \"Cooking appliances,\" citing CPSC and NFPA field studies and self-cleaning-oven surface-temperature test data.",
  },
  {
    id: "handbook-ch14-portable-heaters",
    title: "Ignition Handbook, Chapter 14: The A-Z, entry \"Portable heaters\"",
    author: "Babrauskas, Vytenis",
    page: "858-859 (approximate)",
    sourceType: "handbook",
    citation:
      "Babrauskas, V., Ignition Handbook, Chapter 14, entry \"Portable heaters,\" citing a 1986 CPSC field investigation of portable-heater fires.",
  },
  {
    id: "handbook-ch11-glowing-connections",
    title: "Ignition Handbook, Chapter 11: Ignition sources, section on glowing electrical connections",
    author: "Babrauskas, Vytenis",
    page: "550-551 (approximate)",
    sourceType: "handbook",
    citation:
      "Babrauskas, V., Ignition Handbook, Chapter 11, section on glowing electrical connections, citing CEE/IECEE 1961 laboratory studies and Hotta's and Kawase's studies of the Cu2O breeding process.",
  },
  {
    id: "handbook-ch11-mechanical-sparks",
    title: "Ignition Handbook, Chapter 11: Ignition sources, section on mechanical (friction/impact) sparks",
    author: "Babrauskas, Vytenis",
    page: "508-509 (approximate)",
    sourceType: "handbook",
    citation:
      "Babrauskas, V., Ignition Handbook, Chapter 11, section on mechanical sparks, citing Billinge's accident survey and a compiled table of measured spark temperatures for various striking/target material pairs.",
  },
  {
    id: "handbook-ch11-welding-spatter",
    title: "Ignition Handbook, Chapter 11: Ignition sources, section \"Welding spatter\"",
    author: "Babrauskas, Vytenis",
    page: "506-507 (approximate)",
    sourceType: "handbook",
    citation:
      "Babrauskas, V., Ignition Handbook, Chapter 11, section \"Welding spatter,\" citing the Welding Handbook, a Japanese thermographic particle-temperature study, Hagimoto et al.'s ignitability tests, and Tanaka's welding-slag/sawdust ignition study.",
  },
  {
    id: "handbook-ch11-static-electricity",
    title: "Ignition Handbook, Chapter 11: Ignition sources, section on electrostatic charging/discharging of persons",
    author: "Babrauskas, Vytenis",
    page: "559-560 (approximate)",
    sourceType: "handbook",
    citation:
      "Babrauskas, V., Ignition Handbook, Chapter 11, section on electrostatic charging and discharging of persons and apparel, including a table of human physiological responses to varying electrostatic discharge energies.",
  },
  {
    id: "handbook-ch14-linseed-oil",
    title: "Ignition Handbook, Chapter 14: The A-Z, entry on linseed-oil self-heating",
    author: "Babrauskas, Vytenis",
    sourceType: "handbook",
    citation:
      "Babrauskas, V., Ignition Handbook, Chapter 14, discussion of self-heating ignition of linseed-oil-soaked rags/cloth, citing Gross and Robertson, Zicherman, DeHaan, and other cited test reports.",
  },
  {
    id: "handbook-ch11-firebrands",
    title: "Ignition Handbook, Chapter 11: Ignition sources, section on firebrands",
    author: "Babrauskas, Vytenis",
    page: "500-503 (approximate)",
    sourceType: "handbook",
    citation:
      "Babrauskas, V., Ignition Handbook, Chapter 11, section on firebrands, citing Muraszew's flaming-time correlation and FRS wood-shingle-roof firebrand ignitability testing.",
  },
  {
    id: "handbook-ch11-lightning",
    title: "Ignition Handbook, Chapter 11: Ignition sources, section on lightning",
    author: "Babrauskas, Vytenis",
    sourceType: "handbook",
    citation:
      "Babrauskas, V., Ignition Handbook, Chapter 11, section on lightning as an ignition source, describing typical stepped-leader, return-stroke, and design current characteristics.",
  },
  {
    id: "handbook-ch11-electric-spark",
    title: "Ignition Handbook, Chapter 11: Ignition sources, section \"The electric spark\"",
    author: "Babrauskas, Vytenis",
    page: "537-540 (approximate)",
    sourceType: "handbook",
    citation:
      "Babrauskas, V., Ignition Handbook, Chapter 11, section \"The electric spark,\" citing Maly and Vogel's phase model of spark discharge and Lintin and Wooding's spark-kernel measurements.",
  },
  {
    id: "handbook-ch11-compression",
    title: "Ignition Handbook, Chapter 11: Ignition sources, section on compression (adiabatic) ignition",
    author: "Babrauskas, Vytenis",
    sourceType: "handbook",
    citation:
      "Babrauskas, V., Ignition Handbook, Chapter 11, section \"Pressure (compression ignition),\" citing the historical 1802 Mollet tinder-pump account and Tizard and Pye's 1922 theoretical study.",
  },
  {
    id: "handbook-ch11-shock-impact",
    title: "Ignition Handbook, Chapter 11: Ignition sources, section on shock, impact, and high-velocity particles",
    author: "Babrauskas, Vytenis",
    sourceType: "handbook",
    citation:
      "Babrauskas, V., Ignition Handbook, Chapter 11, sections \"Dropped objects,\" \"High-velocity impacting particles (unheated),\" and \"Vibration,\" citing Bowden and Tabor's impact studies and a NASA high-velocity particle study.",
  },
  {
    id: "handbook-ch11-burners-flames",
    title: "Ignition Handbook, Chapter 11: Ignition sources, section on small/large burner flames and heat fluxes",
    author: "Babrauskas, Vytenis",
    page: "518-533 (approximate)",
    sourceType: "handbook",
    citation:
      "Babrauskas, V., Ignition Handbook, Chapter 11, sections \"Small burner flames,\" \"Larger flaming sources and burners,\" \"Jets and high velocity burners,\" \"Burning fabrics,\" \"Burning vehicles,\" and \"Heat fluxes in pre-flashover room fires,\" citing a NIST survey of ignition-source heat release rates (5 W to over 300 kW) and multiple cited heat-flux measurement studies.",
  },
  {
    id: "handbook-ch11-overheating-wires",
    title: "Ignition Handbook, Chapter 11: Ignition sources, section on overheating wires, dendrites, and exploding wires",
    author: "Babrauskas, Vytenis",
    page: "548-553, 571 (approximate)",
    sourceType: "handbook",
    citation:
      "Babrauskas, V., Ignition Handbook, Chapter 11, sections \"Overheating wires,\" \"Dendrites,\" and \"Exploding wires,\" citing VTT researchers' insulation-heating approximation and Elliot's 1965 dendrite-formation study.",
  },
  {
    id: "handbook-ch14-lamps",
    title: "Ignition Handbook, Chapter 14: The A-Z, entries on incandescent, halogen, and HID/arc discharge lamps",
    author: "Babrauskas, Vytenis",
    page: "747-751 (approximate)",
    sourceType: "handbook",
    citation:
      "Babrauskas, V., Ignition Handbook, Chapter 14, lamp entries, citing CPSC laboratory studies, Lowe et al.'s surface-temperature measurements, and Beland's halogen-lamp paper-ignition experiments.",
  },
  {
    id: "handbook-ch9-glowing-nest",
    title: "Ignition Handbook, Chapter 9 (dust ignition): section on hot surfaces, electric sparks, and glowing nests",
    author: "Babrauskas, Vytenis",
    sourceType: "handbook",
    citation:
      "Babrauskas, V., Ignition Handbook, Chapter 9, sections \"Electric sparks,\" \"Hot surfaces,\" and \"Glowing nests,\" citing Eckhoff's survey of dust-cloud glowing-nest ignition studies.",
  },
  {
    id: "handbook",
    title: "Ignition Handbook",
    author: "Babrauskas, Vytenis",
    organization: "Fire Science Publishers / Society of Fire Protection Engineers",
    sourceType: "handbook",
    citation:
      "Babrauskas, V., Ignition Handbook: Principles and Applications to Fire Safety Engineering, Fire Investigation, Risk Management and Forensic Science, Fire Science Publishers (2003).",
  },
  {
    id: "hb-xls-1-pure-chemicals",
    title: "Ignition Handbook companion data: Pure gases and liquids",
    author: "Babrauskas, Vytenis",
    sourceType: "spreadsheet",
    table: "Pure gases and liquids",
    citation:
      "Babrauskas, V., Ignition Handbook companion spreadsheet '1 - Pure chemicals.xls', sheet 'Pure gases and liquids'.",
  },
  {
    id: "hb-xls-1-refrigerants",
    title: "Ignition Handbook companion data: Refrigerants",
    author: "Babrauskas, Vytenis",
    sourceType: "spreadsheet",
    table: "Refrigerants",
    citation:
      "Babrauskas, V., Ignition Handbook companion spreadsheet '1 - Pure chemicals.xls', sheet 'Refrigerants'.",
  },
  {
    id: "hb-xls-2-commercial-products",
    title: "Ignition Handbook companion data: Miscellaneous",
    author: "Babrauskas, Vytenis",
    sourceType: "spreadsheet",
    table: "Miscellaneous",
    citation:
      "Babrauskas, V., Ignition Handbook companion spreadsheet '2 - Commercial or natural products.xls', sheet 'Miscellaneous'.",
  },
  {
    id: "hb-xls-2-aviation-fluids",
    title: "Ignition Handbook companion data: Aviation fluids",
    author: "Babrauskas, Vytenis",
    sourceType: "spreadsheet",
    table: "Aviation fluids",
    citation:
      "Babrauskas, V., Ignition Handbook companion spreadsheet '2 - Commercial or natural products.xls', sheet 'Aviation fluids'.",
  },
  {
    id: "hb-xls-3-dusts",
    title: "Ignition Handbook companion data: (various dust category sheets)",
    author: "Babrauskas, Vytenis",
    sourceType: "spreadsheet",
    table: "(various dust category sheets)",
    citation:
      "Babrauskas, V., Ignition Handbook companion spreadsheet '3 - Dusts.xls', sheet '(various dust category sheets)'.",
  },
  {
    id: "hb-xls-4-d1929",
    title: "Ignition Handbook companion data: ASTM D 1929",
    author: "Babrauskas, Vytenis",
    sourceType: "spreadsheet",
    table: "ASTM D 1929",
    citation:
      "Babrauskas, V., Ignition Handbook companion spreadsheet '4 - Solids - Ignition temperatures.xls', sheet 'ASTM D 1929'.",
  },
  {
    id: "hb-xls-4-d2155",
    title: "Ignition Handbook companion data: ASTM D 2155",
    author: "Babrauskas, Vytenis",
    sourceType: "spreadsheet",
    table: "ASTM D 2155",
    citation:
      "Babrauskas, V., Ignition Handbook companion spreadsheet '4 - Solids - Ignition temperatures.xls', sheet 'ASTM D 2155'.",
  },
  {
    id: "hb-xls-5-misc-data",
    title: "Ignition Handbook companion data: Misc. data",
    author: "Babrauskas, Vytenis",
    sourceType: "spreadsheet",
    table: "Misc. data",
    citation:
      "Babrauskas, V., Ignition Handbook companion spreadsheet '5 - Solids - Misc. properties.xls', sheet 'Misc. data'.",
  },
  {
    id: "hb-xls-5-hallman",
    title: "Ignition Handbook companion data: Plastics-Hallman",
    author: "Babrauskas, Vytenis",
    sourceType: "spreadsheet",
    table: "Plastics-Hallman",
    citation:
      "Babrauskas, V., Ignition Handbook companion spreadsheet '5 - Solids - Misc. properties.xls', sheet 'Plastics-Hallman'.",
  },
  {
    id: "hb-xls-5-scudamore",
    title: "Ignition Handbook companion data: Plastics-Scudamore",
    author: "Babrauskas, Vytenis",
    sourceType: "spreadsheet",
    table: "Plastics-Scudamore",
    citation:
      "Babrauskas, V., Ignition Handbook companion spreadsheet '5 - Solids - Misc. properties.xls', sheet 'Plastics-Scudamore'.",
  },
  {
    id: "boonmee-2001",
    title: "Ignition Handbook 'Misc. refs.' citation 1",
    sourceType: "handbook",
    citation:
      "Boonmee, N., Radiant Auto-Ignition of Wood (M.S. thesis), Univ. Maryland, College Park (2001).",
  },
  {
    id: "gross-1958",
    title: "Ignition Handbook 'Misc. refs.' citation 3",
    sourceType: "handbook",
    citation:
      "Gross, D., and Robertson, A. F., Self-Ignition Temperatures of Materials from Kinetic-Reaction Data, J. Research NBS 61, 413-417 (1958).",
  },
  {
    id: "hopkins-1996",
    title: "Ignition Handbook 'Misc. refs.' citation 4",
    sourceType: "handbook",
    citation:
      "Hopkins, D. jr., and Quintiere, J. G., Material Fire Properties and Predictions for Thermoplastics, Fire Safety J. 26, 241-268 (1996).",
  },
  {
    id: "moghtaderi-1997",
    title: "Ignition Handbook 'Misc. refs.' citation 5",
    sourceType: "handbook",
    citation:
      "Moghtaderi, B., Novozhilov, V., Fletcher, D. F., and Kent, J. H., A New Correlation for Bench-scale Piloted Ignition Data of Wood, Fire Safety J. 29, 41-59 (1997).",
  },
  {
    id: "wolters-1987",
    title: "Ignition Handbook 'Misc. refs.' citation 6",
    sourceType: "handbook",
    citation:
      "Wolters, F. C., Pagni, P. J., Frost, T. R., and Vanderhoof, D. W., Size Constraints on Self-ignition of Charcoal Briquets, Clorox Technical Center, Pleasanton, CA (1987).",
  },
  {
    id: "weckman-1981",
    title: "Ignition Handbook 'Misc. refs.' citation 7",
    sourceType: "handbook",
    citation:
      "Weckman, H., Hyvärinen, P., Olin, J., Rautalin, A., and Vuorio, M., Reduction of Fire and Explosion Hazards at Peat Handling Plants (Research Report 2/1981). Palotekniikan laoratorio. Valtion Teknillinen Tutkimuskeskus, Espoo, Finland (1981).",
  },
  {
    id: "page-1996",
    title: "Ignition Handbook 'Misc. refs.' citation 8",
    sourceType: "handbook",
    citation:
      "Page, W. C., and Buch, R. R., Recent Studies on the Fire Behavior of Silicones, pp. 185-188 in Proc. 21st Intl. Conf. on Fire Safety, Product Safety Corp., Sissonville, WV (1996).",
  },
  {
    id: "azhakesan-1995",
    title: "Ignition Handbook 'Misc. refs.' citation 9",
    sourceType: "handbook",
    citation:
      "Azhakesan, M. A., Shields, T. J., and Silcock, G. W. H., Ignition and Opposed Flow Flame Spread Utilising a Reduced Scale Attachment to the Cone Calorimeter (1995).",
  },
  {
    id: "grexa-1996",
    title: "Ignition Handbook 'Misc. refs.' citation 10",
    sourceType: "handbook",
    citation:
      "Grexa, O., Janssens, M., White, R., and Dietenberger, M., Fundamental Thermophysical Properties of Materials Derived from Cone Calorimeter Measurements, pp. 139-147 in Wood & Fire Safety: 3rd Intl. Scientific Conf., The High Tatras, Slovak Republic (1996).",
  },
  {
    id: "grexa-1997",
    title: "Ignition Handbook 'Misc. refs.' citation 11",
    sourceType: "handbook",
    citation:
      "Grexa, O., Horváthová, E., and Osvald, A., Cone Calorimeter Studies of Wood Species, pp. 77-84 in Intl. Symp. on Fire Science and Technology, Korean Institute of Fire Science & Engineering, Seoul (1997).",
  },
  {
    id: "thielman-1997",
    title: "Ignition Handbook 'Misc. refs.' citation 12",
    sourceType: "handbook",
    citation:
      "Thielman, G. W., Comparison of Parachute Fabric Response to Radiation Heat Transfer, AIAA paper 97-0810, Amer. Inst. of Aeronautics and Astronautics (1997).",
  },
  {
    id: "fangrat-1992",
    title: "Ignition Handbook 'Misc. refs.' citation 13",
    sourceType: "handbook",
    citation:
      "Fangrat, J., Discussion on Criteria Proposed for ISO Ignitability Test, Archivum Combustionis 12, 185-196 (1992).",
  },
  {
    id: "unpublished-misc14",
    title: "Ignition Handbook 'Misc. refs.' citation 14",
    sourceType: "handbook",
    citation:
      "Unpublished NIST data (M. Harkleroad).",
  },
  {
    id: "quintiere-1984",
    title: "Ignition Handbook 'Misc. refs.' citation 15",
    sourceType: "handbook",
    citation:
      "Quintiere, J. G., and Harkleroad, M. F., New Concepts for Measuring Flame Spread Properties (NBSIR 84-2943), NBS (1984).",
  },
  {
    id: "dillon-1998",
    title: "Ignition Handbook 'Misc. refs.' citation 16",
    sourceType: "handbook",
    citation:
      "Dillon, S. E., Analysis of the ISO 9705 Room/Corner Test: Simulations, Correlations and Heat Flux Measurements (M.S. Thesis), Univ. Maryland, College Park (1998).",
  },
  {
    id: "gandhi-1999",
    title: "Ignition Handbook 'Misc. refs.' citation 17",
    sourceType: "handbook",
    citation:
      "Gandhi, S., Walters, R. N., and Lyon, R. E., Fire Performance Study of Advanced Engineering Thermoplastics, pp. 119-126 in Fire & Materials ’99, 6th Intl. Conf., Interscience Communications Ltd., London (1999).",
  },
  {
    id: "dietenberger-1999",
    title: "Ignition Handbook 'Misc. refs.' citation 18",
    sourceType: "handbook",
    citation:
      "Dietenberger, M., and Grexa, O., Analytical Model of Flame Spread in Full-scale Room/Corner Tests (ISO 9706), pp. 211-222 in Fire & Materials ’99, 6th Intl. Conf., Interscience Communications Ltd., London (1999).",
  },
  {
    id: "janssens-1991",
    title: "Ignition Handbook 'Misc. refs.' citation 19",
    sourceType: "handbook",
    citation:
      "Janssens, M. L., Fundamental Thermophysical Characteristics of Wood and Their Role in Enclosure Fire Growth (Ph. D. dissertation), University of Gent, Belgium (1991). Published by National Forest Products Assn., Washington, DC (1991).",
  },
  {
    id: "henderson-1998",
    title: "Ignition Handbook 'Misc. refs.' citation 20",
    sourceType: "handbook",
    citation:
      "Henderson, A., Predicting Ignition Time under Transient Heat Flux Using Results from Constant Heat Flux Experiments (Report 98/4), School of Engineering, University of Canterbury, Christchurch, New Zealand (1998).",
  },
  {
    id: "dietenberger-1996",
    title: "Ignition Handbook 'Misc. refs.' citation 21",
    sourceType: "handbook",
    citation:
      "Dietenberger, M. A., Ignitability Analysis of Siding Materials Using Modified Protocol for LIFT Apparatus, Fire and Materials 20, 115-121 (1996).",
  },
  {
    id: "quintiere-1981",
    title: "Ignition Handbook 'Misc. refs.' citation 22",
    sourceType: "handbook",
    citation:
      "Quintiere, J. G., Simplified Theory for Generalizing Results from a Radiant Panel Rate of Flame Spread Apparatus, Fire and Materials 5,52-60 (1981).",
  },
  {
    id: "harkleroad-1983",
    title: "Ignition Handbook 'Misc. refs.' citation 23",
    sourceType: "handbook",
    citation:
      "Harkleroad, M. F., Quintiere, J. G., and Walton, W. D., Radiative Ignition and Opposed Flow Flame Spread Measurements on Materials (DOT/FAA/CT-83/28), Federal Aviation Administration, Atlantic City Airport NJ (1983).",
  },
  {
    id: "cleary-1991",
    title: "Ignition Handbook 'Misc. refs.' citation 24",
    sourceType: "handbook",
    citation:
      "Cleary, T. G., and Quintiere, J. G., Flammability Characterization of Foam Plastics (NISTIR 4664), Nat. Inst. Stand. and Technol., Gaithersburg MD (1991).",
  },
  {
    id: "ohlemiller-1991",
    title: "Ignition Handbook 'Misc. refs.' citation 25",
    sourceType: "handbook",
    citation:
      "Ohlemiller, T. J., and Villa, K. M., Material Flammability Test Assessment for Space Station Freedom (NISTIR 4591; NASA CR-187115), Nat. Inst. Stand. Technol., Gaithersburg, MD (1991).",
  },
  {
    id: "harkleroad-1988",
    title: "Ignition Handbook 'Misc. refs.' citation 26",
    sourceType: "handbook",
    citation:
      "Harkleroad, M. F., Ignition and Flame Spread Measurements of Aircraft Lining Materials (NBSIR 88-3773), [U.S.] Natl. Bur. Stand., Gaithersburg MD (1988).",
  },
  {
    id: "braun-1984",
    title: "Ignition Handbook 'Misc. refs.' citation 27",
    sourceType: "handbook",
    citation:
      "Braun, E., and Allen, P. J., Flame Spread on Combustible Solar Collector Glazing Materials (NBSIR 84-2887), [U.S.] Natl. Bur. Stand., Gaithersburg MD (1984).",
  },
  {
    id: "grand-1996",
    title: "Ignition Handbook 'Misc. refs.' citation 28",
    sourceType: "handbook",
    citation:
      "Grand, A. F., The Use of the Cone Calorimeter to Assess the Effectiveness of Fire Retardant Polymers under Simulated Real Fire Test Conditions, pp. 143-152 in Interflam ’96, Interscience Communications Ltd., London (1996).",
  },
  {
    id: "tran-1992",
    title: "Ignition Handbook 'Misc. refs.' citation 29",
    sourceType: "handbook",
    citation:
      "Tran, H. C., and White, R. H., Burning Rate of Solid Wood Measured in a Heat Release Rate Calorimeter, Fire and Materials 16, 197-206 (1992).",
  },
  {
    id: "dlugogorski-2000",
    title: "Ignition Handbook 'Misc. refs.' citation 30",
    sourceType: "handbook",
    citation:
      "Dlugogorski, B., Pope, D. M., Moghtaderi, B., Kennedy, E. M., and Lucas, J. A., A Study on Fire Properties of Australian Eucalyptus, pp. 57-72 in Wood & Fire Safety—4th Intl. Scientific Conf., The High Tatras, Slovak Republic (2000).",
  },
  {
    id: "kashiwagi-1993",
    title: "Ignition Handbook 'Misc. refs.' citation 31",
    sourceType: "handbook",
    citation:
      "Kashiwagi, T., and Cleary, T. G., Effects of Sample Mounting on Flammability Properties of Intumescent Polymers, Fire Safety J. 20, 203-225 (1993).",
  },
  {
    id: "mikkola-1990",
    title: "Ignition Handbook 'Misc. refs.' citation 32",
    sourceType: "handbook",
    citation:
      "Mikkola, E., Thermal Properties of Wood for Modeling, Second Intl. Cone Calorimeter Workshop, Univ. Kent, England (1990).",
  },
  {
    id: "gandhi-1999-r33",
    title: "Ignition Handbook 'Misc. refs.' citation 33",
    sourceType: "handbook",
    citation:
      "Gandhi, S., Study of Advanced Fire-Resistant Materials for Aircraft Applications, pp. 191-204 in ICFRE3 – Proc. 3rd Intl. Conf. on Fire Research and Engineering, Society of Fire Protection Engineers, Bethesda MD (1999).",
  },
  {
    id: "fsri-materials-database",
    title: "FSRI Materials and Products Database",
    author: "McKinnon, M., Weinschenk, C., McCoy, C., Dow, N., DiDomizio, M., and Madrzykowski, D.",
    organization: "Fire Safety Research Institute (FSRI), UL Research Institutes",
    year: 2023,
    url: "https://materials.fsri.org/",
    sourceType: "FSRI",
    citation:
      "McKinnon, M., Weinschenk, C., Dow, N., DiDomizio, M., and Madrzykowski, D., Materials and Products Database (Version 1.0.0), Fire Safety Research Institute, UL Research Institutes, Columbia, MD (2023). Data retrieved from the public repository github.com/ulfsri/fsri_materials_database. Funded in part by NIJ Award No. 2019-DU-BX-0018; opinions expressed are those of the authors and do not necessarily reflect DOJ positions.",
  },
];

export const FUTURE_SOURCE_TIERS: Reference[] = [
  {
    id: "nist-data-gov",
    title: "NIST public reference data",
    organization: "National Institute of Standards and Technology",
    url: "https://data.nist.gov/",
    sourceType: "NIST",
    citation:
      "National Institute of Standards and Technology, public reference data repository, https://data.nist.gov/ (dataset not yet imported into this application; see About page).",
  },
];

export function getReference(id: string): Reference | undefined {
  return REFERENCES.find((r) => r.id === id);
}