import type { Metadata } from "next";
import Link from "next/link";
import { AuthorBox } from "@/components/ArticleParts";
import PageShell from "@/components/PageShell";
import { categories } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Tidy Budget Home helps busy moms organize a small family home on a budget, with setups under $50 and routines of 10 to 15 minutes.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <PageShell
      title="About Tidy Budget Home"
      intro="Simple systems that keep a family home tidy and keep more money in your pocket."
      lead={<AuthorBox label="About the author" linkName={false} className="mt-8" />}
    >
      <h2>Who this blog is for</h2>
      <p>
        Tidy Budget Home is written for busy moms in the USA who run a small home for a family of about four. You do
        not have hours to spare or a big budget for bins and labels. You want a home that feels calm and a grocery bill
        that stops creeping up.
      </p>

      <h2>What you will find here</h2>
      <ul>
        <li><strong>Setups under $50.</strong> Every project uses items you can buy at Walmart or Dollar Tree, with the price next to each one.</li>
        <li><strong>Routines of 10 to 15 minutes.</strong> Systems you can keep up on a normal weekday, not just on a free weekend.</li>
        <li><strong>Exact numbers.</strong> How much a system saves you per week or month, how long each step takes, and what to buy.</li>
        <li><strong>Checklists you can use.</strong> Tick them off on your phone or print them for the fridge.</li>
      </ul>

      <h2>Our three topics</h2>
      <ul>
        {categories.map((c) => (
          <li key={c.slug}>
            <Link href={`/category/${c.slug}`}>{c.name}</Link>: {c.description}
          </li>
        ))}
      </ul>

      <h2>How we write our articles</h2>
      <p>
        Each article is built around one practical problem and one simple system to solve it. Prices are checked at
        Walmart and Dollar Tree when the article is written, and savings are estimates for a typical family of four.
        Your own numbers will depend on your store, your area and your family, so we always show how we got the number.
      </p>
      <p>
        We do not cover investing, debt payoff, home decor or renovation. We stay focused on everyday organizing and
        everyday saving.
      </p>

      <h2>Say hello</h2>
      <p>
        Have a question or an idea for an article? <Link href="/contact">Send us a message</Link>. We read every one.
      </p>
    </PageShell>
  );
}
