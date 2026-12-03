import type { Metadata } from "next";
import ContactLink from "@/components/ContactLink";
import PageShell from "@/components/PageShell";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "The terms for using the Tidy Budget Home website and its content.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <PageShell title="Terms of Use" updated="December 3, 2026">
      <p>
        By using {site.name} ({site.url}) you agree to these terms. If you do not agree, please do not use the site.
      </p>

      <h2>Use of content</h2>
      <p>
        All articles, checklists and images on this site are owned by {site.name} or used with permission. You may
        read, share links to, and print articles and checklists for your own personal, non-commercial use. You may not
        copy, republish or sell our content without written permission.
      </p>

      <h2>Information only</h2>
      <p>
        Our content is general information about home organization and household budgeting. It is not professional
        financial, legal or safety advice. Read our <a href="/disclaimer">Disclaimer</a> for details.
      </p>

      <h2>Prices and products</h2>
      <p>
        Prices are checked when an article is written and can change at any time. Stores, product availability and
        prices differ by location. Always check the current price before you buy.
      </p>

      <h2>Links to other websites</h2>
      <p>
        We link to stores and other websites we think are helpful. We are not responsible for the content, policies or
        practices of those websites.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        The site is provided &quot;as is&quot;. To the fullest extent allowed by law, {site.name} is not liable for any
        loss or damage that comes from using the site or following its content.
      </p>

      <h2>Changes</h2>
      <p>We may update these terms at any time. Continued use of the site means you accept the updated terms.</p>

      <h2>Contact</h2>
      <p>
        Questions? <ContactLink lead="Email" />.
      </p>
    </PageShell>
  );
}
