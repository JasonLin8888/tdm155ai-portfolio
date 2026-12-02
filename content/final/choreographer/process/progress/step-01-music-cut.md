---
title: "Step 1: The music cut"
description: "The first working version: a home screen, music upload, and an editor for cutting songs together on the counts."
order: 1
updated: 2026-12-02
author: Claude (what was built) and Jason (reflection)
---

The first version of the software. I started with the music cut because every later stage (notes, recording, blocking) is built on its counts.

*Code: tag [`step-01-music-cut`](https://github.com/JasonLin8888/choreographer/tree/step-01-music-cut) in the choreographer repo.*

## What was built

*Summary written with Claude.*

![The home screen: start a new dance or reopen one where you left off](_images/step-01-home.jpg)

**Home.** Start a new dance or reopen a saved one. A dance reopens at the stage you left it on.

![The music stage: upload songs, with the tempo of each detected](_images/step-01-music.jpg)

**Music.** Upload songs by dragging them in or with the Upload button, up to 99:59 of music in all. The app detects each song's tempo when it's added. Pasting a YouTube link is planned for the desktop version.

![The music cut: songs on tracks, with a gold line on every count 1](_images/step-01-cut.jpg)

**Music cut.**

- **Placing songs.** Songs sit at the top and are dragged onto tracks. A grey shadow shows where a song will land, and clips stick back to back.
- **Counts.** Every clip shows its own song's counts: a long gold line on each count 1 and short lines on the others. The ruler shows the counts for the whole cut, in 8s, 6s, or 4s.
- **Trimming.** Trimming a clip snaps its ends to a count 1. A dot on each end turns green when that end is on a count 1, so it's easy to see whether a cut starts and ends on the phrase.
- **Count 1.** Since software can't reliably tell where count 1 is, you set it yourself: play the music and press "Count 1 is here" on the beat.
- **Sound.** Each clip has volume, normalize, muffle, and fades measured in counts. A six-band EQ has presets for bass, vocals, hip hop, Chinese traditional, jazz, and small speakers.
- **Export.** The finished cut exports as a WAV file.

**How it's built.** The software is a web app (React and TypeScript, built with Vite) that runs in the browser and saves everything in the browser, with no account or server. The sound uses the browser's Web Audio API, and tempo detection uses the `web-audio-beat-detector` library.

## What went well

Coming soon.

## What I didn't like

Coming soon.

## Next

The notes stage: lyrics and counts scrolling with the music, with notes pinned to them.
