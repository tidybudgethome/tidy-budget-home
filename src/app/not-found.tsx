import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center sm:px-6">
      <p className="font-display text-7xl text-accent">404</p>
      <h1 className="mt-4 text-3xl sm:text-4xl">This page got tidied away</h1>
      <p className="mt-4 text-lg text-ink/75">
        We could not find that page. Try searching, or start from one of these.
      </p>
      <form action="/search" method="get" role="search" className="mx-auto mt-8 flex max-w-md border-b-2 border-ink">
        <label htmlFor="nf-search" className="sr-only">Search articles</label>
        <input id="nf-search" type="search" name="q" placeholder="Search articles" className="min-w-0 flex-1 bg-transparent py-3 font-display text-lg outline-none placeholder:text-muted" />
        <button type="submit" className="bg-ink px-5 py-2.5 text-sm font-semibold uppercase tracking-wider text-paper hover:bg-accent">Search</button>
      </form>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="bg-ink px-6 py-3 text-sm font-semibold uppercase tracking-wider text-paper hover:bg-accent">Go home</Link>
        <Link href="/blog" className="border border-ink px-6 py-3 text-sm font-semibold uppercase tracking-wider text-ink hover:border-accent hover:text-accent">All articles</Link>
      </div>
    </div>
  );
}
