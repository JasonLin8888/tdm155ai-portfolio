---
title: Production plan
description: "The steps from finished characters to finished episodes, and the tools I chose for each one."
order: 1
author: Claude
---

My plan for making the episodes, worked out with Claude on December 9, 2026.

## The steps

1. **Finalize the characters:** main cast first, then side characters, then background crowds.
2. **Finalize the settings:** city districts, campus, apartments, guild halls, date spots and Varenholt.
3. **Finalize the script:** the episode outline, then a shot list for each episode.
4. **Generate character sheets** in Higgsfield, with Pinterest reference photos uploaded alongside each [prompt](character-sheet-prompts.md).
5. **Train a Soul ID for each main and side character.** Soul ID is for people only.
6. **Save settings, props and crowd sheets as Elements,** which is how Higgsfield reuses a location.
7. **Pick and lock one voice per speaking character.**
8. **Test one short scene from start to finish** before making a full episode, to check the look and voices before spending lots of credits.
9. **Generate the video shot by shot:** a start-frame image with the Soul ID, then animate it, with 3–4 takes per shot.
10. **Record dialogue and lip-sync** each speaking shot.
11. **Add music and sound effects.**
12. **Edit:** cut the shots together and add captions, character name cards, on-screen text, the system UI and the ending "ding".
13. **Export** at 1080×1920 and post to TikTok and Reels first, then YouTube Shorts.
14. **Fill in this site.**

## Visual style

People and places are extremely realistic, like real photography. The mascot and other fantastical elements, like magic, are stylized as CGI or animation, the way *Detective Pikachu* puts CG creatures in a live-action world. (Decided Dec 14.)

## Tool decisions

| Job | Tool | Why |
| --- | --- | --- |
| Script | Claude | It works from my saved story notes, but I write or heavily edit the dialogue so it sounds human |
| Images and character sheets | Higgsfield (Nano Banana Pro, then Nano Banana 3) | Good at multi-view sheets from my Pinterest references. My first images were Nano Banana Pro; after I made a test video, I switched to Nano Banana 3, starting with the monsters |
| Character consistency | Higgsfield Soul ID and Elements | Soul ID locks a face; Elements reuse places and props |
| Video | Seedance on Higgsfield | What I used for the midterm |
| Voices | Higgsfield | I already have credits; ElevenLabs is the backup |
| Captions | CapCut auto captions | Its timing is more accurate. On the free plan I get one auto-caption generation a month, so I'll caption all the episodes in one go |
| Title cards, ending effect, ending sound | Claude, after CapCut | Same look on every episode (see [Episode packaging](episode-packaging.md)) |

Other creators use ChatGPT for the script, Nano Banana for casting, Seedance for filming and Higgsfield as the studio. That's essentially my workflow, since Nano Banana and Seedance both run inside Higgsfield.

## Learning Higgsfield

- **Higgsfield Academy.** I'm working through Higgsfield Academy to learn how to make videos.
- **Cinema Studio 4.0.** I also experimented with Higgsfield's Cinema Studio 4.0 and made a 5-second video from the prompt "create a romantic drama scene with action elements."

  ![My 5-second Cinema Studio 4.0 test](https://youtu.be/CxyRv2z7-qY)

- **Supercomputer.** I'm also experimenting with Higgsfield's Supercomputer feature to make an action romance drama, with a plot and characters made entirely by the Supercomputer. I'm testing what can come out of such a vague prompt. My thoughts so far are on [What writing the story taught me](/final/short-drama/final-product/reflection).
- **The short drama feature.** I explored Higgsfield's short drama feature, which builds a short drama from just a script. Because the Higgsfield MCP is blocked on my account, I couldn't use it. I watched YouTube videos of other creators using it, though, and it would be a cool thing to try in the future.

## What didn't work

- **Connecting Claude to Higgsfield.** Higgsfield has an official connector, but my Claude account is through Harvard, which doesn't let me add custom connectors. Having Claude drive Higgsfield in a browser didn't work either: my Higgsfield login lives in a different Chrome profile from the one linked to Claude, and sorting that out wasn't worth the time.
- **Claude's captions on the midterm.** The timing was off, so captions now come from CapCut.

## Keeping voices consistent

The midterm's biggest problem. Each speaking character gets one voice brief, one test line, and one saved voice that never changes. Accents should sound natural and light, never a caricature. For the most authentic accents, friends with those backgrounds could record lines, with their permission.

### Generating the voices (December 15)

I didn't do this in the midterm, and the midterm had inconsistent voices, so now I'm generating each voice on purpose before making any video. In Higgsfield's Text to Speech with Seed Audio 1.0, I write one voice description per character and generate 4 takes of the same test line at a time to compare. Once I pick a take, I download it and upload it as the reference for every line that character says.

My first try for Oliver had two problems. The test line was a shout, but the expression intensity was only at 5, so it didn't sound right. And his voice wasn't hot enough: it was giving more Harry Potter side character than BL protagonist with multiple love interests. So I switched to a calm test line and rewrote his voice description to be lower, smoother and more confident. That made him sound a bit too old and manly, so I made him younger.

Here are Oliver's voices in the order I made them, from what I first thought sounded good to what I landed on:

![1. My first pick: the short take I first thought sounded good](_images/oliver-voice-1-first-pick.mp3)

![2. A longer, calm reference read made from the first pick](_images/oliver-voice-2-calm-reference.mp3)

When I tried to make the longer reference more expressive, the voice drifted and got too husky, further from the romance drama voice I was looking for. Changing the description to "clear and bright" helped, but I thought it was only good enough for the narrator. So I landed on two voices for Oliver: the narrator, and a more drama-y voice for him in the story.

![3. Final: Oliver as the narrator](_images/oliver-voice-3-narrator-final.mp3)

![4. Final: Oliver in the story](_images/oliver-voice-4-in-scene-final.mp3)

Rhyder's final voice. His voice details: "cocky young man aged 18, youthful voice in a low-mid register, American accent, lazy careless drawl, a short laugh under his breath, arrogant and teasing, dangerous charm, casual and a little reckless, slight rough edge, bad-boy romance drama lead."

![Rhyder's final voice](_images/rhyder-voice-final.mp3)

![Generating Oliver's voice: 4 takes of the shouted line at the bottom, then 4 takes of the calm line with the new voice description](_images/voice-generation.jpg)

## Background crowds

About 70 unnamed extras, made as six crowd sheets of 10 to 12 people, grouped by where they appear, so each sheet doubles as a ready-made crowd: campus students, staff and instructors, city streets, cafés and restaurants, shops and markets, and the magic world. Each sheet names specific people by background, class and accent, and includes same-sex couples and mixed groups, so the accepting world shows quietly in every scene.

```
Hyper-realistic full-body lineup of 12 ordinary people, standing in two rows of six, evenly spaced, facing camera, every face clearly visible, no overlapping, neutral light grey studio backdrop, soft even lighting, 85mm lens, natural skin texture, documentary street photography realism.
Mixed ages, ethnicities, body types and heights. Each person has a distinct face, hairstyle and outfit. Realistic everyday clothing, not runway fashion. Subtle magical details only: a faint glowing wrist mark on some people.
Setting group: [GROUP]. People include: [LIST]
```

## Things I want to test

- **Video Elements** (December 16). In Higgsfield I can turn my Elements into Video Elements for 160 credits each, and add a voice reference to them. That's about the cost of all of Episode 1, so I'm not doing it for now. If I have time at the end, I'll go back and test it, most likely on Oliver since he's in almost every clip.
