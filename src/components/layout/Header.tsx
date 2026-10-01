import Link from "next/link";
import { FlaskConical } from "lucide-react";
import { VERSION_LABEL } from "@/data";

const NAV = [
  { href: "/evaluate", label: "Compare" },
  { href: "/matrix", label: "Matrix Builder" },
  { href: "/workspace", label: "Workspace" },
  { href: "/research", label: "Research Evidence" },
  { href: "/sources", label: "Sources & Coverage" },
  { href: "/about", label: "Methodology" },
];

export function Header() {
  return (
    <header className="border-b border-steel-line bg-ink text-paper">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2.5">
          <FlaskConical size={20} className="text-ember" aria-hidden />
          <span className="font-data text-sm uppercase tracking-[0.14em]">
            Ignition Source–Fuel Evaluation Tool
          </span>
          <span className="rounded-full border border-ember/40 bg-ember/10 px-2 py-0.5 font-data text-[10px] uppercase tracking-wide text-ember">
            {VERSION_LABEL}
          </span>
        </Link>
        <nav aria-label="Primary" className="hidden gap-6 sm:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-paper/80 transition-colors hover:text-paper"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
      {/* Mobile nav */}
      <nav
        aria-label="Primary"
        className="flex gap-4 overflow-x-auto border-t border-paper/10 px-6 py-2 sm:hidden"
      >
        {NAV.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="shrink-0 text-xs uppercase tracking-wide text-paper/80"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
