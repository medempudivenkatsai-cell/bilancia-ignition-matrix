"use client";

import type { TriState } from "@/types/matrix";

const OPTIONS: { value: TriState; label: string }[] = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
  { value: "unknown", label: "Unknown" },
];

const ACTIVE_STYLES: Record<TriState, string> = {
  yes: "bg-class-blue text-paper border-class-blue",
  no: "bg-graphite text-paper border-graphite",
  unknown: "bg-class-gray text-paper border-class-gray",
};

export function TriStateInput({
  name,
  value,
  onChange,
}: {
  name: string;
  value: TriState;
  onChange: (value: TriState) => void;
}) {
  return (
    <div
      role="radiogroup"
      aria-label={name}
      className="inline-flex overflow-hidden rounded-sm border border-steel-line"
    >
      {OPTIONS.map((option, i) => {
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
