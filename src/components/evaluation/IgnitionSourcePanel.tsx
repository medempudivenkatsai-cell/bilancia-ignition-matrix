import type { IgnitionSource } from "@/types/domain";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { MeasurementRow } from "./MeasurementRow";

const PROPERTY_LABELS: { key: keyof IgnitionSource["properties"]; label: string }[] = [
  { key: "temperature", label: "Temperature" },
  { key: "surfaceTemperature", label: "Surface/contact temperature" },
  { key: "heatFlux", label: "Heat flux" },
  { key: "energy", label: "Energy" },
  { key: "power", label: "Power" },
  { key: "duration", label: "Duration" },
  { key: "current", label: "Current" },
  { key: "voltage", label: "Voltage" },
  { key: "resistance", label: "Resistance" },
  { key: "capacitance", label: "Capacitance" },
];

export function IgnitionSourcePanel({ source }: { source: IgnitionSource }) {
  const populated = PROPERTY_LABELS.filter(({ key }) => source.properties[key]);

  return (
    <Card>
      <CardHeader
        eyebrow="Potential ignition source"
        title={source.name}
        description={source.category}
      />
      <CardBody>
        {source.mechanism && (
          <p className="mb-4 text-sm leading-relaxed text-graphite">{source.mechanism}</p>
        )}

        {populated.length === 0 && (
          <p className="text-sm text-steel">
            No structured numeric properties are on file for this source yet.
          </p>
        )}
        {populated.map(({ key, label }) => (
          <MeasurementRow key={key} label={label} measurement={source.properties[key]!} />
        ))}

        {source.conditions.length > 0 && (
          <div className="mt-4 border-t border-steel-line pt-3">
            <p className="font-data text-xs uppercase tracking-wide text-steel">
              Known conditions / limitations
            </p>
            <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-graphite">
              {source.conditions.map((c, i) => (
                <li key={i}>{c}</li>
              ))}
            </ul>
          </div>
        )}

        {source.notes.length > 0 && (
          <div className="mt-4 space-y-1 border-t border-steel-line pt-3 text-xs text-steel">
            {source.notes.map((note, i) => (
              <p key={i}>{note}</p>
            ))}
          </div>
        )}
      </CardBody>
    </Card>
  );
}
