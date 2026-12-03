"use client";

import { useEffect, useState } from "react";

/** Thin bar at the top of the page that fills as the reader scrolls. */
export function ReadingProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const el = document.documentElement;
      const max = el.scrollHeight - el.clientHeight;
      setProgress(max > 0 ? Math.min(100, (el.scrollTop / max) * 100) : 0);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);
  return (
    <div className="no-print fixed inset-x-0 top-0 z-50 h-1 bg-transparent" aria-hidden="true">
      <div className="h-full bg-accent transition-[width] duration-75" style={{ width: `${progress}%` }} />
    </div>
  );
}

export function ShareButtons({ url, title, image }: { url: string; title: string; image: string }) {
  const [copied, setCopied] = useState(false);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const btn = "kicker border-b border-ink pb-0.5 text-ink hover:border-accent hover:text-accent";

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked */
    }
  }

  return (
    <div className="no-print flex flex-wrap items-center gap-x-6 gap-y-3">
      <span className="kicker text-muted">Share</span>
      <a
        className={btn}
        href={`https://pinterest.com/pin/create/button/?url=${u}&media=${encodeURIComponent(image)}&description=${t}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        Pinterest
      </a>
      <a
        className={btn}
        href={`https://www.facebook.com/sharer/sharer.php?u=${u}`}
        target="_blank"
        rel="noopener noreferrer"
      >
        Facebook
      </a>
      <button type="button" onClick={copy} className={btn}>
        {copied ? "Link copied!" : "Copy link"}
      </button>
    </div>
  );
}
