import type { Metadata } from "next";
import Link from "next/link";
import ArticleCard from "@/components/ArticleCard";
import { getAllPosts } from "@/lib/posts";
import { categories } from "@/lib/site";

export const metadata: Metadata = {
  title: "All Articles",
  description:
    "Every Tidy Budget Home article: pantry and grocery savings, 10 to 15 minute daily systems and simple family budgeting.",
  alternates: { canonical: "/blog" },
};

const chip = "kicker border-b pb-1";

export default function BlogPage() {
  const posts = getAllPosts();
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <header className="border-b border-ink pb-6">
        <h1 className="text-4xl sm:text-5xl">All Articles</h1>
        <p className="mt-3 max-w-2xl text-lg text-ink/75">
          Simple home systems with real prices, exact steps and the money you can save. Newest first.
        </p>
        <nav aria-label="Filter by category" className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
          <span className={`${chip} border-ink text-ink`}>All</span>
          {categories.map((c) => (
            <Link key={c.slug} href={`/category/${c.slug}`} className={`${chip} border-transparent text-muted hover:text-ink`}>
              {c.name}
            </Link>
          ))}
        </nav>
      </header>

      {posts.length ? (
        <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p, i) => (
            <ArticleCard key={p.slug} post={p} priority={i < 3} />
          ))}
        </div>
      ) : (
        <p className="mt-12 text-muted">New articles are on the way.</p>
      )}
    </div>
  );
}
