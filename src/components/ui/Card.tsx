import type { ReactNode } from "react";

export function Card({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`rounded-md border border-steel-line bg-paper shadow-[0_1px_0_rgba(18,22,28,0.04)] ${className}`}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="border-b border-steel-line px-6 py-5">
      {eyebrow && (
        <p className="font-data text-xs uppercase tracking-[0.18em] text-ember mb-1">
          {eyebrow}
        </p>
      )}
      <h3 className="text-xl text-ink">{title}</h3>
      {description && (
        <p className="mt-1 text-sm text-steel leading-relaxed">{description}</p>
      )}
    </div>
  );
}

export function CardBody({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`px-6 py-5 ${className}`}>{children}</div>;
}
