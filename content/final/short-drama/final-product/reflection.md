---
title: What writing the story taught me
description: "Reflection so far: why writing a new story was the hardest part, and why I now understand copy-paste stories."
order: 2
author: Claude
---

Written December 15, 2026, while the Season 1 plot is still in drafts.

## Writing the story is the hardest part

I've watched a lot of short dramas and read a lot in the romance and action genres: webtoons, anime, Korean and Chinese manhwa, and other online comics, across action, romance, comedy, slice of life, adventure, fantasy and magic. I know all these magic systems and all these tropes. Even so, it's a lot harder to write a new story than I expected.

During our seminar class, one student mentioned that there seems to be a lot of copy-paste: duplicate stories that are boring to read because they're so obviously low-effort copies of something else. As a creator, I now understand why people do it. A story that's been copied has already been proven to work once, it's much easier to copy, and it's really hard to come up with something new. I've been taking weeks just to think through this plot. That makes sense, since book authors sometimes spend years on a single book. I can definitely see why now.

## Who I was really writing for

Some of my favorite ideas didn't fit (see [Ideas I let go](/final/short-drama/brainstorming/ideas-i-let-go)), because I realized my audience is mostly people who usually won't watch romance short dramas. People who already enjoy BL and romance dramas will watch it regardless of the action. If I actually want to reach guys who may not watch romance, I have to draw them in with action first and make the story as relatable as possible. That changed a lot of what I wanted to do.

## Designing characters: what I'd do differently

I struggled a lot with making the character sheets and designing everyone from scratch. Then the third video on [Videos I learned from](/final/short-drama/inspiration/videos-i-learned-from) said to make a trailer first, and if you like a face, turn that face into a character sheet. That makes a lot of sense now that I've done it the other way and gone through all the struggle and writer's block. It would have been a lot better to let the model create something first and then pull from that for inspiration.

Another tip: go through the stories you like and pull the characters you like. I've watched a lot of manhwa and anime, which are drawn, not realistic, so it's quite easy to take those characters and make them realistic. The result isn't exactly a character you've seen before, but you know you like those features.

## Using Claude to check my reference images

I copied and pasted the 9 reference images for the original cottage into Claude, and its image processing was powerful: it noticed the discrepancies between the reference shots, like a blue door in some and a wooden door in another, and dormers in the roof in some but not others. That let me reprompt Higgsfield, more specifically Nano Banana 3, to create a new house that combined them into one design. I took that first shot and used it as the reference image to create my other shots of the house, so every angle matches.

![The new house, made from the 9 cottage references](_images/manor-exterior.jpg)

## Choosing an audio model

I messed around with different audio models on Higgsfield: ElevenLabs, Qwen, MiniMax and Seed Speech. I ended up using Seed Audio 1.0 because it's the best one I found for audio on Higgsfield. The others didn't let me do much. Qwen's voice didn't work out really well, its voice details were limited to only 128 characters, and I couldn't upload an image: I could only upload a voice or choose a preset voice. MiniMax didn't let me have any voice details at all, and neither did ElevenLabs, which just didn't have as many features as Seed Audio 1.0.

Seed Audio 1.5 is for scenes with up to 6 voices, which I didn't need since I was only trying to get references for one voice at a time. I don't think I'm going to use it, since I'm using the video generation and hopefully the video generation will take care of the other audio bits. Mirelo SFX is for sound effects, so I didn't want to use it just yet.

## Getting Adrian's voice right

I tried creating Adrian's voice multiple times. I had to change his script up a bit and mess around with his voice details. Then I experimented with whether the image was actually getting in the way, because one time when I had his image uploaded, the generation was super off. So I tried it once with the new script and the new voice details, with the image and without the image, and I noticed that having the image actually improved the output a good amount.

![Adrian's final voice](_images/adrian-voice-final.mp3)

## Claude as the main writer

After the very first generation of the actual story, I realized, oh shoot, I actually don't like this. The opening clip of Grandad's kitchen wasn't a good hook. Claude was really helpful in rewriting my story and suggesting ways to mix the clip I'd already made back in. I didn't take the very first suggestion, but it still felt like Claude was the main writer and I was just the decision maker. I do wish I was a little bit stronger on the decision part.

Claude is just surprisingly good at coming up with story ideas. One was having the same fire hound show up again: the monster in the alley is the same kind that broke into Grandad's kitchen, so Oliver freezes and we flash back to the summer. That's such a smooth transition. Another was the magic sigil: when Adrian finally goes all out in a fight, his hidden magic sigil turns out to be the hero emblem Oliver drew for him when they were kids. That's just such a good idea, and I don't think I could have come up with it myself.

For Oliver's power, I had suggested an idea of ink magically floating up, being thrown against a paper scroll and showing up as a dragon. Claude suggested ink and watercolor, and a watercolor whale that swims through the air and swallows the construct, and it made me think of the dragon again. I was like, oh shoot, I forgot I had thought about that. So Oliver's power is now ink and watercolor, and his signature creation is a dragon. The main color is a bright, magical blue that also reads as ink and watercolor, with a mix of other colors in it (red, gold, orange), and violet and black as secondary colors for the bottom of the dragon.

Claude has been super helpful in writing the story, and honestly has been the main writer. I really feel like I'm more so the editor, but I don't mind, because the end story is quite good.

## How much to control the video model

For the dragon clip (Episode 1, shot 5), I tried a natural-language prompt instead of a Claude prompt, with a start and end frame. It looks a lot better with less effort, so sometimes it's better not to be too overbearing and controlling of the model, as that makes the output unnatural.

![Shot 5 from a natural-language prompt, with a start and end frame](https://youtube.com/shorts/1rbiVerrHkg)

At the same time, not enough references can add too much ambiguity and room for the model to fill in, and make it not what I want. In this clip, I took out the references to the watercolor dragon and the assessment hall, and I don't like what it generated for those two things, or how it added a magic circle to Oliver's pen.

![The same shot without the dragon and assessment hall references](https://youtube.com/shorts/I91cMepnwCE)

## Extending clips, and guessing how long they should be

The ability to extend a video, by referencing an earlier generation, was nice: it let me have continuity between my shots, since each generation could only be up to 30 seconds.

One thing that was really annoying is that Seedance requires you to choose how many seconds you want the clip to be, and sometimes I'm not sure. With dialogue, I've been saying the lines in the cadence I want and timing myself, and that's how I've been lining up the audio correctly. But in action scenes, like Oliver and Grandad running through the house, I'm just guessing at how long it's supposed to take. I don't want to make it too long, because I don't want to waste credits, but if I make it too short, the video model rushes it and it looks unnatural and weird.

I wish it worked like the audio generation, where you give it the script and it tells you how many credits it'll be, because it estimates how long the generation will be. I wish I could put in a prompt and the model would estimate how long the video should be, suggest that length, and show me how many credits it'll cost before I hit generate. Having to also think about how long each generation will be is a lot, because I'm not always sure.

## Learning the tools

I'm working through Higgsfield Academy to learn how to make videos. I also explored Higgsfield's short drama feature, which makes a short drama from just a script, but I couldn't use it because the Higgsfield MCP is blocked on my account. I watched YouTube videos of other creators using it, and it would be a cool thing to try in the future.

## Trying the Supercomputer

I experimented with Higgsfield's Supercomputer on an action romance drama, letting it make the plot and characters from a vague prompt. It's surprisingly cheap: the text generation is free, and it asks before it spends credits on images. Image generation isn't expensive either, about 1 credit or less per image. It made around 9 character images for me to choose from for about 8 credits.

Because my prompt was so vague, it asked me questions about the plot: which of three options I wanted, how I wanted the story to progress, what the vibe should be. The characters were multiple choice too. It hasn't given me options for the outfits it's generating now, but a big part of its story is a bronze locket, and it let me pick which of three I liked.

I like that it gives you options and lets you figure out the story without spending much. It's really good if you're starting from nothing. Since I already have my story in mind, for me it's more of an experiment.

Next it asked me to approve 8 location images, and all of them together cost only 1 credit. That's a lot cheaper than my usual workflow: talking through the character designs with Claude, then copying each prompt into Higgsfield's image generator, where Nano Banana Pro costs me about 2 credits per image. The Supercomputer also condenses my Claude chat and the Higgsfield image generation into one chat, which is nice.

I really like the progress bar along the top. It shows eight stages:

1. Story pass: characters, arc, tension, dramaturg, 12 scenes, about 120 seconds. This is everything it got from prompting me and giving me options.
2. Director vision and treatment. For mine, "A: locket heartbeat" was chosen.
3. Build character sheets and location plates, and lock their descriptions. It already seemed to be doing this before it got there.
4. Visual style lock: a film lock plus scene locks.
5. Shot plan, with beats and junctions.
6. Show the style and shot plan for approval.
7. Write prompts for each clip and generate all the clips.
8. Verify all the clips, stitch them into the final film, and deliver.

![The Supercomputer partway through: the progress panel in the middle, the plan waiting for my approval at the bottom, and the locket, outfit and casting images it generated on the right](_images/supercomputer-progress.jpg)

![Character sheets with front, back and close-up views, plus the bronze locket from every angle](_images/supercomputer-characters-and-locket.jpg)

![The location plates: a pier at dawn, a rooftop water tower, a warehouse and rainy cobblestone streets](_images/supercomputer-locations.jpg)

In the end I stopped the Supercomputer before it generated any actual film. The 6 clips would have cost 1,084 credits, and I only have about 1,400. If I had finished this experiment, I wouldn't have had enough left to make my actual final project.

What I don't love yet are its options. For the director's vision it gave me three choices that were basically just two words each, like "stormy personality" or "locket heartbeat". I didn't really understand them, and they don't make much sense on their own. It feels very obviously AI, so I wish that part were better.

## AI slop, and what I want my stories to stand for

Watching [*I created the ultimate AI drama*](https://youtu.be/4aHHk8Jfhh4) by Faline San made me reflect on AI slop. I've been having these thoughts during the entire creative process of making this AI drama. There's a conflict between making a story that matters to me and that I'm passionate about, and watching a lot of AI dramas for reference and getting pulled in by all of their trends and tropes. It's the conflict between what it means to be a creator, caring about what you create and having a purpose behind it, and the capitalist desire to make what's trending and what will get the most views.

After seeing this video, I realized it matters that there's a person behind my AI drama, and that it isn't fully just AI. If I were to create another one, I'd want to take one of the AI drama stories, or even more so the web novels I keep seeing ads for. Sometimes they're alpha werewolf stories, sometimes mafia, sometimes sports with a hockey or football player, and especially revenge stories, where all of a sudden the world just works out, or there's a regression. Instead, I'd want a strong female character who is witty, smart, creative and sometimes funny.

I think of some of my favorite romance manhwas, where the main character is a girl who's smart and strong. Sometimes that's strength on a mental battleground, and sometimes she's physically strong too. I really like how that pushes for something constructive and productive, instead of all these revenge stories that are all about flaring up emotions in the viewer. They get really frustrating and emotionally exhausting to watch. When I see these revenge stories, they usually just make me really upset. There's a good payoff at the end, but I leave not feeling fully resolved. I feel bitter, and I don't like that.

The video makes a really good point that some of these stories have hints of the Madonna–whore complex or misogyny, or reflect really concerning views from the original creators, like enjoying abuse and trauma directed at children and women. I feel a little cautious about making statements that might seem political, but I want to encourage what I believe is right: people being strong and able to take care of themselves, and something more productive coming out of all of this, instead of riling up emotions for more views and leaving viewers feeling worse afterward.

So if I were to create a story, what would make it not slop is having a purpose. Even while making this one, I've been thinking a lot about what my purpose is, what my goal is and what the moral of the story is, because I really like when stories have morals. I think that's what separates a story from slop. This story could just be entertaining, something cool to try out, but I really wish I had gone into it with a stronger moral.

## What I wish I'd done differently

After watching tutorial videos on making viral Claude animation content, I wish I had used Claude to analyze a bunch of AI dramas and figure out the script. I watched quite a few tutorials, but I think training Claude to think in that way would have made it a more helpful writing assistant.

I also wish I had finished Higgsfield Academy and given myself more time to practice AI video generation.

## Lip movement during narration

Writing "internal monologue" and "his lips don't move" in the prompt isn't enough to stop the model from making his lips move. In Episode 2, shot 4, Oliver's thought "I thought this guy hates me" came out sounding spoken, so the line was turned quieter in the edit to make it feel more like a thought.

## Notes from Episode 2

- In shot 4, I wanted there to be a few more students when Oliver walked into the room. I also don't think it was super obvious that the "Aw, great" was directed at Professor Marsh.
- In shot 6, I don't like how short they made Adrian. They kind of reversed roles: Oliver is supposed to be leaning more towards the twink side, and Adrian is supposed to be a big friendly giant. I'll have to remember to keep this in mind for future prompts.

## What I liked and what I didn't

| What I liked | What I didn't like |
| --- | --- |
| Seed Audio 1.0 and voice references, which kept each character's voice consistent | Having to choose how long each Seedance clip is before generating, and guessing at it |
| Extending clips by referencing earlier generations, for continuity between shots | Credits: one full Supercomputer run would have used most of what I had |
| The Supercomputer's options, which let me figure out a story without spending much | The Supercomputer's two-word director options, which felt very obviously AI |
| Claude checking my reference images and catching what didn't match | The Higgsfield MCP being blocked on my account, so I couldn't try the short drama feature |
| Spending real time on the story and its purpose | Getting pulled toward trends and tropes, and not going in with a stronger moral |
