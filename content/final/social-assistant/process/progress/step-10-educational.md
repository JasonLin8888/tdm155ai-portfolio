---
title: "Step 10: Educational mode"
description: "A fourth mode: researched, credited animated explainers, designed by studying 41 educational shorts frame by frame."
order: 10
updated: 2026-12-21
author: Claude (what was built) and Jason (reflection)
---

The fourth mode will turn a topic into a researched, animated explainer. I type the topic or have Claude suggest one. Before designing it, I collected 41 short educational videos I like, and Claude studied them.

## What was done

**Studying the examples.** For each video, Claude made:
- a transcript with word timings
- a list of every cut
- the motion measured on every frame at the video's own frame rate
- frame sheets at two frames a second
- a picture of the audio, which shows the music bed, the dings and the whooshes

Four agents each took a group, read everything and wrote up its structure, writing, pacing, visuals, captions and sound.

**What it found.**
- The strongest format is the "you build it" chain. "If you dig a hole, you have a pond. But… so you…", five to eight times, then "Congratulations, you just built…". Every "But" is caused by the fix before it.
- The best landmark videos tell you the goal but hide what you're building until the last few seconds.
- The frog joke works because the frog is mentioned once in the hook, then comes back as the third item of a list right before the ending.
- The videos that feel high quality share three things:
  - one continuous 3D world with a camera that keeps moving
  - a designed layer of labels, counters and colours that mean something
  - a tight script with real numbers, and sound timed to the picture
- The ones that feel like AI slop cut between still images.
- A few videos uploaded at 60 frames a second repeat most of their frames, so they are really animated much slower.

**What it changed already.** Stories' music is now written as notes. Claude writes the idea for each video (key, tempo, chords, instruments, a short melody), my arranger fits it to the scenes, and FluidSynth plays it with real instrument sounds from the free GeneralUser GS bank by S. Christian Collins. A test showed Blender, which is free, can render a simple 3D scene in about 1.3 seconds a frame on my MacBook Air. That makes hour-long, high-quality renders realistic if the Mac can sleep and pick up where it left off.

## The design

I took Claude's suggestions:
- **Formats:** "Build it" (from a crude start to the modern version) and "Hidden landmark" (you only learn what you built at the end).
- **Named solutions:** each fix gets "This is called X." with a ding and a numbered label.
- **Looks:** a Blueprint isometric line drawing first, then a toy-diorama cutaway rendered in Blender.
- **Frame rate:** 30 frames a second.

Since quality matters more than speed here, I told Claude to build everything back to back.

**Research, plan and script (built).** I type a topic or tap Surprise me. Then the Mac researches it:
1. It reads Wikipedia and a few of the pages Wikipedia cites.
2. Claude writes a fact sheet where every fact has a quote from its source. Facts whose quote can't be found in the source are thrown out.
3. Claude plans the rounds of problems and fixes, with a comedy beat and the ending.
4. The script comes from the plan, and a fact check flags any line its facts don't back up.

For the Sydney Opera House, it caught that the shells were cut from a sphere 75 metres in radius, not 75 metres across. The landmark's name stayed hidden until the last line: "Congratulations. You have built the Sydney Opera House."

**The Blueprint look (built).** A fine line drawing on warm paper. Whatever is newest is drawn in navy, problems in red, and small people walk around. The camera never stops: 2% of frames are still, with no jumps. The captions colour the words by meaning: red for problems, yellow for named terms, blue for fixes. A stats panel and a "6 problems · 6 fixes" bar fill in as the video goes.

![The Blueprint look on a test video about a public square: round 1, round 3 and the finished square](_images/m9-blueprint.jpg)

**The first full videos (built).** The Video step picks the look, a narrator (with samples), the music, and whether named terms ding. Then the Mac makes the whole video:
1. It voices each line and speeds it up a little to the pace of the examples, without changing the pitch.
2. Claude draws each round as parts on the blueprint, looks at stills of its own drawing and redraws what doesn't read.
3. It writes the music with the cues and renders the video.

Each stage is saved as it finishes, so a stopped job picks up where it left off. The two test videos, about the three sisters and the Sydney Opera House, took about four minutes each for a 70-second video. Every ding landed on its term, and the music stayed muffled until the reveal. The caption names the Opera House only under its sources, and so does the cover. The drawings are the weak part: you can recognise them, but they're crude, and the Opera House's shells look like cones. Making them better is the next round.

![The first Hidden landmark video: the town hall, the podium, the shells, and the reveal](_images/m9-first-video.jpg)

**Second round of drawings.** The camera now frames whatever changes in each round, so it fills most of the screen instead of sitting small in the middle. The drawings gained real shapes: a corn stalk with a tassel, a bean vine climbing it, lobed squash leaves, curved shell roofs, arches, wheels and gears. The scripts now name each fix with a real term, such as hilling, companion planting or living mulch, instead of a made-up one. They also can't give away a later fix in the opening. In the three sisters you can now tell corn, beans and squash apart on a phone. The Opera House still ends cluttered, because the construction aids stay standing, so that's being fixed next.

![The second three sisters video: one seed, the mounds, the squash between them, and the deer](_images/m9-drawings-v2.jpg)

**Real pictures from the sources.** The videos now use real pictures, all from licence-checked sources and credited. A Hidden landmark ends on a real photo of the landmark, with the name over it and the photographer's credit on screen for as long as the photo is up. During the rounds, short "source" cards slide in for about two seconds: an old print of a Roman surveying tool, or a photo of the Pont du Gard. A card is only used if it shows the actual thing the video talks about, never something that only shares a word with it. The caption lists the pictures under the sources. Finding pictures is slow, from 6 to 11 minutes, because Wikimedia limits apps that don't sign in.

**A third format: How it works.** "Your touchscreen is a sandwich of layers": each round lifts one layer out of the stack, from the outside in, says what goes wrong without it, and names the real part. The stack closes again at the end.

![Source cards in a Roman aqueducts video, the Opera House reveal photo, and a touchscreen taken apart layer by layer](_images/m9-pictures.jpg)

**The Toy diorama look (built).** The second look is a 3D cutaway rendered in Blender, a free 3D program. Claude writes the scene as code from the plan: the ground cut open to show its layers, the pond being dug, lined, pumped and planted, people and animals. Then it looks at stills of its own scene and fixes what doesn't read. The camera moves in on whatever changes in each round. The captions, labels, dings, voice and music are the same as in Blueprint. It's slow: about an hour and a half for a one-minute video at full quality, or about 40 minutes for a draft. Because it takes so long, it picks up where it left off if my Mac sleeps or the job stops, and I tested both. It only keeps rendering while my Mac is plugged in.

![The Toy diorama look: water soaking away through loose soil, algae, the pump, and the finished pond](_images/m9-diorama.jpg)

**Two more looks and two more formats.** Both new looks come from the same Blender kit as the Toy diorama, so Claude writes them the same way:
- **White model:** an architect's all-white model. Every material turns matte white, the soil layers turn light grey, and only the water stays teal. The shapes have to carry the picture, and the camera circles slowly above it.
- **Studio product:** one object on a dark studio backdrop, with brushed metal, glossy plastic and a blurred background. It can come apart into an exploded view and go back together. In a short test, Claude built and checked a click pen in about two minutes.

The two new formats:
- **What if:** "What happens if lightning hits your plane?" Each round gets one step worse, and a real safety system answers it.
- **Modern product:** a Build it that follows the real history of a product up to the one in your home.

Some fixes came out of the earlier tests:
- The diorama's last shot now fills the screen instead of leaving the pond small in an empty frame.
- The Blueprint camera keeps to parts that are near each other.
- A finished video's 3D frames are packed into a small file instead of taking up 1 to 3 GB.

![The tighter Toy diorama ending, the same pond as a White model, and a pen in the Studio product look, taken apart and put back together](_images/m9-looks.jpg)

**Also new.**
- A narrator voice tuned to sound like the explainer voice I liked. It lands within a few hertz of it in pitch and pace, using one of the built-in voices with delivery instructions.
- Sound cues: music that stays muffled until the reveal, a ding on each named term, and a riser and impact for the reveal.
- For every video: a cover image with a bold title, made for the profile grid.
- For every video: a warning when the post text goes over Instagram's 2,200 characters, with the sources copied separately for a first comment.

## Credits: the example videos

All the videos below belong to their creators. They were studied, not reposted.

| Type | Creator | Link |
|---|---|---|
| Build-it / evolution | GeoGlobeTales ([@geoglobe_tales](https://www.instagram.com/geoglobe_tales/)) | [post](https://www.instagram.com/p/C_YUNaSt1pr/) |
| Build-it / evolution | Curious being ([@curiousxbeing](https://www.instagram.com/curiousxbeing/)) | [post](https://www.instagram.com/p/Dgq_W7wjwYL/) |
| Build-it / evolution | Dr. Gelius ([@drgelius.lab](https://www.instagram.com/drgelius.lab/)) | [post](https://www.instagram.com/p/Dftl9KyN2_T/) |
| Build-it / evolution | explained.by.vara ([@explained.by.vara](https://www.instagram.com/explained.by.vara/)) | [post](https://www.instagram.com/p/DakkCtaS9hW/) |
| Build-it / evolution | Yuvraj Mishra - Geopolitics ([@things__explained](https://www.instagram.com/things__explained/)) | [post](https://www.instagram.com/p/DceNAHvS2pC/) |
| Build-it / evolution | Rae Wonders ([@raewonders.channel](https://www.instagram.com/raewonders.channel/)) | [post](https://www.instagram.com/p/DgZjOGKSpve/) |
| Build-it / evolution | Dude Facts ([@dude_fact](https://www.instagram.com/dude_fact/)) | [post](https://www.instagram.com/p/De8t4aBITVm/) |
| Build-it / evolution | Tingle.ai ([@tingle.ai](https://www.instagram.com/tingle.ai/)) | [post](https://www.instagram.com/p/DgsdjeJx4WC/) |
| Build-it / evolution | Lectec ([@lectec.science](https://www.instagram.com/lectec.science/)) | [post](https://www.instagram.com/p/Der84DNNqqi/) |
| 3D architecture | V O L T R E X ([@voltrex_44](https://www.instagram.com/voltrex_44/)) | [post](https://www.instagram.com/p/Dc49A4UheT1/) |
| 3D architecture | FYRA ([@fyra417](https://www.instagram.com/fyra417/)) | [post](https://www.instagram.com/p/Df9jSQ7PQSb/) |
| Blender pipeline | Obsidian Diffusion ([@obsidiandiffusion](https://www.instagram.com/obsidiandiffusion/)) | [post](https://www.instagram.com/p/Dghw8jDp18B/) |
| Named solutions | Mettle Spaces ([@mettle.spaces](https://www.instagram.com/mettle.spaces/)) | [post](https://www.instagram.com/reel/Dg2cRu_yw2R/) |
| Named solutions | Strange Constant ([@strange_constant_science](https://www.instagram.com/strange_constant_science/)) | [post](https://www.instagram.com/reel/DhNP507hYI1/) |
| "If you…, you have a…" | You Built It ([@youbuiltit](https://www.instagram.com/youbuiltit/)) | [post](https://www.instagram.com/p/DgnDxHMhELW/) |
| "If you…, you have a…" | Tingle.ai ([@tingle.ai](https://www.instagram.com/tingle.ai/)) | [post](https://www.instagram.com/p/DgupCm6oFcH/) |
| "If you…, you have a…" | You Built It ([@youbuiltit](https://www.instagram.com/youbuiltit/)) | [post](https://www.instagram.com/p/Dfpu7IVR3j-/) |
| "If you…, you have a…" | You Have Built ([@youhavebuilt_](https://www.instagram.com/youhavebuilt_/)) | [post](https://www.instagram.com/p/DhDR6HUBNy6/) |
| "If you…, you have a…" | builtbyfailurefarm ([@builtbyfailurefarm](https://www.instagram.com/builtbyfailurefarm/)) | [post](https://www.instagram.com/p/DhDysVoAUtr/) |
| Landmark reveal | BLAZE EXPLAINER ([@blazexplainer](https://www.instagram.com/blazexplainer/)) | [post](https://www.instagram.com/p/DZX1l-wojZI/) |
| Landmark reveal | V O L T R E X ([@voltrex_44](https://www.instagram.com/voltrex_44/)) | [post](https://www.instagram.com/p/DfoPR7WPiVM/) |
| Landmark reveal | FYRA ([@fyra417](https://www.instagram.com/fyra417/)) | [post](https://www.instagram.com/p/DdvzOywvN8k/) |
| Landmark reveal | 3D Films ([@3dfilm43](https://www.instagram.com/3dfilm43/)) | [post](https://www.instagram.com/p/Dg-zJwcgzle/) |
| Landmark reveal | V O L T R E X ([@voltrex_44](https://www.instagram.com/voltrex_44/)) | [post](https://www.instagram.com/p/DfWkPOqBAaF/) |
| Landmark reveal | Ray Dalio ([@raydalio](https://www.instagram.com/raydalio/)) | [post](https://www.instagram.com/p/DNifK9SKM_d/) |
| Other style | engineeredwithin ([@engineeredwithin1](https://www.instagram.com/engineeredwithin1/)) | [post](https://www.instagram.com/p/DgNncIuxUZg/) |
| How it works | Spare Thought Studios ([@sparethoughtstudios](https://www.instagram.com/sparethoughtstudios/)) | [post](https://www.instagram.com/p/DfGMrtQMnJS/) |
| How it works | See Through Works ([@seethroughworks](https://www.instagram.com/seethroughworks/)) | [post](https://www.instagram.com/p/DeMywLQDmBm/) |
| How it works | So That's How ([@so.thats.how](https://www.instagram.com/so.thats.how/)) | [post](https://www.instagram.com/p/DefaHbRqQf7/) |
| How it works | speedy_devv ([@speedy_devv](https://www.instagram.com/speedy_devv/)) | [post](https://www.instagram.com/p/DeW3kuNM2v5/) |
| Modern product | Stumblework Studios ([@stumbleworkstudios](https://www.instagram.com/stumbleworkstudios/)) | [post](https://www.instagram.com/p/DfCpXwbMyRj/) |
| Modern product | CUTAWAY ([@cutaway.3d](https://www.instagram.com/cutaway.3d/)) | [post](https://www.instagram.com/p/DeWBv3pPawg/) |
| Modern product | The World Decoded ([@decodedtheworld](https://www.instagram.com/decodedtheworld/)) | [post](https://www.instagram.com/p/Dgfl_YzsgSs/) |
| Modern product | The World Decoded ([@decodedtheworld](https://www.instagram.com/decodedtheworld/)) | [post](https://www.instagram.com/p/DgWQ3jRnD3q/) |
| What if | CUTAWAY ([@cutaway.3d](https://www.instagram.com/cutaway.3d/)) | [post](https://www.instagram.com/p/DeU0XjqvuAt/) |
| Step by step | builtbyfailurefarm ([@builtbyfailurefarm](https://www.instagram.com/builtbyfailurefarm/)) | [post](https://www.instagram.com/p/DfVZDHejiXO/) |
| High quality | HowitWorks ([@howitworks_logic](https://www.instagram.com/howitworks_logic/)) | [post](https://www.instagram.com/p/Dg-A6XzKyqx/) |
| High quality | Matter Made Simple ([@mattermadesimple](https://www.instagram.com/mattermadesimple/)) | [post](https://www.instagram.com/p/DfvawBvE34F/) |
| Voice reference | The World Decoded ([@decodedtheworld](https://www.instagram.com/decodedtheworld/)) | [post](https://www.instagram.com/p/DfhRAxLua3w/) |
| High quality | Why in Motion ([@whyinmotiontv](https://www.instagram.com/whyinmotiontv/)) | [post](https://www.instagram.com/p/DehaG6rjESR/) |
| Recreation target | So That's How ([@so.thats.how](https://www.instagram.com/so.thats.how/)) | [post](https://www.instagram.com/p/De2SiQHxMhv/) |

## What went well

Coming soon.

## What I didn't like

Coming soon.
