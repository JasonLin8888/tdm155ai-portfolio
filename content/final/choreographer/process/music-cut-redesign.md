---
title: The music cut, redesigned
description: "Rethinking the music cut so a choreographer with no audio experience can trim songs, shape the fades and get their counts, written with Jason before building it."
order: 4
updated: 2026-12-19
author: Claude
---

*Written by Claude on 2026-12-19 from Jason's description, then revised with Jason's changes. Built the same day (step 11); the one change in building: the counts are numbered straight through the cut, as Notes already did.*

## What it's for

A college choreographer who has never used Audacity picks 2–3 songs, plus maybe a sound effect or a voice clip. They keep the part of each song they like and decide how each one starts and ends. Then the app tells them the counts. The finished cut is usually 3 minutes, or 5 for the two longer sets each semester. It should take minutes, not an evening.

What Jason wants:
- Choreographers cut by ear, not by counts. A cut can split an 8-count and can leave 2–3 seconds of lead-up before the first count.
- Trimming happens when the song is uploaded, on the Music page.
- Tracks stay in the Music cut tab, so songs can overlap: one fades out while the next fades in, or a sound effect or voice clip plays over a song.
- Every song can fade in and fade out. You choose the length and the shape of the fade, and hear each shape before picking it.
- Silence comes last, once the songs are in place: at the start (some players, Drive for one, swallow the first second), between songs, and at the end for the bow.
- Any number of songs, sound effects and voice clips.
- Counts are found for you after the cut is made. Then a pop-up asks whether you want to check them, because some choreographers don't care about counts.

References: Spotify's Mix (transition presets such as Fade and Blend, chosen with the waveform in view), Apple Music's AutoMix, and phone apps like DanceBeat and 8Count that number the 8-counts for you and let you fix them when they're wrong.

### Do songs really overlap in dance cuts?

Rarely in showcase sets like AADT's, where songs usually meet with a fade or a short silence. Overlap is more common in competition and cheer mixes, which layer sound effects, voiceovers and mashed-up songs over each other ([Power Music Cheer](https://www.powermusiccheer.com/2022-pop-mashup.html), [dance team mix guide](https://dance-team-music-mixes.pages.dev/)). So tracks stay, but the screen is built for the common case: one row of songs, with a second row that only appears when you drag something onto it.

## The flow

Trimming is on the Music page. The Music cut tab then has four steps across the top: **1 Arrange → 2 Starts and ends → 3 Counts → 4 Silence and finish**. You can go back and forth between them.

### On the Music page: trim when you upload

Right after a song is uploaded (or added from a link), its trimmer opens:
- the whole song's waveform with two big handles;
- the times are shown, and a play button plays just the kept part;
- "play from here" buttons at each handle, and small nudge buttons (±1 s, ±0.1 s) for fine tuning;
- "Keep the whole song" skips it. You can reopen the trimmer from the song's row at any time.

The trim carries into the Music cut.

### Step 1: arrange

- **Songs in order.** Clicking a song at the top adds it to the end of the first row, right after what's there. Drag a block to reorder.
- **Tracks.** There's one row to start with. Dragging a block below it makes a second row, so it can play over the song above: a sound effect, a voice clip, or the next song coming in while the last one fades out. Empty rows disappear.
- **Small trim fixes.** Dragging a block's end still trims it, for a quick fix without going back to the Music page. The part you cut stays faintly visible past the handle. Snapping:
  - **Off** by default, because you cut by ear;
  - **Seconds**;
  - **Beats**;
  - **Count 1**.

### Step 2: starts and ends

You pick a song, and two panels show: **How it starts** and **How it ends**.

1. **Length:** none (starts or ends right on the sound), 1, 2, 3, 5 or 8 seconds, or a slider.
2. **Shape:** four buttons, each with a small drawing of the curve:
   - **Even:** the volume changes at a steady rate (linear).
   - **Smooth:** gentle at both ends, the most natural sounding (an S-curve).
   - **Quick:** most of the change happens right away. A fade-out drops fast, then trails off.
   - **Late:** holds almost full volume, then drops at the end. A fade-in comes up late.
3. **Hearing it:** clicking a shape plays it right away, with one extra second so you hear the whole fade.
   - A fade-out starts 1 second before the fade: a 1-second fade plays the last 2 seconds, and a 3-second fade the last 4.
   - A fade-in plays from the start through the fade, plus 1 second.

Every song's start and end show the chosen fade on its block, so you can see the whole cut at a glance.

### Step 3: counts

1. **Found for you.** When you open this step, the app finds the beat of each song and numbers the 8-counts all the way through the cut. Lead-up before the first beat is marked **"intro, not counted"**.
2. **The pop-up.** Before you move on, it asks: *"Do you want to check the counts?"*
   - **Looks fine, skip** goes straight to step 4.
   - **Play it with counts** plays the cut with a big "5… 6… 7… 8" on screen, at any speed, so you can hear whether they're right.
   - **Tap them myself** opens tap mode.
3. **Tap mode.** The song plays, and you press the space bar (or a big Tap button on a phone):
   - The first press is the 1 of the first 8-count.
   - Keep pressing on every count. After a few presses Groovy knows the tempo and fills in the counts ahead, and each press after that fine-tunes it.
   - Stop pressing when it's right, and the rest of the song follows that tempo. Each song is tapped separately, since each has its own tempo.
   - "Start over" clears the taps for that song.
4. **Small fixes** without tapping:
   - **Tap 1 here:** moves where the 1 falls.
   - **Counts too fast / too slow:** switches to half time or double time.

### Step 4: silence and finish

- **Silence.** A "Silence" block sits next to the songs at the top. Drag it to the start, between songs, or to the end, and drag its edge to change how long it is. It's drawn as a striped block labelled "Silence 1.5 s". Counts skip over it.
- **Length.** A bar shows the cut's length against your limit, e.g. "2:58 of 3:00". The limit is 3 or 5 minutes, changeable, and you get a warning if you go over.
- **Finish.** Play the whole cut, save it to Drive, and go on to Notes.

## Beat finding

Right now Groovy finds each song's tempo and one first beat, and assumes the tempo never changes. That works for most pop, K-pop and hip-hop songs, which are produced at a steady tempo. Step 3's fixes cover the cases where it's wrong.

A better option is a small AI beat-and-downbeat model that runs in the browser (Beat This!, about 10 MB, MIT license). It finds where each 1 falls even when the tempo drifts. I'd try it on a few of your real songs before deciding whether it's worth the download.

## What changes underneath

- A song in the cut keeps its trim (start and end in the song), its place in the row, and its fades. A fade now has a length in seconds and a shape.
- Silence becomes its own kind of block.
- Notes and formations still attach to a moment in an original song, so they keep their place when the cut is trimmed or reordered.
- Tracks stay. A row only shows when something is on it.
- Tapped counts are saved per song: where the 1 falls and the tempo.
- Volume, Normalize and Muffle stay available, behind "More" on a song's block.
