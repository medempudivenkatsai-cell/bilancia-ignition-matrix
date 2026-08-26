import { ShieldAlert } from "lucide-react";
import { DISCLAIMER_TEXT } from "@/data/legend";

export function DisclaimerBanner({ compact = false }: { compact?: boolean }) {
  return (
    <div
      role="note"
      className={`flex items-start gap-3 rounded-sm border border-ember/30 bg-ember/[0.06] text-ink ${
        compact ? "px-4 py-3 text-xs" : "px-5 py-4 text-sm"
      }`}
    >
      <ShieldAlert
        size={compact ? 16 : 18}
        className="mt-0.5 shrink-0 text-ember"
        aria-hidden
      />
      <p className="leading-relaxed">{DISCLAIMER_TEXT}</p>
    </div>
  );
}
