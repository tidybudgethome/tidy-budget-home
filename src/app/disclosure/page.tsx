import type { Metadata } from "next";
import ContactLink from "@/components/ContactLink";
import PageShell from "@/components/PageShell";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Affiliate Disclosure",
  description: "How Tidy Budget Home earns money through ads and affiliate links, and how prices are checked.",
  alternates: { canonical: "/disclosure" },
};

export default function DisclosurePage() {
  return (
    <PageShell title="Affiliate Disclosure" updated="December 3, 2026">
      <p>
        {site.name} is free to read. To keep it running, we earn money in two ways: ads shown on the site, and
        affiliate links.
      </p>

      <h2>Affiliate links</h2>
      <p>
        Some links to products may be affiliate links. If you click one and buy something, we may earn a small
        commission. It does not cost you anything extra. We only recommend items we believe are useful and budget
        friendly, and the commission never changes which products we suggest.
      </p>

      <h2>How prices are checked</h2>
      <p>
        Prices in our shopping lists are checked at Walmart or Dollar Tree when the article is written. Prices and
        availability change and vary by store, so please check the current price before you buy.
      </p>

      <h2>Advertising</h2>
      <p>
        We show ads through Google AdSense. We do not choose the specific ads you see and do not endorse the products
        they show.
      </p>

      <p>
        Questions? <ContactLink lead="Email" />.
      </p>
    </PageShell>
  );
}
