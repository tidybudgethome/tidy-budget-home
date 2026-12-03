import Link from "next/link";
import type { PostMeta } from "@/lib/posts";
import { LogoMark } from "./Logo";

export function AuthorBox() {
  return (
    <section className="mt-14 flex gap-5 border-t border-ink pt-6">
      <LogoMark size={56} />
      <div>
        <p className="kicker text-muted">Written by</p>
        <p className="mt-1 font-display text-xl">Tidy Budget Home</p>
        <p className="mt-2 text-[15px] leading-relaxed text-ink/75">
          Simple home systems for busy moms. Every setup is under $50 and every routine takes 10 to 15 minutes.
          Prices are checked at Walmart and Dollar Tree.{" "}
          <Link href="/about" className="underline decoration-accent underline-offset-2 hover:text-accent">
            About us
          </Link>
        </p>
      </div>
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
