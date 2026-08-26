"use client";

import { useRouter } from "next/navigation";
import { ClassificationSwatch } from "@/components/ui/ClassificationBadge";
import { findEntry, getFuelCatalog, getIgnitionSourceCatalog } from "@/data";
import type { MatrixExample } from "@/types/matrix";

export function MatrixTable({ example }: { example: MatrixExample }) {
  const router = useRouter();
  const fuels = getFuelCatalog(example);
  const sources = getIgnitionSourceCatalog(example);

  function openCell(fuel: string, source: string) {
    const params = new URLSearchParams({ example, fuel, source });
    router.push(`/evaluate?${params.toString()}`);
  }

  return (
    <div className="overflow-x-auto rounded-md border border-steel-line">
      <table className="min-w-full border-collapse text-sm">
        <thead>
          <tr>
            <th className="sticky left-0 z-10 min-w-[11rem] border-b border-r border-steel-line bg-paper-dim px-3 py-3 text-left font-data text-xs uppercase tracking-wide text-steel">
              Fuel \\ Source
            </th>
            {sources.map((source) => (
              <th
                key={source.id}
                scope="col"
                className="min-w-[9rem] border-b border-steel-line bg-paper-dim px-3 py-3 text-left text-xs font-medium text-ink"
              >
                {source.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {fuels.map((fuel) => (
            <tr key={fuel.id}>
              <th
                scope="row"
                className="sticky left-0 z-10 border-b border-r border-steel-line bg-paper-dim px-3 py-3 text-left text-xs font-medium text-ink"
              >
                {fuel.label}
              </th>
              {sources.map((source) => {
                const entry = findEntry(example, fuel.id, source.id);
                return (
                  <td key={source.id} className="border-b border-steel-line p-1.5">
                    <button
                      type="button"
                      onClick={() => openCell(fuel.id, source.id)}
                      className="block h-14 w-full rounded-sm focus-visible:outline-2 focus-visible:outline-ember"
                      aria-label={`Evaluate ${fuel.label} with ${source.label}${
                        entry ? `, reference classification ${entry.classification.replace("_", " ")}` : ", no reference data"
                      }`}
                    >
                      {entry ? (
                        <ClassificationSwatch classification={entry.classification} />
                      ) : (
                        <span className="block h-full w-full rounded-[3px] border border-dashed border-steel-line bg-paper" />
                      )}
                    </button>
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
