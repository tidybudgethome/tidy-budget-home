import { site } from "@/lib/site";

/**
 * Newsletter signup. Hidden until a provider form URL is set in
 * NEXT_PUBLIC_NEWSLETTER_ACTION, so no email is ever collected and thrown away.
 *
 * TODO (when ready): create a form in Kit (ConvertKit) / Mailchimp / MailerLite,
 * copy its form "action" URL into NEXT_PUBLIC_NEWSLETTER_ACTION and, if the provider
 * uses a different field name than "email_address", change `name` below.
 */
export default function NewsletterBox({ compact = false }: { compact?: boolean }) {
  if (!site.newsletterAction) return null;
  return (
    <section
      className={`no-print not-prose border-y border-ink ${compact ? "my-12 py-8" : "py-12"}`}
    >
      <h2 className={`font-display ${compact ? "text-2xl" : "text-3xl sm:text-4xl"}`}>
        Get one money-saving home system every week
      </h2>
      <p className="mt-2 max-w-xl text-ink/75">
        A short email with one 10 to 15 minute routine and the exact savings. Free, and you can leave anytime.
      </p>
      <form action={site.newsletterAction} method="post" className="mt-5 flex max-w-lg flex-col gap-3 sm:flex-row">
        <label htmlFor={compact ? "nl-email-inline" : "nl-email"} className="sr-only">
          Email address
        </label>
        <input
          id={compact ? "nl-email-inline" : "nl-email"}
          type="email"
          name="email_address"
          required
          placeholder="Your email address"
          className="flex-1 border border-ink bg-paper px-4 py-3 text-ink placeholder:text-muted"
        />
        <button type="submit" className="bg-ink px-6 py-3 text-sm font-semibold uppercase tracking-wider text-paper hover:bg-accent">
          Send me the tips
        </button>
      </form>
    </section>
  );
}
