import type { Metadata } from "next";
import { Card, CardBody } from "@/components/ui/Card";
import { DisclaimerBanner } from "@/components/layout/DisclaimerBanner";
import { VERSION_LABEL, DATA_LIMITATIONS } from "@/data";
import { computeCoverageStats } from "@/data/coverage";

export const metadata: Metadata = {
  title: "Sources & Coverage | Ignition Source-Fuel Evaluation Tool",
};

export default function SourcesPage() {
  const stats = computeCoverageStats();
  const fsriIntegrated = stats.byOrigin.FSRI > 0;
  const nistIntegrated = stats.byOrigin.NIST > 0;

  const rows: {
    label: string;
    materialRecords: number;
    fuelMeasurements: number;
    sourceRecords: number;
    sourceMeasurements: number;
    status: "integrated" | "planned";
  }[] = [
    {
      label: "Dr. Gorbett\u2019s Handbook spreadsheets",
      materialRecords: stats.fuelRecordsByOrigin.spreadsheet,
      fuelMeasurements: stats.fuelMeasurementsByOrigin.spreadsheet,
      sourceRecords: stats.sourceRecordsByOrigin.spreadsheet,
      sourceMeasurements: stats.sourceMeasurementsByOrigin.spreadsheet,
      status: "integrated",
    },
    {
      label: "Ignition Handbook narrative (manually extracted/paraphrased)",
      materialRecords: stats.fuelRecordsByOrigin.handbook,
      fuelMeasurements: stats.fuelMeasurementsByOrigin.handbook,
      sourceRecords: stats.sourceRecordsByOrigin.handbook,
      sourceMeasurements: stats.sourceMeasurementsByOrigin.handbook,
      status: "integrated",
    },
    {
      label: "FSRI Materials and Products Database",
      materialRecords: stats.fuelRecordsByOrigin.FSRI,
      fuelMeasurements: stats.fuelMeasurementsByOrigin.FSRI,
      sourceRecords: stats.sourceRecordsByOrigin.FSRI,
      sourceMeasurements: stats.sourceMeasurementsByOrigin.FSRI,
      status: fsriIntegrated ? "integrated" : "planned",
    },
    {
      label: "NIST reference data",
      materialRecords: stats.fuelRecordsByOrigin.NIST,
      fuelMeasurements: stats.fuelMeasurementsByOrigin.NIST,
      sourceRecords: stats.sourceRecordsByOrigin.NIST,
      sourceMeasurements: stats.sourceMeasurementsByOrigin.NIST,
      status: nistIntegrated ? "integrated" : "planned",
    },
  ];

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <div className="flex flex-wrap items-center gap-3">
        <p className="font-data text-xs uppercase tracking-[0.18em] text-ember">Sources & Coverage</p>
        <span className="rounded-full border border-ember/40 bg-ember/10 px-2 py-0.5 font-data text-[10px] uppercase tracking-wide text-ember">
          {VERSION_LABEL}
        </span>
      </div>
      <h1 className="mt-2 text-3xl text-ink">Where this data comes from</h1>
      <p className="mt-3 max-w-2xl text-steel">
        Every reference value in this tool is traceable to a specific source. This page reports exactly how much
        data comes from each origin, using live counts computed from the current dataset — nothing on this page
        is hardcoded.
      </p>

      <div className="mt-6 space-y-2 rounded-sm border border-ember/30 bg-ember/[0.06] px-4 py-3 text-sm text-graphite">
        <p>
          <span className="font-medium">
            Reference values originate from different experimental methods and conditions and are not inherently
            interchangeable.
          </span>{" "}
          The investigator must evaluate their relevance to the specific fire scenario.
        </p>
        <p>
          Numerical comparisons on the Compare page are informational and do not independently establish
          ignition-source competency.
        </p>
      </div>

      {/* Top-line counts */}
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <Card>
          <CardBody>
            <p className="font-data text-2xl text-ink">{stats.totalMaterials.toLocaleString()}</p>
            <p className="mt-1 text-sm text-steel">Total selectable materials</p>
          </CardBody>
        </Card>
        <Card>
          <CardBody>
            <p className="font-data text-2xl text-ink">{stats.totalIgnitionSources}</p>
            <p className="mt-1 text-sm text-steel">Total ignition sources</p>
          </CardBody>
        </Card>
      </div>

      {/* Coverage by origin */}
      <h2 className="mt-10 text-xl text-ink">Coverage by origin</h2>
      <div className="mt-4 overflow-x-auto rounded-md border border-steel-line">
        <table className="min-w-full border-collapse text-sm">
          <thead>
            <tr className="bg-paper-dim">
              <th className="border-b border-steel-line px-4 py-2 text-left font-medium text-ink">Origin</th>
              <th className="border-b border-steel-line px-4 py-2 text-right font-medium text-ink">Material records</th>
              <th className="border-b border-steel-line px-4 py-2 text-right font-medium text-ink">Fuel measurements</th>
              <th className="border-b border-steel-line px-4 py-2 text-right font-medium text-ink">Source records</th>
              <th className="border-b border-steel-line px-4 py-2 text-right font-medium text-ink">Source measurements</th>
              <th className="border-b border-steel-line px-4 py-2 text-left font-medium text-ink">Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label}>
                <td className="border-b border-steel-line px-4 py-2 text-graphite">{r.label}</td>
                <td className="border-b border-steel-line px-4 py-2 text-right font-data text-ink">{r.materialRecords.toLocaleString()}</td>
                <td className="border-b border-steel-line px-4 py-2 text-right font-data text-ink">{r.fuelMeasurements.toLocaleString()}</td>
                <td className="border-b border-steel-line px-4 py-2 text-right font-data text-ink">{r.sourceRecords}</td>
                <td className="border-b border-steel-line px-4 py-2 text-right font-data text-ink">{r.sourceMeasurements}</td>
                <td className={`border-b border-steel-line px-4 py-2 text-xs ${r.status === "integrated" ? "text-class-red" : "text-steel"}`}>
                  {r.status === "integrated" ? "Integrated" : "Planned / not yet imported"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 text-xs text-steel">
        Source counts reflect records/measurements with contributions from each source and may overlap on the
        same material; they should not be summed to calculate unique materials. &quot;Records&quot; count distinct
        fuels or ignition sources with at least one measurement from that origin — a single fuel can have
        measurements from more than one origin, so columns are not mutually exclusive and will not sum to the
        total material count above.
      </p>

      {/* Tested non-explosible + totals */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Card>
          <CardBody>
            <p className="font-data text-xl text-ink">{stats.totalHiddenNonExplosibleMaterials}</p>
            <p className="mt-1 text-sm text-steel">
              Tested-non-explosible reference records (hidden from the default First Fuel selector, searchable as
              reference data)
            </p>
          </CardBody>
        </Card>
        <Card>
          <CardBody>
            <p className="font-data text-xl text-ink">{stats.totalMeasurements.toLocaleString()}</p>
            <p className="mt-1 text-sm text-steel">
              Total measurements ({stats.totalFuelMeasurements.toLocaleString()} on fuels,{" "}
              {stats.totalSourceMeasurements} on ignition sources)
            </p>
          </CardBody>
        </Card>
      </div>

      {/* Per-ignition-source counts */}
      <h2 className="mt-10 text-xl text-ink">Ignition sources: measurement counts</h2>
      <div className="mt-4 overflow-x-auto rounded-md border border-steel-line">
        <table className="min-w-full border-collapse text-sm">
          <thead>
            <tr className="bg-paper-dim">
              <th className="border-b border-steel-line px-4 py-2 text-left font-medium text-ink">Source</th>
              <th className="border-b border-steel-line px-4 py-2 text-left font-medium text-ink">Category</th>
              <th className="border-b border-steel-line px-4 py-2 text-right font-medium text-ink">Measurements</th>
            </tr>
          </thead>
          <tbody>
            {stats.perIgnitionSourceCounts.map((s) => (
              <tr key={s.id}>
                <td className="border-b border-steel-line px-4 py-2 text-graphite">{s.name}</td>
                <td className="border-b border-steel-line px-4 py-2 text-xs text-steel">{s.category}</td>
                <td className="border-b border-steel-line px-4 py-2 text-right font-data text-ink">
                  {s.measurementCount}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Update status */}
      <h2 className="mt-10 text-xl text-ink">Last data update</h2>
      <p className="mt-3 text-graphite">
        Handbook spreadsheet import, FSRI integration (curated batch), and the ignition-source
        scientific-semantics audit were completed and verified (lint, typecheck, build, and end-to-end route
        tests) as of this build. This is a research prototype under active development.
      </p>

      {/* Known limitations */}
      <h2 className="mt-10 text-xl text-ink">Known limitations</h2>
      <Card className="mt-4">
        <CardBody>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-graphite">
            {DATA_LIMITATIONS.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
            <li>
              NIST Chemistry WebBook data has been evaluated for relevance but has no clean bulk-downloadable
              structured dataset for this project&apos;s scope — integration would require a
              compound-by-compound lookup rather than a single import pass, and has not been done.
            </li>
            <li>
              Ignition-source coverage (15 sources) is a curated subset prioritized from the Ignition
              Handbook&apos;s Chapter 11 and Chapter 14 — several source types named in Chapter 11&apos;s own
              taxonomy are not yet represented.
            </li>
          </ul>
        </CardBody>
      </Card>

      {/* Citation / attribution */}
      <h2 className="mt-10 text-xl text-ink">Citation & attribution</h2>
      <p className="mt-3 text-graphite">
        Every measurement in this tool links to a specific reference entry with its full citation, visible
        directly beneath each value on the Compare page. {stats.totalReferences} distinct references are
        currently on file, spanning the Ignition Handbook, its companion spreadsheets, individually-numbered
        studies cited within those spreadsheets, and the FSRI Materials and Products Database (McKinnon,
        Weinschenk, Dow, DiDomizio, and Madrzykowski, 2023; NIJ Award No. 2019-DU-BX-0018).
      </p>

      {/* Future AI architecture note */}
      <h2 className="mt-10 text-xl text-ink">Future AI architecture note</h2>
      <p className="mt-3 leading-relaxed text-graphite">
        No generative AI, retrieval-augmented generation, or automated fire-cause/competency prediction is
        implemented anywhere in this application. The data model is deliberately separate from the UI and
        comparison logic (see README.md) so that, in a later, separately-authorized phase, a search/retrieval
        service could be added without changing the underlying scientific data:
      </p>
      <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-graphite">
        <li>Semantic search over the fuel/ignition-source dataset and its citations</li>
        <li>Citation-grounded retrieval-augmented generation (RAG) restricted to authorized fire-investigation literature</li>
        <li>Retrieval of similar previously-reviewed cases</li>
        <li>Similar-case search across de-identified case files</li>
        <li>Integration of image or model-based analysis results (e.g. arc/melt classification)</li>
        <li>Multimodal fire-investigation assistance combining the above</li>
      </ul>
      <p className="mt-3 leading-relaxed text-graphite">
        Such a service would sit alongside the existing data layer (<code className="font-data text-xs">src/data/</code>)
        and comparison engine (<code className="font-data text-xs">src/lib/comparison.ts</code>) as a new,
        additive module. It would not need to modify either, since neither currently depends on any AI/ML
        component. Any future implementation would need Dr. Gorbett&apos;s separate review and authorization
        before deployment.
      </p>

      <div className="mt-10">
        <DisclaimerBanner />
      </div>
    </div>
  );
}
