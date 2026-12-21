---
title: "Step 14: A tutorial on every page"
description: "Pop-ups that point at each page's features, ⓘ icons that explain controls, and a ? to see the tips again."
order: 14
updated: 2026-12-21
author: Claude (what was built) and Jason (reflection)
---

Jason found that a lot of Groovy's features were hidden, like splitting a lyric line so its second half goes into the next 8-count. They shared onboarding examples from Appcues, Yotpo and Slack: boxes with a triangle pointing at what they explain. The reasons behind the design are in the [decisions](/final/choreographer/process/decisions).

*Code: commit [`ba9ab38`](https://github.com/JasonLin8888/choreographer/tree/ba9ab38) in the choreographer repo.*

## What was built

*Summary written with Claude.*

**A short tour on each page.** The first time a page opens, a pop-up walks through what it does, one feature at a time. Each one points at its feature and puts a gold ring around it, so you can try it right away. The pages each have their own tour:
- **Home:** 3 to 5 tips
- **Music:** 6 tips
- **Music cut:** 10 tips
- **Notes:** 10 tips
- **Record:** 4 to 5 tips
- **Blocking:** 10 tips
- **Rehearsal:** 7 tips
- **Final edit:** 8 tips

The buttons follow the examples:
- **"Step 2 of 10"** shows where you are.
- **Back** and **Next** move between tips.
- **"Got it"** ends a page's tour.
- **The ×** (or Esc) ends the tutorial everywhere.

![The first Music tip pointing at the upload area](_images/step-14-music-tour.jpg)

![Blocking: "Drag dancers on stage", pointing at the stage](_images/step-14-blocking-tour.jpg)

**ⓘ icons.** About 60 small ⓘ icons sit next to controls whose purpose isn't obvious, like snapping, fade shapes, transition counts, planned paths, Time the words, and export size. Hovering or tapping one shows what the control does.

**Tips any time.** The ? at the top right has "Show this page's tips" and "Restart the tutorial".

*Tested with test dances (click-track songs and made-up dancers).*

## What went well

Coming soon.

## What I didn't like

Coming soon.
