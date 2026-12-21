# TDM 155AI Portfolio

My portfolio for TDM 155AI (*Media Production in the Age of AI*, Fall 2026), in three sections:

| Section | What's in it |
| --- | --- |
| **Weekly Work** | Weeks 1 to 11: the Google Doc, the video, and any repo for each week |
| **Midterm** | Project 2, an AI short drama, with its brainstorming, inspiration, process, and reflection |
| **Final** | Three projects: choreographer software, the short drama continued, and a social media assistant. Each has brainstorming, inspiration, process, and the final product with a reflection |

## Run it

You need [Node.js](https://nodejs.org/) 22 or later and [pnpm](https://pnpm.io/installation).

```sh
pnpm install
pnpm dev
```

Then open the address it prints, usually <http://localhost:3000>.

## Where things are

The site is built from the Markdown in `content/`. Each file is a page at the same path: `content/midterm/process/the-edit.md` is `/midterm/process/the-edit`, and each folder's `README.md` is that folder's page.

| Path | What |
| --- | --- |
| `content/home.md` | The homepage title and intro |
| `content/weekly/week-01/` … `week-11/` | One folder per week. Fill in `doc`, `video`, and `repo` in its `README.md`, and remove `status: Coming soon` |
| `content/midterm/` | The midterm, moved from [project-2](https://github.com/JasonLin8888/project-2) |
| `content/final/<project>/` | Each final project, with `brainstorming/`, `inspiration/`, `process/`, `final-product/` |
| `app/`, `lib/` | The website code (Next.js) |

### What a page can say in its frontmatter

```yaml
---
title: Week 3
subtitle: Short line on its card
description: Line under the title
order: 3                # position among its siblings
status: Coming soon     # small label on its card; remove when done
layout: project         # a hero with the video, then its parts as cards (or "cards", or nothing)
video: https://…        # YouTube, Vimeo, or Google Drive link
videos: [https://…, https://…]  # project page: several videos side by side instead
picture: _images/x.jpg  # project page: a picture under the videos (picture_caption: its caption)
doc: https://…          # Google Doc (share "anyone with the link" so it previews on the page)
repo: https://…         # or repos: [{ title, href }]
links: [{ title, href }]
author: Claude          # labels pages written with AI
---
```

Pictures go beside the Markdown in a folder starting with `_` (like `_images/`) and are linked relatively: `![caption](_images/sheet.jpg)`. A YouTube, Vimeo, or Drive link written as an image (`![caption](https://youtu.be/…)`) becomes a player. Large videos belong on YouTube or Drive, not in the repo.

## Hosting

Hosted for free on [Vercel](https://vercel.com): import this repository, keep the defaults (Next.js is detected), and deploy. Every push to `main` redeploys. The whole site is built ahead of time as static pages.

## Where this came from

This site started as a copy of my [Project 2 site](https://github.com/JasonLin8888/project-2), itself built from the course's week 5 workbook app, reorganized into a portfolio.
