# Tidy Budget Home

Budget home organization blog for busy moms. Next.js (App Router) + TypeScript + Tailwind CSS, exported as a **fully static site** and hosted on **Cloudflare Pages**. No server, no database, no API.

## Run locally

```bash
npm install
cp .env.example .env.local   # optional, every value can stay empty
npm run dev                  # http://localhost:3000
```

`npm run dev` also shows **draft** posts and dashed "Ad space" boxes so you can see where ads will go. Neither appears on the live site.

```bash
npm run build                # writes the static site to /out
npx serve out                # preview the production build
```

## Add a new article

1. Copy `content/post-template.mdx` into `content/blog/` and rename it to `<slug>.mdx`.
2. Fill in the frontmatter and paste the article below it.
3. Put the cover image in `public/images/uploads/` (WebP or JPG, 1200 × 675, under 200 KB) and set `coverImage: "/images/uploads/<file>"`.
4. Commit to `main`. Cloudflare rebuilds and the post is live in 1 to 2 minutes.

To schedule posts ahead, commit them with a future `date`. The daily rebuild (below) publishes each one on its day.

No code changes are ever needed. The homepage, blog list, category pages, search, sitemap and RSS update by themselves.

### Frontmatter

| Field | Required | Notes |
|---|---|---|
| `title` | yes | Becomes the H1 and the Google title |
| `slug` | no | `lowercase-with-dashes`. Defaults to the file name |
| `date` | yes | `YYYY-MM-DD`. A future date schedules the post: it stays hidden until that day (US Eastern) |
| `category` | yes | `kitchen-and-food-money`, `daily-systems` or `simple-family-budgeting` |
| `excerpt` | yes | 140 to 160 characters. Card text and meta description. The build prints a warning if it is shorter than 140 |
| `coverImage` | yes | Path under `/images/...` |
| `coverAlt` | recommended | Describes the photo |
| `keywords` | recommended | List of strings. Related articles are picked by shared keywords |
| `featured` | no | `true` = big card on the homepage |
| `popular` | no | `true` = listed in "Start Here" |
| `draft` | no | `true` = hidden on the live site |
| `updated` | no | `YYYY-MM-DD` when an article is refreshed |

### Boxes you can use inside an article

```mdx
<KeyTakeaways>

- 3 to 5 short, direct answers. Put this right after the intro.

</KeyTakeaways>

<SavingsBox amount="$25 to $35" period="week">How the number was worked out.</SavingsBox>

<ShoppingList total="about $22 before tax">

- 7 clear bins, Dollar Tree: **$8.75**

</ShoppingList>

<QuickTip>One short practical tip.</QuickTip>

<Checklist id="unique-id" title="Checklist title" items={["Task one", "Task two"]} />
```

Checklist ticks are saved in the reader's browser and each checklist has a Print button.

### Search and AI answers (SEO, AEO, GEO)

- **FAQ:** write an H2 called `Frequently Asked Questions` with each question as an H3 (`### Question?`) and the answer below it. The page adds FAQPage structured data by itself.
- **Key takeaways:** a `<KeyTakeaways>` list after the intro gives Google and AI assistants a short answer to quote.
- **llms.txt:** `/llms.txt` lists every live article for AI assistants and updates on every build.

The page adds by itself: reading progress bar, table of contents (from H2/H3), an ad and the newsletter box in the middle of the article, share buttons, author box, related articles and previous/next links.

## Admin panel (optional)

`/admin/` runs [Sveltia CMS](https://github.com/sveltia/sveltia-cms), a form that saves posts as MDX files into GitHub. To switch it on:

1. In `public/admin/config.yml`, set `repo:` to `<github-username>/tidy-budget-home`.
2. Deploy the free [sveltia-cms-auth](https://github.com/sveltia/sveltia-cms-auth) Cloudflare Worker (it handles the GitHub login) and put its URL in `base_url:`.
3. Open `https://tidyhomebudget.com/admin/` and sign in with GitHub.

Posting directly through GitHub (step "Add a new article" above) works without any of this.

## Deploy to Cloudflare Pages

1. Push this project to a GitHub repository.
2. Cloudflare dashboard → **Workers & Pages → Create → Pages → Connect to Git** → pick the repo.
3. Build settings:
   - Framework preset: **None**
   - Build command: `npm run build`
   - Build output directory: `out`
   - Environment variable: `NODE_VERSION` = `22`
4. Add the variables from `.env.example` under **Settings → Environment variables** (all optional).
5. Deploy. The site is live at `<project>.pages.dev`.

### Connect tidyhomebudget.com

Pages project → **Custom domains → Set up a custom domain** → `tidyhomebudget.com` (and `www.tidyhomebudget.com`). If the domain is registered at Cloudflare it connects automatically, otherwise follow the DNS records Cloudflare shows. Then:

### Daily rebuild for scheduled posts

The site is static, so a post dated in the future appears only after a build on or after that date. `.github/workflows/daily-rebuild.yml` triggers a build every morning (about 5 to 6 AM US Eastern):

1. Pages project → **Settings → Builds → Deploy hooks → Add deploy hook** (branch `main`). Copy the URL.
2. GitHub repo → **Settings → Secrets and variables → Actions → New repository secret**: name `CF_PAGES_DEPLOY_HOOK`, value the URL.
3. To test it, run the workflow by hand from the **Actions** tab.

### After the domain is live

- Add the site to [Google Search Console](https://search.google.com/search-console) and submit `https://tidyhomebudget.com/sitemap.xml`.
- Do the same in Bing Webmaster Tools.

## Environment variables

| Variable | What it does |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URLs, sitemap, Open Graph. Default `https://tidyhomebudget.com` |
| `NEXT_PUBLIC_CONTACT_EMAIL` | Shown on Contact and policy pages |
| `NEXT_PUBLIC_WEB3FORMS_KEY` | Turns on the contact form (free key from web3forms.com). Without it, only the email link shows |
| `NEXT_PUBLIC_ADSENSE_CLIENT` | `ca-pub-...`. Loads AdSense and fills `/ads.txt` |
| `NEXT_PUBLIC_AD_SLOT_IN_ARTICLE`, `_SIDEBAR`, `_FEED` | Ad unit IDs for the reserved ad spaces |
| `NEXT_PUBLIC_NEWSLETTER_ACTION` | Newsletter provider form URL. Without it, the newsletter box is hidden |
| `SHOW_DRAFTS` | `true` only for a preview build that should include drafts |

Changing a variable needs a new deploy (Cloudflare → Deployments → Retry deployment).

## Before applying for AdSense

- [ ] Custom domain connected (AdSense does not accept `pages.dev`)
- [ ] 20 to 30 published, original articles of 800+ words across all three categories
- [ ] Real contact email set, contact form working
- [ ] Sitemap submitted in Search Console
- [ ] After approval: set `NEXT_PUBLIC_ADSENSE_CLIENT`, create ad units, and turn on **Privacy & messaging → European regulations message** in AdSense (Google's free consent banner)

## Project structure

```
content/blog/*.mdx        articles (one file per post)
content/post-template.mdx copy this to start a post
public/images/            images (uploads/ for article images)
public/admin/             Sveltia CMS
src/app/                  pages, sitemap.ts, robots.ts, rss.xml, ads.txt, search-index.json
src/components/           Header, Footer, ArticleCard, CategoryBadge, AdSlot, NewsletterBox,
                          Checklist, mdx-components (SavingsBox, ShoppingList, QuickTip), ...
src/lib/posts.ts          reads and validates the MDX files
src/lib/site.ts           site name, categories, settings
```

An article without `coverImage` shows as a text-only card and uses `/images/og-default.jpg` for social sharing.
