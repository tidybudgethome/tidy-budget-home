import Link from "next/link";
import { site } from "@/lib/site";

/** "email us at x" when a contact email is set, otherwise a link to /contact. */
export default function ContactLink({ lead = "Email us at" }: { lead?: string }) {
  if (site.contactEmail) {
    return (
      <>
        {lead} <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
      </>
    );
  }
  return (
    <>
      Write to us through our <Link href="/contact">contact page</Link>
    </>
  );
}
