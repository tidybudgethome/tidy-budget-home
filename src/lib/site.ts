export const site = {
  name: "Tidy Budget Home",
  tagline: "Organize your home on a budget and save money with simple systems.",
  description:
    "Simple, budget-friendly home organization for busy moms. Every setup under $50, every routine 10 to 15 minutes, with exact savings, shopping lists and steps.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://tidyhomebudget.com").replace(/\/$/, ""),
  author: "Tidy Budget Home",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "tidybudgethome@gmail.com",
  locale: "en_US",
  defaultOgImage: "/images/og-default.jpg",
  // Fill these in .env.local / Cloudflare env vars when ready. Empty = feature hidden.
  adsenseClient: process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "", // e.g. ca-pub-1234567890123456
  // Ad unit IDs from AdSense > Ads > By ad unit. Empty = that slot stays hidden
  // (Auto ads still work with only the client ID).
  adSlots: {
    inArticle: process.env.NEXT_PUBLIC_AD_SLOT_IN_ARTICLE || "",
    sidebar: process.env.NEXT_PUBLIC_AD_SLOT_SIDEBAR || "",
    feed: process.env.NEXT_PUBLIC_AD_SLOT_FEED || "",
  },
  web3formsKey: process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "",
  newsletterAction: process.env.NEXT_PUBLIC_NEWSLETTER_ACTION || "",
  pinterestUrl: process.env.NEXT_PUBLIC_PINTEREST_URL || "https://www.pinterest.com/TidyHomeBudget/",
};

// The writer shown on every article (byline, author box, Article schema) and on the About page.
export const author = {
  name: "Sarah Mitchell",
  jobTitle: "Home Organization and Family Budget Writer",
  image: "/images/sarah-mitchell-author.webp",
  profilePath: "/about",
  bio: "Sarah Mitchell writes about simple home organization and practical ways for busy families to save money. Her ideas focus on small homes, realistic routines and affordable storage solutions that fit everyday family life. From kitchen organization and meal planning to weekly cleaning routines and family budgeting, Sarah shares clear step by step ideas that help busy moms keep a calm home without spending more than they need to.",
};

export type Category = {
  slug: string;
  name: string;
  short: string;
  description: string;
};

export const categories: Category[] = [
  {
    slug: "kitchen-and-food-money",
    name: "Kitchen and Food Money",
    short: "Kitchen",
    description:
      "Pantry, fridge, grocery and meal planning systems that cut food waste and lower your grocery bill.",
  },
  {
    slug: "daily-systems",
    name: "10 to 15 Minute Daily Systems",
    short: "Daily Systems",
    description:
      "Nightly resets, laundry and cleaning routines that keep a family home tidy in 10 to 15 minutes a day.",
  },
  {
    slug: "simple-family-budgeting",
    name: "Simple Family Budgeting",
    short: "Budgeting",
    description:
      "Home budgets, subscription cleanups and saving challenges that work for a real family of four.",
  },
];

export function getCategory(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}

export function absoluteUrl(path = "/"): string {
  if (/^https?:\/\//.test(path)) return path;
  return `${site.url}${path.startsWith("/") ? path : `/${path}`}`;
}
