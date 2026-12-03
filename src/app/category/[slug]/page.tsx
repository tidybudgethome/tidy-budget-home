import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleCard from "@/components/ArticleCard";
import { Breadcrumbs, JsonLd } from "@/components/ArticleParts";
import { getPostsByCategory } from "@/lib/posts";
import { absoluteUrl, categories, getCategory, site } from "@/lib/site";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/category/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const cat = getCategory(slug);
  if (!cat) return {};
  const posts = getPostsByCategory(slug);
  return {
    title: cat.name,
    description: cat.description,
    alternates: { canonical: `/category/${cat.slug}` },
    // Keep empty categories out of Google until they have articles (avoids thin pages).
    robots: posts.some((p) => !p.draft && !p.scheduled) ? undefined : { index: false, follow: true },
    openGraph: { title: cat.name, description: cat.description, url: `/category/${cat.slug}` },
  };
}

const chip = "kicker border-b pb-1";

export default async function CategoryPage({ params }: PageProps<"/category/[slug]">) {
  const { slug } = await params;
  const cat = getCategory(slug);
  if (!cat) notFound();
  const posts = getPostsByCategory(slug);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Blog", href: "/blog" }, { name: cat.name }]} />
      <header className="mt-6 border-b border-ink pb-6">
        <p className="kicker text-accent">Section</p>
        <h1 className="mt-2 text-4xl sm:text-5xl">{cat.name}</h1>
        <p className="mt-3 max-w-2xl text-lg text-ink/75">{cat.description}</p>
        <nav aria-label="Other sections" className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
          <Link href="/blog" className={`${chip} border-transparent text-muted hover:text-ink`}>All</Link>
          {categories.map((c) =>
            c.slug === cat.slug ? (
              <span key={c.slug} className={`${chip} border-ink text-ink`}>{c.name}</span>
            ) : (
              <Link key={c.slug} href={`/category/${c.slug}`} className={`${chip} border-transparent text-muted hover:text-ink`}>
                {c.name}
              </Link>
            ),
          )}
        </nav>
      </header>

      {posts.length ? (
        <div className="mt-12 grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((p, i) => (
            <ArticleCard key={p.slug} post={p} priority={i < 3} />
          ))}
        </div>
      ) : (
        <p className="mt-12 text-muted">
          Articles for this section are on the way. <Link href="/blog" className="underline">See all articles</Link>.
        </p>
      )}

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          name: cat.name,
          description: cat.description,
          url: absoluteUrl(`/category/${cat.slug}`),
          isPartOf: { "@id": `${site.url}/#website` },
        }}
      />
    </div>
  );
}
