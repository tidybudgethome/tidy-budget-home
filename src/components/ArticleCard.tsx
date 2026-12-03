import Image from "next/image";
import Link from "next/link";
import type { PostMeta } from "@/lib/posts";
import { formatDate } from "@/lib/posts";
import CategoryBadge from "./CategoryBadge";

/**
 * variant "grid": image on top (default)
 * variant "lead": big lead story
 * variant "list": text only, for side columns
 */
export default function ArticleCard({
  post,
  priority = false,
  variant = "grid",
}: {
  post: PostMeta;
  priority?: boolean;
  variant?: "grid" | "lead" | "list";
}) {
  const draft =
    post.draft || post.scheduled ? (
      <span className="kicker ml-2 text-muted">
        {post.draft ? "· Draft" : "· Scheduled"}
      </span>
    ) : null;

  if (variant === "list") {
    return (
      <article className="border-b border-line py-5 first:pt-0 last:border-0">
        <div className="flex items-center">
          <CategoryBadge slug={post.category} />
          {draft}
        </div>
        <h3 className="mt-2 text-xl leading-snug">
          <Link href={`/blog/${post.slug}`} className="hover:text-accent">
            {post.title}
          </Link>
        </h3>
        <p className="mt-2 text-sm text-muted">
          <time dateTime={post.date}>{formatDate(post.date)}</time> ·{" "}
          {post.readingTime} min read
        </p>
      </article>
    );
  }

  const lead = variant === "lead";
  return (
    <article className="group flex h-full flex-col">
      {post.coverImage ? (
        <Link
          href={`/blog/${post.slug}`}
          className="relative block aspect-[3/2] overflow-hidden bg-panel"
          tabIndex={-1}
          aria-hidden="true"
        >
          <Image
            src={post.coverImage}
            alt=""
            fill
            priority={priority}
            sizes={
              lead
                ? "(min-width: 1024px) 760px, 100vw"
                : "(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
            }
            className="object-cover transition duration-700 group-hover:scale-[1.03]"
          />
        </Link>
      ) : (
        <div className="border-t-2 border-ink" />
      )}
      <div className={`flex flex-1 flex-col ${lead ? "pt-5" : "pt-4"}`}>
        <div className="flex items-center">
          <CategoryBadge slug={post.category} />
          {draft}
        </div>
        {lead ? (
          <h2 className="mt-3 text-3xl leading-[1.15] sm:text-[2.6rem]">
            <Link href={`/blog/${post.slug}`} className="hover:text-accent">
              {post.title}
            </Link>
          </h2>
        ) : (
          <h3 className="mt-2 text-[1.4rem] leading-snug">
            <Link href={`/blog/${post.slug}`} className="hover:text-accent">
              {post.title}
            </Link>
          </h3>
        )}
        <p
          className={`mt-2 text-ink/75 ${lead ? "text-lg" : "line-clamp-3 text-[15px]"}`}
        >
          {post.excerpt}
        </p>
        <p className="mt-3 text-sm text-muted">
          <time dateTime={post.date}>{formatDate(post.date)}</time> ·{" "}
          {post.readingTime} min read
        </p>
      </div>
    </article>
  );
}
