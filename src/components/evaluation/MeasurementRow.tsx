import type { Measurement } from "@/types/domain";
import { getReference } from "@/data/references";
import { Info } from "lucide-react";

const REPRESENTATIVENESS_LABEL: Record<string, string> = {
  typical_reference_value: "Typical/reference value",
  experimental_example: "Experimental example (not necessarily typical)",
  theoretical_value: "Theoretical value — not directly measured",
  extreme_or_maximum_reported: "Extreme/maximum reported value",
  case_specific_observation: "Case-specific observation",
};

/**
 * Renders exactly one scientific value, always with its unit and, where
 * known, its test method/condition and source — never a bare number. This
 * is the single place a Measurement is rendered anywhere in the app, so the
 * "value should never be shown alone" rule only has to be enforced once.
 */
export function MeasurementRow({
  label,
  measurement,
}: {
  label: string;
  measurement: Measurement;
}) {
  const reference = getReference(measurement.sourceId);
  return (
    <div className="border-b border-steel-line py-3 last:border-0">
      <div className="flex items-baseline justify-between gap-3">
        <span className="text-sm text-steel">{label}</span>
        <span className="font-data text-sm font-medium text-ink">
          {measurement.value} {measurement.unit}
        </span>
      </div>
      <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-steel">
        {measurement.quantityType && (
          <span>
            Quantity: <span className="text-graphite">{measurement.quantityType}</span>
          </span>
        )}
        {measurement.testMethod && (
          <span>
            Test/method: <span className="text-graphite">{measurement.testMethod}</span>
          </span>
        )}
        {measurement.apparatusOrScenario && (
          <span>
            Apparatus/scenario: <span className="text-graphite">{measurement.apparatusOrScenario}</span>
          </span>
        )}
        {measurement.materialOrFuel && (
          <span>
            Material/target: <span className="text-graphite">{measurement.materialOrFuel}</span>
          </span>
        )}
        {measurement.distance && (
          <span>
            Distance: <span className="text-graphite">{measurement.distance}</span>
          </span>
        )}
        {measurement.duration && (
          <span>
            Duration: <span className="text-graphite">{measurement.duration}</span>
          </span>
        )}
        {measurement.condition && (
          <span>
            Condition: <span className="text-graphite">{measurement.condition}</span>
          </span>
        )}
      </div>
      {measurement.representativeness && (
        <p className="mt-1 text-xs font-medium text-ember">
          {REPRESENTATIVENESS_LABEL[measurement.representativeness] ?? measurement.representativeness}
        </p>
      )}
      {measurement.excludeFromComparison && (
        <p className="mt-1 text-xs italic text-steel">
          Excluded from the automated Scientific Comparison — shown here for reference only.
        </p>
      )}
      {measurement.uncertainty && (
        <p className="mt-1 flex items-start gap-1.5 text-xs text-steel">
          <Info size={12} className="mt-0.5 shrink-0" aria-hidden />
          {measurement.uncertainty}
        </p>
      )}
      {reference && (
        <p className="mt-1 text-xs text-steel">
          Source:{" "}
          {reference.url ? (
            <a
              href={reference.url}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-steel-line underline-offset-2 hover:text-ember"
            >
              {reference.citation ?? reference.title}
            </a>
          ) : (
            <span>{reference.citation ?? reference.title}</span>
          )}
        </p>
      )}
      <p className="mt-1 text-xs italic text-steel">
        Value depends on test configuration; see method/condition above.
      </p>
    </div>
  );
}
