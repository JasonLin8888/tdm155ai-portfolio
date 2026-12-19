---
title: The music cut, redesigned
description: "Rethinking the music cut so a choreographer with no audio experience can trim songs, shape the fades and get their counts, written with Jason before building it."
order: 4
updated: 2026-12-19
author: Claude
---

*Written by Claude on 2026-12-19 from Jason's description. Nothing here is built yet.*

## What it's for

A college choreographer who has never used Audacity picks 2–3 songs, plus maybe a sound effect or a voice clip. They keep the part of each song they like and decide how each one starts and ends. Then the app tells them the counts. The finished cut is usually 3 minutes, or 5 for the two longer sets each semester. It should take minutes, not an evening.

What Jason wants:
- Choreographers cut by ear, not by counts. A cut can split an 8-count and can leave 2–3 seconds of lead-up before the first count.
- Every song can fade in and fade out. You choose the length and the shape of the fade, and hear each shape before picking it.
- Silence can be placed anywhere and is visible as a block you can drag:
  - at the start, because some players (Drive, for one) swallow the first second;
  - between songs, for a fade to black;
  - at the end, for the bow.
- Trimming is obvious, and you can already trim on the Music page.
- Any number of songs, sound effects and voice clips.
- No tracks needed.
- The counts are found for you after the cut is made, because you can't check counts before that.

References: Spotify's Mix (transition presets such as Fade and Blend, chosen with the waveform in view), Apple Music's AutoMix, and phone apps like DanceBeat and 8Count that number the 8-counts for you and let you fix them when they're wrong.

## The flow: three steps instead of one crowded screen

The Music cut tab gets three steps across the top: **1 Trim and order → 2 Starts and ends → 3 Counts**. You can go back and forth between them.

### On the Music page: trim right away

Each song in the list can open a trimmer:
- the whole song's waveform with two big handles;
- the times are shown, and a play button plays just the kept part;
- "play from here" buttons at each handle, and small nudge buttons (±1 s, ±0.1 s) for fine tuning.

If you already know which part you want, you're done here. What you set becomes the song's starting trim in the cut.

### Step 1: trim and order

- **One row, in order.** Songs sit left to right as blocks sized by their length: A, then B, then C. There are no tracks. Clicking a song at the top adds it to the end. Drag a block to reorder.
- **Trimming on the block itself.** Each block has a handle on each end. Dragging a handle trims, and the part you cut stays faintly visible past the handle, so you can see what's left out. Snapping:
  - **Off** by default, because you cut by ear;
  - **Seconds**;
  - **Beats**;
  - **Count 1**.
- **Silence.** The bar at the top has a "Silence" block next to the songs. Drag it to the start, between songs, or to the end, and drag its edge to change how long it is. It's drawn as a striped block labelled "Silence 1.5 s".
- **Overlap.** Dragging a song left onto the one before it makes them overlap, which blends them (a crossfade). This is rare, but possible.
- **Length.** A bar shows the cut's length against your limit, e.g. "2:58 of 3:00". The limit is 3 or 5 minutes, changeable, and you get a warning if you go over.
- **Sound effects and voice clips** are added like songs and are just shorter blocks.

### Step 2: starts and ends

You pick a song, and two panels show: **How it starts** and **How it ends**.

1. **Length:** none (starts or ends right on the sound), 1, 2, 3, 5 or 8 seconds, or a slider.
2. **Shape:** four buttons, each with a small drawing of the curve:
   - **Even:** the volume changes at a steady rate (linear).
   - **Smooth:** gentle at both ends, the most natural sounding (an S-curve).
   - **Quick:** most of the change happens right away. A fade-out drops fast, then trails off.
   - **Late:** holds almost full volume, then drops at the end. A fade-in comes up late.
3. **Hearing it:** clicking a shape plays it right away.
   - A fade-out plays from twice the fade length before the end (a 5-second fade plays the last 10 seconds).
   - A fade-in plays from the start through the fade, plus 3 seconds.

Every song's start and end show the chosen fade on its block, so you can see the whole cut at a glance.

### Step 3: counts

- The app finds the beat of each song and shows the cut with **8-counts numbered all the way through**: 8-count 1, 2, 3… until the end. The tempo is shown where it changes from song to song.
- Lead-up before the first beat is marked **"intro, not counted"**, so counting starts where the dancing starts.
- **Play with counts:** the music plays with a big "5… 6… 7… 8" on screen, at any speed.
- **When the counts are wrong**, fix them while listening:
  - **Tap 1 here:** tap on a count 1 to move where the 1 falls.
  - **Counts too fast / too slow:** switches to half time or double time.
  - Tap along to set the tempo.
- When the counts look right: **Done → Notes**.

## Beat finding

Right now Groovy finds each song's tempo and one first beat, and assumes the tempo never changes. That works for most pop, K-pop and hip-hop songs, which are produced at a steady tempo. Step 3's fixes cover the cases where it's wrong.

A better option is a small AI beat-and-downbeat model that runs in the browser (Beat This!, about 10 MB, MIT license). It finds where each 1 falls even when the tempo drifts. I'd try it on a few of your real songs before deciding whether it's worth the download.

## What changes underneath

- A song in the cut keeps its trim (start and end in the song), its place in the row, and its fades. A fade now has a length in seconds and a shape.
- Silence becomes its own kind of block.
- Notes and formations still attach to a moment in an original song, so they keep their place when the cut is trimmed or reordered.
- The tracks go away, and existing cuts are laid out in one row in time order.
- Volume, Normalize and Muffle stay available, behind "More" on a song's block.
