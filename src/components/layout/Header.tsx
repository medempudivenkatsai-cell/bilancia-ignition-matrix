import Link from "next/link";
import { Flame } from "lucide-react";

const NAV = [
  { href: "/evaluate", label: "Start Evaluation" },
  { href: "/matrix", label: "Matrix Explorer" },
  { href: "/about", label: "Methodology" },
];

export function Header() {
  return (
    <header className="border-b border-steel-line bg-ink text-paper">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2.5">
          <Flame size={20} className="text-ember" aria-hidden />
          <span className="font-data text-sm uppercase tracking-[0.16em]">
            Bilancia Ignition Matrix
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
