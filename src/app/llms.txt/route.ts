import { getAllPosts } from "@/lib/posts";
import { absoluteUrl, categories, site } from "@/lib/site";

export const dynamic = "force-static";

// llms.txt (https://llmstxt.org): a plain summary of the site and its
// articles for AI assistants. Rebuilt with every deploy.
export function GET() {
  const posts = getAllPosts().filter((p) => !p.draft && !p.scheduled);
  const line = (title: string, path: string, note: string) => `- [${title}](${absoluteUrl(path)}): ${note}`;

  const body = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    "Practical home organization and budgeting for busy US families. Every setup is priced at Walmart and Dollar Tree, every routine takes 10 to 15 minutes, and every article shows the cost, the time and the expected saving.",
    "",
    "## Articles",
    "",
    ...(posts.length ? posts.map((p) => line(p.title, `/blog/${p.slug}`, p.excerpt)) : ["- New articles are being published."]),
    "",
    "## Sections",
    "",
    ...categories.map((c) => line(c.name, `/category/${c.slug}`, c.description)),
    "",
    "## About",
    "",
    line("About", "/about", `Who writes ${site.name} and how prices and savings are checked.`),
    line("Contact", "/contact", "Questions, corrections and article ideas."),
    line("Disclaimer", "/disclaimer", "Savings figures are examples, not guarantees."),
    "",
  ].join("\n");

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
