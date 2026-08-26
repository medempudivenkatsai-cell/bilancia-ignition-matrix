import type { Metadata } from "next";
import { EvaluationFlow } from "@/components/evaluation/EvaluationFlow";
import { DisclaimerBanner } from "@/components/layout/DisclaimerBanner";
import type { MatrixExample } from "@/types/matrix";

export const metadata: Metadata = {
  title: "Start Evaluation | Bilancia Ignition Matrix",
};

export default async function EvaluatePage({
  searchParams,
}: {
  searchParams: Promise<{ example?: string; fuel?: string; source?: string }>;
}) {
  const params = await searchParams;
  const example: MatrixExample = params.example === "vehicle" ? "vehicle" : "room";

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      <p className="font-data text-xs uppercase tracking-[0.18em] text-ember">
        Evaluation
      </p>
      <h1 className="mt-2 text-3xl text-ink">Evaluate a fuel / ignition pairing</h1>
      <p className="mt-2 max-w-2xl text-steel">
        Work through the steps below to produce a rule-based, explainable
        classification for one first-fuel and one ignition-source pairing.
      </p>

      <div className="mt-8">
        <DisclaimerBanner compact />
      </div>

      <div className="mt-8">
        <EvaluationFlow
          initialExample={example}
          initialFuel={params.fuel}
          initialSource={params.source}
        />
      </div>
    </div>
  );
}
