import type { ComparisonDataStatus, CompetencyDetermination } from "@/types/domain";
import { CheckCircle2, CircleHelp, FlaskConical, XCircle } from "lucide-react";

/**
 * DATA-STATUS badge (Mode 1 / Matrix Builder): reports how much reference
 * data could be compared for a pairing. This is intentionally neutral \u2014
 * it never implies whether the source is competent to ignite the fuel.
 */
const DATA_STATUS_LABELS: Record<ComparisonDataStatus, string> = {
  full_comparison_available: "Comparison data available",
  partial_comparison_available: "Partial comparison data available",
  insufficient_data: "Insufficient data",
};

const DATA_STATUS_STYLES: Record<ComparisonDataStatus, { text: string; bg: string; border: string }> = {
  full_comparison_available: { text: "text-ink", bg: "bg-paper-dim", border: "border-steel-line" },
  partial_comparison_available: { text: "text-class-yellow", bg: "bg-class-yellow-bg", border: "border-class-yellow/30" },
  insufficient_data: { text: "text-class-gray", bg: "bg-class-gray-bg", border: "border-class-gray/30" },
};

const DATA_STATUS_ICONS: Record<ComparisonDataStatus, typeof FlaskConical> = {
  full_comparison_available: FlaskConical,
  partial_comparison_available: FlaskConical,
  insufficient_data: CircleHelp,
};

export function DataStatusBadge({
  status,
  size = "md",
}: {
  status: ComparisonDataStatus;
  size?: "sm" | "md" | "lg";
}) {
  const style = DATA_STATUS_STYLES[status];
  const Icon = DATA_STATUS_ICONS[status];
  const sizeClasses =
    size === "lg"
      ? "px-4 py-2 text-sm gap-2"
      : size === "sm"
        ? "px-2 py-0.5 text-xs gap-1"
        : "px-3 py-1.5 text-xs gap-1.5";

  return (
    <span
      className={`inline-flex items-center rounded-full border font-medium uppercase tracking-wide ${style.text} ${style.bg} ${style.border} ${sizeClasses}`}
    >
      <Icon size={size === "lg" ? 16 : 13} strokeWidth={2.25} aria-hidden />
      {DATA_STATUS_LABELS[status]}
    </span>
  );
}

/** Dense icon-only swatch for matrix cells, reporting data availability only \u2014 never competency. Always paired with an aria-label. */
export function DataStatusSwatch({ status }: { status: ComparisonDataStatus }) {
  const style = DATA_STATUS_STYLES[status];
  const Icon = DATA_STATUS_ICONS[status];
  return (
    <span
      className={`flex h-full w-full items-center justify-center rounded-[3px] border ${style.bg} ${style.border} ${style.text}`}
    >
      <Icon size={15} strokeWidth={2.25} />
    </span>
  );
}

/**
 * COMPETENCY badge: the investigator's (or a validated reviewer's) own
 * recorded judgment. This is the ONLY badge in the app that represents a
 * competency call, and it is only ever shown once a human has explicitly
 * set it \u2014 never computed automatically.
 */
const COMPETENCY_LABELS: Record<CompetencyDetermination, string> = {
  competent: "Competent",
  not_competent: "Not competent",
  undetermined: "Undetermined",
};

const COMPETENCY_STYLES: Record<CompetencyDetermination, { text: string; bg: string; border: string }> = {
  competent: { text: "text-class-red", bg: "bg-class-red-bg", border: "border-class-red/30" },
  not_competent: { text: "text-class-blue", bg: "bg-class-blue-bg", border: "border-class-blue/30" },
  undetermined: { text: "text-class-gray", bg: "bg-class-gray-bg", border: "border-class-gray/30" },
};

const COMPETENCY_ICONS: Record<CompetencyDetermination, typeof CheckCircle2> = {
  competent: CheckCircle2,
  not_competent: XCircle,
  undetermined: CircleHelp,
};

export function CompetencyBadge({
  determination,
  size = "md",
}: {
  determination: CompetencyDetermination;
  size?: "sm" | "md" | "lg";
}) {
  const style = COMPETENCY_STYLES[determination];
  const Icon = COMPETENCY_ICONS[determination];
  const sizeClasses =
    size === "lg" ? "px-4 py-2 text-sm gap-2" : "px-3 py-1.5 text-xs gap-1.5";
  return (
    <span
      className={`inline-flex items-center rounded-full border font-medium uppercase tracking-wide ${style.text} ${style.bg} ${style.border} ${sizeClasses}`}
    >
      <Icon size={size === "lg" ? 16 : 13} strokeWidth={2.25} aria-hidden />
      {COMPETENCY_LABELS[determination]}
    </span>
  );
}
