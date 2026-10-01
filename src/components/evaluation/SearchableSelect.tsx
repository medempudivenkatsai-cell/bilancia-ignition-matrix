"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ChevronDown, Search } from "lucide-react";
import type { CatalogItem } from "@/types/domain";
import { MATERIAL_CATEGORY_GROUPS, groupForCategory } from "@/data/categoryGroups";

const RESULT_CAP = 150;

export function SearchableSelect({
  label,
  placeholder,
  items,
  value,
  onChange,
  hierarchical = false,
  selectedLabelOverride,
}: {
  label: string;
  placeholder: string;
  items: CatalogItem[];
  value: string | null;
  onChange: (id: string) => void;
  /** When true, groups the category filter's options under top-level group headings (see src/data/categoryGroups.ts). Used for the large material catalog. */
  hierarchical?: boolean;
  /** Explicit label to show for the current selection, for cases where the selected item is intentionally excluded from `items` (e.g. a tested-non-explosible fuel reached via direct link, kept out of the normal browsable list). Falls back to looking the value up in `items` when omitted. */
  selectedLabelOverride?: string;
}) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("");
  const containerRef = useRef<HTMLDivElement>(null);

  const categories = useMemo(
    () => Array.from(new Set(items.map((i) => i.category))).sort(),
    [items],
  );

  const filtered = useMemo(() => {
    let result = items;
    if (category) {
      result = result.filter((item) => item.category === category);
    }
    if (query.trim()) {
      const q = query.toLowerCase();
      result = result.filter(
        (item) =>
          item.label.toLowerCase().includes(q) ||
          item.aliases.some((alias) => alias.toLowerCase().includes(q)),
      );
    }
    return result;
  }, [items, query, category]);

  const capped = filtered.slice(0, RESULT_CAP);
  const hiddenCount = filtered.length - capped.length;

  const selectedLabel = selectedLabelOverride ?? items.find((item) => item.id === value)?.label ?? null;

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={containerRef}>
      <label className="mb-2 block text-sm font-medium text-ink">{label}</label>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className="flex w-full items-center justify-between rounded-sm border border-steel-line bg-paper px-4 py-3 text-left text-sm text-ink hover:border-steel"
      >
        <span className={selectedLabel ? "text-ink" : "text-steel"}>
          {selectedLabel ?? placeholder}
        </span>
        <ChevronDown size={16} className="text-steel" aria-hidden />
      </button>

      {open && (
        <div className="absolute z-20 mt-1 w-full rounded-sm border border-steel-line bg-paper shadow-lg">
          <div className="flex items-center gap-2 border-b border-steel-line px-3 py-2">
            <Search size={15} className="text-steel" aria-hidden />
            <input
              autoFocus
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by name or alias..."
              className="w-full bg-transparent text-sm text-ink outline-none placeholder:text-steel"
            />
          </div>
          {categories.length > 1 && (
            <div className="border-b border-steel-line px-3 py-2">
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-sm border border-steel-line bg-paper px-2 py-1.5 text-xs text-graphite outline-none focus-visible:border-ember"
                aria-label="Filter by category"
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
            </div>
          )}
          <ul role="listbox" className="max-h-64 overflow-y-auto py-1">
            {capped.length === 0 && (
              <li className="px-4 py-3 text-sm text-steel">No matches.</li>
            )}
            {capped.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  role="option"
                  aria-selected={item.id === value}
                  onClick={() => {
                    onChange(item.id);
                    setQuery("");
                    setOpen(false);
                  }}
                  className={`flex w-full items-center justify-between px-4 py-2 text-left text-sm hover:bg-paper-dim ${
                    item.id === value ? "bg-paper-dim font-medium text-ink" : "text-graphite"
                  }`}
                >
                  <span>
                    {item.label}
                    {item.aliases.length > 0 && (
                      <span className="ml-2 text-xs text-steel">
                        ({item.aliases.slice(0, 3).join(", ")})
                      </span>
                    )}
                  </span>
                  <span className="ml-3 shrink-0 text-xs text-steel">
                    {item.subcategory ?? item.category}
                  </span>
                </button>
              </li>
            ))}
            {hiddenCount > 0 && (
              <li className="px-4 py-2 text-xs italic text-steel">
                {hiddenCount} more matches — refine your search or pick a category to narrow the list.
              </li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
