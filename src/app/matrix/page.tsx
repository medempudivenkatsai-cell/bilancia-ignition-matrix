import type { Metadata } from "next";
import { MatrixBuilder } from "@/components/matrix/MatrixBuilder";

export const metadata: Metadata = {
  title: "Matrix Builder | Ignition Source-Fuel Evaluation Tool",
};

export default function MatrixPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <p className="font-data text-xs uppercase tracking-[0.18em] text-ember">
        Matrix Builder
      </p>
      <h1 className="mt-2 text-3xl text-ink">Build a custom comparison matrix</h1>
      <p className="mt-2 max-w-2xl text-steel">
        Select any number of potential first fuels and potential ignition
        sources to generate a matrix. Each cell is computed from the same
        reference data and comparison logic used on the Compare page.
      </p>
      <div className="mt-8">
        <MatrixBuilder />
      </div>
    </div>
  );
}
