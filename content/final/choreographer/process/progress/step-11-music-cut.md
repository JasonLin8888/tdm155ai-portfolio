---
title: "Step 11: The music cut, rebuilt in four steps"
description: "Songs are trimmed by ear right after upload, and the music cut walks through arranging, fades with shapes you can hear, counts you can check or tap in, and silences."
order: 11
updated: 2026-12-19
author: Claude (what was built) and Jason (reflection)
---

The eleventh step rebuilds the music cut around how choreographers actually make one: pick the part of each song by ear, decide how each one starts and ends, then get the counts. The design is on the page [The music cut, redesigned](/final/choreographer/process/music-cut-redesign).

*Code: commit [`e03a2a1`](https://github.com/JasonLin8888/choreographer/tree/e03a2a1) in the choreographer repo.*

## What was built

*Summary written with Claude.*

**Trimming when a song is uploaded.** A trimmer opens for each new song on the Music page. You drag two handles over the whole song to the part you want, and letting go of a handle plays it. Small nudge buttons fine-tune it, and "Trim" on a song opens it again later.

![The trimmer: Song A's waveform with Start and End handles, keeping 0:24 of 0:40](_images/step-11-trimmer.jpg)

**Song files instead of links.** YouTube refused to send songs to Groovy's server, so the link box is gone. In its place, the Music page explains how to get a song from Spotify, Apple Music or YouTube as a file and upload it.

**Four steps in the Music cut tab:** Arrange, Starts and ends, Counts, and Silence and finish.

1. **Arrange.** Clicking a song adds it after the last one, already trimmed. Dragging a block below the first row makes a second row, so a song or sound effect can overlap another; empty rows close by themselves.
2. **Starts and ends.** For each song, a fade-in and a fade-out, each with a length and a shape: Even, Smooth, Quick or Late. Clicking a shape plays it, with an extra second so the whole fade is heard. The fade's curve is drawn on the block.

![Step 2: Song A with a 2-second Smooth fade-in and a 3-second Quick fade-out, the curves drawn on the block](_images/step-11-fades.jpg)

3. **Counts.** Moving on from step 2 asks whether you want to check the counts Groovy found, since some choreographers don't care about them. You can play the cut with a big count on screen, skip it, or tap the counts in. In tap mode you press the space bar on every count, the first press being the 1, and Groovy works out the tempo from your taps as you go. Whatever comes before the first 1 is the intro, which isn't counted.

![The question before the counts: Play it with the counts, Tap them myself, or Looks fine, skip](_images/step-11-check-counts.jpg)

![Tap mode: after 9 taps Song A is at 99.7 BPM, and the big count shows 2 of 8-count 2](_images/step-11-tap.jpg)

4. **Silence and finish.** Drag "Silence" to the start, between songs or the end, and everything after it moves along. A bar shows the cut's length against a 3- or 5-minute limit. Then save the cut to Drive or download it.

![Step 4: one-second silences between the songs and at the end, and the length bar at 0:56 of 3:00](_images/step-11-silence.jpg)

*The songs are generated click tracks ("Song A" and "Song B") in a test dance, not real music.*

## What went well

Coming soon.

## What I didn't like

Coming soon.
