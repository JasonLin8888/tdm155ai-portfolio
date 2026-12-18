---
title: "Step 9: Sharing a dance, and who changed what"
description: "Sharing a dance like a Google Doc, with roles for co-choreographers, assistants, dancers and viewers; a history of every edit; and earlier versions of each formation that can be brought back."
order: 9
updated: 2026-12-18
author: Claude (what was built) and Jason (reflection)
---

The ninth step, and the second part of sharing: a dance can now be opened by the whole troupe, live.

*Code: commit [`0a87a52`](https://github.com/JasonLin8888/choreographer/tree/0a87a52) in the choreographer repo.*

## What was built

*Summary written with Claude.*

**Sharing like Google Docs.** The Share button puts the dance online (in Firebase). A dance starts private. The choreographer invites people by email, or turns on "anyone with the link" (to view, or to view and comment), the way Figma, Canva and Google's apps do. Someone who opens the link without access can ask for it, and the choreographer lets them in from the Share screen. Invites can go out as a Gmail draft or a copied message. Each person has a role:

- **Co-choreographer:** edits everything.
- **Assistant choreographer:** comments (and, from step 10, suggests notes).
- **Dancer:** comments on rehearsal videos and replies to any comment, since dancers give each other useful feedback too. An invited dancer is matched to their name in the cast, so tags reach them.
- **Viewer:** only looks.

The choreographer also picks which stages dancers and viewers can open. Notes and the final edit are stored apart from the rest, so hiding them really hides them. Edits, comments and replies show up for everyone as they happen, and Firebase's rules (not just hidden buttons) enforce who may do what.

**Videos and music from Drive.** A shared dance's songs are saved to its Drive folder on their own, so everyone can hear the music. Rehearsal videos are picked from the folder, so everyone can watch them.

**Who changed what.** Every edit is tagged with who made it. The History button lists the changes in plain words ("moved Cara Diaz in 'Opening'"), newest first, and can show one person's. Formations, notes and videos say who last edited them.

![The History panel: each entry is one person's edits over a couple of minutes, in plain words, with Restore on a formation change](_images/step-09-history.jpg)

**Earlier versions of a formation.** If a change to a formation isn't liked, it can be undone later, not just with undo. Under "See earlier versions", each version is a small floor plan with when it was replaced and what changed, and Restore brings it back. Restoring is an ordinary edit, so it can be undone too. Dances that aren't shared keep the same history in the browser.

![Blocking with "Hide earlier versions (1)" open: the formation now, and the version before it with a Restore button](_images/step-09-versions.jpg)

*The dance, dancers and history are a demo (made-up names, a generated test song), so no real dancers are shown.*

## What went well

Coming soon.

## What I didn't like

Coming soon.

## Next

Assistants' suggestions, groups of dancers, and the dancer's own view of a dance.
