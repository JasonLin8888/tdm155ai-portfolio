---
title: "Step 2: The clipping pipeline"
description: "One command on the Mac turns a long recording into ranked, captioned vertical clips."
order: 2
updated: 2026-12-15
author: Claude (what was built) and Jason (reflection)
---

The core of the clipper, built and tested as a command on my Mac before any app screens.

## What was built

*Summary written with Claude.*

![A finished clip: vertical, centred on my face, with the hook at the top and word-by-word captions](_images/m1-clip-1.jpg)

**The steps.** One command runs the whole pipeline on a recording:

1. **Transcribe.** Whisper writes down every word with its timing, including the "um"s, so they can be cut later.
2. **Split into lines.** The transcript is broken into short numbered lines at sentences, commas and pauses.
3. **Pick clips.** Claude reads the numbered lines and picks the moments that stand on their own: a hook in the first two seconds, a payoff at the end. For each one it writes a score out of 100, an on-screen hook, a post caption, hashtags and the reason it picked it. The code then checks every pick: the length has to fit, and clips can't overlap. If a pick fails, Claude gets the errors, with nearby line ranges that would fit, and one more try.
4. **Clean up.** Long pauses are shortened and "um"s and "uh"s are cut.
5. **Reframe.** The horizontal video is cropped to vertical 9:16 and follows my face, found with Google's MediaPipe face detector.
6. **Captions and render.** Big word-by-word captions are burned in, with the word I'm saying in yellow, plus the hook in a white box for the first 3 seconds.

**Testing on a real recording.** I filmed a 10.8-minute video about making my AI short drama and ran it through. Fixes along the way:

- **Colour.** iPhone videos are HDR. The first conversion to normal colour made me look like I was glowing, so it was changed and matched against Apple's own conversion.
- **File size.** The first clips were about 90 MB for 30 seconds. They are now capped at around 30 MB.
- **Length.** Claude's first picks often ran too long. The code now measures each clip after the cuts and tells Claude exactly how much to trim.
- **Captions.** They covered my mouth, so they moved lower, and every part of their look became a setting.

Three clips came out that I'd post.

## What went well

Coming soon.

## What I didn't like

Coming soon.

## Next

The database and a worker on the Mac that picks up jobs on its own.
