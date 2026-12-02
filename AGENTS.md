# TDM 155AI portfolio: instructions for AI assistants

Jason's portfolio site for TDM 155AI (Fall 2026). Next.js 16 app router at the repo root; every page is static, built from the Markdown in `content/` (`lib/content.mjs`). See `README.md` for the layout and the frontmatter fields.

- **Content is Jason's.** Don't rewrite his writing. Pages you write get `author: claude` in their frontmatter (the page then shows a "Written with" badge).
- **Final projects:** don't fill in brainstorming, inspiration, process, or final-product pages until Jason has worked out the idea with you in conversation. No placeholder prose beyond "Coming soon."
- New pages: one Markdown file with `title`, `description`, and `order`. Pictures in an `_images/` folder beside it.
- Verify with `pnpm build` (it must stay fully static: no `force-dynamic`, keep `dynamicParams = false`).
- This Next version may differ from your training data; check `node_modules/next/dist/docs/` before using unfamiliar APIs.
