import Link from "next/link";
import { getCategory } from "@/lib/site";

/** Small uppercase category label (magazine "kicker"). */
export default function CategoryBadge({ slug, linked = true }: { slug: string; linked?: boolean }) {
  const cat = getCategory(slug);
  if (!cat) return null;
  return linked ? (
    <Link href={`/category/${cat.slug}`} className="kicker text-accent hover:text-accent-dark">
      {cat.short}
    </Link>
  ) : (
    <span className="kicker text-accent">{cat.short}</span>
  );
}
