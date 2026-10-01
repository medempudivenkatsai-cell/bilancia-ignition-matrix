"use client";

import { useMemo, useState } from "react";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import type { ResearchStudy, ResearchTopic } from "@/types/research";
import { ExternalLink } from "lucide-react";

const TOPIC_LABELS: Record<ResearchTopic, string> = {
  ventilation: "Ventilation",
  fire_patterns: "Fire patterns",
  electrical: "Electrical",
  ignition: "Ignition",
  material: "Material",
  heat_transfer: "Heat transfer",
  full_scale: "Full-scale",
  appliance: "Appliance",
  smoldering: "Smoldering",
  hot_surface: "Hot surface",
};

const ALL_TOPICS = Object.keys(TOPIC_LABELS) as ResearchTopic[];

export function ResearchBrowser({ studies }: { studies: ResearchStudy[] }) {
  const [activeTopics, setActiveTopics] = useState<Set<ResearchTopic>>(new Set());

  function toggle(t: ResearchTopic) {
    setActiveTopics((prev) => {
      const next = new Set(prev);
      if (next.has(t)) next.delete(t);
      else next.add(t);
      return next;
    });
  }

  const presentTopics = useMemo(() => {
    const s = new Set<ResearchTopic>();
    studies.forEach((st) => st.topics.forEach((t) => s.add(t)));
    return ALL_TOPICS.filter((t) => s.has(t));
  }, [studies]);

  const filtered = useMemo(() => {
    if (activeTopics.size === 0) return studies;
    return studies.filter((st) => st.topics.some((t) => activeTopics.has(t)));
  }, [studies, activeTopics]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {presentTopics.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => toggle(t)}
            className={`rounded-full border px-3 py-1 text-xs transition-colors ${
              activeTopics.has(t)
                ? "border-ember bg-ember text-paper"
                : "border-steel-line text-steel hover:border-steel"
            }`}
          >
            {TOPIC_LABELS[t]}
          </button>
        ))}
      </div>

      <div className="space-y-6">
        {filtered.map((study) => (
          <Card key={study.id}>
            <CardHeader
              eyebrow={`${study.organization}${study.fundingOrProgram ? " \u2014 " + study.fundingOrProgram : ""}`}
              title={study.title}
              description={study.summary}
            />
            <CardBody>
              <div className="flex flex-wrap gap-1.5">
                {study.topics.map((t) => (
                  <span key={t} className="rounded-full bg-paper-dim px-2 py-0.5 text-[11px] text-steel">
                    {TOPIC_LABELS[t]}
                  </span>
                ))}
              </div>

              <div className="mt-4 space-y-3 border-t border-steel-line pt-4">
                {study.experiments.map((exp) => (
                  <div key={exp.id} className="border-b border-steel-line pb-3 last:border-0 last:pb-0">
                    <p className="text-sm font-medium text-ink">{exp.label}</p>
                    <p className="mt-1 text-xs leading-relaxed text-steel">{exp.description}</p>
                    {exp.conditions.length > 0 && (
                      <p className="mt-1 text-xs text-steel">
                        {exp.conditions.map((c) => `${c.parameter}: ${c.value}`).join(" \u00b7 ")}
                      </p>
                    )}
                    {exp.dataLinks.map((l) => (
                      <a
                        key={l.url}
                        href={l.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-1 inline-flex items-center gap-1 text-xs text-ember underline decoration-ember/30 underline-offset-2 hover:decoration-ember"
                      >
                        {l.label} <ExternalLink size={11} aria-hidden />
                      </a>
                    ))}
                  </div>
                ))}
              </div>

              <p className="mt-3 text-xs italic text-steel">{study.licenseOrUseNotes}</p>
            </CardBody>
          </Card>
        ))}
      </div>
    </div>
  );
}
