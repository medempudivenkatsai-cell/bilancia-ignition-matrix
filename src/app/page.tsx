import { ButtonLink } from "@/components/ui/Button";
import { Card, CardBody } from "@/components/ui/Card";
import { DataStatusBadge, CompetencyBadge } from "@/components/ui/StatusBadge";
import { DisclaimerBanner } from "@/components/layout/DisclaimerBanner";
import { FireTetrahedron } from "@/components/matrix/FireTetrahedron";
import { COVERAGE, DATA_LIMITATIONS } from "@/data";
import { DATA_STATUS_LEGEND_ITEMS } from "@/components/matrix/legendItems";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-steel-line bg-ink text-paper">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="font-data text-xs uppercase tracking-[0.2em] text-ember">
              Developed for Fire Protection &amp; Safety Engineering Technology,
              Eastern Kentucky University
            </p>
            <h1 className="mt-4 text-4xl leading-tight sm:text-5xl">
              Ignition Source–Fuel Evaluation Tool
            </h1>
            <p className="mt-5 max-w-xl text-lg text-paper/80">
              Fire investigation decision-support and research platform.
            </p>
            <p className="mt-3 font-data text-xs uppercase tracking-wide text-ember">
              {COVERAGE.fuelCount.toLocaleString()} materials / {COVERAGE.ignitionSourceCount} ignition-source types available
            </p>
            <p className="mt-5 max-w-xl leading-relaxed text-paper/70">
              Compare a potential ignition source with a potential first fuel
              and review the relevant reference properties for each — ignition
              temperatures, heat flux, energy, and known test conditions —
              side by side. The tool does not declare a cause; it gives you
              the scientific comparison data to make that determination
              yourself.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <ButtonLink href="/evaluate">Compare a fuel and source</ButtonLink>
              <ButtonLink
                href="/matrix"
                variant="secondary"
                className="!border-paper/30 !text-paper hover:!bg-paper/10"
              >
                Build a matrix
              </ButtonLink>
            </div>
          </div>
          <FireTetrahedron className="mx-auto w-full max-w-sm" />
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-2xl text-ink">How a comparison works</h2>
        <p className="mt-2 max-w-2xl text-steel">
          Select a fuel and a source, then review their reference properties.
          The scientific comparison is a transparent, deterministic reading
          of the numbers on file, never a scored or AI-generated verdict.
        </p>
        <ol className="mt-8 grid gap-4 sm:grid-cols-3">
          {[
            {
              step: "1",
              title: "Fuel properties",
              body: "Ignition temperature, critical heat flux, heat of combustion, and other properties on file for the selected fuel, each with its test method and source.",
            },
            {
              step: "2",
              title: "Source properties",
              body: "Temperature, heat flux, energy, and known conditions/limitations on file for the selected ignition source.",
            },
            {
              step: "3",
              title: "Scientific comparison",
              body: "A transparent, rule-based comparison of the two, with a full reasoning trace, followed by an optional investigator assessment.",
            },
          ].map((s) => (
            <li key={s.step}>
              <Card className="h-full">
                <CardBody>
                  <span className="font-data text-xs text-ember">Step {s.step}</span>
                  <p className="mt-2 text-sm font-medium text-ink">{s.title}</p>
                  <p className="mt-2 text-xs leading-relaxed text-steel">{s.body}</p>
                </CardBody>
              </Card>
            </li>
          ))}
        </ol>
      </section>

      {/* Status categories */}
      <section className="border-y border-steel-line bg-paper-dim">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="text-2xl text-ink">Data status, and who makes the call</h2>
          <p className="mt-2 max-w-2xl text-steel">
            The comparison itself only ever reports data availability, never
            a competency verdict. Competency is recorded explicitly by the
            investigator.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            {DATA_STATUS_LEGEND_ITEMS.map((item) => (
              <DataStatusBadge key={item.status} status={item.status} size="lg" />
            ))}
          </div>
          <p className="mt-4 max-w-2xl text-sm text-steel">
            After reviewing the data, the investigator records one of:
          </p>
          <div className="mt-3 flex flex-wrap gap-3">
            <CompetencyBadge determination="competent" size="lg" />
            <CompetencyBadge determination="not_competent" size="lg" />
            <CompetencyBadge determination="undetermined" size="lg" />
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <Card>
              <CardBody>
                <p className="font-medium text-ink">{COVERAGE.fuelCount.toLocaleString()} fuels/materials on file</p>
                <p className="mt-1 text-sm leading-relaxed text-steel">
                  Curated from the Ignition Handbook companion spreadsheets, a
                  subset, not a complete database.
                </p>
              </CardBody>
            </Card>
            <Card>
              <CardBody>
                <p className="font-medium text-ink">{COVERAGE.ignitionSourceCount} ignition sources on file</p>
                <p className="mt-1 text-sm leading-relaxed text-steel">
                  Paraphrased and cited from the Ignition Handbook narrative
                  text; expanding this list is a priority next step.
                </p>
              </CardBody>
            </Card>
          </div>
          <p className="mt-4 text-sm italic text-steel">{DATA_LIMITATIONS[0]}</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <DisclaimerBanner />
      </section>
    </>
  );
}
