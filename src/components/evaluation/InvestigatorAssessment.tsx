"use client";

import { useState } from "react";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { TriStateInput } from "./TriStateInput";
import {
  INVESTIGATOR_QUESTIONS,
  defaultInvestigatorAnswers,
  summarizeInvestigatorAssessment,
  type InvestigatorAnswers,
} from "@/lib/investigatorAssessment";
import { CheckCircle2, HelpCircle, ShieldAlert, XCircle } from "lucide-react";

const STATUS_STYLE = {
  viable: { icon: CheckCircle2, color: "text-class-red", bg: "bg-class-red-bg", border: "border-class-red/30" },
  weakened: { icon: ShieldAlert, color: "text-class-yellow", bg: "bg-class-yellow-bg", border: "border-class-yellow/30" },
  excluded: { icon: XCircle, color: "text-class-blue", bg: "bg-class-blue-bg", border: "border-class-blue/30" },
  insufficient: { icon: HelpCircle, color: "text-class-gray", bg: "bg-class-gray-bg", border: "border-class-gray/30" },
} as const;

export function InvestigatorAssessment() {
  const [answers, setAnswers] = useState<InvestigatorAnswers>(defaultInvestigatorAnswers());
  const [submitted, setSubmitted] = useState(false);

  const summary = submitted ? summarizeInvestigatorAssessment(answers) : null;

  function update<K extends keyof InvestigatorAnswers>(key: K, value: InvestigatorAnswers[K]) {
    setSubmitted(false);
    setAnswers((prev) => ({ ...prev, [key]: value }));
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader
          eyebrow="Investigator assessment"
          title="Case-specific questions"
          description="These answers describe this investigation, not the reference literature. Choose Unknown where evidence does not yet exist."
        />
        <CardBody className="space-y-6">
          {INVESTIGATOR_QUESTIONS.map((q, i) => (
            <div
              key={q.key}
              className="flex flex-col gap-3 border-b border-steel-line pb-5 last:border-0 last:pb-0 sm:flex-row sm:items-center sm:justify-between"
            >
              <p className="max-w-lg text-sm font-medium text-ink">
                <span className="font-data text-ember">{i + 1}.</span> {q.question}
              </p>
              <TriStateInput
                name={q.question}
                value={answers[q.key]}
                onChange={(v) => update(q.key, v)}
                allowNotApplicable={q.allowNotApplicable}
              />
            </div>
          ))}
          <div className="flex justify-end pt-2">
            <Button onClick={() => setSubmitted(true)}>Generate investigator support summary</Button>
          </div>
        </CardBody>
      </Card>

      {summary && (
        <Card>
          <CardHeader eyebrow="Investigator support summary" title="Result" />
          <CardBody>
            {(() => {
              const style = STATUS_STYLE[summary.status];
              const Icon = style.icon;
              return (
                <span
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium uppercase tracking-wide ${style.color} ${style.bg} ${style.border}`}
                >
                  <Icon size={16} strokeWidth={2.25} aria-hidden />
                  {summary.statusLabel}
                </span>
              );
            })()}

            <div className="mt-6 border-t border-steel-line pt-4">
              <h5 className="font-data text-xs uppercase tracking-wide text-steel">
                Which answers contributed to this result
              </h5>
              <ol className="mt-3 space-y-2">
                {summary.reasoning.map((line, i) => (
                  <li key={i} className="flex gap-3 text-sm leading-relaxed text-graphite">
                    <span className="font-data text-xs text-ember">{i + 1}.</span>
                    <span>{line}</span>
                  </li>
                ))}
              </ol>
            </div>

            {summary.openItems.length > 0 && (
              <div className="mt-6 border-t border-steel-line pt-4">
                <h5 className="font-data text-xs uppercase tracking-wide text-steel">
                  Still unanswered
                </h5>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-steel">
                  {summary.openItems.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </CardBody>
        </Card>
      )}
    </div>
  );
}
