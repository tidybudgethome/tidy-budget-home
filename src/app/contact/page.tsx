import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ArticleParts";
import ContactForm from "./ContactForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with Tidy Budget Home with questions, corrections or article ideas.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:py-10">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Contact" }]} />
      <div className="mt-5 grid gap-8 border-t-2 border-ink pt-6 lg:mt-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-8 lg:pt-8">
        <div className="lg:col-start-1 lg:row-start-1">
          <h1 className="text-4xl leading-[1.05] tracking-[-0.03em] sm:text-5xl">Contact</h1>
          <p className="mt-3 max-w-md text-[17px] leading-relaxed text-ink/75 sm:text-lg">
            Questions, corrections or an idea for an article? We would love to hear from you.
          </p>
        </div>
        <div className="lg:col-start-2 lg:row-span-2 lg:row-start-1">
          <ContactForm />
        </div>
        <div className="lg:col-start-1 lg:row-start-2">
          {site.contactEmail ? (
            <div className="border-l-2 border-accent pl-5">
              <p className="kicker text-muted">Email us directly</p>
              <a
                href={`mailto:${site.contactEmail}`}
                className="mt-1 inline-block break-all font-display text-xl text-ink underline decoration-accent underline-offset-4 hover:text-accent"
              >
                {site.contactEmail}
              </a>
            </div>
          ) : null}
          <p className="mt-5 text-[15px] text-muted">We reply within 24 hours.</p>
        </div>
      </div>
    </div>
  );
}
