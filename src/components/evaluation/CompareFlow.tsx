"use client";

import { useMemo, useState } from "react";
import { Card, CardBody } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { SearchableSelect } from "./SearchableSelect";
import { FuelPanel } from "./FuelPanel";
import { IgnitionSourcePanel } from "./IgnitionSourcePanel";
import { ComparisonPanel } from "./ComparisonPanel";
import { ScenarioContextSection } from "./ScenarioContextSection";
import { CompetencyDeterminationControl } from "./CompetencyDeterminationControl";
import { InvestigatorAssessment } from "./InvestigatorAssessment";
import { getFuel, getFuelCatalog, getIgnitionSource, getIgnitionSourceCatalog } from "@/data";
import { comparePair } from "@/lib/comparison";

export function CompareFlow({
  initialFuelId,
  initialSourceId,
}: {
  initialFuelId?: string;
  initialSourceId?: string;
}) {
  const [fuelId, setFuelId] = useState<string | null>(initialFuelId ?? null);
  const [sourceId, setSourceId] = useState<string | null>(initialSourceId ?? null);
  const [compared, setCompared] = useState(Boolean(initialFuelId && initialSourceId));
  const [showInvestigator, setShowInvestigator] = useState(false);

  const fuelCatalog = useMemo(() => getFuelCatalog(), []);
  const sourceCatalog = useMemo(() => getIgnitionSourceCatalog(), []);

  const fuel = fuelId ? getFuel(fuelId) : undefined;
  const source = sourceId ? getIgnitionSource(sourceId) : undefined;

  const result = compared && fuel && source ? comparePair(fuel, source) : null;

  return (
    <div className="space-y-8">
      <Card>
        <CardBody>
          <div className="grid gap-6 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
            <SearchableSelect
              label="First fuel"
              placeholder="Select a fuel..."
              items={fuelCatalog}
              value={fuelId}
              selectedLabelOverride={fuel?.name}
              hierarchical
              onChange={(id) => {
                setFuelId(id);
                setCompared(false);
                setShowInvestigator(false);
              }}
            />
            <SearchableSelect
              label="Potential ignition source"
              placeholder="Select an ignition source..."
              items={sourceCatalog}
              value={sourceId}
              onChange={(id) => {
                setSourceId(id);
                setCompared(false);
                setShowInvestigator(false);
              }}
            />
            <Button
              disabled={!fuelId || !sourceId}
              onClick={() => setCompared(true)}
              className="h-fit"
            >
              Compare
            </Button>
          </div>
        </CardBody>
      </Card>

      {compared && fuel && source && (
        <>
          <div className="grid gap-6 lg:grid-cols-2">
            <FuelPanel fuel={fuel} />
            <IgnitionSourcePanel source={source} />
          </div>

          {result && <ComparisonPanel result={result} />}

          <ScenarioContextSection key={`scenario:${fuel.id}:${source.id}`} />

          <CompetencyDeterminationControl
            key={`${fuel.id}:${source.id}`}
            fuelName={fuel.name}
            sourceName={source.name}
          />

          {!showInvestigator && (
            <div className="flex justify-center">
              <Button variant="secondary" onClick={() => setShowInvestigator(true)}>
                Continue Investigator Assessment
              </Button>
            </div>
          )}

          {showInvestigator && <InvestigatorAssessment />}
        </>
      )}
    </div>
  );
}
