---
title: Making the frames
description: "Every start and end frame for the episodes, including the attempts that didn't work, and what I changed each time."
order: 8
author: Claude
---

Each clip starts from a start frame (and sometimes an end frame) made with Nano Banana 3, which the video model then animates. These are all of them as I make them, including the ones that didn't work. The prompts are in the episode docs ([Episode 1](https://claude.ai/artifact/5UF1nEeRBS3GsK1KKrwK1o) and [Episode 2](https://claude.ai/artifact/RAwnBTR4XwubgD6267fcmP)).

## The first opening: Grandad's kitchen (December 16)

This was going to be Episode 1's cold open: the hound smashes into the kitchen and Oliver shields Grandad. The start and end frames didn't quite match up: the kitchen's details changed. Also, the hound looked so out of place.

![Start frame A: Oliver sketching while Grandad makes tea](_images/kitchen-start-frame-a.jpg)

![The first end frame A: the kitchen's details changed, and the hound looks pasted in](_images/kitchen-end-frame-a-first.jpg)

I went with the start frame and Seedance, without an end frame. Seeing this first clip made me pivot on my idea for the hook: it's not a good hook, so the story now opens in the middle of the assessment fight, and this kitchen scene became a flashback in Episode 2.

![Clip A, made with Seedance 2.5 Flash](https://youtube.com/shorts/szPyJLUey1I?feature=share)

## Episode 1: Rank F (December 17)

**1A, the construct charges.** This one looked good on the first try:

![Start frame 1A](_images/ep1-frame-1a.jpg)

When I got to animating it in Kling, I wanted the video to include the training construct actually hurting Oliver, punching him and knocking him across the room, and then he fights back. So 1A got an end frame too, with Oliver knocked down onto one knee and his pen raised:

![Start frame 1A, as used in Kling](_images/ep1-frame-1a-new.jpg)

![End frame 1A: Oliver knocked down, about to fight back](_images/ep1-end-1a.jpg)

I changed the prompt to make it quicker, at 8 seconds. Here's the clip from Kling 4.5 Preview. As a hook, I think it needs dialogue, so Oliver will narrate over it:

![Clip 1A](_images/ep1-clip-1a.mp4)

**1B, Rank F.** Also good on the first try:

![Start frame 1B](_images/ep1-frame-1b.jpg)

**1C, the dragon.** I made the end frame first. The first version looked so cool, but the construct was still whole, standing in front of the dragon, so I edited it to be torn apart. It looks even cooler now:

![The first end frame 1C: the construct is still whole](_images/ep1-end-1c-first.jpg)

![The final end frame 1C](_images/ep1-end-1c-final.jpg)

The first start frame didn't make much sense: how does Oliver end up over there? The camera, Oliver and the construct were all in different places from the end frame. Claude suggested building the start frame backwards from the end frame. That fixed the positions, but I had the same issue again where the image model won't show the back of a referenced element: I don't have a back view of the training construct, so it wasn't turned toward Oliver. Using its side view fixed it:

![The first start frame 1C: nothing lines up with the end frame](_images/ep1-start-1c-first.jpg)

![Built from the end frame, but the construct faces the camera instead of Oliver](_images/ep1-start-1c-facing-camera.jpg)

![The final start frame 1C](_images/ep1-start-1c-final.jpg)

**1D, the crystal cracks.** The first one looked kind of silly with the paint on the crystal. The clean one was better, but I want to just see what the video model comes up with, because referencing this image would make it so obviously AI: it's just not a natural scene. If the video is bad, I'll come back and make a start frame.

![The first crystal frame, with paint drips](_images/ep1-frame-1d-paint.jpg)

![The clean crystal frame](_images/ep1-frame-1d-clean.jpg)

**1E, the roommate.** In the first try the dorm room looked better, but it looked different from my reference. Also, Des looked weird, and he made the entire image not look as real as I want it to; Oliver looked more real in the other scenes. So I made it in steps: a diagonal view of the room (see [Locations](locations.md)), then Oliver and Adrian, then Des on his own. Des will float in midair instead of sitting on Oliver's shoulder, since he wouldn't fit there.

![The first try: a different room, and a cartoony Des](_images/ep1-frame-1e-first.jpg)

![Step 2: Oliver and Adrian in the diagonal view of the room](_images/ep1-frame-1e-step-2.jpg)
