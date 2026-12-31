import type { ReactNode } from "react";
import { Breadcrumbs } from "./ArticleParts";

export default function PageShell({
  title,
  intro,
  updated,
  lead,
  children,
}: {
  title: string;
  intro?: string;
  updated?: string;
  /** Rendered between the intro and the body, outside the .prose styles. */
  lead?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: title }]} />
      <h1 className="mt-6 border-b border-ink pb-6 text-4xl sm:text-5xl">{title}</h1>
      {intro ? <p className="mt-4 text-lg text-ink/75">{intro}</p> : null}
      {updated ? <p className="mt-2 text-sm text-muted">Last updated: {updated}</p> : null}
      {lead}
      <div className="prose mt-8">{children}</div>
    </div>
  );
}
