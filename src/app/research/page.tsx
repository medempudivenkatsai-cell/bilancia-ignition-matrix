import type { Metadata } from "next";
import { Card, CardBody } from "@/components/ui/Card";
import { RESEARCH_STUDIES } from "@/data/research/studies";
import { RESEARCH_EVIDENCE_BANNER } from "@/types/research";
import { ResearchBrowser } from "@/components/research/ResearchBrowser";

export const metadata: Metadata = {
  title: "Research Evidence | Ignition Source-Fuel Evaluation Tool",
};

export default function ResearchPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <p className="font-data text-xs uppercase tracking-[0.18em] text-ember">Research Evidence</p>
      <h1 className="mt-2 text-3xl text-ink">Full-scale and bench-scale research studies</h1>
      <p className="mt-3 max-w-2xl text-steel">
        Metadata and short, paraphrased summaries of experiments from FSRI and ATF&apos;s Fire Research
        Laboratory, kept separate from the material/ignition-source property data used in Compare and
        Matrix Builder.
      </p>

      <div className="mt-6 rounded-sm border border-ember/30 bg-ember/[0.06] px-4 py-3 text-sm text-graphite">
        {RESEARCH_EVIDENCE_BANNER}
      </div>

      <div className="mt-8">
        <ResearchBrowser studies={RESEARCH_STUDIES} />
      </div>

      <Card className="mt-10">
        <CardBody>
          <p className="text-xs text-steel">
            This library currently indexes 2 study groups (13 experiments total) as a starting point -
            FSRI&apos;s Fire Investigation Data Portal (3 series) and 9 publicly confirmed ATF Fire Research
            Laboratory projects. Neither source&apos;s reports are reproduced here; each experiment links to
            the organization&apos;s own public page/PDF. See <code className="font-data">SOURCE_INVENTORY.md</code>{" "}
            for what remains unindexed.
          </p>
        </CardBody>
      </Card>
    </div>
  );
}
