---
title: "Step 2: Notes"
description: "Building the choreography on the music: the cut as a column of 8-counts with the lyrics, and notes pinned to counts and lyrics."
order: 2
updated: 2026-12-09
author: Claude (what was built) and Jason (reflection)
---

The second step of the software: the stage where the choreography is actually worked out on the music cut from step 1.

*Code: tag [`step-02-notes`](https://github.com/JasonLin8888/choreographer/tree/step-02-notes) in the choreographer repo.*

## What was built

*Summary written with Claude.*

![The notes stage while the music plays: the current 8-count and count are lit, notes on counts on the left, notes on lyrics on the right](_images/step-02-notes.jpg)

**The cut as 8-counts.** The music cut is laid out as a column of 8-counts (or 6s or 4s), numbered straight through the piece even when the song underneath changes, with the lyrics sung in each. While the music plays, the column scrolls along like Spotify's lyrics: the current 8-count, count, and line light up. Clicking any count or lyric jumps there.

**Notes.** Notes pinned to a count go in the left margin and notes pinned to a lyric in the right margin, like comments in Google Docs, each with the name of whoever wrote it, ready for when projects are shared with co-choreographers. A note can be added by double-clicking a count or lyric, or by pressing N (count) or L (lyric) while the music plays, to catch an idea the moment it comes.

**Notes survive edits to the cut.** Each note points at a moment in the original song, not in the cut, so trimming or moving clips doesn't knock notes off their counts. Notes on music that's been cut out are kept in a list at the bottom in case that part comes back.

![The lyrics panel: lyrics found on LRCLIB for one song, and options to search, paste, or nudge the timing](_images/step-02-lyrics.jpg)

**Lyrics.** Time-synced lyrics are looked up automatically on LRCLIB, a free lyrics library, picking the version whose length matches the song file. They can also be searched for, pasted in, nudged earlier or later to line up with a different release, or, for lyrics without timing, timed by tapping a key as each line starts.

**Practice tools.** A strip above the player shows the next few counts scrolling under the playhead, and the music can slow down to 0.5–0.9× without changing pitch.

## What went well

Coming soon.

## What I didn't like

Coming soon.

## Next

Recording: filming yourself (with a countdown) or uploading a video, with the notes on screen.
