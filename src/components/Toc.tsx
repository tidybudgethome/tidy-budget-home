"use client";

import { useEffect, useRef, useState } from "react";
import type { Heading } from "@/lib/posts";

const pad = (n: number) => String(n).padStart(2, "0");

/** Tracks which H2 the reader is in: the last heading above 30% of the screen. */
function useActiveId(idsKey: string) {
  const [active, setActive] = useState<string>("");
  useEffect(() => {
    if (!idsKey) return;
    const ids = idsKey.split("|");
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.3;
      let current = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [idsKey]);
  return active;
}

export default function Toc({ headings, variant }: { headings: Heading[]; variant: "sidebar" | "inline" }) {
  const items = headings.filter((h) => h.depth === 2);
  const idsKey = variant === "sidebar" ? items.map((h) => h.id).join("|") : "";
  const active = useActiveId(idsKey);
  const detailsRef = useRef<HTMLDetailsElement>(null);

  if (items.length < 2) return null;
  const activeIndex = items.findIndex((h) => h.id === active);

  if (variant === "inline") {
    return (
      <details ref={detailsRef} className="toc-inline no-print group mb-12 border border-ink">
        <summary className="flex cursor-pointer items-center justify-between gap-4 px-5 py-4">
          <span>
            <span className="kicker block text-accent">In this article</span>
            <span className="mt-1 block font-display text-lg text-ink">{items.length} sections</span>
          </span>
          <span
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center border border-ink text-xl leading-none"
          >
            <span className="transition-transform group-open:rotate-45">+</span>
          </span>
        </summary>
        <nav aria-label="Table of contents" className="border-t border-line px-5 pb-3">
          <ol>
            {items.map((h, i) => (
              <li key={h.id} className="border-b border-line last:border-0">
                <a
                  href={`#${h.id}`}
                  onClick={() => detailsRef.current?.removeAttribute("open")}
                  className="flex gap-4 py-3 text-[16px] leading-snug text-ink hover:text-accent"
                >
                  <span className="w-6 shrink-0 pt-0.5 text-[13px] font-semibold tabular-nums text-accent">{pad(i + 1)}</span>
                  <span>{h.text}</span>
                </a>
              </li>
            ))}
          </ol>
        </nav>
      </details>
    );
  }

  return (
    <nav aria-label="Table of contents" className="no-print">
      <div className="flex items-baseline justify-between border-b-2 border-ink pb-2">
        <p className="kicker text-ink">In this article</p>
        <p className="text-[12px] tabular-nums text-muted">
          {activeIndex >= 0 ? `${pad(activeIndex + 1)} / ${pad(items.length)}` : `${items.length} sections`}
        </p>
      </div>
      <ol className="toc-scroll mt-1 max-h-[calc(100vh-9rem)] overflow-y-auto border-l border-line">
        {items.map((h, i) => {
          const isActive = h.id === active;
          const isPast = activeIndex >= 0 && i < activeIndex;
          return (
            <li key={h.id}>
              <a
                href={`#${h.id}`}
                aria-current={isActive ? "location" : undefined}
                className={`-ml-px flex gap-3 border-l-2 py-2 pl-4 pr-1 text-[14px] leading-snug transition-colors ${
                  isActive
                    ? "border-accent font-semibold text-ink"
                    : isPast
                      ? "border-transparent text-muted hover:text-ink"
                      : "border-transparent text-ink/80 hover:text-ink"
                }`}
              >
                <span
                  className={`w-5 shrink-0 text-[12px] font-semibold tabular-nums ${isActive ? "text-accent" : "text-muted"}`}
                >
                  {pad(i + 1)}
                </span>
                <span>{h.text}</span>
              </a>
            </li>
          );
        })}
      </ol>
      <a href="#main" className="kicker mt-4 inline-block text-muted hover:text-accent">
        ↑ Back to top
      </a>
    </nav>
  );
}
