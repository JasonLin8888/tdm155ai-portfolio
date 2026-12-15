---
title: "Step 4: AI paths for blocking"
description: "Planning dancers' paths between formations so no one collides, checking each transition, and assigning spots for the least walking."
order: 4
updated: 2026-12-15
author: Claude (what was built) and Jason (reflection)
---

The second part of blocking. Messy formation changes, with dancers bumping into each other or rushing to their spots, are a common problem, so this step plans the paths for you and checks every transition.

*Code: commit [`f6d4517`](https://github.com/JasonLin8888/choreographer/tree/f6d4517) in the choreographer repo.*

## What was built

*Summary written with Claude.*

I asked whether AI could generate the paths between formations, and whether it would need an extra download like yt-dlp or ffmpeg. It doesn't: planning paths for a group is a well-known problem in robotics and video-game crowds, and it runs right in the app in a fraction of a second, even for 35 dancers.

![Straight lines: the front and back rows swap places, and six pairs of dancers bump into each other](_images/step-04-straight.jpg)

**The problem.** In this test, the front and back rows swap places over 4 counts. If every dancer walks in a straight line, six pairs collide in the middle, and the transition check lists every one of them, with the count where it happens.

![Planned paths: one dancer in each pair curves around the other, and the transition check is clear](_images/step-04-planned.jpg)

**Planned paths.** Every dancer starts with a straight line. The longest moves are planned first, and anyone who'd come too close to someone already planned tries a few variations (curving to one side, or starting a count or two later and moving a little faster) and takes the simplest one that keeps them clear. A second pass re-plans anyone still too close. Dashed lines on the stage show each dancer's path, in their color.

![Mid-transition: the back row walks straight while the front row curves around them](_images/step-04-moving.jpg)

**Transition check.** Each transition is checked for dancers who bump into each other and dancers who'd have to cover more than one and a half grid squares a count (a run). Clicking a warning picks those dancers and jumps to the moment it happens. The bar under the stage marks transitions with problems in orange.

**Least walking.** One button swaps who stands in which spot so that everyone, or just the selected dancers, walks as little as possible from the formation before. It uses the Hungarian algorithm, a classic method for matching people to places at the lowest total cost.

## What went well

Coming soon.

## What I didn't like

Coming soon.

## Next

Recording: filming yourself (with a countdown) or uploading a video, with the notes on screen (step 5).
