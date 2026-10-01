import type { Metadata } from "next";
import { DisclaimerBanner } from "@/components/layout/DisclaimerBanner";
import { Card, CardBody } from "@/components/ui/Card";
import { DATA_LIMITATIONS } from "@/data";

export const metadata: Metadata = {
  title: "Methodology | Ignition Source-Fuel Evaluation Tool",
};

const STEPS: { title: string; body: string }[] = [
  {
    title: "1. Area of origin",
    body: "The room or location where investigation of the physical evidence and fire patterns indicates the fire began. Everything else in this workflow is scoped to that area.",
  },
  {
    title: "2. Candidate first fuels",
    body: "The material(s) within the area of origin that could plausibly have been the first item ignited, based on scene evidence, fuel load, and fire patterns.",
  },
  {
    title: "3. Candidate ignition sources",
    body: "The heat source(s) present in the area of origin with enough energy, in principle, to ignite a fuel there, whether fixed (e.g. wiring) or occasional (e.g. a dropped cigarette), accidental or intentional.",
  },
  {
    title: "4. The \u201ccompetent ignition source\u201d concept",
    body: "A source is only \u201ccompetent\u201d for a given fuel if it can supply the type, magnitude, and duration of heat energy that fuel actually requires to ignite \u2014 competency is a property of a specific source/fuel pairing, not a fixed attribute of the source alone.",
  },
  {
    title: "5. Fuel properties",
    body: "Ignition temperature, critical/minimum heat flux, heat of combustion, and related properties, each tied to the test method and specimen condition under which it was measured.",
  },
  {
    title: "6. Source characteristics",
    body: "Temperature, heat flux, energy, power, and duration characteristics of the candidate ignition source, to the extent they are documented in the reference literature.",
  },
  {
    title: "7. Scenario-specific assessment",
    body: "Reference properties describe what a source and fuel can do in general or under test conditions \u2014 not what happened in this specific fire. Geometry, contact configuration, distance, ventilation, ambient temperature, and fuel condition (moisture, aging, orientation) all affect whether a given pairing could actually have ignited in the real scenario, and none of these are captured by a reference property alone.",
  },
  {
    title: "8. Supporting evidence",
    body: "Physical or testimonial evidence consistent with ignition having occurred at the proposed source/fuel location \u2014 fire patterns, witness statements, physical remains, or other case-specific findings.",
  },
  {
    title: "9. Contradictory evidence",
    body: "Evidence inconsistent with the proposed ignition hypothesis. A rigorous investigation actively looks for this, not only for confirming evidence.",
  },
  {
    title: "10. Investigator conclusion",
    body: "This application does not reach this step for you. It compiles the reference data and structures the questions; the investigator weighs the scenario-specific evidence and reaches the conclusion.",
  },
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <p className="font-data text-xs uppercase tracking-[0.18em] text-ember">
        Methodology
      </p>
      <h1 className="mt-2 text-3xl text-ink">How this tool approaches ignition-source evaluation</h1>
      <p className="mt-4 leading-relaxed text-graphite">
        Fire investigation follows a systematic method: identify where a fire
        began, determine what could plausibly have ignited there, and
        determine what could plausibly have ignited it. This tool supports
        that process by organizing reference scientific data around ten
        concepts, summarized below. It does not perform the investigation
        itself.
      </p>

      <div className="mt-8 space-y-6">
        {STEPS.map((s) => (
          <div key={s.title}>
            <h2 className="text-lg text-ink">{s.title}</h2>
            <p className="mt-1 leading-relaxed text-graphite">{s.body}</p>
          </div>
        ))}
      </div>

      <h2 className="mt-10 text-xl text-ink">Why a bare number is not enough</h2>
      <p className="mt-3 leading-relaxed text-graphite">
        Ignition-related values — ignition temperature, heat flux, energy —
        are strongly dependent on the test method and apparatus used to
        measure them. The same material can show meaningfully different
        reported ignition temperatures across different studies, depending on
        specimen thickness, orientation, piloted vs. unpiloted conditions, and
        more. This tool always shows a value&rsquo;s test method, condition, and
        source alongside the number itself, and where a material has multiple
        materially different reported values, it shows all of them rather
        than silently picking one.
      </p>

      <h2 className="mt-10 text-xl text-ink">What the scientific comparison does and does not do</h2>
      <p className="mt-3 leading-relaxed text-graphite">
        The Compare page&rsquo;s scientific comparison is a deterministic,
        rule-based reading of the reference data on file for a specific
        fuel/source pairing — it checks whether the source&rsquo;s reported
        thermal capability (temperature and, where available, heat flux)
        exceeds the fuel&rsquo;s reported ignition requirement. No AI or machine
        learning model is involved, and no probability or cause is asserted.
        Where the comparison cannot be run — because a value is missing, or
        the two reported ranges overlap — the tool says so directly
        (&ldquo;Scenario dependent&rdquo; or &ldquo;Insufficient data&rdquo;) rather than guessing.
      </p>

      <h2 className="mt-10 text-xl text-ink">Investigator assessment</h2>
      <p className="mt-3 leading-relaxed text-graphite">
        After reviewing the reference comparison, the tool offers a second,
        separate set of questions about the specific case: was the source
        present and active, was the fuel present, could energy actually
        transfer between them, and what evidence supports or contradicts the
        hypothesis. The resulting summary is phrased as the hypothesis
        remaining viable, being weakened, or possibly being excluded — never
        as a cause determination — and always explains exactly which answers
        contributed to that result.
      </p>

      <h2 className="mt-10 text-xl text-ink">Data sources and limitations</h2>
      <p className="mt-3 leading-relaxed text-graphite">
        Fuel property data is drawn from a curated subset of the Ignition
        Handbook companion spreadsheets (Babrauskas). Ignition-source data is
        paraphrased, with citations, from the Ignition Handbook&rsquo;s narrative
        text, since the spreadsheets contain fuel data only. FSRI
        (materials.fsri.org) and NIST reference data are not yet imported;
        the data model supports both as future source tiers.
      </p>
      <Card className="mt-4">
        <CardBody>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-graphite">
            {DATA_LIMITATIONS.map((item, i) => (
              <li key={i}>{item}</li>
            ))}
          </ul>
        </CardBody>
      </Card>

      <div className="mt-10">
        <DisclaimerBanner />
      </div>
    </div>
  );
}
