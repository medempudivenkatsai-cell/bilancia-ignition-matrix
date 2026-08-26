import { ButtonLink } from "@/components/ui/Button";
import { Card, CardBody } from "@/components/ui/Card";
import { ClassificationBadge } from "@/components/ui/ClassificationBadge";
import { DisclaimerBanner } from "@/components/layout/DisclaimerBanner";
import { FireTetrahedron } from "@/components/matrix/FireTetrahedron";
import { ASSESSMENT_QUESTIONS, DATASET_SCOPE_NOTICE } from "@/data/legend";
import { EXAMPLE_SETS } from "@/data";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-steel-line bg-ink text-paper">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-16 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="font-data text-xs uppercase tracking-[0.2em] text-ember">
              Educational fire investigation decision-support tool
            </p>
            <h1 className="mt-4 text-4xl leading-tight sm:text-5xl">
              Bilancia Ignition Matrix Decision Support Tool
            </h1>
            <p className="mt-5 max-w-xl text-lg text-paper/80">
              Interactive evaluation of potential ignition sources and first fuels.
            </p>
            <p className="mt-5 max-w-xl leading-relaxed text-paper/70">
              The Bilancia Ignition Matrix™ approach, developed by Lou Bilancia,
              P.E. (Oregon), compares every plausible first fuel in a room of
              origin against every plausible ignition source, pair by pair. Each
              pairing is assessed against four questions — competency,
              proximity, evidence, and pathway — and color-coded so an
              investigator can see at a glance which combinations remain viable.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <ButtonLink href="/evaluate">Start Evaluation</ButtonLink>
              <ButtonLink href="/matrix" variant="secondary" className="!text-paper !border-paper/30 hover:!bg-paper/10">
                View Matrix
              </ButtonLink>
            </div>
          </div>
          <FireTetrahedron className="mx-auto w-full max-w-sm" />
        </div>
      </section>

      {/* How it works */}
      <section className="mx-auto max-w-6xl px-6 py-16">
        <h2 className="text-2xl text-ink">The four primary assessment questions</h2>
        <p className="mt-2 max-w-2xl text-steel">
          Every fuel / ignition-source pairing is walked through the same four
          questions, in order. Answering &ldquo;unknown&rdquo; at any step simply pauses the
          classification there — it is never forced to a yes or no.
        </p>
        <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ASSESSMENT_QUESTIONS.map((q, i) => (
            <li key={q.key}>
              <Card className="h-full">
                <CardBody>
                  <span className="font-data text-xs text-ember">
                    Question {i + 1}
                  </span>
                  <p className="mt-2 text-sm font-medium text-ink leading-snug">
                    {q.question}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-steel">
                    {q.helpText}
                  </p>
                </CardBody>
              </Card>
            </li>
          ))}
        </ol>
      </section>

      {/* Classification legend */}
      <section className="border-y border-steel-line bg-paper-dim">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <h2 className="text-2xl text-ink">Result categories</h2>
          <p className="mt-2 max-w-2xl text-steel">
            Results use the same color-coded categories as the source material,
            plus a neutral state this application adds for incomplete answers.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ClassificationBadge classification="competent_close" size="lg" />
            <ClassificationBadge classification="not_competent" size="lg" />
            <ClassificationBadge classification="ruled_out" size="lg" />
            <ClassificationBadge classification="needs_data" size="lg" />
          </div>

          <h3 className="mt-10 text-lg text-ink">Example datasets included</h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {EXAMPLE_SETS.map((ex) => (
              <Card key={ex.id}>
                <CardBody>
                  <p className="font-medium text-ink">{ex.label}</p>
                  <p className="mt-1 text-sm leading-relaxed text-steel">
                    {ex.description}
                  </p>
                </CardBody>
              </Card>
            ))}
          </div>
          <p className="mt-4 text-sm italic text-steel">{DATASET_SCOPE_NOTICE}</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <DisclaimerBanner />
      </section>
    </>
  );
}
