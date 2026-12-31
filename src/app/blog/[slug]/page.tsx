import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArticleCard from "@/components/ArticleCard";
import AdSlot from "@/components/AdSlot";
import CategoryBadge from "@/components/CategoryBadge";
import NewsletterBox from "@/components/NewsletterBox";
import { AuthorBox, JsonLd, PrevNext, SectionHeading } from "@/components/ArticleParts";
import Toc from "@/components/Toc";
import { ReadingProgress, ShareButtons } from "@/components/ClientBits";
import {
  extractFaqs,
  extractHeadings,
  formatDate,
  getAdjacentPosts,
  getAllPosts,
  getPost,
  getRelatedPosts,
  splitAtMiddle,
} from "@/lib/posts";
import { renderMdx } from "@/lib/mdx";
import { absoluteUrl, author, getCategory, site } from "@/lib/site";

// Static export needs at least one path; this placeholder renders a 404.
const EMPTY = "__no-posts-yet__";

export function generateStaticParams() {
  const posts = getAllPosts();
  return posts.length ? posts.map((p) => ({ slug: p.slug })) : [{ slug: EMPTY }];
}

export const dynamicParams = false;

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  const url = `/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.excerpt,
    keywords: post.keywords,
    authors: [{ name: author.name, url: absoluteUrl(author.profilePath) }],
    alternates: { canonical: url },
    robots: post.draft || post.scheduled ? { index: false, follow: false } : undefined,
    openGraph: {
      type: "article",
      url,
      title: post.title,
      description: post.excerpt,
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: [author.name],
      section: post.categoryName,
      tags: post.keywords,
      images: [{ url: post.coverImage || site.defaultOgImage, width: 1200, height: 675, alt: post.coverAlt }],
    },
    twitter: { card: "summary_large_image", title: post.title, description: post.excerpt, images: [post.coverImage || site.defaultOgImage] },
  };
}

export default async function ArticlePage({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = slug === EMPTY ? undefined : getPost(slug);
  if (!post) notFound();

  const category = getCategory(post.category)!;
  const [firstHalf, secondHalf] = splitAtMiddle(post.content);
  const headings = extractHeadings([firstHalf, secondHalf]);
  const [partOne, partTwo] = await Promise.all([renderMdx(firstHalf), renderMdx(secondHalf)]);
  const related = getRelatedPosts(post);
  const { prev, next } = getAdjacentPosts(post.slug);
  const url = absoluteUrl(`/blog/${post.slug}`);
  const faqs = extractFaqs(post.content);
  const image = absoluteUrl(post.coverImage || site.defaultOgImage);

  return (
    <>
      <ReadingProgress />
      <article className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <header className="mx-auto max-w-3xl text-center">
          <div className="flex items-center justify-center gap-3">
            <CategoryBadge slug={post.category} />
            {post.draft || post.scheduled ? <span className="kicker text-muted">{post.draft ? "· Draft, not on the live site" : `· Scheduled, goes live ${formatDate(post.date)}`}</span> : null}
          </div>
          <h1 className="mt-4 text-4xl leading-[1.1] sm:text-[3.4rem]">{post.title}</h1>
          <p className="mx-auto mt-5 max-w-2xl font-display text-xl leading-snug text-ink/70">{post.excerpt}</p>
          <div className="mt-6 flex items-center justify-center gap-3 text-sm text-muted">
            <Image
              src={author.image}
              alt=""
              width={44}
              height={44}
              loading="eager"
              className="size-11 shrink-0 rounded-full object-cover"
            />
            <div className="text-left leading-snug">
              <p>
                Written by{" "}
                <Link href={author.profilePath} className="font-medium text-ink hover:text-accent">
                  {author.name}
                </Link>
              </p>
              <p className="mt-0.5">
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                {post.updated && post.updated !== post.date ? (
                  <>
                    <span className="mx-1.5">·</span>Updated <time dateTime={post.updated}>{formatDate(post.updated)}</time>
                  </>
                ) : null}
                <span className="mx-1.5">·</span>
                {post.readingTime} min read
              </p>
            </div>
          </div>
        </header>

        {post.coverImage ? (
          <figure className="relative mx-auto mt-10 aspect-[3/2] max-w-5xl overflow-hidden bg-panel">
            <Image src={post.coverImage} alt={post.coverAlt} fill priority sizes="(min-width: 1024px) 1024px, 100vw" className="object-cover" />
          </figure>
        ) : null}

        <div className="mx-auto mt-12 grid max-w-6xl gap-12 lg:grid-cols-[240px_minmax(0,1fr)]">
          <aside className="hidden lg:block">
            <div className="sticky top-8 space-y-10">
              <Toc headings={headings} variant="sidebar" />
              <AdSlot slot={site.adSlots.sidebar} minHeight={600} />
            </div>
          </aside>

          <div className="mx-auto w-full max-w-[42rem]">
            <div className="lg:hidden">
              <Toc headings={headings} variant="inline" />
            </div>
            <div className="prose">{partOne}</div>
            {partTwo ? (
              <>
                <AdSlot slot={site.adSlots.inArticle} />
                <NewsletterBox compact />
                <div className="prose">{partTwo}</div>
              </>
            ) : null}
            <AdSlot slot={site.adSlots.inArticle} />

            <div className="mt-12 border-t border-line pt-6">
              <ShareButtons url={url} title={post.title} image={image} />
            </div>
            <AuthorBox />
            <PrevNext prev={prev} next={next} />
          </div>
        </div>
      </article>

      {related.length ? (
        <section aria-labelledby="related-heading" className="no-print mx-auto mt-16 max-w-6xl px-4 sm:px-6">
          <SectionHeading id="related-heading" title="Keep reading" />
          <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((p) => (
              <ArticleCard key={p.slug} post={p} />
            ))}
          </div>
        </section>
      ) : null}

      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            headline: post.title,
            description: post.excerpt,
            image: [image],
            datePublished: post.date,
            dateModified: post.updated ?? post.date,
            author: {
              "@type": "Person",
              name: author.name,
              jobTitle: author.jobTitle,
              image: absoluteUrl(author.image),
              description: author.bio,
              url: absoluteUrl(author.profilePath),
            },
            publisher: { "@id": `${site.url}/#organization` },
            mainEntityOfPage: { "@type": "WebPage", "@id": url },
            articleSection: post.categoryName,
            keywords: post.keywords.join(", "),
            inLanguage: "en-US",
          },
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: "Home", item: site.url },
              { "@type": "ListItem", position: 2, name: category.name, item: absoluteUrl(`/category/${category.slug}`) },
              { "@type": "ListItem", position: 3, name: post.title, item: url },
            ],
          },
          ...(faqs.length >= 2
            ? [
                {
                  "@context": "https://schema.org",
                  "@type": "FAQPage",
                  mainEntity: faqs.map((f) => ({
                    "@type": "Question",
                    name: f.question,
                    acceptedAnswer: { "@type": "Answer", text: f.answer },
                  })),
                },
              ]
            : []),
        ]}
      />
    </>
  );
}
