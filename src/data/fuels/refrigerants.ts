import type { Fuel } from "@/types/domain";

/**
 * Refrigerants
 * Mechanically extracted from the Ignition Handbook companion spreadsheets
 * (see src/data/references.ts for exact file/sheet/study citations on every
 * measurement). Generated, not hand-typed -- see DATA_IMPORT.md for the
 * extraction/merge methodology. No values were computed, averaged, or
 * guessed; ranges are preserved as reported.
 */
export const REFRIGERANTS: Fuel[] = [
  {
    id: "refrigerant-octafluorocyclobutane",
    name: "octafluorocyclobutane",
    aliases: ["C-318"],
    category: "Refrigerant",
    subcategory: "Refrigerant",
    properties: {
    },
    references: ["hb-xls-1-refrigerants"],
    notes: ["Reported as non-flammable (LFL/UFL: none) in this source."],
  },
  {
    id: "refrigerant-trichlorofluoromethane",
    name: "trichlorofluoromethane",
    aliases: ["R-11"],
    category: "Refrigerant",
    subcategory: "Refrigerant",
    properties: {
    },
    references: ["hb-xls-1-refrigerants"],
    notes: ["Reported as non-flammable (LFL/UFL: none) in this source."],
  },
  {
    id: "refrigerant-chlorodifluoromethane",
    name: "chlorodifluoromethane",
    aliases: ["R-22"],
    category: "Refrigerant",
    subcategory: "Refrigerant",
    properties: {
    },
    references: ["hb-xls-1-refrigerants"],
    notes: ["Reported as non-flammable (LFL/UFL: none) in this source."],
  },
  {
    id: "refrigerant-methylene-chloride",
    name: "methylene chloride",
    aliases: ["R-30"],
    category: "Refrigerant",
    subcategory: "Refrigerant",
    properties: {
      lowerFlammabilityLimit: { value: 14.6, unit: "vol%", sourceId: "hb-xls-1-refrigerants" },
      upperFlammabilityLimit: { value: 21.8, unit: "vol%", sourceId: "hb-xls-1-refrigerants" },
    },
    references: ["hb-xls-1-refrigerants"],
    notes: [],
  },
  {
    id: "refrigerant-difluoromethane",
    name: "difluoromethane",
    aliases: ["R-32"],
    category: "Refrigerant",
    subcategory: "Refrigerant",
    properties: {
      lowerFlammabilityLimit: { value: 12.7, unit: "vol%", sourceId: "hb-xls-1-refrigerants" },
      upperFlammabilityLimit: { value: 33.5, unit: "vol%", sourceId: "hb-xls-1-refrigerants" },
    },
    references: ["hb-xls-1-refrigerants"],
    notes: [],
  },
  {
    id: "refrigerant-1-1-2-trichloro-1-2-2-trifluoroethane",
    name: "1,1,2-trichloro-1,2,2-trifluoroethane",
    aliases: ["R-113"],
    category: "Refrigerant",
    subcategory: "Refrigerant",
    properties: {
    },
    references: ["hb-xls-1-refrigerants"],
    notes: ["Reported as non-flammable (LFL/UFL: none) in this source."],
  },
  {
    id: "refrigerant-2-2-dichloro-1-1-1-trifluoroethane",
    name: "2,2-dichloro-1,1,1-trifluoroethane",
    aliases: ["R-123"],
    category: "Refrigerant",
    subcategory: "Refrigerant",
    properties: {
    },
    references: ["hb-xls-1-refrigerants"],
    notes: ["Reported as non-flammable (LFL/UFL: none) in this source."],
  },
  {
    id: "refrigerant-1-2-dichloro-1-1-2-trifluoroethane",
    name: "1,2-dichloro-1,1,2-trifluoroethane",
    aliases: ["R-123a"],
    category: "Refrigerant",
    subcategory: "Refrigerant",
    properties: {
    },
    references: ["hb-xls-1-refrigerants"],
    notes: ["Reported as non-flammable (LFL/UFL: none) in this source."],
  },
  {
    id: "refrigerant-chlorotetrafluoroethane",
    name: "chlorotetrafluoroethane",
    aliases: ["R-124"],
    category: "Refrigerant",
    subcategory: "Refrigerant",
    properties: {
    },
    references: ["hb-xls-1-refrigerants"],
    notes: ["Reported as non-flammable (LFL/UFL: none) in this source."],
  },
  {
    id: "refrigerant-pentafluoroethane",
    name: "pentafluoroethane",
    aliases: ["R-125"],
    category: "Refrigerant",
    subcategory: "Refrigerant",
    properties: {
    },
    references: ["hb-xls-1-refrigerants"],
    notes: ["Reported as non-flammable (LFL/UFL: none) in this source."],
  },
  {
    id: "refrigerant-1-1-2-2-tetrafluoroethane",
    name: "1,1,2,2-tetrafluoroethane",
    aliases: ["R-134"],
    category: "Refrigerant",
    subcategory: "Refrigerant",
    properties: {
    },
    references: ["hb-xls-1-refrigerants"],
    notes: ["Reported as non-flammable (LFL/UFL: none) in this source."],
  },
  {
    id: "refrigerant-1-1-1-2-tetrafluoroethane",
    name: "1,1,1,2-tetrafluoroethane",
    aliases: ["R-134a"],
    category: "Refrigerant",
    subcategory: "Refrigerant",
    properties: {
    },
    references: ["hb-xls-1-refrigerants"],
    notes: ["Reported as non-flammable (LFL/UFL: none) in this source."],
  },
  {
    id: "refrigerant-1-1-1-trichloroethane",
    name: "1,1,1-trichloroethane",
    aliases: ["R-140a"],
    category: "Refrigerant",
    subcategory: "Refrigerant",
    properties: {
      lowerFlammabilityLimit: { value: 7.4, unit: "vol%", sourceId: "hb-xls-1-refrigerants" },
      upperFlammabilityLimit: { value: 16.5, unit: "vol%", sourceId: "hb-xls-1-refrigerants" },
    },
    references: ["hb-xls-1-refrigerants"],
    notes: [],
  },
  {
    id: "refrigerant-1-1-dichloro-1-fluoroethane",
    name: "1,1-dichloro-1-fluoroethane",
    aliases: ["R-141b"],
    category: "Refrigerant",
    subcategory: "Refrigerant",
    properties: {
      lowerFlammabilityLimit: { value: 7.9, unit: "vol%", sourceId: "hb-xls-1-refrigerants" },
      upperFlammabilityLimit: { value: 17, unit: "vol%", sourceId: "hb-xls-1-refrigerants" },
    },
    references: ["hb-xls-1-refrigerants"],
    notes: [],
  },
  {
    id: "refrigerant-1-chloro-1-1-difluoroethane",
    name: "1-chloro-1,1-difluoroethane",
    aliases: ["R-142b"],
    category: "Refrigerant",
    subcategory: "Refrigerant",
    properties: {
      lowerFlammabilityLimit: { value: 7.2, unit: "vol%", sourceId: "hb-xls-1-refrigerants" },
      upperFlammabilityLimit: { value: 18.2, unit: "vol%", sourceId: "hb-xls-1-refrigerants" },
    },
    references: ["hb-xls-1-refrigerants"],
    notes: [],
  },
  {
    id: "refrigerant-1-1-2-trifluoroethane",
    name: "1,1,2-trifluoroethane",
    aliases: ["R-143"],
    category: "Refrigerant",
    subcategory: "Refrigerant",
    properties: {
      lowerFlammabilityLimit: { value: 5.8, unit: "vol%", sourceId: "hb-xls-1-refrigerants" },
      upperFlammabilityLimit: { value: 24.4, unit: "vol%", sourceId: "hb-xls-1-refrigerants" },
    },
    references: ["hb-xls-1-refrigerants"],
    notes: [],
  },
  {
    id: "refrigerant-1-1-1-trifluoroethane",
    name: "1,1,1-trifluoroethane",
    aliases: ["R-143a"],
    category: "Refrigerant",
    subcategory: "Refrigerant",
    properties: {
      lowerFlammabilityLimit: { value: 7, unit: "vol%", sourceId: "hb-xls-1-refrigerants" },
      upperFlammabilityLimit: { value: 19, unit: "vol%", sourceId: "hb-xls-1-refrigerants" },
    },
    references: ["hb-xls-1-refrigerants"],
    notes: [],
  },
  {
    id: "refrigerant-1-2-difluoroethane",
    name: "1,2-difluoroethane",
    aliases: ["R-152"],
    category: "Refrigerant",
    subcategory: "Refrigerant",
    properties: {
      lowerFlammabilityLimit: { value: 3.6, unit: "vol%", sourceId: "hb-xls-1-refrigerants" },
      upperFlammabilityLimit: { value: 21.8, unit: "vol%", sourceId: "hb-xls-1-refrigerants" },
    },
    references: ["hb-xls-1-refrigerants"],
    notes: [],
  },
  {
    id: "refrigerant-1-1-difluoroethane",
    name: "1,1-difluoroethane",
    aliases: ["R-152a"],
    category: "Refrigerant",
    subcategory: "Refrigerant",
    properties: {
      lowerFlammabilityLimit: { value: 4, unit: "vol%", sourceId: "hb-xls-1-refrigerants" },
      upperFlammabilityLimit: { value: 20.8, unit: "vol%", sourceId: "hb-xls-1-refrigerants" },
    },
    references: ["hb-xls-1-refrigerants"],
    notes: [],
  },
  {
    id: "refrigerant-fluoroethane",
    name: "fluoroethane",
    aliases: ["R-161"],
    category: "Refrigerant",
    subcategory: "Refrigerant",
    properties: {
      lowerFlammabilityLimit: { value: 3, unit: "vol%", sourceId: "hb-xls-1-refrigerants" },
      upperFlammabilityLimit: { value: 18, unit: "vol%", sourceId: "hb-xls-1-refrigerants" },
    },
    references: ["hb-xls-1-refrigerants"],
    notes: [],
  },
  {
    id: "refrigerant-octafluoropropane",
    name: "octafluoropropane",
    aliases: ["R-218"],
    category: "Refrigerant",
    subcategory: "Refrigerant",
    properties: {
    },
    references: ["hb-xls-1-refrigerants"],
    notes: ["Reported as non-flammable (LFL/UFL: none) in this source."],
  },
  {
    id: "refrigerant-ammonia",
    name: "ammonia",
    aliases: ["R-717"],
    category: "Refrigerant",
    subcategory: "Refrigerant",
    properties: {
      lowerFlammabilityLimit: { value: 14.8, unit: "vol%", sourceId: "hb-xls-1-refrigerants" },
      upperFlammabilityLimit: { value: 33.4, unit: "vol%", sourceId: "hb-xls-1-refrigerants" },
    },
    references: ["hb-xls-1-refrigerants"],
    notes: [],
  },
];
