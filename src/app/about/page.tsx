import type { Metadata } from "next";
import { DisclaimerBanner } from "@/components/layout/DisclaimerBanner";
import { Card, CardBody } from "@/components/ui/Card";
import {
  ADDITIONAL_SOURCE_CODES,
  ASSESSMENT_QUESTIONS,
  ROOM_EXAMPLE_NOTE_DEFINITIONS,
  SOURCE_DOCUMENT_AUTHOR,
  SOURCE_DOCUMENT_TITLE,
} from "@/data/legend";
import { EXTRACTION_LIMITATIONS } from "@/data";

export const metadata: Metadata = {
  title: "Methodology | Bilancia Ignition Matrix",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-6 py-12">
      <p className="font-data text-xs uppercase tracking-[0.18em] text-ember">
        About &amp; Methodology
      </p>
      <h1 className="mt-2 text-3xl text-ink">The Bilancia Ignition Matrix™ approach</h1>
      <p className="mt-4 leading-relaxed text-graphite">
        The approach is drawn from <em>{SOURCE_DOCUMENT_TITLE}</em>, developed by{" "}
        {SOURCE_DOCUMENT_AUTHOR}. It compares ignition sources and first fuels in
        the room of origin of a fire, in a structured, pair-wise way.
      </p>

      <h2 className="mt-10 text-xl text-ink">First fuels and ignition sources</h2>
      <p className="mt-3 leading-relaxed text-graphite">
        All potential ignition sources are listed across the top of a table, and
        all possible first fuels are listed down the side. A &ldquo;first fuel&rdquo; is
        whatever material is proposed to have ignited first in the room of
        origin; an &ldquo;ignition source&rdquo; is any credible heat source present in that
        room, whether fixed (e.g. built-in lighting) or occasional (e.g. a
        cigarette), and whether the scenario under consideration is accidental or
        intentional.
      </p>

      <h2 className="mt-10 text-xl text-ink">Pair-wise assessment</h2>
      <p className="mt-3 leading-relaxed text-graphite">
        Each square in the table represents a pair-wise assessment of the
        interaction between one specific fuel and one specific ignition source.
        Every pairing is evaluated independently against the same four
        questions.
      </p>

      <h2 className="mt-10 text-xl text-ink">The four primary questions</h2>
      <ol className="mt-4 space-y-4">
        {ASSESSMENT_QUESTIONS.map((q, i) => (
          <li key={q.key} className="flex gap-4">
            <span className="font-data text-sm text-ember">{i + 1}.</span>
            <div>
              <p className="font-medium text-ink">{q.question}</p>
              <p className="mt-1 text-sm text-steel">{q.helpText}</p>
            </div>
          </li>
        ))}
      </ol>

      <h2 className="mt-10 text-xl text-ink">Color coding</h2>
      <p className="mt-3 leading-relaxed text-graphite">
        Once every pairing has been assessed, the matrix can be color-coded to
        show, at a glance, which combinations remain capable ignition scenarios,
        which are excluded, and which need further data. Red indicates
        &ldquo;competent and close,&rdquo; blue indicates &ldquo;not competent,&rdquo; and yellow
        indicates &ldquo;competent but ruled out.&rdquo; This tool adds a fourth, gray
        state — &ldquo;insufficient information / further evaluation required&rdquo; —
        for pairings that have not yet been fully answered; that gray state is
        not part of the original color legend.
      </p>

      <h2 className="mt-10 text-xl text-ink">Worked examples in the source material</h2>
      <p className="mt-3 leading-relaxed text-graphite">
        The source material includes a room/bedroom example (evaluating fuels
        such as a lace night table cover, sheets or covers, curtains, plastic
        decorative flowers, and a lamp shade against sources such as a clock
        radio, cell phone charger, cigarette, candle, compact fluorescent lamp,
        and plug-in room refresher) and a vehicle example (evaluating fuels such
        as brake fluid, motor oil, gasoline, a propane hose, PVC insulation, and
        plastic wheel-well trim against sources such as locked brakes, a seized
        bearing, an exhaust manifold, and electrical arcing). It also includes
        photographs of a kitchen with candidate fuels and ignition sources
        circled, illustrating how numerous, mixed fixed-and-occasional sources
        can be in a single room — but without a legible pair-wise matrix for
        the kitchen, so no matrix data was extracted from those photographs.
      </p>

      <h2 className="mt-10 text-xl text-ink">Footnote and legend codes</h2>
      <div className="mt-3 grid gap-6 sm:grid-cols-2">
        <Card>
          <CardBody>
            <h3 className="font-data text-xs uppercase tracking-wide text-steel">
              Room-example footnotes
            </h3>
            <ul className="mt-2 space-y-1 text-sm text-graphite">
              {Object.entries(ROOM_EXAMPLE_NOTE_DEFINITIONS).map(([code, meaning]) => (
                <li key={code}>
                  <span className="font-data text-ember">({code})</span> {meaning}
                </li>
              ))}
            </ul>
          </CardBody>
        </Card>
        <Card>
          <CardBody>
            <h3 className="font-data text-xs uppercase tracking-wide text-steel">
              Additional codes referenced in the legend
            </h3>
            <ul className="mt-2 space-y-1 text-sm text-graphite">
              {Object.entries(ADDITIONAL_SOURCE_CODES).map(([code, meaning]) => (
                <li key={code}>
                  <span className="font-data text-ember">{code}</span> — {meaning}
                </li>
              ))}
            </ul>
            <p className="mt-2 text-xs text-steel">
              Not observed attached to any specific cell in the supplied
              examples.
            </p>
          </CardBody>
        </Card>
      </div>

      <h2 className="mt-10 text-xl text-ink">What could not be reliably extracted</h2>
      <p className="mt-3 leading-relaxed text-graphite">
        In keeping with the requirement not to invent data, the following
        limitations of this extraction are tracked explicitly rather than
        silently smoothed over:
      </p>
      <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-graphite">
        {EXTRACTION_LIMITATIONS.map((item, i) => (
          <li key={i}>{item}</li>
        ))}
      </ul>

      <div className="mt-10">
        <DisclaimerBanner />
      </div>
    </div>
  );
}
