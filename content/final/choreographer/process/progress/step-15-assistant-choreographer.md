---
title: "Step 15: Parts, ripples and an AI assistant choreographer"
description: "Different choreography for groups and soloists in the same 8-count, a ripple maker, ideas read from the music, a sourced dance library, and Ask Groovy."
order: 15
updated: 2026-12-21
author: Claude (what was built) and Jason (reflection)
---

Most AADT pieces have everyone doing the same move, because choreographers make moves up while listening to the cut. Jason wanted Groovy to help with what their favorite choreographers do: give small groups and soloists their own choreography, build ripples and dynamics, and suggest ideas with their history credited. The reasons behind each choice are in the [decisions](/final/choreographer/process/decisions).

*Code: commit [`b263701`](https://github.com/JasonLin8888/choreographer/tree/b263701) in the choreographer repo.*

## What was built

*Summary written with Claude.*

**Parts.** A note on a count can be for everyone, a group, or chosen dancers. Notes lines them up in lanes under each 8-count. Blocking rings each dancer in their part's color, and Record shows each dancer their own part.

**The ripple maker.** Pick the dancers in an order (left to right, center out, by group, or dragged), a gap (half a count, one or two) and the move. Groovy lists who goes on which count, and in Blocking a pulse travels across the stage as the ripple reaches each dancer.

**Ideas from the music.** Groovy reads each 8-count's loudness and how busy it sounds, and marks moments: a build that suits a ripple, a drop for contrast, a quiet stretch with no singing that's good for a formation change, the highest-energy part for quick, sharp moves. It also finds lyric images worth dancing, like water, a flower, a heart or spinning. These show as small chips in Notes and as marks on Blocking's formation bar. This runs on the computer and is free.

**A dance library with history and credit.** It has 64 entries:
- choreographic devices, like canon, accumulation and call and response
- formations
- dynamics and levels
- hand work, like tutting, waacking, mudras and the orchid hand
- Asian and Asian American traditions and crews

Each entry has where it comes from, who created it where that's known, its cultural context, and real sources that were checked. Forms that are ceremonial or belong to a community carry a note on crediting them with care.

![The dance library: search and filter by kind, each entry with its history and sources](_images/step-15-library.jpg)

**Ask Groovy.** It works on Notes, Record and Blocking. Ask about the 8-count you're on, for example "I'm too high here, how can I change levels or add floorwork?", "More intricate hands" or "Good place to change formation?".
- **What it knows:** that part's music, lyrics, notes, parts and formation. On Record it also gets a few still frames and body-tracking measures, like how high or low you are and how big your movement is.
- **Credit:** ideas from the library are cited with their history. Anything else is marked as Groovy's own idea.
- **Comments:** it replies to every new note and comment, labeled as AI, with a switch to turn that off.
- **The model:** first built on Claude through the class's Harvard HUIT key, then switched to **Claude Opus 5.5 through the Claude API** (Anthropic's SDK) on Groovy's server ([commit](https://github.com/JasonLin8888/choreographer/commit/dbbc188)). Answers come back as structured output in a fixed JSON shape, and a declined harmless question is retried on Anthropic's fallback model.

![Ask Groovy on Notes, with quick prompts for the 8-count at the playhead](_images/step-15-ask-groovy.jpg)

*Tested with test dances, generated music and test lyrics. Three real AI calls were made to check the connection.*

## What went well

Coming soon.

## What I didn't like

Coming soon.
