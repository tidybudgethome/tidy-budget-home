import Link from "next/link";
import Logo from "./Logo";
import { categories } from "@/lib/site";

const SearchIcon = () => (
  <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <circle cx="11" cy="11" r="7" />
    <path d="m20 20-3.5-3.5" strokeLinecap="round" />
  </svg>
);

const navLink = "py-1 text-[13px] font-medium uppercase tracking-[0.12em] text-ink hover:text-accent";

// Magazine masthead. Pure HTML/CSS (mobile menu uses <details>), no JavaScript.
export default function Header() {
  return (
    <header className="border-b border-line bg-paper">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Masthead */}
        <div className="flex items-center justify-between py-5 md:justify-center md:py-7">
          <Link href="/" aria-label="Tidy Budget Home, go to homepage">
            <span className="md:hidden"><Logo /></span>
            <span className="hidden md:inline"><Logo size="lg" /></span>
          </Link>

          {/* Mobile controls */}
          <div className="flex items-center gap-4 md:hidden">
            <Link href="/search" aria-label="Search articles" className="text-ink">
              <SearchIcon />
            </Link>
            <details className="group">
              <summary className="cursor-pointer text-[13px] font-medium uppercase tracking-[0.12em]" aria-label="Open menu">
                Menu
              </summary>
              <nav aria-label="Mobile" className="absolute inset-x-0 z-40 mt-5 border-y border-line bg-paper px-4 py-2">
                {[
                  { href: "/", label: "Home" },
                  { href: "/blog", label: "All Articles" },
                  ...categories.map((c) => ({ href: `/category/${c.slug}`, label: c.name })),
                  { href: "/about", label: "About" },
                  { href: "/contact", label: "Contact" },
                ].map((l) => (
                  <Link key={l.href} href={l.href} className="block border-b border-line py-3 last:border-0">
                    {l.label}
                  </Link>
                ))}
              </nav>
            </details>
          </div>
        </div>

        {/* Desktop section nav */}
        <nav aria-label="Main" className="hidden items-center justify-center gap-8 border-t border-line py-3 md:flex">
          <Link href="/" className={navLink}>Home</Link>
          <Link href="/blog" className={navLink}>All Articles</Link>
          {categories.map((c) => (
            <Link key={c.slug} href={`/category/${c.slug}`} className={navLink}>
              {c.short}
            </Link>
          ))}
          <Link href="/about" className={navLink}>About</Link>
          <Link href="/search" aria-label="Search articles" className="text-ink hover:text-accent">
            <SearchIcon />
          </Link>
        </nav>
      </div>
    </header>
  );
}
