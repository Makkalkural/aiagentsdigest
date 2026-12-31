# AI Agents Digest

Hugo source for aiagentsdigest.com.

## Local preview

    hugo server -D

Open http://localhost:1313. The `-D` flag also shows drafts.

## Editorial rules

- Do not add a "Write for Us" page or sell guest posts or paid links. This breaks Google's link spam policies.
- Only claim a tool was tested if it was tested, and describe what was done.

## Build

    hugo --minify

Output goes to `public/`.

## Deploy

Pushing to `main` builds the site with Hugo 0.173.2 (pinned in `.github/workflows/hugo-pages.yml`) and deploys it to the live site at https://aiagentsdigest.com. Work on a branch and merge only after the local preview and build check pass.

Content folders:

- `content/ai-agents/`: guides. Front matter needs `title`, `description`, `date`, `draft`, `categories` and, if a price check was done, `pricesCheckedOn`.
- `content/categories/`: category pages (generated from the category list in `hugo.toml`).
- `content/saas-products/` and `content/blog/`: empty sections, kept out of the feed until they have posts.
- `content/about.md`, `team.md` and `methodology.md`: trust pages, kept out of lists and feeds.

## Publish a guide

1. Write the guide in `content/ai-agents/` with `draft: true`.
2. Record every price and claim in the source ledger, with the vendor URL and the date it was read.
3. Run `hugo server -D` and check every page at phone and desktop widths.
4. Set `draft: false`, add `pricesCheckedOn`, and push to a branch. Merge to `main` when the checks pass.
