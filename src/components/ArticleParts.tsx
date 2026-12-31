import Image from "next/image";
import Link from "next/link";
import type { PostMeta } from "@/lib/posts";
import { author } from "@/lib/site";

/**
 * Full author box: circular photo, name, role and bio. Used at the end of
 * every article and on the About page (where the name is not a link).
 * On phones the bio drops below the photo and name; from sm up it sits beside the photo.
 */
export function AuthorBox({
  label = "Written by",
  linkName = true,
  className = "mt-14",
}: {
  label?: string;
  linkName?: boolean;
  className?: string;
}) {
  return (
    <section
      aria-label={`About the author, ${author.name}`}
      className={`grid grid-cols-[auto_minmax(0,1fr)] items-center gap-x-5 gap-y-4 bg-panel px-6 py-6 sm:items-start sm:gap-x-7 sm:px-8 sm:py-8 ${className}`}
    >
      <Image
        src={author.image}
        alt={author.name}
        width={112}
        height={112}
        className="size-20 shrink-0 rounded-full object-cover sm:row-span-2 sm:size-28"
      />
      <div>
        <p className="kicker text-accent">{label}</p>
        <p className="mt-1.5 font-display text-2xl leading-tight text-ink">
          {linkName ? (
            <Link href={author.profilePath} className="hover:text-accent">
              {author.name}
            </Link>
          ) : (
            author.name
          )}
        </p>
        <p className="mt-1 text-sm leading-snug text-muted">{author.jobTitle}</p>
      </div>
      <p className="col-span-2 text-[15px] leading-relaxed text-ink/80 sm:col-span-1 sm:col-start-2">{author.bio}</p>
    </section>
  );
}

export function PrevNext({ prev, next }: { prev?: PostMeta; next?: PostMeta }) {
  if (!prev && !next) return null;
  return (
    <nav aria-label="More articles" className="no-print mt-12 grid gap-6 border-t border-line pt-6 sm:grid-cols-2">
      {prev ? (
        <Link href={`/blog/${prev.slug}`} className="group">
          <span className="kicker text-muted">Previous</span>
          <span className="mt-1 block font-display text-lg leading-snug group-hover:text-accent">{prev.title}</span>
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link href={`/blog/${next.slug}`} className="group sm:text-right">
          <span className="kicker text-muted">Next</span>
          <span className="mt-1 block font-display text-lg leading-snug group-hover:text-accent">{next.title}</span>
        </Link>
      ) : null}
    </nav>
  );
}

export function Breadcrumbs({ items }: { items: { name: string; href?: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-[13px] text-muted">
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((item, i) => (
          <li key={item.name} className="flex items-center gap-1.5">
            {i > 0 ? <span aria-hidden="true">/</span> : null}
            {item.href ? (
              <Link href={item.href} className="hover:text-ink">{item.name}</Link>
            ) : (
              <span aria-current="page" className="text-ink/70">{item.name}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function SectionHeading({ title, href, id }: { title: string; href?: string; id?: string }) {
  return (
    <div className="mb-8 flex items-baseline justify-between gap-4 border-t-2 border-ink pt-3">
      <h2 id={id} className="text-[1.7rem]">{title}</h2>
      {href ? (
        <Link href={href} className="kicker shrink-0 text-ink hover:text-accent">
          See all →
        </Link>
      ) : null}
    </div>
  );
}

export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
