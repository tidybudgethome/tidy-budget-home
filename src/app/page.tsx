import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CategoryBadge from "@/components/CategoryBadge";
import ArticleCard from "@/components/ArticleCard";
import NewsletterBox from "@/components/NewsletterBox";
import AdSlot from "@/components/AdSlot";
import { SectionHeading } from "@/components/ArticleParts";
import { formatDate, getAllPosts } from "@/lib/posts";
import { categories, site } from "@/lib/site";

const promises = [
  {
    figure: "$50",
    unit: "or less",
    title: "Every setup",
    text: "Prices checked at Walmart and Dollar Tree, with the full shopping list.",
  },
  {
    figure: "15",
    unit: "minutes",
    title: "A day, at most",
    text: "Routines built for a busy weekday, not a free weekend.",
  },
  {
    figure: "$",
    unit: "per week",
    title: "Exact savings",
    text: "What you save per week or month, and how long each step takes.",
  },
  {
    figure: "4",
    unit: "people",
    title: "One real home",
    text: "Systems for a family of four in a small, lived-in house.",
  },
];

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
    types: {
      "application/rss+xml": [{ url: "/rss.xml", title: `${site.name} RSS` }],
    },
  },
};

/** Puts "save money" in the accent colour when the tagline contains it. */
function Tagline({ text }: { text: string }) {
  const key = "save money";
  const i = text.indexOf(key);
  if (i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <span className="text-accent">{key}</span>
      {text.slice(i + key.length)}
    </>
  );
}

export default function HomePage() {
  const posts = getAllPosts();
  const lead = posts.find((p) => p.featured) ?? posts[0];
  const rest = posts.filter((p) => p.slug !== lead?.slug);
  const latest = rest.slice(0, 4);
  const popular = posts.filter((p) => p.popular).slice(0, 4);

  return (
    <>
      {/* Editorial hero: warm paper band, big headline, featured story */}
      <section aria-label="Featured" className="hero border-b-4 border-ink">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="hero-in flex items-center justify-between border-b border-ink py-3 kicker text-ink">
            <span>
              {lead
                ? `Latest edition · ${formatDate(lead.date)}`
                : "First edition coming soon"}
            </span>
            <span className="hidden text-muted sm:inline">
              {posts.length} {posts.length === 1 ? "article" : "articles"} ·
              Under $50 · 15 minutes a day
            </span>
          </div>

          <div className="grid gap-12 py-10 md:py-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-center lg:gap-16">
            <div>
              <h1 className="text-[2.6rem] leading-[1.04] tracking-[-0.03em] sm:text-[3.4rem] lg:text-[3.6rem]">
                <Tagline text={site.tagline} />
              </h1>
              <p className="hero-in mt-6 max-w-xl [animation-delay:60ms] text-lg leading-relaxed text-ink/75">
                Pantry, laundry, fridge and grocery systems for busy moms. Every
                setup comes with a shopping list, the real cost and the time it
                takes.
              </p>
              <div className="hero-in mt-8 flex flex-wrap items-center [animation-delay:140ms] gap-x-6 gap-y-4">
                {lead ? (
                  <Link
                    href={`/blog/${lead.slug}`}
                    className="kicker bg-ink px-6 py-3.5 text-white transition hover:bg-accent"
                  >
                    Start reading
                  </Link>
                ) : null}
                <Link
                  href="/blog"
                  className="kicker border-b border-ink pb-0.5 hover:border-accent hover:text-accent"
                >
                  All articles
                </Link>
              </div>
              <ul className="hero-in mt-10 flex flex-wrap gap-2 [animation-delay:220ms] border-t border-line pt-5">
                {categories.map((c) => (
                  <li key={c.slug}>
                    <Link
                      href={`/category/${c.slug}`}
                      className="kicker inline-block border border-ink/20 px-3 py-1.5 text-ink transition hover:border-accent hover:text-accent"
                    >
                      {c.short}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {lead ? (
              <article className="group">
                {lead.coverImage ? (
                  <Link
                    href={`/blog/${lead.slug}`}
                    tabIndex={-1}
                    aria-hidden="true"
                    className="relative block aspect-[4/3] overflow-hidden bg-line"
                  >
                    <Image
                      src={lead.coverImage}
                      alt=""
                      fill
                      priority
                      sizes="(min-width: 1024px) 520px, 100vw"
                      className="object-cover transition duration-700 group-hover:scale-[1.03]"
                    />
                    <span className="kicker absolute left-0 top-0 bg-paper px-3 py-2 text-ink">
                      Featured
                    </span>
                  </Link>
                ) : (
                  <p className="kicker border-t-2 border-ink pt-3 text-ink">
                    Featured
                  </p>
                )}
                <div className="pt-5">
                  <CategoryBadge slug={lead.category} />
                  <h2 className="mt-2 text-2xl leading-snug sm:text-[1.9rem]">
                    <Link
                      href={`/blog/${lead.slug}`}
                      className="hover:text-accent"
                    >
                      {lead.title}
                    </Link>
                  </h2>
                  <p className="mt-2 line-clamp-2 text-ink/75">
                    {lead.excerpt}
                  </p>
                  <p className="mt-3 text-sm text-muted">
                    <time dateTime={lead.date}>{formatDate(lead.date)}</time> ·{" "}
                    {lead.readingTime} min read
                  </p>
                </div>
              </article>
            ) : null}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Latest row */}
        {latest.length ? (
          <section aria-labelledby="latest-heading" className="mt-14">
            <SectionHeading id="latest-heading" title="Latest" href="/blog" />
            <div className="grid gap-x-8 sm:grid-cols-2 lg:grid-cols-4">
              {latest.map((p) => (
                <div
                  key={p.slug}
                  className="border-t border-line pt-5 sm:border-0 sm:pt-0"
                >
                  <ArticleCard post={p} variant="list" />
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {/* Search */}
        <section aria-label="Search" className="border-b border-line py-10">
          <form
            action="/search"
            method="get"
            role="search"
            className="mx-auto flex max-w-xl border-b-2 border-ink"
          >
            <label htmlFor="home-search" className="sr-only">
              Search articles
            </label>
            <input
              id="home-search"
              type="search"
              name="q"
              placeholder="Search pantry, laundry, grocery budget…"
              className="min-w-0 flex-1 bg-transparent py-3 font-display text-xl outline-none placeholder:text-muted"
            />
            <button
              type="submit"
              className="kicker px-2 text-ink hover:text-accent"
            >
              Search
            </button>
          </form>
        </section>

        {/* One row per category */}
        {categories.map((c) => {
          const inCat = posts.filter((p) => p.category === c.slug).slice(0, 3);
          if (!inCat.length) return null;
          return (
            <section
              key={c.slug}
              aria-labelledby={`sec-${c.slug}`}
              className="mt-16"
            >
              <SectionHeading
                id={`sec-${c.slug}`}
                title={c.name}
                href={`/category/${c.slug}`}
              />
              <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
                {inCat.map((p) => (
                  <ArticleCard key={p.slug} post={p} />
                ))}
              </div>
            </section>
          );
        })}

        <AdSlot slot={site.adSlots.feed} minHeight={250} />

        {/* Start here */}
        {popular.length ? (
          <section aria-labelledby="start-heading" className="mt-16">
            <SectionHeading id="start-heading" title="Start here" />
            <ol className="grid gap-x-10 sm:grid-cols-2">
              {popular.map((p, i) => (
                <li key={p.slug} className="border-b border-line">
                  <Link
                    href={`/blog/${p.slug}`}
                    className="group flex gap-5 py-5"
                  >
                    <span className="font-display text-4xl leading-none text-accent">
                      {i + 1}
                    </span>
                    <span>
                      <span className="block font-display text-xl leading-snug group-hover:text-accent">
                        {p.title}
                      </span>
                      <span className="mt-1 block text-sm text-muted">
                        {p.readingTime} min read
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ol>
          </section>
        ) : null}

        {/* What this blog is */}
        <section
          aria-labelledby="why-heading"
          className="mt-24 grid gap-10 border-t-2 border-ink pt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] lg:gap-16"
        >
          <div>
            <p className="kicker text-accent">Our promise</p>
            <h2
              id="why-heading"
              className="mt-3 text-[2.2rem] leading-[1.08] tracking-[-0.03em] sm:text-5xl"
            >
              What every article gives you.
            </h2>
            <p className="mt-5 max-w-sm text-[17px] leading-relaxed text-ink/75">
              No vague tips. Every system comes with a price, a time and a
              shopping list you can take to the store.
            </p>
            <Link
              href="/about"
              className="kicker mt-8 inline-block border-b border-ink pb-0.5 hover:border-accent hover:text-accent"
            >
              About Tidy Budget Home →
            </Link>
          </div>

          <dl className="grid border-l border-t border-line sm:grid-cols-2">
            {promises.map((p) => (
              <div
                key={p.title}
                className="border-b border-r border-line p-6 sm:p-8"
              >
                <dt>
                  <span className="flex items-baseline gap-2">
                    <span className="font-display text-6xl font-bold leading-none tracking-[-0.04em] text-ink">
                      {p.figure}
                    </span>
                    <span className="kicker text-accent">{p.unit}</span>
                  </span>
                  <span className="mt-5 block font-display text-xl text-ink">
                    {p.title}
                  </span>
                </dt>
                <dd className="mt-2 text-[16px] leading-relaxed text-ink/70">
                  {p.text}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="mt-16">
          <NewsletterBox />
        </div>
      </div>
    </>
  );
}
