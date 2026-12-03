import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Disclaimer",
  description: "Tidy Budget Home content is general information, not professional financial advice.",
  alternates: { canonical: "/disclaimer" },
};

export default function DisclaimerPage() {
  return (
    <PageShell title="Disclaimer" updated="December 3, 2026">
      <h2>General information only</h2>
      <p>
        The content on {site.name} is for general information and education about home organization and everyday
        household budgeting. It is not professional financial, tax, legal or safety advice. For decisions about your
        personal finances, talk to a qualified professional.
      </p>

      <h2>Savings are estimates</h2>
      <p>
        Every savings amount on this site (for example &quot;save about $25 per week&quot;) is an estimate for a typical
        family of four, based on prices checked at the time of writing. Your results depend on your store, your area,
        your family size and your habits. We cannot promise that you will save a specific amount.
      </p>

      <h2>Prices change</h2>
      <p>
        Prices are checked at Walmart or Dollar Tree when an article is written. They change often and vary by
        location. Always check the current price before buying.
      </p>

      <h2>Safety</h2>
      <p>
        Use cleaning products only as directed on their labels, never mix cleaning chemicals, and keep products,
        small items and storage containers away from young children.
      </p>

      <h2>Advertising and affiliate links</h2>
      <p>
        This site shows ads and may contain affiliate links. See our <a href="/disclosure">Affiliate Disclosure</a> and{" "}
        <a href="/privacy">Privacy Policy</a>.
      </p>
    </PageShell>
  );
}
