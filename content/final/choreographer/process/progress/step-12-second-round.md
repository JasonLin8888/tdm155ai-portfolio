---
title: "Step 12: A second round of fixes across the app"
description: "Trimmer handles and keys, a three-step music cut where clips make room for each other, fades that start partway, karaoke lyrics with romanization, and blocking that starts with Formation 1."
order: 12
updated: 2026-12-21
author: Claude (what was built) and Jason (reflection)
---

The twelfth step works through a long list of Jason's notes from using the app, page by page. The reasons behind each change are in the [decisions](/final/choreographer/process/decisions).

*Code: commit [`75dcd94`](https://github.com/JasonLin8888/choreographer/tree/75dcd94) in the choreographer repo.*

## What was built

*Summary written with Claude.*

**The trimmer.** The handles have knobs, so it's clear they can be dragged. Hovering over the song shows a gray line, and clicking moves the playhead there. When the song is paused, the playhead stays, and a handle let go near it snaps to it. Every button names its key (Space, ← →, [ and ]), and the keys are listed under the controls. There are ±5 s skips, speeds from 0.25× to 2×, and boxes to type the exact start and end.

![The trimmer with knobbed handles, the speed buttons, typed start and end times, and the list of keys](_images/step-12-trimmer.jpg)

**Number boxes and paired nudges.** Every slider in the app has a box beside it for an exact number, since sliders are good for rough values and boxes for exact ones (as NN/g, Baymard and Apple's guidelines all say). Nudge buttons show their units and come in pairs: −0.1 s next to +0.1 s.

**The music cut in three steps:** Arrange, Counts and Finish. Everything stays editable in every step.

- **Arrange** now holds the order, the fades and the silences. Clips make room for each other: dropping one in front of another pushes the later clips along and keeps the gaps between them. Clicking a clip moves the playhead there. Clips can be copied, pasted and duplicated. A fade can start or end partway, set by dragging a dot on the clip. Quick buttons line the songs up end to end, put 1 s or 3 s gaps between them, or fade every song (3 s, smooth). The empty row under the others says what it's for: "Drag a clip here to play it at the same time as another".
- **Counts** has "Tap 1 here" on its own row, then Tempo (a BPM box, too fast / too slow) and Timing (earlier / later). While the cut plays, the panel follows the song that's playing.
- **Finish** adds "No limit" to the 3:00 and 5:00 length limits.

![The Finish step: the length with a No limit choice, and saving the cut to Drive](_images/step-12-finish.jpg)

**Lyrics.** Lyrics that were searched or tapped in now save. Notes on lyrics open on the right. Lyrics can be edited like text, all at once or one line at a time, and a line can be split where a new 8-count starts. The line being sung lights up word by word, karaoke style. Lyrics can be shown as the original, romanized (Korean, Japanese and Chinese, built in) and an English translation (pasted in for now). Opening Notes with lyrics missing asks you to check them, with a Skip button.

![Check the lyrics: a pop-up on entering Notes when songs have no lyrics, with Search, Paste and Skip](_images/step-12-check-lyrics.jpg)

![The lyrics panel after pasting timed lyrics, with buttons to edit the words or add a translation, and Original / Romanized / Translation in the toolbar](_images/step-12-lyrics.jpg)

**Blocking.** Formation 1 is there from the start, and the wings have the same grid as the stage. The stage size can be set, and dancers keep their spots when it changes. "Formation at playhead" pauses the music first when it's playing. Dancers glide along their paths between formations, like ArrangeUs.

![Blocking with the stage size and grid controls, and the wings drawn with the same grid](_images/step-12-blocking.jpg)

**Everywhere else.**
- Audio pauses when you leave a page.
- Rehearsal has a small Record button in a corner.
- The final edit can save to Drive.
- The Share pop-up has a wider role menu and a red trash can to remove someone.
- Unlinking a Drive folder now says it's unlinked.

*The songs are generated click tracks and the lyrics are test lines in a test dance, not real music.*

## What went well

Coming soon.

## What I didn't like

Coming soon.
