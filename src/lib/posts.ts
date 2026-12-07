import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import GithubSlugger from "github-slugger";
import { categories, getCategory } from "./site";

const POSTS_DIR = path.join(process.cwd(), "content", "blog");

// Drafts show while developing (npm run dev) and never on the live site,
// unless SHOW_DRAFTS=true is set for a preview build.
const SHOW_DRAFTS =
  process.env.NODE_ENV === "development" || process.env.SHOW_DRAFTS === "true";

// Scheduled publishing: a post whose date is after today (US Eastern time)
// stays hidden until a build runs on or after that date. The daily rebuild
// (.github/workflows/daily-rebuild.yml) makes it appear on its day.
const TODAY = new Intl.DateTimeFormat("en-CA", {
  timeZone: "America/New_York",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
}).format(new Date());

// Google shows about 150 to 160 characters of a description.
const MIN_EXCERPT = 140;

export type PostMeta = {
  slug: string;
  title: string;
  date: string;
  updated?: string;
  category: string;
  categoryName: string;
  excerpt: string;
  coverImage: string;
  coverAlt: string;
  readingTime: number;
  featured: boolean;
  popular: boolean;
  draft: boolean;
  /** Date is in the future: hidden on the live site until that day. */
  scheduled: boolean;
  keywords: string[];
};

export type Post = PostMeta & { content: string };

export type Heading = { depth: 2 | 3; text: string; id: string };

function toDateString(value: unknown): string {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  if (typeof value === "string" && value) return value.slice(0, 10);
  return new Date().toISOString().slice(0, 10);
}

function countWords(markdown: string): number {
  return stripMarkdown(markdown).split(/\s+/).filter(Boolean).length;
}

export function stripMarkdown(markdown: string): string {
  return markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[#>*_`~|-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function readPostFile(file: string): Post {
  const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf8");
  const { data, content } = matter(raw);
  const slug = (data.slug as string) || file.replace(/\.mdx?$/, "");
  const category = String(data.category || "");
  const cat = getCategory(category);
  if (!cat) {
    throw new Error(
      `Post "${file}" has unknown category "${category}". Use one of: ${categories.map((c) => c.slug).join(", ")}`,
    );
  }
  if (!data.title) throw new Error(`Post "${file}" is missing a title`);
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw new Error(`Post "${file}" has an invalid slug "${slug}" (use lowercase-words-with-dashes)`);
  }

  const keywords = Array.isArray(data.keywords)
    ? data.keywords.map(String)
    : typeof data.keywords === "string"
      ? data.keywords.split(",").map((k: string) => k.trim()).filter(Boolean)
      : [];

  return {
    slug,
    title: String(data.title),
    date: toDateString(data.date),
    updated: data.updated ? toDateString(data.updated) : undefined,
    category,
    categoryName: cat.name,
    excerpt: String(data.excerpt || ""),
    coverImage: String(data.coverImage || ""),
    coverAlt: String(data.coverAlt || data.title),
    readingTime: Number(data.readingTime) || Math.max(1, Math.round(countWords(content) / 225)),
    featured: Boolean(data.featured),
    popular: Boolean(data.popular),
    draft: Boolean(data.draft),
    scheduled: toDateString(data.date) > TODAY,
    keywords,
    content,
  };
}

let cache: Post[] | null = null;

function loadAll(): Post[] {
  if (cache && process.env.NODE_ENV !== "development") return cache;
  if (!fs.existsSync(POSTS_DIR)) return [];
  const posts = fs
    .readdirSync(POSTS_DIR)
    .filter((f) => /\.mdx?$/.test(f))
    .map(readPostFile)
    .filter((p) => SHOW_DRAFTS || (!p.draft && !p.scheduled))
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.title.localeCompare(b.title)));

  const seen = new Set<string>();
  for (const p of posts) {
    if (seen.has(p.slug)) throw new Error(`Two posts use the same slug "${p.slug}"`);
    seen.add(p.slug);
  }
  warnShortExcerpts(posts);
  cache = posts;
  return posts;
}

let warned = false;
function warnShortExcerpts(posts: Post[]) {
  if (warned) return;
  warned = true;
  for (const p of posts) {
    const len = p.excerpt.trim().length;
    if (len < MIN_EXCERPT) {
      console.warn(
        `[posts] "${p.slug}": excerpt is ${len} characters. Aim for ${MIN_EXCERPT} to 160 so Google shows a full description.`,
      );
    }
  }
}

function meta(post: Post): PostMeta {
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const { content, ...rest } = post;
  return rest;
}

export function getAllPosts(): PostMeta[] {
  return loadAll().map(meta);
}

export function getPost(slug: string): Post | undefined {
  return loadAll().find((p) => p.slug === slug);
}

export function getPostsByCategory(category: string): PostMeta[] {
  return getAllPosts().filter((p) => p.category === category);
}

const STOP_WORDS = new Set(
  "a an and the to of for in on with that your you how what why is are it at by from or this be can".split(" "),
);

function terms(post: PostMeta): Set<string> {
  const words = [...post.keywords, post.title]
    .join(" ")
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length > 2 && !STOP_WORDS.has(w));
  return new Set(words);
}

/** Related posts: shared keywords and title words count most, the same
 *  category adds a little, and newer posts win a tie. */
export function getRelatedPosts(post: PostMeta, limit = 3): PostMeta[] {
  const mine = terms(post);
  return getAllPosts()
    .filter((p) => p.slug !== post.slug)
    .map((p) => {
      let shared = 0;
      for (const t of terms(p)) if (mine.has(t)) shared++;
      return { p, score: shared * 2 + (p.category === post.category ? 3 : 0) };
    })
    .sort((a, b) => b.score - a.score || (a.p.date < b.p.date ? 1 : -1))
    .slice(0, limit)
    .map((x) => x.p);
}

export function getAdjacentPosts(slug: string): { prev?: PostMeta; next?: PostMeta } {
  const all = getAllPosts();
  const i = all.findIndex((p) => p.slug === slug);
  // List is newest first: "previous" is the older post, "next" the newer one.
  return { prev: all[i + 1], next: i > 0 ? all[i - 1] : undefined };
}

export function getSearchIndex() {
  return loadAll().map((p) => ({
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    category: p.categoryName,
    coverImage: p.coverImage,
    date: p.date,
    keywords: p.keywords.join(" "),
    text: stripMarkdown(p.content).slice(0, 4000),
  }));
}

/** Splits the article at the H2 closest to the middle, so an ad and the
 *  newsletter box can sit between the two halves. */
export function splitAtMiddle(markdown: string): [string, string] {
  const lines = markdown.split("\n");
  let inFence = false;
  const h2Offsets: number[] = [];
  lines.forEach((line, i) => {
    if (/^```/.test(line)) inFence = !inFence;
    if (!inFence && /^##\s/.test(line)) h2Offsets.push(i);
  });
  if (h2Offsets.length < 3) return [markdown, ""];
  const total = markdown.length;
  let best = h2Offsets[1];
  let bestDiff = Infinity;
  for (const idx of h2Offsets.slice(1)) {
    const pos = lines.slice(0, idx).join("\n").length;
    const diff = Math.abs(pos - total / 2);
    if (diff < bestDiff) {
      bestDiff = diff;
      best = idx;
    }
  }
  return [lines.slice(0, best).join("\n"), lines.slice(best).join("\n")];
}

/** Headings for the table of contents. Uses the same slug rules as
 *  rehype-slug, with a fresh slugger per rendered part. */
export function extractHeadings(parts: string[]): Heading[] {
  const headings: Heading[] = [];
  for (const part of parts) {
    const slugger = new GithubSlugger();
    let inFence = false;
    for (const line of part.split("\n")) {
      if (/^```/.test(line)) inFence = !inFence;
      if (inFence) continue;
      const m = /^(#{2,3})\s+(.+?)\s*#*\s*$/.exec(line);
      if (!m) continue;
      const text = m[2].replace(/[*_`]/g, "").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1");
      headings.push({ depth: m[1].length as 2 | 3, text, id: slugger.slug(text) });
    }
  }
  return headings;
}

export function formatDate(date: string): string {
  return new Date(`${date}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

export type Faq = { question: string; answer: string };

/** Markdown to plain text for structured data: keeps hyphens and numbers. */
function plainText(markdown: string): string {
  return markdown
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/(\*\*|__)(.*?)\1/g, "$2")
    .replace(/(^|\s)[*_](\S[^*_]*\S|\S)[*_](?=\s|$|[.,!?])/g, "$1$2")
    .replace(/`([^`]+)`/g, "$1")
    .replace(/^\s*(?:[-*+]|\d+\.)\s+/gm, "")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Reads the "Frequently Asked Questions" (or "FAQ") H2 section of an article.
 * Each question is an H3 (or a bold line ending in "?"); the answer is the
 * text below it. Used for FAQPage structured data, so writers do nothing extra.
 */
export function extractFaqs(markdown: string): Faq[] {
  const lines = markdown.split("\n");
  const start = lines.findIndex((l) => /^##\s+.*\b(frequently asked questions|faqs?)\b/i.test(l));
  if (start < 0) return [];
  const faqs: Faq[] = [];
  let current: { question: string; answer: string[] } | null = null;
  const push = () => {
    if (!current) return;
    const answer = plainText(current.answer.join("\n"));
    if (current.question && answer) faqs.push({ question: current.question, answer });
  };
  for (const line of lines.slice(start + 1)) {
    if (/^##\s/.test(line)) break;
    const h3 = /^###\s+(.+?)\s*#*\s*$/.exec(line);
    const bold = /^\s*\*\*(.+\?)\*\*\s*$/.exec(line);
    if (h3 || bold) {
      push();
      current = { question: plainText((h3 ?? bold)![1]), answer: [] };
    } else if (current && !/^\s*!\[/.test(line) && !/^\s*</.test(line)) {
      current.answer.push(line);
    }
  }
  push();
  return faqs;
}
