import type { Metadata } from "next";
import { MatrixExplorer } from "@/components/matrix/MatrixExplorer";

export const metadata: Metadata = {
  title: "Matrix Explorer | Bilancia Ignition Matrix",
};

export default function MatrixPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <p className="font-data text-xs uppercase tracking-[0.18em] text-ember">
        Matrix Explorer
      </p>
      <h1 className="mt-2 text-3xl text-ink">Visual reference matrix</h1>
      <p className="mt-2 max-w-2xl text-steel">
        Fuels are listed down the side, ignition sources across the top, exactly
        as in the source material. Click any cell to open a full evaluation for
        that pairing. Cells with a dashed border have no recorded reference data.
      </p>
      <div className="mt-8">
        <MatrixExplorer />
      </div>
    </div>
  );
}
