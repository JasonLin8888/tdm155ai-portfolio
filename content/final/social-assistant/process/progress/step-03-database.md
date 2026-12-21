---
title: "Step 3: Database and worker"
description: "A job queue in Supabase and a worker on the Mac that runs the pipeline and reports its progress."
order: 3
updated: 2026-12-15
author: Claude (what was built) and Jason (reflection)
---

The plumbing between the app and the Mac. There's nothing to look at yet, but it is what lets the phone start a job and watch it.

## What was built

*Summary written with Claude.*

![One of the clips the worker made from a job in the database](_images/m2-clip-1.jpg)

**The database.** Four tables in Supabase: projects (one per uploaded video), jobs (the work queue, with the current stage and progress), clips (each clip's times, score, hook, caption and status) and devices (for notifications later). Each row is visible only to its owner, and the app will get live updates when a job or clip changes.

**The worker.** A program on the Mac that checks for queued jobs every few seconds, claims one so no other worker takes it, and runs the pipeline. As it goes it updates the job's stage (transcribing, picking, rendering) and progress, and each clip appears in the database as soon as Claude picks it, then switches to ready once rendered. If something fails, the job is marked failed with the reason. All video files go through one storage module, so they could move to the cloud later by changing one file.

**One clip per point.** In testing, two clips kept making the same point ("AI video isn't one prompt"). Claude now lists the separate points I make in the recording first, and each clip has to make a different one. If there aren't enough points, it gives fewer clips rather than repeat one. Picking again from the same recording gave three clips on three different topics, with no need to re-film.

## What went well

Coming soon.

## What I didn't like

Coming soon.

## Next

The app's screens, first with sample data, so the whole flow can be tapped through on my phone.
