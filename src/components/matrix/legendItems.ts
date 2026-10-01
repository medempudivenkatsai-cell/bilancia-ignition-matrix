import type { ComparisonDataStatus } from "@/types/domain";

/**
 * These describe DATA AVAILABILITY only — never a competency verdict. The
 * Matrix Builder shows which pairings have enough reference data to compare
 * at all; it never tells the investigator whether a source is competent.
 */
export const DATA_STATUS_LEGEND_ITEMS: { status: ComparisonDataStatus; label: string }[] = [
  { status: "full_comparison_available", label: "Comparison data available" },
  { status: "partial_comparison_available", label: "Partial comparison data available" },
  { status: "insufficient_data", label: "Insufficient data" },
];
