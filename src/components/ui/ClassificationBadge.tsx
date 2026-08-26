import type { MatrixClassification } from "@/types/matrix";
import { CLASSIFICATION_LEGEND } from "@/data/legend";
import { AlertTriangle, Ban, CircleHelp, Flame } from "lucide-react";

const STYLES: Record<
  MatrixClassification,
  { text: string; bg: string; border: string }
> = {
  competent_close: {
    text: "text-class-red",
    bg: "bg-class-red-bg",
    border: "border-class-red/30",
  },
  not_competent: {
    text: "text-class-blue",
    bg: "bg-class-blue-bg",
    border: "border-class-blue/30",
  },
  ruled_out: {
    text: "text-class-yellow",
    bg: "bg-class-yellow-bg",
    border: "border-class-yellow/30",
  },
  needs_data: {
    text: "text-class-gray",
    bg: "bg-class-gray-bg",
    border: "border-class-gray/30",
  },
};

const ICONS: Record<MatrixClassification, typeof Flame> = {
  competent_close: Flame,
  not_competent: Ban,
  ruled_out: AlertTriangle,
  needs_data: CircleHelp,
};

export function ClassificationBadge({
  classification,
  size = "md",
}: {
  classification: MatrixClassification;
  size?: "sm" | "md" | "lg";
}) {
  const style = STYLES[classification];
  const Icon = ICONS[classification];
  const label = CLASSIFICATION_LEGEND[classification].label;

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
      {label}
    </span>
  );
}

/**
 * A small solid swatch used inside matrix table cells (denser than the full
 * badge). Includes an icon in addition to color so classification is never
 * conveyed by color alone \u2014 important for colorblind accessibility in a
 * dense table where the full text badge would not fit.
 */
export function ClassificationSwatch({
  classification,
}: {
  classification: MatrixClassification;
}) {
  const style = STYLES[classification];
  const Icon = ICONS[classification];
  return (
    <span
      className={`case-tag flex h-full w-full items-center justify-center rounded-[3px] border ${style.bg} ${style.border} ${style.text}`}
      aria-hidden
    >
      <Icon size={15} strokeWidth={2.25} />
    </span>
  );
}
