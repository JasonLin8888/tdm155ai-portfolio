---
title: "Step 16: Takes from Drive, filming past the music, and take notes"
description: "Takes can come from Drive, recording can keep going after the music ends, and notes written on a take stay with it until they're pinned to the plan."
order: 16
updated: 2026-12-28
author: Claude (what was built) and Jason (reflection)
---

Jason wrote a plan for the next part of Groovy: layered choreography, shared notes, and putting the best takes together. They asked Claude to change it wherever something would work better for the choreographer. This step is the first part: getting footage in, and making notes on it useful. The reasons behind each choice are in the [decisions](/final/choreographer/process/decisions).

*Code: commit [`b4dca11`](https://github.com/JasonLin8888/choreographer/tree/b4dca11) in the choreographer repo.*

## What was built

*Summary written with Claude.*

**Takes from Drive.** Videos already in Google Drive (filmed on a phone and synced, say) can be picked in Record. They're added as takes and lined up with the music by their sound, like uploads.

**Filming past the music.** A "Stop with the music" switch, off by default. With it off, the recording keeps going after the music ends until you press Stop, so a burst of inspiration at the end is still filmed. The prompter shows "After the music +12s" there, and notes on that part stay on the take, since there's no count to pin them to.

**Take notes stay on the take until pinned.** Notes written while watching a take used to go straight into the plan. Watching a bad take could flood Notes, so now they stay with the take. The pin on a note puts it in the plan: it shows in Notes, marked "from Take 2", and on the prompter while recording. Clicking "from Take 2" opens Record on that take at that moment. Notes has a "Take notes" switch to see the unpinned ones too.

**Notes that cover a stretch.** "Ends here" on a take note makes it cover the music from its count to where the take is now ("8-count 2 · count 4 → 8-count 2 · count 8"). The prompter shows it on every 8-count it covers.

![Watching a take in Record: one note still on the take, one pinned to the plan and covering a stretch, both on the prompter](_images/step-16-take-notes.jpg)

*Tested with a test dance, generated music and test videos. The camera can't be used in the test browser, so recording past the music wasn't tried with a real camera.*

## What went well

Coming soon.

## What I didn't like

Coming soon.
