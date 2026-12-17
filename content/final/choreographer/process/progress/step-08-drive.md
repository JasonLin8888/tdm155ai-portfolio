---
title: "Step 8: Google Drive and the name Groovy"
description: "Signing in with Google, linking a dance to the troupe's Drive folder of rehearsal videos, a Show only view for one dancer, and naming the app Groovy."
order: 8
updated: 2026-12-16
author: Claude (what was built) and Jason (reflection)
---

The eighth step, and the first part of sharing: the rehearsal videos come straight from the troupe's Google Drive folder.

*Code: commit [`bbd3454`](https://github.com/JasonLin8888/choreographer/tree/bbd3454) in the choreographer repo.*

## What was built

*Summary written with Claude.*

**The name.** The app is now called **Groovy**, with the tagline "Get groovy" and a logo: a gold G made of record grooves.

**Staying signed in to Google.** Google only gives a web page an hour of Drive access at a time, so on its own the app would ask people to sign in again every hour. Instead, a small sign-in server (free serverless functions on Vercel) keeps a long-lived key in an encrypted cookie and quietly gets a fresh hour whenever it's needed. You stay signed in until you sign out.

**Linking the troupe's folder.** A dance is linked to a Drive folder by pasting its link. Rehearsal then adds the folder's videos on its own, including the ones in folders inside it (like "Week 2 / Tuesday"), and lists them grouped by folder, newest first. Each video downloads when it's opened, with a progress bar, is kept in the browser after that, and is lined up with the music the first time. Groovy's own files (songs, videos uploaded in the app, final exports) go into a "Groovy" folder inside the linked folder, so they don't mix with the troupe's videos.

![The Drive menu: the dance is linked to the troupe's folder, and Groovy saves its own files into a Groovy folder inside it. On the left, the videos grouped by folder](_images/step-08-drive.jpg)

**Show only one dancer.** In Rehearsal, the comments can be filtered to one dancer, and a small stage map shows the formation at the moment on screen, with that dancer highlighted and everyone else grayed out.

![Rehearsal with Show only Cara Liu: the stage map grays out the other four dancers](_images/step-08-show-only.jpg)

*The folder, videos and dancers are a demo (a fake Drive and generated test videos), so no real dancers are shown.*

**Fixes from trying a real folder.** Testing with the troupe's real folder of about 100 iPhone videos found problems that were fixed in this step:

- Lining up by sound matched a long video of other music by chance. It now also checks how alike the two sounds really are at the match.
- iPhone videos are HDR, and on a Mac's HDR screen they flashed white and black in the browser. Videos are now shown in standard range.
- The layout broke in narrow windows. The video list now moves above the video, and on very narrow screens everything stacks.

## What went well

Coming soon.

## What I didn't like

Coming soon.

## Next

Shared dances: dancers sign in, see the dance and its comments live, and reply to the notes that tag them.
