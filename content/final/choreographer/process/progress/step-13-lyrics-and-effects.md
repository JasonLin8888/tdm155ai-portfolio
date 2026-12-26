---
title: "Step 13: Lyrics that fit the counts, word-timed karaoke and dancer effects"
description: "Groovy finds count 1 from the lyrics, listens to the song to time each word for karaoke, and draws effects that follow the dancers in the final video."
order: 13
updated: 2026-12-21
author: Claude (what was built) and Jason (reflection)
---

The thirteenth step comes from Jason's testing with real songs: only one of three songs had its 8-counts lined up with the lyric lines, and the karaoke drifted on a fast song. The reasons behind each change are in the [decisions](/final/choreographer/process/decisions).

*Code: commit [`8e61a9f`](https://github.com/JasonLin8888/choreographer/tree/8e61a9f) in the choreographer repo.*

## What was built

*Summary written with Claude.*

**8-counts that follow the lyrics.** Groovy used to call the first beat it heard count 1, so the 8-counts were as likely to start on the 3 or the 5 of a phrase. Now, when a song has timed lyrics, Groovy tries every beat as count 1 and suggests the one where the most lines start an 8-count. It also checks whether the tempo should be double. Choreographers can also press "Start an 8-count here" on any line. A line that starts just before a count 1, on the "and" of 8, goes in the 8-count it leads into.

**A wider tempo finder.** A beat finder can't tell 90 from 180 BPM on its own, so it's told to answer within a range. Groovy now looks from 60 to 200 BPM and checks the answer against how strongly the in-between beats hit.

**Word-timed karaoke.** "Time the words" listens to the parts of the song in the cut and times each word to the singing, held words and pauses included. It works the way automatic karaoke videos are made: speech recognition (Whisper, running in the browser on this computer) is matched to the known lyrics, so the words stay exact and only their timing comes from the recording. "Tap the words" times a line by hand at a slower speed. Without word times, the karaoke learns each song's singing speed from its own lines.

![The lyrics panel with Word timing: Time the words and Tap the words](_images/step-13-word-timing.jpg)

**Effects that follow the dancers.** In Final edit, Google's MediaPipe finds up to six dancers' bodies in the video. Four effects draw on them: Glow skeleton, Trails, Sparkles on fast hands and feet, and Connect, glowing threads between dancers' hands. Each effect has a color, a strength and a time range, and the export burns it into the video.

**Small fixes.**
- "Fade every song" lights up only when every song really has that fade.
- The arrow on the Music page's song-file help is bigger.
- The Music cut's side panel is on the left.
- Esc closes the "Check the lyrics" pop-up.

*Tested with generated click tracks, synthetic speech and test lyrics, not real songs.*

## What went well

Coming soon.

## What I didn't like

MediaPipe struggled with a whole group of dancers, but when only one person was standing front and center, it was really good.
