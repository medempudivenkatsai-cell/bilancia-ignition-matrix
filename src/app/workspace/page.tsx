import type { Metadata } from "next";
import { WorkspaceApp } from "@/components/workspace/WorkspaceApp";

export const metadata: Metadata = {
  title: "Investigator Workspace | Ignition Source-Fuel Evaluation Tool",
};

export default function WorkspacePage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-12">
      <p className="font-data text-xs uppercase tracking-[0.18em] text-ember">Investigator Workspace</p>
      <h1 className="mt-2 text-3xl text-ink">Cases &amp; hypotheses</h1>
      <p className="mt-3 max-w-2xl text-steel">
        Structure your reasoning across multiple candidate hypotheses, each with its own evidence and
        determination. The application never calculates a cause, probability, or competency — you record
        your own determination for each hypothesis.
      </p>
      <div className="mt-6 rounded-sm border border-ember/30 bg-ember/[0.06] px-4 py-3 text-sm text-graphite">
        Case information is stored locally in this browser and is not transmitted to a server.
      </div>
      <div className="mt-8">
        <WorkspaceApp />
      </div>
    </div>
  );
}
