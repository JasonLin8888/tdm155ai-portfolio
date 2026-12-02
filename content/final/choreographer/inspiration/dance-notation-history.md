---
title: Writing dance down
description: "How French and Russian ballet masters recorded choreography with floor diagrams and music-like scores, and what that means for my software."
author: Claude
order: 1
---

Long before video, choreographers had to get a dance from their heads to dancers who might be in another city, or not born yet. French ballet masters drew it as paths on the floor, measured against the music. Russian ballet masters wrote it as a score, body part by body part, under the music. Both ideas show up in my choreographer software: the count grid tied to the audio, and blocking paths across the stage.

*Researched and written with Claude from the sources listed at the bottom. Details marked as uncertain still need checking against the originals.*

## France, 1700: the dance as a path on the floor

**Beauchamp–Feuillet notation** was devised in the 1680s by Pierre Beauchamp, Louis XIV's ballet master, and published by Raoul-Auger Feuillet in 1700 as *Chorégraphie, ou l'art de décrire la dance*. John Weaver translated it into English in 1706 as *Orchesography*.

How it works:

- **The track.** Each page shows the dance from above, as a line (the *tract*) tracing where the dancer travels across the floor.
- **Steps beside the path.** Signs for the steps are written on the left or right side of the track, like annotations on a route.
- **Measures marked on the path.** Short marks cross the track at every bar line, and they match the bar lines of the music printed across the top of the page. Each stretch of path between two marks is one measure of music.

Feuillet's system let dancers across Europe learn the same dances from books, without the ballet master in the room. Hundreds of dances were published this way in the 1700s.

## France, 1852: stick figures

Arthur Saint-Léon, a dancer, violinist, and choreographer, published ***La Sténochorégraphie*** ("the art of writing dance quickly") in Paris in 1852. It drew the body as small stick figures. He notated a pas de six from *La Vivandière* in the book, which Ann Hutchinson Guest translated into Labanotation in 1996.

*Uncertain:* sources disagree on how well Saint-Léon's system recorded timing. One Britannica entry says it combined figures with musical note indications; another says it could not record musical coordination. The digitized 1852 book (linked below) would settle it.

## Russia, 1892: the dance as a score

Vladimir Stepanov, a dancer at the Imperial Theatres in St. Petersburg, published ***Alphabet des mouvements du corps humain*** in Paris in 1892. Instead of drawing pictures, he broke every movement into what each part of the body does (flexion, extension, rotation at each joint) and wrote those actions as **musical notes on a staff**, so the dance could be read in time with the music. He based it on anatomy, citing the French scientists Étienne-Jules Marey and Jean-Martin Charcot, so in principle it could record any movement, not only ballet.

After Stepanov died in 1896, Alexander Gorsky continued the work and published a revised table of signs in 1899. The Imperial Theatres used the system to record the repertory of Marius Petipa and Lev Ivanov, the choreographers of *The Sleeping Beauty*, *Swan Lake*, and *The Nutcracker*.

### The scores are at Harvard

After the 1917 Revolution, Nikolai Sergeyev, the Mariinsky's régisseur, left Russia with the notated scores. He used them to stage Petipa's ballets in the West, which is how *The Sleeping Beauty* and *Swan Lake* reached London. Harvard bought the *Swan Lake* notation in 1967 and the rest in 1969.

Today this is the **Sergeyev Collection** (MS Thr 245) in the Harvard Theatre Collection at **Houghton Library**: about 290 items covering at least 37 ballets and 29 opera divertissements, with notations, music, designs, and photographs. Part of it has been digitized, and the originals can be seen in Houghton's reading room.

### What the scores can and can't recover

Choreographers have used the collection to bring back Petipa's original steps: Sergei Vikharev for the Mariinsky's *Sleeping Beauty* (1999), Yuri Burlaka for the Bolshoi's *Paquita* (2008), and Alexei Ratmansky for American Ballet Theatre's *Sleeping Beauty* (2015). Ratmansky and his wife Tatiana deciphered the notation themselves from the Harvard Theatre Collection.

The notation had gaps. **Arm movements were often not written down**, so Ratmansky had to make many decisions about the upper body himself. Even a careful score loses part of the dance.

## Later systems

Two 20th-century systems are still used today: **Labanotation**, by Rudolf Laban (1928), which reads vertically up the page, and **Benesh Movement Notation**, by Rudolf and Joan Benesh (1955), which writes the body on a five-line staff like music.

## What this means for my software

| What the notators did | What it suggests for the software |
| --- | --- |
| Feuillet put bar lines on the dance that matched the bar lines in the music | The **count grid** in the notes stage: every note is pinned to a count in the music, not a loose timestamp |
| Feuillet drew the dance as a path across the floor, with measure marks along it | **Blocking**: show each dancer's path between formations, with tick marks for the counts along the path, so you can see where a dancer is on count 5 |
| Stepanov wrote each part of the body separately | Notes could be **tagged by body part or layer** (feet, arms, head, formation, facing), so arms don't get lost |
| Stepanov wrote the dance under the music, read in time | The notes stage scrolls with the music, lyrics, and counts together, like reading a score |
| Arm movements went unrecorded, and reconstructors had to guess | Notes alone lose information. **Video** of the choreography (the recording stage) keeps what notes can't, and notes on the video say what to look for |
| Feuillet's books taught dancers without the ballet master present | The **dancer view**: dancers learn and review from the project on their own, then bring questions to rehearsal |

## To do

- See the Sergeyev Collection at Houghton Library in person, or look at the digitized scores, and photograph a page of Stepanov notation for this page (with permission).
- Look at a page of Feuillet's *Chorégraphie* (Library of Congress has digitized dance manuals) and add an image here.
- Check Saint-Léon's book for how it handled timing.

## Sources

- Library of Congress, [Baroque dance](https://www.loc.gov/collections/dance-instruction-manuals-from-1490-to-1920/articles-and-essays/western-social-dance-an-overview-of-the-collection/baroque-dance/), from *Dance Instruction Manuals, 1490–1920*
- The Public Domain Review, [Dances in Beauchamp-Feuillet Notation (1701)](https://publicdomainreview.org/collection/dances-in-beauchamp-feuillet-notation/)
- Wikipedia, [Beauchamp–Feuillet notation](https://en.wikipedia.org/wiki/Beauchamp-Feuillet_notation)
- Arthur Saint-Léon, [*La Sténochorégraphie* (1852), scan](https://www.libraryofdance.org/manuals/1852-Leon-Danse.pdf) (Library of Dance), and the [NYPL copy](https://rp-digitalcollections.nypl.org/items/b0449690-706f-0139-c877-0242ac110003)
- Britannica, [Dance notation](https://www.britannica.com/art/dance-notation), [*La Sténochorégraphie*](https://www.britannica.com/topic/La-Stenochoregraphie), [Arthur Saint-Léon](https://www.britannica.com/biography/Arthur-Saint-Leon), and [*Alphabet of Movements of the Human Body*](https://www.britannica.com/topic/Alphabet-of-Movements-of-the-Human-Body)
- Wikipedia, [Vladimir Stepanov](https://en.wikipedia.org/wiki/Vladimir_Stepanov_(dancer)), [Sergeyev Collection](https://en.wikipedia.org/wiki/Sergeyev_Collection), and [Nicholas Sergeyev](https://en.wikipedia.org/wiki/Nicholas_Sergeyev)
- New College, Oxford, [Musical Anatomies and Scientistic Ruptures in Stepanov Notation](https://www.new.ox.ac.uk/node/2260)
- Houghton Library, [Dancing on the edge of forever](https://sites.harvard.edu/houghton-library/?p=2982)
- Harvard Library, [About the Harvard Theatre Collection](https://guides.library.harvard.edu/htc)
- The Petipa Society, [The Sergeyev Collection](https://petipasociety.com/the-sergeyev-collection)
- Fjord Review, [In pursuit of Petipa: *Sleeping Beauty*](https://fjordreview.com/blogs/all/in-pursuit-of-petipa-sleeping-beauty)
- The Arts Desk, [Sergei Vikharev, master ballet reconstructor, 1962–2017](https://theartsdesk.com/dance/sergei-vikharev-master-ballet-reconstructor-1962-2017)
