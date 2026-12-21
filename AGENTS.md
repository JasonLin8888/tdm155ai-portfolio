# TDM 155AI portfolio: instructions for AI assistants

Jason's portfolio site for TDM 155AI (Fall 2026). Next.js 16 app router at the repo root; every page is static, built from the Markdown in `content/` (`lib/content.mjs`). See `README.md` for the layout and the frontmatter fields.

- **Content is Jason's.** Don't rewrite his writing. Pages you write get `author: claude` in their frontmatter (the page then shows a "Written with" badge).
- **Final projects:** don't fill in brainstorming, inspiration, process, or final-product pages until Jason has worked out the idea with you in conversation. No placeholder prose beyond "Coming soon."
- New pages: one Markdown file with `title`, `description`, and `order`. Pictures in an `_images/` folder beside it.
- Verify with `pnpm build`: every page should prerender (no `force-dynamic`).
- This Next version may differ from your training data; check `node_modules/next/dist/docs/` before using unfamiliar APIs.

## Branches

- Each final project has its own branch and its own folder: `choreographer-progress` → `content/final/choreographer/`, `short-drama-brainstorming` → `content/final/short-drama/`, `social-assistant-brainstorming` → `content/final/social-assistant/`. On a project branch, **only change files inside that project's folder.**
- Everything else (`app/`, `lib/`, `content/_reading.md`, other sections) is managed from `main` by the portfolio chat, which merges the project branches in and merges `main` back out to them. If a page needs a site change (a new kind of block, a style), describe it to Jason instead of editing shared code on a project branch.
- `content/_reading.md` holds the "short version" summaries, folding and summary pictures for long pages, so project pages stay untouched. If you rewrite a long page, tell Jason its summary may need updating.
