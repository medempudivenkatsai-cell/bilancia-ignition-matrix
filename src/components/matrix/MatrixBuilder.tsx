"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { DataStatusSwatch } from "@/components/ui/StatusBadge";
import { getFuel, getFuelCatalog, getIgnitionSource, getIgnitionSourceCatalog } from "@/data";
import { comparePair } from "@/lib/comparison";
import { DATA_STATUS_LEGEND_ITEMS } from "./legendItems";
import { MATERIAL_CATEGORY_GROUPS, groupForCategory } from "@/data/categoryGroups";

const RESULT_CAP = 150;

function MultiSelectList({
  title,
  items,
  selected,
  onToggle,
  hierarchical = false,
}: {
  title: string;
  items: { id: string; label: string; category: string }[];
  selected: Set<string>;
  onToggle: (id: string) => void;
  hierarchical?: boolean;
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("");
  const categories = useMemo(
    () => Array.from(new Set(items.map((i) => i.category))).sort(),
    [items],
  );
  const filtered = items.filter(
    (i) =>
      i.label.toLowerCase().includes(query.toLowerCase()) &&
      (!category || i.category === category),
  );
  const capped = filtered.slice(0, RESULT_CAP);
  const hiddenCount = filtered.length - capped.length;

  return (
    <div>
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-medium text-ink">{title}</h3>
        <span className="text-xs text-steel">{selected.size} selected</span>
      </div>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Filter..."
        className="mt-2 w-full rounded-sm border border-steel-line bg-paper px-3 py-2 text-sm text-ink outline-none placeholder:text-steel focus-visible:border-ember"
      />
      {categories.length > 1 && (
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          aria-label={`Filter ${title} by category`}
          className="mt-2 w-full rounded-sm border border-steel-line bg-paper px-2 py-1.5 text-xs text-graphite outline-none focus-visible:border-ember"
        >
          <option value="">All categories ({items.length})</option>
          {hierarchical
            ? MATERIAL_CATEGORY_GROUPS.map((g) => {
                const groupItems = items.filter((i) => groupForCategory(i.category) === g.group);
                if (groupItems.length === 0) return null;
                return (
                  <optgroup key={g.group} label={`${g.group} (${groupItems.length})`}>
                    {g.categories.map((c) => {
                      const n = items.filter((i) => i.category === c).length;
                      if (n === 0) return null;
                      return (
                        <option key={c} value={c}>
                          {c} ({n})
                        </option>
                      );
                    })}
                  </optgroup>
                );
              })
            : categories.map((c) => (
                <option key={c} value={c}>
                  {c} ({items.filter((i) => i.category === c).length})
                </option>
              ))}
        </select>
      )}
      <ul className="mt-2 max-h-56 overflow-y-auto rounded-sm border border-steel-line">
        {capped.map((item) => (
          <li key={item.id} className="border-b border-steel-line last:border-0">
            <label className="flex cursor-pointer items-center gap-2.5 px-3 py-2 text-sm hover:bg-paper-dim">
              <input
                type="checkbox"
                checked={selected.has(item.id)}
                onChange={() => onToggle(item.id)}
                className="h-4 w-4 accent-ember"
              />
              <span className="text-graphite">{item.label}</span>
            </label>
          </li>
        ))}
        {filtered.length === 0 && <li className="px-3 py-3 text-sm text-steel">No matches.</li>}
        {hiddenCount > 0 && (
          <li className="px-3 py-2 text-xs italic text-steel">
            {hiddenCount} more matches — refine your filter to see them.
          </li>
        )}
      </ul>
    </div>
  );
}

export function MatrixBuilder() {
  const router = useRouter();
  const fuelCatalog = useMemo(() => getFuelCatalog(), []);
  const sourceCatalog = useMemo(() => getIgnitionSourceCatalog(), []);

  const [selectedFuels, setSelectedFuels] = useState<Set<string>>(new Set());
  const [selectedSources, setSelectedSources] = useState<Set<string>>(new Set());
  const [built, setBuilt] = useState(false);

  function toggle(set: Set<string>, setter: (s: Set<string>) => void, id: string) {
    const next = new Set(set);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setter(next);
    setBuilt(false);
  }

  const fuelIds = Array.from(selectedFuels);
  const sourceIds = Array.from(selectedSources);

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader
          eyebrow="Step 1"
          title="Select fuels and ignition sources to compare"
          description="Choose any number of potential first fuels and potential ignition sources, then build the matrix."
        />
        <CardBody>
          <div className="grid gap-6 sm:grid-cols-2">
            <MultiSelectList
              title="Potential first fuels"
              items={fuelCatalog}
              selected={selectedFuels}
              onToggle={(id) => toggle(selectedFuels, setSelectedFuels, id)}
              hierarchical
            />
            <MultiSelectList
              title="Potential ignition sources"
              items={sourceCatalog}
              selected={selectedSources}
              onToggle={(id) => toggle(selectedSources, setSelectedSources, id)}
            />
          </div>
          <div className="mt-6 flex justify-end">
            <Button
              disabled={fuelIds.length === 0 || sourceIds.length === 0}
              onClick={() => setBuilt(true)}
            >
              Build matrix
            </Button>
          </div>
        </CardBody>
      </Card>

      {built && (
        <Card>
          <CardHeader eyebrow="Step 2" title="Matrix" description="Click any cell to open the detailed comparison." />
          <CardBody>
            <div className="mb-4 flex flex-wrap gap-4 text-xs text-steel">
              {DATA_STATUS_LEGEND_ITEMS.map((item) => (
                <span key={item.status} className="flex items-center gap-1.5">
                  <span className="inline-block h-4 w-4">
                    <DataStatusSwatch status={item.status} />
                  </span>
                  {item.label}
                </span>
              ))}
            </div>
            <div className="overflow-x-auto rounded-md border border-steel-line">
              <table className="min-w-full border-collapse text-sm">
                <thead>
                  <tr>
                    <th className="sticky left-0 z-10 min-w-[10rem] border-b border-r border-steel-line bg-paper-dim px-3 py-3 text-left font-data text-xs uppercase tracking-wide text-steel">
                      Fuel \ Source
                    </th>
                    {sourceIds.map((sId) => (
                      <th
                        key={sId}
                        scope="col"
                        className="min-w-[8rem] border-b border-steel-line bg-paper-dim px-3 py-3 text-left text-xs font-medium text-ink"
                      >
                        {getIgnitionSource(sId)?.name}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {fuelIds.map((fId) => {
                    const fuel = getFuel(fId)!;
                    return (
                      <tr key={fId}>
                        <th
                          scope="row"
                          className="sticky left-0 z-10 border-b border-r border-steel-line bg-paper-dim px-3 py-3 text-left text-xs font-medium text-ink"
                        >
                          {fuel.name}
                        </th>
                        {sourceIds.map((sId) => {
                          const source = getIgnitionSource(sId)!;
                          const result = comparePair(fuel, source);
                          return (
                            <td key={sId} className="border-b border-steel-line p-1.5">
                              <button
                                type="button"
                                onClick={() =>
                                  router.push(`/evaluate?fuel=${fId}&source=${sId}`)
                                }
                                className="block h-12 w-full rounded-sm focus-visible:outline-2 focus-visible:outline-ember"
                                aria-label={`${fuel.name} \u00d7 ${source.name}: ${result.statusLabel}. Open detailed comparison.`}
                              >
                                <DataStatusSwatch status={result.dataStatus} />
                              </button>
                            </td>
                          );
                        })}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </CardBody>
        </Card>
      )}
    </div>
  );
}
