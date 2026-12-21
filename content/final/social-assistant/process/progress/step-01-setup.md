---
title: "Step 1: Setup"
description: "Free accounts, the class API keys, an empty iPhone app, and one test call to each AI."
order: 1
updated: 2026-12-15
author: Claude (what was built) and Jason (reflection)
---

Before any clipping, everything the clipper needs had to talk to each other: my iPhone, my Mac, the AI models and a database.

## What was built

*Summary written with Claude.*

**The plan.** The app has three parts. The iPhone app picks a video, uploads it and shows the results. My Mac does the heavy work (transcribing, picking clips, rendering) and stores the video files. A free Supabase database keeps track of projects, jobs and clips, so the phone can see progress live. Everything costs $0: the AI runs on the API keys my class provides, and the video files stay on my Mac's disk.

**The app.** An empty iPhone app built with Expo (React Native), opened on my phone through the Expo Go app.

**The AI.** One test call each to Claude, through Harvard's HUIT endpoint, which picks the clips later, and to OpenAI's Whisper, which writes down what I say with the time of every word.

## What went well

Coming soon.

## What I didn't like

Coming soon.

## Next

The clipping itself, run as a command on the Mac before there is any app to press.
