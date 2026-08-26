"use client";

import { useState } from "react";
import { MatrixTable } from "./MatrixTable";
import { ClassificationBadge } from "@/components/ui/ClassificationBadge";
import { EXAMPLE_SETS } from "@/data";
import type { MatrixExample } from "@/types/matrix";

export function MatrixExplorer() {
  const [example, setExample] = useState<MatrixExample>("room");

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-3">
          {EXAMPLE_SETS.map((ex) => (
            <button
              key={ex.id}
              onClick={() => setExample(ex.id)}
              className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                example === ex.id
                  ? "border-ink bg-ink text-paper"
                  : "border-steel-line text-steel hover:border-steel"
              }`}
            >
              {ex.label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-2">
          <ClassificationBadge classification="competent_close" size="sm" />
          <ClassificationBadge classification="not_competent" size="sm" />
          <ClassificationBadge classification="ruled_out" size="sm" />
        </div>
      </div>

      <MatrixTable example={example} />
    </div>
  );
}
