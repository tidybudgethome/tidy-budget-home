"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useMemo, useState } from "react";

type Entry = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  coverImage: string;
  date: string;
  keywords: string;
  text: string;
};

function score(entry: Entry, terms: string[]): number {
  let total = 0;
  const title = entry.title.toLowerCase();
  const meta = `${entry.excerpt} ${entry.keywords} ${entry.category}`.toLowerCase();
  const body = entry.text.toLowerCase();
  for (const t of terms) {
    if (title.includes(t)) total += 10;
    else if (meta.includes(t)) total += 4;
    else if (body.includes(t)) total += 1;
    else return 0; // every word must match somewhere
  }
  return total;
}

export default function SearchClient() {
  const params = useSearchParams();
  const router = useRouter();
  const initial = params.get("q") ?? "";
  const [query, setQuery] = useState(initial);
  const [index, setIndex] = useState<Entry[] | null>(null);

  useEffect(() => {
    fetch("/search-index.json")
      .then((r) => r.json())
      .then(setIndex)
      .catch(() => setIndex([]));
  }, []);

  const results = useMemo(() => {
    const terms = query.toLowerCase().split(/\s+/).filter((t) => t.length > 1);
    if (!index || !terms.length) return [];
    return index
      .map((e) => ({ e, s: score(e, terms) }))
      .filter((r) => r.s > 0)
      .sort((a, b) => b.s - a.s)
      .map((r) => r.e);
  }, [index, query]);

  return (
    <div className="mt-6">
      <form
        role="search"
        onSubmit={(e) => {
          e.preventDefault();
          router.replace(`/search?q=${encodeURIComponent(query)}`);
        }}
        className="flex border-b-2 border-ink"
      >
        <label htmlFor="search-input" className="sr-only">Search</label>
        <input
          id="search-input"
          type="search"
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Pantry, laundry, grocery budget…"
          className="min-w-0 flex-1 bg-transparent py-3 font-display text-xl outline-none placeholder:text-muted"
        />
        <button type="submit" className="bg-ink px-5 py-2.5 text-sm font-semibold uppercase tracking-wider text-paper hover:bg-accent">Search</button>
      </form>

      {query.trim().length > 1 ? (
        <p className="mt-6 text-muted" aria-live="polite">
          {index === null ? "Searching…" : `${results.length} result${results.length === 1 ? "" : "s"} for “${query.trim()}”`}
        </p>
      ) : null}

      <ul className="mt-4 space-y-4">
        {results.map((r) => (
          <li key={r.slug}>
            <Link href={`/blog/${r.slug}`} className="group flex gap-5 border-b border-line py-5">
              {r.coverImage ? (
                <div className="relative hidden aspect-[3/2] w-40 shrink-0 overflow-hidden bg-panel sm:block">
                  <Image src={r.coverImage} alt="" fill sizes="160px" className="object-cover" />
                </div>
              ) : null}
              <div>
                <p className="kicker text-accent">{r.category}</p>
                <p className="mt-1 font-display text-xl group-hover:text-accent">{r.title}</p>
                <p className="mt-1 line-clamp-2 text-ink/75">{r.excerpt}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
