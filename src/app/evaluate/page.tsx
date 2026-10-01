import type { Metadata } from "next";
import { CompareFlow } from "@/components/evaluation/CompareFlow";
import { DisclaimerBanner } from "@/components/layout/DisclaimerBanner";

export const metadata: Metadata = {
  title: "Compare | Ignition Source-Fuel Evaluation Tool",
};

export default async function EvaluatePage({
  searchParams,
}: {
  searchParams: Promise<{ fuel?: string; source?: string }>;
}) {
  const params = await searchParams;

  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <p className="font-data text-xs uppercase tracking-[0.18em] text-ember">
        Quick comparison
      </p>
      <h1 className="mt-2 text-3xl text-ink">Compare a fuel and an ignition source</h1>
      <p className="mt-2 max-w-2xl text-steel">
        Select a first fuel and a potential ignition source, then compare
        their reference properties side by side.
      </p>

      <div className="mt-8">
        <DisclaimerBanner compact />
      </div>

      <div className="mt-8">
        <CompareFlow initialFuelId={params.fuel} initialSourceId={params.source} />
      </div>
    </div>
  );
}
