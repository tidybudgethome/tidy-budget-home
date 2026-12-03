import type { Metadata } from "next";
import { Suspense } from "react";
import { Breadcrumbs } from "@/components/ArticleParts";
import SearchClient from "./SearchClient";

export const metadata: Metadata = {
  title: "Search",
  description: "Search Tidy Budget Home articles by topic, room or money-saving idea.",
  alternates: { canonical: "/search" },
  robots: { index: false, follow: true },
};

export default function SearchPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Search" }]} />
      <h1 className="mt-4 text-4xl">Search articles</h1>
      <Suspense fallback={<p className="mt-6">Loading search…</p>}>
        <SearchClient />
      </Suspense>
    </div>
  );
}
