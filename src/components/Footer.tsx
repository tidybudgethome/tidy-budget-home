import Link from "next/link";
import { LogoMark } from "./Logo";
import { categories, site } from "@/lib/site";

const columns = [
  {
    title: "Sections",
    links: [
      ...categories.map((c) => ({
        href: `/category/${c.slug}`,
        label: c.short,
      })),
      { href: "/blog", label: "All Articles" },
    ],
  },
  {
    title: "About",
    links: [
      { href: "/about", label: "About Us" },
      { href: "/contact", label: "Contact" },
      { href: "/disclosure", label: "Affiliate Disclosure" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/privacy", label: "Privacy Policy" },
      { href: "/terms", label: "Terms of Use" },
      { href: "/disclaimer", label: "Disclaimer" },
    ],
  },
];

const icon =
  "flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white/85 transition hover:border-accent hover:bg-accent hover:text-white";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-24 overflow-hidden bg-[#141414] text-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Closing statement */}
        <div className="flex flex-col gap-8 border-b border-white/15 py-14 md:flex-row md:items-end md:justify-between md:py-16">
          <p className="max-w-2xl font-display text-3xl leading-[1.12] tracking-[-0.025em] text-white sm:text-[2.6rem]">
            A tidier home and a smaller grocery bill,{" "}
            <span className="text-accent">one small system at a time.</span>
          </p>
          <Link
            href="/blog"
            className="kicker inline-flex shrink-0 items-center gap-2 self-start border border-white/40 px-6 py-3.5 text-white transition hover:border-accent hover:bg-accent md:self-auto"
          >
            Browse all articles <span aria-hidden="true">→</span>
          </Link>
        </div>

        {/* Brand + link columns */}
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 py-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="col-span-2 md:col-span-1">
            <Link
              href="/"
              aria-label="Tidy Budget Home, go to homepage"
              className="inline-flex items-center gap-3"
            >
              <LogoMark size={40} />
              <span className="font-display text-xl leading-none text-white">
                Tidy Budget Home
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-white/60">
              {site.tagline}
            </p>
            <p className="mt-3 text-[13px] text-white/40">
              Prices checked at Walmart and Dollar Tree.
            </p>
          </div>
          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <p className="kicker text-white/40">{col.title}</p>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-[15px] text-white/85 transition hover:text-accent"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col-reverse gap-6 border-t border-white/15 py-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[13px] text-white/45">
            © {year} {site.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            {site.pinterestUrl ? (
              <a
                href={site.pinterestUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Pinterest"
                className={icon}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-[18px] w-[18px]"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 2a10 10 0 0 0-3.64 19.31c-.09-.79-.17-2 .03-2.86l1.2-5.1s-.3-.61-.3-1.52c0-1.42.82-2.48 1.85-2.48.87 0 1.29.65 1.29 1.44 0 .88-.56 2.19-.85 3.4-.24 1.02.51 1.85 1.51 1.85 1.81 0 3.2-1.91 3.2-4.66 0-2.44-1.75-4.14-4.25-4.14-2.9 0-4.6 2.17-4.6 4.42 0 .88.34 1.82.76 2.33.08.1.1.19.07.29l-.28 1.15c-.05.19-.15.23-.34.14-1.27-.59-2.06-2.44-2.06-3.93 0-3.2 2.33-6.14 6.7-6.14 3.52 0 6.25 2.5 6.25 5.85 0 3.49-2.2 6.3-5.25 6.3-1.03 0-2-.53-2.32-1.16l-.63 2.4c-.23.88-.85 1.98-1.26 2.65A10 10 0 1 0 12 2Z" />
                </svg>
              </a>
            ) : null}
            {site.contactEmail ? (
              <a
                href={`mailto:${site.contactEmail}`}
                aria-label="Email"
                className={icon}
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-[18px] w-[18px]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3.5 6 8.5 7 8.5-7" />
                </svg>
              </a>
            ) : null}
            <a href="/rss.xml" aria-label="RSS feed" className={icon}>
              <svg
                viewBox="0 0 24 24"
                className="h-[17px] w-[17px]"
                fill="currentColor"
                aria-hidden="true"
              >
                <circle cx="6" cy="18" r="2" />
                <path d="M4 10.5a9.5 9.5 0 0 1 9.5 9.5h-2.6A6.9 6.9 0 0 0 4 13.1v-2.6Zm0-5.5A15 15 0 0 1 19 20h-2.6A12.4 12.4 0 0 0 4 7.6V5Z" />
              </svg>
            </a>
          </div>
        </div>

        {/* Giant wordmark */}
        <div
          aria-hidden="true"
          className="pointer-events-none select-none pb-6"
        >
          <svg viewBox="0 0 1000 66" className="block w-full">
            <text
              x="0"
              y="60"
              textLength="1000"
              lengthAdjust="spacing"
              fill="#b5523b"
              style={{
                fontFamily: "var(--font-archivo), Arial, sans-serif",
                fontSize: 76,
                fontWeight: 800,
                fontVariationSettings: "'wdth' 125",
              }}
            >
              TIDY BUDGET HOME
            </text>
          </svg>
        </div>
      </div>
    </footer>
  );
}
