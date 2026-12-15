---
title: The v1 plan
description: "What the first version does (cuts one long talking video into captioned clips), how it works, and the order it's built in."
order: 2
author: Claude
---

Version 1 turns one long recording of me talking into several ready-to-post vertical clips, as of December 15, 2026. Claude picks the clips and writes each one's hook and caption. It comes from the spec Claude and I wrote on December 9.

## Screens

1. **Home:** the four modes. Only Talking/UGC works in v1.
2. **New project:** pick a video and choose how many clips and how long.
3. **Processing:** upload progress, then each step as it runs. A notification arrives when the clips are ready.
4. **Results:** the clips ranked by how strong they are, each with its hook and why it was picked.
5. **Clip detail:** edit the caption, nudge the start or end, then save to Photos or share to TikTok, Instagram or YouTube.

## How a video becomes clips

The phone only uploads and exports. A worker program does the editing:

1. Transcribe the recording, with a timestamp for every word.
2. Claude reads the transcript and picks clips that stand on their own, open with a hook and end on a payoff.
3. Cut out "um", "uh" and long pauses.
4. Crop to vertical, following my face.
5. Burn in captions word by word, then encode and send the clips back.

## Build order

1. Accounts and repo.
2. The pipeline as a command on my laptop, to test clip quality first.
3. The database and the job loop.
4. The app's screens on fake data.
5. Real uploads and live progress.
6. Results, saving and sharing.
7. Re-trimming clips.

## Tools

- **Storage:** videos go from my phone to my Mac over the same Wi-Fi, and the Mac stores and edits them. The free Supabase tier holds only the database and progress updates. Campus Wi-Fi may block this, so I need to test it there.
- **Transcription:** the class OpenAI key (Whisper, which gives a timestamp for every word), with free `faster-whisper` on my laptop as the backup.
- **Picking clips:** Claude Sonnet through Harvard's HUIT API, which my class provides, so it costs me nothing.
- **Later modes:** the class ElevenLabs key for narration and voices, and the fal key for generating images and video scenes.

## If I sell it later

Other people can't upload to my Mac, so selling the app would mean paying for cloud hosting and storage, using my own API keys instead of the class keys, and an Apple Developer account. The code keeps storage and AI calls in two small modules so they can be swapped without rewriting the pipeline.
