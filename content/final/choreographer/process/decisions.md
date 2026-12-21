---
title: Decisions so far
description: "The running list of what Jason has decided about the software while it's built, and the calls Claude made that are still to be confirmed."
order: 2
updated: 2026-12-19
author: Claude
---

*Kept by Claude while designing and building, and updated at each step. "Claude's calls" are choices Claude made during the build that Jason hasn't confirmed yet.*

Running list of what Jason has decided. Newest at the bottom of each section.

## Scope and users
- Keep the full 10-stage scope for now; cut later as needed.
- First user: Jason, choreographing for the Harvard Asian American Dance Troupe (AADT).
- Typical piece: ~3 minutes, ~3 songs spliced together, 8-count based. Styles: Chinese traditional and hip hop.
- The three stages that must work best: **music cut**, **notes for building the choreography**, **blocking formations**.
- Final deliverable includes a real dance choreographed with the software.

## Platform
- Web app for dancers (viewing), a limited web version for choreographers, and a downloadable desktop version for choreographers that adds the paste-a-link (yt-dlp) feature.
- No hosting on our side. Users save to their computer, Google Drive, or YouTube.

## Music and counts
- Lyrics: LRCLIB (free time-synced lyrics).
- The user sets count 1; the app detects beats/BPM for the rest.
- Count grid: 4, 6, or 8 counts, with a long line on count 1 and short lines on the rest.
- Lyrics follow the music cut.
- Notes attach to positions in the original songs. To test: watch what a choreographer actually does when editing a cut after notes exist.

## Interface
- A row of stage tabs across the top (in addition to Next buttons).
- Playback speeds 0.5, 0.6, 0.7, 0.8, 0.9 (and 1.0), plus mirror view.

## AI
- Beat/BPM detection, lyric syncing, pose tracking (MediaPipe or OpenPose) for drawn effects and for cleaning (comparing dancers to a reference).

## Academic research (TF's suggestion)
- Research how French and Russian ballet choreographers recorded and communicated dances with diagrams and music scores, and connect it to the software's design.

## Build (started 2026-12-02)
- Stack: Vite + React + TypeScript web app in `app/` (its own git repo). Vite instead of Next.js because the app runs entirely in the browser, and Tauri (for the desktop version) works with it directly.
- Saved in the browser (IndexedDB); no accounts or server.
- Built first: home, music upload, music cut editor. Notes and blocking are next.
- Count 1 detection: the app walks the detected first beat back to the start of the song, so count 1 starts on a beat but not necessarily the real downbeat. The user sets the real count 1 with "Count 1 is here".

## Notes stage (built 2026-12-09, step 2)
- Built from Jason's user-flow draft (step 5): lyrics and counts scroll with the music, notes pinned to a lyric or a count, author's name on each note.
- Claude's calls, still to be confirmed by Jason: notes on counts go in the left margin and notes on lyrics in the right; an 8-count that doesn't start on count 1 is labeled "Pickup"; playback speed resets to 1× when leaving the stage.
- Not yet tested by Jason with real music and real LRCLIB lyrics (Claude could only test with stand-in lyrics).

## Blocking (decided 2026-12-15)
- Order: Blocking before Record, since it's one of the three stages that must work best.
- Dancers: usually 8–35 per piece. Each has a name, shown on stage as initials like arrangeus (an extra letter when two share initials), with the full name in a grey subtitle.
- Colors: every dancer has one, and colors can change within a formation to show different choreography in the same formation (left vs right, canon or ripple entrances, which count someone comes in on).
- Formations and counts: choreographers usually place formations by artistic vision and the music (the chorus gets a formation, small groups get theirs), so formations aren't forced onto a grid. Jason thinks also aligning them to counts would make transitions cleaner and fix messy formation changes, but worried transitions are hard to predict. Agreed middle ground: place a formation where it makes sense, snapped to a count 1 (or any count); each transition has a length in counts (default 8), or "untimed" until it's worked out in rehearsal.
- Stage: grid with numbered marks along the front, audience at the bottom.
- Paths: Jason asked whether AI could generate them. Plan: no extra download needed; it runs in the app. Assign who goes to which spot with the least total travel (Hungarian algorithm), route paths around each other, and warn about collisions or moves too far for their counts.
- Dancer view ("show only me"): a later feature.
- Built in two parts: part 1 (step 3, 2026-12-15): dancers, stage, formations on counts, straight-line moves. Part 2: AI paths and transition warnings.
- Claude's calls in part 1, still to be confirmed: a formation is set on the count dancers arrive, with the transition counts just before it; dancers added while a formation is showing join it in free spots; a formation sits at the first place its music plays (a repeated chorus doesn't repeat its formations).

## Documentation workflow (2026-12-15)
- Each step: a step page in the portfolio whose "Code:" line links to the step's commit. No git tags (decided 2026-12-15: tags only fed those links and slowed Jason down; steps 1–3 have tags, later steps don't).
- Portfolio changes from the choreographer session go to the `choreographer-progress` branch of the portfolio repo, never `main`. A separate Claude session manages the website and merges them. (Steps 2 and 3 were pushed straight to `main` before this was set up.)

## Blocking paths (built 2026-12-15, step 4)
- Paths are planned in the app (no extra download): straight lines first; dancers who'd come too close curve aside or start a little later. "Straight" turns planning off.
- Transition check flags pairs who bump into each other and dancers who'd have to run (more than 1.5 grid squares a count; Claude's threshold, to be tuned with Jason).
- "Least walking" reassigns who stands in which spot (Hungarian algorithm), for everyone or just the selected dancers.

## Record (built 2026-12-15, step 5)
- Built from Jason's user-flow draft (steps 6–7): record yourself or upload videos with the notes on screen; countdown defaults to 3 s; takes are saved and can be downloaded, watched again, and noted.
- Claude's calls, still to be confirmed: the music is recorded straight from the app into the video (clean sound, exact sync) rather than through the camera mic; the mic can be mixed in. Countdown choices none/3/5/10 s with beeps. Notes made while watching a take are ordinary notes pinned to the song (so they show in Notes, tagged with the take), not notes on the video itself; drawing on video is left for Rehearsal.
- Uploaded videos are lined up with the cut automatically by matching onsets in their sound; if the match isn't clear, the app says so and the user nudges by a count or 0.1 s.
- Google Drive / YouTube upload from the app: later (needs sign-in with those services).
- Not yet tried by Jason with his real camera and music.

## Rehearsal and Final edit (decided 2026-12-15)
Talked through in chat before moving the build to Claude Code on Jason's Mac.

### Rehearsal (stage 6)
- Upload rehearsal videos; reuse Record's upload and line-up-by-sound, so every comment also lands on a count ("8-count 12, count 3"), not just a timestamp.
- Comments pinned to an exact frame (frame.io-style), each optionally with a drawing on that frame: arrow, circle, freehand line. Replies, and a "fixed" checkmark so cleaning notes become a checklist.
- Jason chose: **tag dancers in comments** (from the Blocking cast, e.g. "@Amy arms higher"); sets up the later dancer view.
- Jason chose: **AI pose tracking for cleaning**: MediaPipe pose on rehearsal videos, compared with a reference video (e.g. a take from Record) to flag where arms or timing differ.

### Final edit (stage 7)
- Jason chose: **clean music swap + trim**: replace the phone's audio with the music cut, lined up automatically (Record's sound matching); trim start/end and cut out stops.
- Jason chose: **color looks + drawn effects**: a few color presets plus brightness/contrast; animations that follow dancers, using the same pose tracking as Rehearsal.
- Not chosen for now: titles/credits, multiple camera angles.
- Export: **MP4 made in the browser with ffmpeg.wasm** (Jason's choice; a one-time download inside the app).

### Build order (deadline not given; assume about a week, so the core of each stage first)
1. Rehearsal core: upload + line up, frame-exact comments with drawings, replies, "fixed", dancer tags.
2. Final edit core: clean music swap, trim/cut, color looks, MP4 export with ffmpeg.wasm.
3. Pose tracking (MediaPipe), shared by the next two.
4. Cleaning comparison against a reference video (Rehearsal).
5. Drawn effects that follow dancers (Final edit). Hardest; last.
After each: a step page on the portfolio's `choreographer-progress` branch (see app/AGENTS.md).

## Rehearsal core (built 2026-12-15, step 6)
- Built from the Rehearsal plan above: upload + line up by sound (shared with Record), frame-exact comments with drawings, replies, "fixed", dancer tags.
- Claude's calls, still to be confirmed: rehearsal videos are kept apart from Record's takes (they don't show up in Record). A comment is pinned to a frame of its video, not to a song moment like notes; its count is worked out from where the video is lined up, so re-lining a video moves its comments' counts with it. Rehearsal comments don't show in Notes.
- Drawing: arrow, circle, pen, five colors; a drawing shows only when paused on its frame (frame.io-style). Tags are "@" + the dancer's full name, picked from a menu; replies can tag too.
- Marking a comment fixed records who checked it. The list starts on "To fix", so fixed comments drop out of it (switch to "Fixed" or "All" to see them). Mirror is off by default here (on in Record).
- Not yet tried by Jason with a real rehearsal video (Claude tested with a generated test video).

## Final edit core (built 2026-12-15, step 7)
- Built from the Final edit plan above: clean music swap, trim and cut out stops, color looks, MP4 export with ffmpeg.wasm.
- Claude's calls, still to be confirmed: the final recording can be uploaded in Final edit or picked from any take or rehearsal video. Editing works like the music cut: split (S), remove a part (⌫), drag ends; parts stay in order (no rearranging, no transitions). Cut-out stretches can be put back.
- Music swap when the dancers restarted the music: lining the whole video up by sound gets confused when it has a stop in it, so each part can be lined up on its own (Claude tested this: right to within 0.1 s on both parts of a test video with a stop). The app doesn't do this automatically yet; you split, cut the stop, and press "Line up this part by sound".
- Looks: seven presets plus brightness, contrast, color, and warmth sliders. The same math drives the preview and the export, so they match (checked on a test export).
- Export: 720p by default (faster), 1080p or original size; H.264 + AAC MP4. ffmpeg.wasm's engine (31 MB) is bundled with the app rather than downloaded from a CDN, and loads on the first export. Exporting runs on one thread, so a 3-minute 1080p phone video may take several minutes; a faster multi-threaded version needs special server headers and is left for later. Very large videos (over about 1–2 GB) may not fit in the browser's memory.
- Not yet tried by Jason with a real phone video (Claude tested with generated test videos).


## Drive and sharing (decided 2026-12-15)
- Jason: videos stay in the troupe's **shared Google Drive folder**; rehearsal videos are 1080p phone videos; Chrome. A dance is **linked to the Drive folder** and the app reads it (choice B: the `drive.readonly` permission, plus `drive.file` so the app can save its own files there). The Google project stays in "testing" mode: up to 100 people, who see Google's "unverified app" warning once.
- Jason chose **Firebase** (option 2) for the shared dance and live comments; videos and songs stay in Drive. **Vercel** for free hosting. Drive and sharing come **before pose tracking**. The Final edit and these refinements get committed together when they're done.
- Permissions (option a): the choreographer (and co-choreographers) edit the dance. Dancers see **all** comments, **start new comments anywhere**, and **reply only to comments that tag them** (directly, through a group they're in, or @everyone). **Only Jason marks comments fixed.** Enforced by Firebase's rules, not just hidden buttons.
- Comments get an "about me" filter that counts direct tags, groups, and @everyone.
- **Groups** (Jason): named groups of dancers (like "Chorus small group – left") are the **same people all piece long**, made in Blocking and taggable with @. Not everyone is in every formation: some are in the wings or kneeling at the edges, which Blocking already handles (wings = offstage). A group tag still means all its members.
- **Show only me** (Jason) in Rehearsal: the chosen dancer stands out and everyone else stays visible but grayed out. Claude's call: this shows on a small stage map of the formation at the video's count (the video itself can't gray out other dancers until pose tracking can tell dancers apart), and it also filters the comments to ones about that dancer.
- Build order for this step: (1) Google sign-in + Drive (link a folder, videos and songs from Drive, save to Drive); (2) Firebase: shared dance, live comments, roles and rules, dancers' emails in the cast; (3) groups, @everyone, "about me", the dancer view; (4) deploy to Vercel.
- Claude's calls for part 1, still to be confirmed: everyone signs in with one Google consent (Drive read + the app's own files). New videos in the linked folder are added to Rehearsal on their own when it opens (not downloaded until watched); a video removed from the app stays hidden. Videos uploaded in the app, songs, and final exports are saved into the linked folder (or, if Drive won't let the app write there, an app-made folder in your Drive). Local copies are a cache and can be cleared per video.
- Jason chose (2026-12-15) a **sign-in server** on Vercel's free functions so people stay signed in (Google gives a long-lived refresh token only to a server; without one, Drive access needed a click every hour). The refresh token is kept in an encrypted, HttpOnly cookie; the page only ever holds the hour-long access token. Firebase's Analytics is left out (it tracks visitors; not needed).
- Jason chose (2026-12-15): sign-in is needed **only for shared dances**. Dances can still be made without an account (saved in the browser); sharing a dance, or opening one shared with you, asks you to sign in.
- Jason named the app **Groovy**, tagline **"Get groovy"** (2026-12-15). Internal names (the GitHub repo, the browser's saved data) stay "choreographer" so nothing breaks.
- Fixes after trying Jason's real troupe folder (2026-12-15, Jason said to start them): the app's own files go into a **"Groovy" folder inside the linked folder** (found or made on the first save), not loose in the troupe's folder; linking no longer saves songs on its own ("Save to Drive" does). A line-up by sound is only kept when the sounds really match (a long video of other music was matched by chance). Rehearsal lists videos **grouped by Drive folder**, newest first. Rehearsal fits narrower windows (the video list moves above the video, then everything stacks).

## Sharing a dance (decided 2026-12-16)
- Jason: sharing works **like Google Docs, Figma and Canva**. A dance starts **private**. The choreographer can **invite people by email**, and can also turn on **"anyone with the link"**; some choreographers won't care who sees it. Someone who opens the link without access (a stranger, or a dancer on a different Google account) can **request access**, and the choreographer approves it.
- Jason: **co-choreographers** edit everything, and **every edit is tagged with who made it**. **Assistant choreographers** can **suggest changes** that the main choreographer has to **approve**.
- Jason: dancers see **everything, read-only** by default, but the share screen lets the choreographer choose **which stages dancers can see** (for example, the music cut but not the notes).
- Claude's calls, still to be confirmed:
  - Roles: owner, co-choreographer (can edit), assistant (can suggest), dancer (can comment, under the rules decided earlier), viewer (view only). "Anyone with the link" is either viewer or commenter. An invited dancer is matched to their name in the cast, so @tags reach them.
  - Firebase accepts the same Google sign-in as Drive (checked), so there's one sign-in.
  - Notes and the final edit are stored apart from the rest, so hiding them from dancers really hides them (Firebase's rules can't hide part of a document). The music, the cut, Record, Blocking and Rehearsal need the songs and the cut to work out counts, so hiding those stages hides the tab, not the data.
  - Only the owner and co-choreographers mark comments fixed (the earlier "only Jason" meant the choreographer's side).
  - Build order: (a) shared dances: the share screen, live sync, live comments, requests and the rules; (b) edits tagged with who made them; (c) assistants' suggestions and approval. Then part 3 (groups, @everyone, the dancer view) and part 4 (Vercel).
  - If two co-choreographers change the dance at the very same moment, the later change wins for now.
- Jason (2026-12-16): Rehearsal has **no upload**: videos are **picked from the Drive folder** instead, so everyone the dance is shared with can watch them (an uploaded video only existed on one computer). Claude's calls: "Add from Drive" lists the folder's videos not in the dance yet (grouped by folder, newest first, with a count of new ones), and videos are no longer all added on their own. In a shared dance, songs are saved to the Drive folder automatically, and a banner explains when others can't hear the music yet.
- Jason (2026-12-16): **dancers can reply to every comment**, not only ones that tag them: a dancer can give other dancers valuable feedback. (Replaces "reply only to comments that tag them" above.) Viewers still can't comment or reply, and only the owner and co-choreographers mark comments fixed.
- Jason (2026-12-17): edits are tagged with who made them in **both** ways: a **History panel** (every change in plain words, newest first, filterable by person) and **"edited by" labels** on formations, notes and videos. Claude's calls: one person's edits within two minutes are gathered into one history entry; only the choreography team (owner, co-choreographers, assistants) sees the history, since it can mention notes hidden from dancers; comments aren't in the history (they show their author already); notes in a shared dance are signed with the Google account's name.
- Jason (2026-12-17): it must be possible to **change a formation back to a previous version** if a new change isn't liked. Claude's design: each history entry saves the formations it changed as they were before; Blocking shows "See earlier versions" with small floor plans of each and a Restore button, and formation changes in the History panel have Restore too. Restoring is an ordinary edit (undoable, and recorded), and an edit that returns a formation to a saved version starts a new history entry so the version it replaced is kept. "Edited by" is gray like the other labels, with the name in normal type. "Move it to the playhead" now names the count it moves the formation to.
- Jason (2026-12-17): dances that **aren't shared keep formation versions too**. Claude's design: they keep the same history in the browser (stored apart from the dance, so undo doesn't erase it), with the History button and "See earlier versions" working the same; entries are signed with the name typed in Notes, or "You". When a dance is shared, the shared history takes over.

## Suggestions, groups, uploads and hosting (decided 2026-12-18)
- Jason: an assistant choreographer's **suggestion is a note**, and the choreographer **approves each one on its own**. Claude's design: in Notes, an assistant's new note is a suggestion (dashed card, marked "suggestion") until the owner or a co-choreographer presses Approve (it becomes an ordinary note, still signed by the assistant) or Turn down (it's deleted). The assistant can change or withdraw their own suggestions while they wait. The Notes tab shows how many are waiting. Suggestions are stored apart (Firebase's rules let assistants write only their own).
- Jason: **dancers' controls are locked** in Blocking (they could drag, and their change was silently undone). Claude also hid adding, changing and deleting notes from dancers and viewers.
- Jason: in **Rehearsal and the final edit**, the choreographer can **upload from the computer or pick from Drive**; a video uploaded from the computer is **saved to the Drive folder**. (Replaces "Rehearsal has no upload" from 2026-12-16.) Claude's calls: the video can be watched and lined up at once while it saves; without a linked folder it stays on this computer, with a note saying so; final recordings saved this way aren't offered as rehearsal videos.
- Part 3, built from the 2026-12-15 decisions (Claude's calls on the details, still to be confirmed): groups are made in Blocking from the dancers picked ("New group of 3"), renamed in place, and changed with "Use picked". @everyone and @Group are offered when typing @ in Rehearsal, and notes can tag the same way. The **dancer's view**: Rehearsal starts on "About me", Notes has an About me switch, and Blocking picks the dancer out with everyone else grayed (Highlight me, on by default). Someone the choreographer didn't match to the cast picks which dancer they are in the banner, remembered in that browser.
- Part 4 (Vercel): the repository is ready to deploy (`vercel.json`; the sign-in server was rewritten in plain JavaScript because TypeScript 7 can't compile Vercel functions). Creating the Vercel project and the console settings (Google redirect address, Firebase domain, API key restriction) are Jason's to do, listed in the app's README.
- Jason (2026-12-18): **signing in is required to make a dance**, so each dance belongs to an account even when several people use one computer. (Replaces "sign-in only for shared dances" from 2026-12-15.) A new dance **must have a name**. Claude's calls: signed out, the home page asks you to sign in and lists nothing; a browser lists and opens only the signed-in account's dances, and another account gets "This dance belongs to another account"; dances made before this go to the first account that signs in on that browser. Dances are still saved in the browser (not yet in the cloud), so they don't follow you to another computer unless shared. Renaming a dance to nothing puts the old name back.
- Jason (2026-12-18): a **light mode**, with a sun/moon switch at the top right of every screen. Claude's calls: the first visit follows the computer's setting, then the choice is remembered; the gold is a little deeper in light mode so it reads on white; videos keep their dark frames.
- Jason (2026-12-19): **every dance is saved online**, so it opens on any computer. Claude's design: a dance is the same online dance a shared one is, private to its owner until shared (no new Firebase rules). The home page lists your dances online, including ones not on this computer yet; dances already in a browser go online when you next sign in there. Songs and videos uploaded in the app go to the linked troupe folder, or, with no folder linked, to "Groovy/<dance name>" in your own Drive; the music of an older dance follows once you open it. Takes recorded in Record stay on the computer they were recorded on for now. "Stop sharing" now makes the dance private again instead of taking it offline; deleting a dance deletes it online too (its songs and videos stay in Drive).
- Jason (2026-12-19): **Groovy saves videos to Drive**, including **takes recorded in Record**. The "Groovy" folder (inside the linked folder, or "Groovy/<dance name>" in your own Drive) has **a subfolder for each page**: "Music cut" for the finished music cut, "Record" for recorded videos, "Final edit" for the final edit. (Replaces "takes recorded in Record stay on the computer" above.) Claude's calls: songs go in "Music" and rehearsal uploads in "Rehearsal"; Record saves each take as soon as it's recorded or uploaded, when you're signed in to Google, and a take made while signed out has a "Save to Drive" button; the music cut is saved with a "Save the cut to Drive" button under "Export the cut" (a new file each time, not on every edit); files saved before this stay where they are; Record's takes aren't offered as rehearsal videos.

## Music cut, notes and final edit fixes (2026-12-19)
- Jason: **no desktop version** anymore. Pasting a YouTube link should work **in the browser**. (Replaces the desktop-app plan at the top.) How is still to be decided: a browser can't download from YouTube on its own, so it would need a server.
- Jason: clicking a song at the top of the music cut **adds it to the cut**, starting right where the music so far ends. Dragging still places it anywhere.
- Jason: the music cut should do more of the work: add about 3 songs, trim each roughly, and the app smooths the transitions and **finds the beat and tells the choreographer the counts**, since many choreographers know their choreography by the music, not the counts. The counts may change from song to song. The redesign is being worked out in conversation before it's built.
- Jason: a note on a lyric opens **on the right**, not where notes on counts open. Claude's call: the Notes page lays itself out by the room it has, not the window size, so lyric notes stay on the right in narrower windows too (they only stack on very narrow screens).
- Jason: the final edit can **pick its video from Drive** even with no folder linked (Claude's call: the newest videos in your Drive, searchable), and its layout is **centered**.
- Jason: speed goes from **0.25× to 2×** everywhere it can be changed (Claude's call: 0.25, 0.5, 0.75, 1, 1.25, 1.5, 2).
- Jason (2026-12-19): **try the server version** of YouTube links. Claude's design: paste a link on the Music page and press "Add song"; Groovy's server (a Vercel function) finds the audio-only stream (with youtubei.js) and passes it on in 3 MB pieces, and the song is added like an upload (and saved to Drive). Only signed-in people can use it, so it isn't an open downloader. YouTube may refuse cloud servers; if it does, the page says so and uploading still works.
- Jason asked whether songs and lyrics could come from Spotify (or Apple Music) instead. Claude checked: no. Spotify's API gives song details and lets a Premium account control playback, but never the sound itself (it's DRM-protected), so the app couldn't cut, fade or export it; Spotify has no public lyrics API either. Apple Music is the same.

## The music cut, rebuilt (2026-12-19)
- Jason: YouTube refused Groovy's server, so **no more pasting links**. The Music page instead **explains how to get a song file** (buy it, use one you have, or a "YouTube/Spotify to MP3" site) and to upload it. Claude's calls: the server download and youtubei.js were removed; the help names no particular site (they come and go, and they go against YouTube's and Spotify's terms), and warns about their ads.
- Jason: **trimming happens on the Music page, when a song is uploaded.** Claude's design: a trimmer opens for each new song (two handles on the whole song, nudges of ±1 s and ±0.1 s, "Hear the start" / "Hear the end", and letting go of a handle plays it); "Trim" on a song reopens it; "Keep the whole song" skips it. A song added to the cut starts out trimmed, and the cut's blocks still using the old trim follow a new one.
- Jason: **tracks stay**, so songs can overlap (one fading out as the next fades in), though overlap seems rare in AADT's sets. Claude checked: overlap shows up mostly in competition and cheer mixes (layered sound effects, voiceovers, mashups). So the cut starts with one row, and dragging a block below it makes another; empty rows close.
- Jason: the music cut is in **steps**: 1 Arrange, 2 Starts and ends, 3 Counts, 4 Silence and finish. **Silence comes last.**
- Jason: a fade preview plays **one extra second** so the whole fade is heard: a fade-out from 1 s before it starts (a 1 s fade plays the last 2 s, a 3 s fade the last 4 s). Claude's calls: a fade-in plays from the start to 1 s after it ends; fade shapes are Even, Smooth, Quick and Late, and clicking one plays it.
- Jason: counts are **found automatically**, then a **pop-up asks whether to check them** before moving on (some choreographers don't care about counts). Choreographers can **tap the counts in**: play the song and press a key on each count, the first press being the 1 of the first 8-count. Claude's design: the pop-up's choices are "Play it with the counts", "Tap them myself" and "Looks fine, skip"; tapping uses the space bar (or a big Tap button), on every count, and the tempo is the best straight-line fit through the taps (a missed tap is allowed for), so it settles after a few taps and each one after that fine-tunes it. Before the first tapped 1 is the intro, which isn't counted. Each song is tapped on its own. Other fixes: tap 1 here, counts too fast/slow, earlier/later.
- Claude's calls: snapping trims is off by default (Off, Seconds, Beats, Count 1); the ruler and a big count on screen number the 8-counts straight through the cut, matching Notes; a silence is a striped block, 1 s to start, and everything after it moves along when it's added, resized or removed; the cut's length is shown against a 3:00 or 5:00 limit; volume, normalize, muffle and the EQ are under "More".

## Second round of fixes across the app (2026-12-21)
- Jason: the **trimmer** needs obvious **handles** (knobs above the gold lines), a **gray line where the mouse is** (click moves the playhead there), tooltips that name the **keys** ("Play (Space)"), **±5 s skips**, **0.25×–2× speed**, a **paused playhead that stays** so the end handle can be dragged to it and **snaps** to it, and "Hear the **first/last N s**". Claude's calls: the trimmer plays through its own audio element so slowed playback keeps its pitch; keys are Space, ← →, [ and ] (start/end at the playhead) and Esc, listed under the controls; the start and end times can be typed.
- Jason: **every slider gets a number box** for typing an exact value (backed by NN/g, Baymard and Apple's guidelines: sliders are for rough values, a text box for exact ones). Claude's call: one shared number box: Enter or leaving it applies the value, the arrow keys step it, and it's clamped to the slider's range.
- Jason: nudge buttons always **show units** and are **paired by size** (−1 count next to +1 count, −0.1 s next to +0.1 s).
- Jason: the music cut is **three steps**: 1 **Arrange** (order, fades and silences together), 2 **Counts**, 3 **Finish** (with **No limit** as a choice). The timeline works the same in every step, so clips can still be moved and faded after step 1. The side panel is on the **left** (Jason, 2026-12-21) and stays there down to narrow windows. The Silence card says its 1 s is a default ("Default 1 s (change it after)").
- Jason asked whether "track" and "audio clip" are confusing. Claude's call: the app says **clip** for a piece of a song on the timeline and **row** for a track, and the empty row under the others says "Drag a clip here to play it at the same time as another (a new row)".
- Jason: **clips make room for each other**. Dropping a clip in front of another pushes that one and every clip after it later by the needed amount, keeping the gaps between them; a clip moved along its row closes the gap it left first, so moving clip B 2 s later gives "A, 2 s gap, B, C, 3 s gap, D". Clicking a clip moves the playhead there. **Copy, paste and duplicate** (⌘C, ⌘V at the playhead, ⌘D right after it).
- Jason: a fade can **start or end partway** (e.g. fade in from 50% to full). Claude's design: a gold dot on the selected clip's edge drags the start (or end) volume up and down, and the panel has a slider, a % box and Silent / 25% / 50% / 75% chips.
- Jason: buttons for **automatic transitions**: "Fade every song (3 s, smooth)", "Line up end to end", and "1 s gaps" / "3 s gaps" between the clips on the first row.
- Jason: the counts panel: **Tap 1 here** on its own row, then **Tempo** (a BPM box, counts too fast / too slow), then **Timing** (counts earlier / later). While the cut plays, the panel **follows the clip that started most recently**, even when clips overlap.
- Jason: the **Share** pop-up's role menu is wider, and a **red trash can** removes a person (no confirm yet).
- Jason: **audio pauses when you leave a page**, and Rehearsal gets a small **Record** button in a corner. The final edit can **save to Drive** too. Unlinking a Drive folder now says it was unlinked (the old "Linked to …" message stayed before).
- Jason (Notes): lyric notes open **on the right**; lyrics that were searched or tapped in now **save**; lyric times follow the trimmed song. Lyrics can be **edited like a text box** (all at once as timed text, or one line, or split a line where a new 8-count starts). The line being sung lights up **karaoke style**, word by word (or syllable by syllable in Korean, Japanese and Chinese); Claude's call: without word timing, each part gets time by how long it takes to sing. Lyrics show as **original, romanized and/or English**: Claude's calls: romanization is built in (Revised Romanization for Korean, pinyin for Chinese, Hepburn romaji for Japanese; kanji need a 12 MB dictionary, fetched only when a Japanese song with kanji shows up); the translation is pasted in for now (machine translation would need a paid service; Jason to decide). Entering Notes with lyrics missing or unchecked opens a **"Check the lyrics" pop-up** with a Skip button.
- Jason (Blocking): **Formation 1 is there from the start** (dragging the first dancer on starts it, set on the first count 1); the **wings have the same grid** as the stage; the transition counts show **"Custom:"** on a second row; **"Formation at playhead" works while playing** (it pauses first); the grid buttons work; the **stage size** (squares across and deep) can be set any time, and dancers keep their spots. Dancers **glide along their paths** between formations while the music plays or while scrubbing, like ArrangeUs.
- Jason asked how feasible **OpenPose-style effects** on dancers are. Claude's answer: feasible in the browser with Google's MediaPipe Pose (no server; about 30 frames a second on a laptop): effects drawn on top that follow each dancer's body (trails, glowing joints, lines between dancers). OpenPose itself needs a GPU server. Not built; to be decided.

## Lyrics that line up, word-timed karaoke and dancer effects (2026-12-21)
- Jason: the **"Fade every song" button looked selected** when it wasn't. Claude's call: it lights up only while every song really has a 3 s Smooth fade in and out, and goes plain as soon as one changes. The arrow on the Music page's song-file help is bigger and darker.
- Jason: only one song (Waiya) had its 8-counts lined up with its lyric lines; Yama's song came out at **half its tempo**. Claude found why: count 1 was simply the first beat Groovy heard (as likely the 3 or the 5 of a phrase), and the tempo finder only looked between 70 and 170 BPM. Trimming wasn't the cause: counts follow each song's own beat. Jason approved four fixes: Groovy **finds count 1 from the lyrics** (and checks the tempo against them) and suggests it; **"Start an 8-count here"** on any lyric line; a line that starts **just before a count 1** (a pickup) goes in the 8-count it leads into; and the karaoke **learns each song's singing speed**.
- Jason asked why the tempo finder has a range. Claude's answer: a beat finder can't tell 90 from 180 BPM on its own (every beat at 90 is also a beat at 180), so it's told to answer inside a range a bit wider than double. A wider range moves the problem to other songs, so Groovy now looks wider and checks the answer with other clues.
- Jason: the karaoke should follow the **actual singing**, held words and pauses included, like YouTube karaoke videos, by **recognizing the words** (as with the AI drama's burned-in captions). Claude's design: speech recognition (Whisper) runs in the browser, on this computer, and is matched to the known lyrics, so the lyrics' words stay exact and only their timing comes from the recording. Words can also be tapped in by hand. Claude's calls: the recognizer is Whisper small (about 250 MB, downloaded once and kept by the browser; the smaller one lost pauses in Japanese), the song is filtered to the voice range instead of separating the vocals (too heavy for a browser for now), and a line keeps its word times only while its words are unchanged. How YouTube karaoke is made: by hand (Aegisub's syllable timing, or word-timed LRC files), or by separating the vocals, running WhisperX and matching to the known lyrics, which is what Groovy copies.
- Jason: **MediaPipe** effects on dancers in the final edit: yes, build it. Claude's design: four effects to start (Glow skeleton, Trails, Sparkles on fast hands and feet, Connect between dancers' hands), a color, a strength and a time range; the poses are found once per video on this computer (about 2 minutes for a 3-minute dance) and the effect is burned into the export.
- Claude's call: Esc closes the "Check the lyrics" pop-up.
- Jason: "Earlier" and "Later" in the lyrics check were confusing. They now sit under **"Move the lyrics and karaoke"** and read "1 s earlier", "1 s later", "0.1 s earlier", "0.1 s later", with the hint "Words light up after they're sung? Move them earlier." The karaoke (guessed or word-timed) moves with the lyrics.
- Jason: **"Not now"** on the lyrics' count suggestion is **remembered** for that song (it used to come back after a reload). It shows again only if the counts or the suggestion change. The Share trash can stays **without a confirm** (Jason).

## A tutorial and info icons (2026-12-21)
- Jason: many features are **hidden** (like splitting a lyric line into the next 8-count), so Groovy needs **onboarding**, like Appcues, Yotpo and Slack's: **pop-ups with a triangle pointing at what they explain**, "Next" to go on, "Got it" on a page's last one, an **×** that ends the tutorial, **ⓘ icons** that explain controls, and a button to **restart** it.
- Claude's design: one short tour per page, starting by itself the first time that page is opened, so nobody sits through everything at once. Each pop-up says "Step 2 of 6", has Back and Next, and puts a gold ring around what it's about without blocking it, so you can try it right away. The × (or Esc) ends the tutorial everywhere until it's restarted. The **?** at the top right has "Show this page's tips" and "Restart the tutorial". Hovering (or tapping) an ⓘ shows what a control does, in a dark box with the same kind of arrow. What's been seen is remembered in the browser, not with the dance.

## Parts, ripples and an AI assistant choreographer (2026-12-21)
- Jason: AADT pieces are mostly everyone doing the same move, because choreographers make moves up while listening to the cut; Jason's favorite choreographers give **small groups or soloists their own choreography in the same 8-count**, with **ripples and dynamics**. Claude's design: **parts**: a note in an 8-count can be for everyone, a group or certain dancers, shown as lanes under that 8-count in Notes, as colors in Blocking, and as "your part" in Record; and a **ripple maker**: dancers in an order, a gap (a count, an "and"), and a move; Groovy works out each dancer's start and shows the ripple moving across the stage.
- Jason: Groovy should be an **AI assistant choreographer** for moves, formations, dynamics and textures, on Notes, Record and Blocking. It reads the music (energy, builds, quiet parts, stretches with no singing) and suggests where to put a ripple, a tempo change, fast high-energy moves or a formation change; it reads the lyrics for images worth dancing (spinning, water, a flower, a heart), as accents rather than the whole dance; it answers questions like "I'm too high here, how can I change levels or add floorwork?" or "inspire me with intricate hand movements". It can draw on performance dance and Asian and Asian American dance.
- Jason: **everything suggested is credited and sourced, with its history and creator explained**, since AADT puts understanding history and culture at the center of dance. Claude's design: a researched **library** of techniques, formations, moves and traditions saved in Groovy, each with its origin, creator (where known), cultural context and sources; the assistant suggests from it and cites it, and marks anything outside it as its own idea, not history.
- Jason's choices: the AI is **Claude** (through Groovy's server; the key is never in the app). It runs on **the class's HUIT Bedrock key**. Jason briefly switched it to the Claude API (Claude Opus 5.5), then switched back because the Claude API costs money and the class key doesn't. The AI also **replies to every comment** (labeled as AI, with a switch to turn it off per dance); on Record it gets **a few still frames** plus the body tracking (level, size and speed of movement); **parts and the assistant are built together**.
- Claude's calls while building: the AI only states history, creators and cultural facts that come from Groovy's library, and Groovy attaches the sources itself (the AI never writes a link); forms that are ceremonial or belong to a community (bon odori, Saman, lion dance, the Thousand-Hand Bodhisattva, waacking, voguing, breaking, Bharatanatyam) carry a note on crediting them with care; traditions without reliable sources (Chinese fan and ribbon dance, talchum) were left out of the library for now rather than guessed. Replies go only to notes and comments made after the switch was first turned on, one per item, from the owner's browser, so a shared dance doesn't get duplicate replies. Only signed-in Google accounts can ask, with a limit of 10 questions a minute. Ideas from the music are worked out on this computer (loudness, how busy the sound is, builds, drops, quiet stretches with no singing, lyric images in English, Korean, Japanese and Chinese), and show as small chips on the 8-counts in Notes and ▽ marks on the formation bar in Blocking.
