import type { Fuel } from "@/types/domain";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { MeasurementRow } from "./MeasurementRow";

const PROPERTY_LABELS: { key: keyof Fuel["properties"]; label: string }[] = [
  { key: "ignitionTemperature", label: "Ignition temperature" },
  { key: "pilotedIgnitionTemperature", label: "Piloted ignition temperature" },
  { key: "autoIgnitionTemperature", label: "Auto-ignition temperature" },
  { key: "criticalHeatFlux", label: "Critical heat flux" },
  { key: "minimumHeatFlux", label: "Minimum heat flux" },
  { key: "heatReleaseRate", label: "Heat release rate" },
  { key: "heatOfCombustion", label: "Heat of combustion" },
  { key: "density", label: "Density" },
  { key: "meltingTemperature", label: "Melting temperature" },
  { key: "decompositionTemperature", label: "Decomposition temperature" },
  { key: "flashPoint", label: "Flash point" },
  { key: "firePoint", label: "Fire point" },
  { key: "lowerFlammabilityLimit", label: "Lower flammability limit (LFL)" },
  { key: "upperFlammabilityLimit", label: "Upper flammability limit (UFL)" },
  { key: "thermalConductivity", label: "Thermal conductivity" },
  { key: "heatCapacity", label: "Heat capacity" },
  { key: "minimumIgnitionEnergy", label: "Minimum ignition energy" },
];

export function FuelPanel({ fuel }: { fuel: Fuel }) {
  const populated = PROPERTY_LABELS.filter(({ key }) => fuel.properties[key]);

  return (
    <Card>
      <CardHeader eyebrow="First fuel" title={fuel.name} description={fuel.category} />
      <CardBody>
        {populated.length === 0 && (
          <p className="text-sm text-steel">
            No structured properties are on file for this fuel yet.
          </p>
        )}
        {populated.map(({ key, label }) => (
          <MeasurementRow key={key} label={label} measurement={fuel.properties[key]!} />
        ))}

        {fuel.supplementaryMeasurements && fuel.supplementaryMeasurements.length > 0 && (
          <div className="mt-4 border-t border-steel-line pt-3">
            <p className="font-data text-xs uppercase tracking-wide text-steel">
              Additional reported values
            </p>
            {fuel.supplementaryMeasurements.map((sm, i) => (
              <MeasurementRow key={i} label={sm.label} measurement={sm.measurement} />
            ))}
          </div>
        )}

        {fuel.notes.length > 0 && (
          <div className="mt-4 space-y-1 border-t border-steel-line pt-3 text-xs text-steel">
            {fuel.notes.map((note, i) => (
              <p key={i}>{note}</p>
            ))}
          </div>
        )}
      </CardBody>
    </Card>
  );
}
