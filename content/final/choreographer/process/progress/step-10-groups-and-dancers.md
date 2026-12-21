---
title: "Step 10: Suggestions, groups, and the dancer's view"
description: "Assistant choreographers suggest notes for approval, named groups and @everyone can be tagged, each dancer sees the dance from their own side, and videos can be uploaded from the computer straight into Drive."
order: 10
updated: 2026-12-18
author: Claude (what was built) and Jason (reflection)
---

The tenth step finishes the roles from step 9 and makes a shared dance useful from a dancer's side.

*Code: commit [`9f915b7`](https://github.com/JasonLin8888/choreographer/tree/9f915b7) in the choreographer repo.*

## What was built

*Summary written with Claude.*

**Assistants suggest notes.** In Notes, an assistant choreographer's new note is a suggestion: a dashed card marked "suggestion". The choreographer (or a co-choreographer) approves each one on its own, and it becomes an ordinary note, still signed by the assistant. Or they turn it down and it's deleted. The Notes tab shows how many suggestions are waiting.

![Notes: an assistant's suggestion with Approve and Turn down, between two of the choreographer's notes; the Notes tab shows 1 waiting](_images/step-10-suggestion.jpg)

**Groups and @everyone.** In Blocking, the choreographer picks some dancers and makes a named group, like "Front line". A comment or note can tag the group (@Front line) or @everyone, and that counts as tagging each of them.

**The dancer's view.** A dancer opening a shared dance sees it from their side:

- Rehearsal starts on **About me**: the comments that tag them, their group, or everyone.
- Notes has an About me switch.
- Blocking picks them out on the stage and grays everyone else.

Dancers and viewers can no longer drag dancers or change notes: those controls aren't shown to them. Someone the choreographer didn't match to the cast can say which dancer they are.

![A dancer's view of Blocking: Amy Chen ("you") picked out, the other dancers grayed](_images/step-10-dancer-blocking.jpg)

![Rehearsal for the same dancer: About me shows the comments that tag her group (@Front line) and @everyone, and the stage map picks her out](_images/step-10-about-me.jpg)

*The dance, dancers and comments are a demo (made-up names, a fake Drive and generated test videos), so no real dancers are shown.*

**Uploading from the computer.** Rehearsal and the final edit can take a video from the computer again ("Upload from device"), and it's saved to the dance's Drive folder so everyone can watch it. They can also pick from Drive.

**Getting ready to go online.** The app is ready to be hosted on Vercel, so share links work for people on other computers. The sign-in server was rewritten in plain JavaScript, because Vercel couldn't compile it with the newest TypeScript.

## What went well

Coming soon.

## What I didn't like

Coming soon.

## Next

Putting Groovy online on Vercel and trying a shared dance with the real troupe.
