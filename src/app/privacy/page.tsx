import type { Metadata } from "next";
import ContactLink from "@/components/ContactLink";
import PageShell from "@/components/PageShell";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Tidy Budget Home collects, uses and protects information, including cookies and Google advertising.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <PageShell title="Privacy Policy" updated="December 3, 2026">
      <p>
        This Privacy Policy explains what information {site.name} ({site.url}) collects when you visit the site, how it
        is used, and the choices you have. By using this site you agree to this policy.
      </p>

      <h2>Information we collect</h2>
      <ul>
        <li><strong>Information you send us.</strong> If you use the contact form or email us, we receive your name, email address and message. We use it only to reply to you.</li>
        <li><strong>Newsletter.</strong> If you sign up for our newsletter, your email address is stored by our email provider and used only to send the newsletter. Every email has an unsubscribe link.</li>
        <li><strong>Usage information.</strong> Like most websites, our hosting provider and analytics tools may collect technical data such as your browser type, device, pages visited and an approximate location based on your IP address.</li>
        <li><strong>Checklist progress.</strong> Checklist ticks are saved only in your own browser (local storage). We never receive them.</li>
      </ul>

      <h2>Cookies</h2>
      <p>
        Cookies are small files stored on your device. We and our partners use cookies to keep the site working, to
        understand how it is used, and to show advertising. You can block or delete cookies in your browser settings,
        although some features may then not work.
      </p>

      <h2>Advertising and Google AdSense</h2>
      <p>
        This site uses Google AdSense to show ads. Third party vendors, including Google, use cookies to serve ads
        based on your previous visits to this website and other websites.
      </p>
      <ul>
        <li>Google&apos;s use of advertising cookies enables it and its partners to serve ads to you based on your visits to this site and/or other sites on the Internet.</li>
        <li>You may opt out of personalized advertising by visiting <a href="https://adssettings.google.com">Google Ads Settings</a>. You can also opt out of some third party vendors&apos; use of cookies for personalized advertising at <a href="https://www.aboutads.info/choices">www.aboutads.info</a>.</li>
        <li>Learn more about <a href="https://policies.google.com/technologies/partner-sites">how Google uses information from sites that use its services</a>.</li>
      </ul>
      <p>
        Visitors from the European Economic Area, the United Kingdom and Switzerland are shown a consent message and
        can choose whether to allow personalized ads.
      </p>

      <h2>Affiliate links</h2>
      <p>
        Some links on this site may be affiliate links. If you buy through them, we may earn a small commission at no
        extra cost to you. The store you visit may use its own cookies to track the referral. See our{" "}
        <a href="/disclosure">Affiliate Disclosure</a>.
      </p>

      <h2>How we share information</h2>
      <p>
        We do not sell your personal information. We share information only with service providers that help us run
        the site (such as hosting, form handling, email and advertising partners), or when the law requires it.
      </p>

      <h2>Your rights</h2>
      <p>
        Depending on where you live (for example California under the CCPA, or the EU and UK under the GDPR), you may
        have the right to access, correct or delete the personal information we hold about you, and to opt out of
        personalized advertising. To make a request, <ContactLink lead="email us at" />.
      </p>

      <h2>Children&apos;s privacy</h2>
      <p>
        This site is written for adults. We do not knowingly collect personal information from children under 13. If
        you believe a child has sent us information, contact us and we will delete it.
      </p>

      <h2>Changes to this policy</h2>
      <p>We may update this policy from time to time. The date at the top shows when it last changed.</p>

      <h2>Contact</h2>
      <p>
        Questions about this policy? <ContactLink lead="Email" />.
      </p>
    </PageShell>
  );
}
