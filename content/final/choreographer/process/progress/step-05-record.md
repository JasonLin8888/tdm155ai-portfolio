---
title: "Step 5: Record"
description: "Filming yourself dancing with your notes on screen, uploading videos that line themselves up with the music, and adding notes while watching."
order: 5
updated: 2026-12-15
author: Claude (what was built) and Jason (reflection)
---

The fifth step: recording yourself dancing the choreography, so you can watch it back and fix it.

*Code: commit [`4d2131c`](https://github.com/JasonLin8888/choreographer/tree/4d2131c) in the choreographer repo.*

## What was built

*Summary written with Claude.*

**Recording.** Press Record, and a countdown (none, 3, 5 or 10 seconds, with a beep each second) gives you time to get away from the computer before the music starts, from the playhead or from the top. The music is recorded straight from the app into the video instead of through the camera's microphone, so every take sounds clean and lines up with the counts exactly. The microphone can be mixed in too, for counting out loud.

**Notes on screen.** While recording, the side of the screen shows the 8-count and count in big type, the lyric being sung and the next one, and the notes pinned to this 8-count and the next, so the notes from step 2 are readable from across the room.

![Watching a take: the video on the left, and the current 8-count, count, and a note added while watching on the right](_images/step-05-watch.jpg)

*The test picture comes from the browser's fake camera, used for testing.*

**Uploading videos.** Videos filmed on a phone can be uploaded too. The app lines each one up with the music by itself: it turns both soundtracks into a curve that spikes on beats and hits, and slides the video's curve along the music cut's to find where they match. If the match isn't clear, it says so, and the video can be lined up by hand, a count or a tenth of a second at a time.

**Watching and noting.** Takes play back mirrored (like a studio mirror) or slowed to 0.5× or 0.75×, with the same notes on screen. Pressing N or L adds a note on the count or lyric you're watching. Because the take is lined up with the music, the note is pinned to that moment in the song, so it also shows up in the notes stage, marked with the take's name.

**Saving.** Takes are saved in the browser and can be renamed, downloaded (as MP4 where the browser can record it), or deleted. Uploading to Google Drive or YouTube from the app is planned for later.

## What went well

Coming soon.

## What I didn't like

Coming soon.

## Next

Rehearsal: uploading rehearsal videos and leaving comments and drawings at exact moments.
