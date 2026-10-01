"use client";

import type { TriStateNA } from "@/types/domain";

const ALL_OPTIONS: { value: TriStateNA; label: string }[] = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
  { value: "unknown", label: "Unknown" },
  { value: "not_applicable", label: "N/A" },
];

const ACTIVE_STYLES: Record<TriStateNA, string> = {
  yes: "bg-class-blue text-paper border-class-blue",
  no: "bg-graphite text-paper border-graphite",
  unknown: "bg-class-gray text-paper border-class-gray",
  not_applicable: "bg-steel text-paper border-steel",
};

export function TriStateInput({
  name,
  value,
  onChange,
  allowNotApplicable = false,
}: {
  name: string;
  value: TriStateNA;
  onChange: (value: TriStateNA) => void;
  allowNotApplicable?: boolean;
}) {
  const options = allowNotApplicable ? ALL_OPTIONS : ALL_OPTIONS.slice(0, 3);
  return (
    <div
      role="radiogroup"
      aria-label={name}
      className="inline-flex overflow-hidden rounded-sm border border-steel-line"
    >
      {options.map((option, i) => {
        const active = option.value === value;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(option.value)}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              i > 0 ? "border-l border-steel-line" : ""
            } ${
              active
                ? ACTIVE_STYLES[option.value]
                : "bg-paper text-graphite hover:bg-paper-dim"
            }`}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}
