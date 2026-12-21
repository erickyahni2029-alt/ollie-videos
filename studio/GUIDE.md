---
name: in-this-town-studio
description: Make a finished "In This Town" story Short (blocky 3D animation, voices, music, captions, vertical MP4) from one strange town rule. Use for "make an In This Town video", "next episode", or a scheduled episode run.
---

# In This Town Studio

One strange rule in, one finished 1080x1920 MP4 out. Everything is original: characters, sets, music, effects, story. `template/` holds a complete working episode ("You Shrink When People Forget You"). Copy it and rewrite the story, never reuse its plot.

## Story rules (from watching hits and flops, December 2026)

1. The rule must be VISIBLE in one picture and must hurt someone personally. "You shrink when forgotten" works. "Homework is illegal" does not.
2. Shot 1 shows the rule happening to the narrator while he says it. No intro.
3. Three quick proofs in town, the last one absurd.
4. It gets worse for the narrator in steps the viewer can see.
5. Meet one character who changes what the rule means.
6. The narrator gives something up. One beat of real silence, then the biggest picture in the video.
7. The last line answers something planted in the first 15 seconds, and makes people comment.
- PACING (the channel owner's correction: the first cut felt far too fast). 55 to 59.5 seconds, at most 175 words, about 3.6 spoken words a second, a 0.3 second pause after most sentences and longer ones after emotional lines. One cut every 1.6 seconds on average, never more than 38 shots. If the script runs long, cut words; never speed up the voice. `PACE` in main.js slows all motion.
- Mix tiny close-ups with giant wides. Change the light with the emotion. Get outdoors.
- What stays stuck near 1,000 views: the same rooms, characters standing and facing camera, a template with one noun swapped. YouTube also refuses to monetize near-identical uploads.
- Never copy another channel's story, character, audio or meme sound. No Roblox logo, no real people, nothing scary-graphic or romantic: the audience is largely children, and the characters are kids.

## Suspense and twist (the channel owner asked for cooler twists and more suspense)

- Open on a WRONG detail nobody explains (a specific object or person that should not be there). Do not use an extra plate or empty chair at dinner: dozens of channels already have. Hold one question for the whole video and never answer it early.
- Plant three clues in plain sight. Each must look innocent the first time and obvious on a rewatch. List them before writing the script.
- Escalate: the rule bends, then someone gets caught, then the narrator does the forbidden thing.
- Fake-out first: around 65% give a believable wrong answer. Then the real twist at 80 to 90% flips who the narrator, the villain or the rule really is.
- Best twist types: the narrator is the one it is about; the scary thing was protecting them; the helper made the rule. Avoid dreams, "it was a game", and random monsters.
- Last line is short, quiet and changes the meaning of the first line. Cut to black or loop within a second of it.
- Build tension with slow pushes, off-screen sounds, music dropping out and one long hold before the reveal. Not with faster cuts.
- Spooky is fine; no gore, death on screen, or cruelty. The audience is young.
- Self-test: if a viewer could guess the ending by the halfway point, rewrite it.

## Editing style (measured on a 7M and a 1.8M view hit, then pushed further)

- Snap zoom: about a third of the shots open slightly tight and ease out over 0.4 s with real motion blur (`SOFT` lists the shots that stay calm). Emotional shots get slow pushes instead.
- One on-screen COUNTER that tracks the rule (height, money, seconds left, friends). It is the reason to keep watching: it falls through the story and pays off at the end. Edit `HT`, `HOLD`, `fmt`, `hud`. Keep faces clear of it.
- Punch the camera on every hit (`KICK`), flash on 4 to 5 beats only, speed lines on impacts, confetti only on wins, dust in quiet scenes, black bars during the silence.
- Captions: one word, white. Yellow for key nouns (`KEY`), red for bad words (`BAD`), a color per speaking character.
- Sound on every visible event. Music drops out completely for the silent beat.
- Keep the file UNDER 60 seconds. YouTube blocks Shorts over a minute that have a claimed song.
- Export twice: with the original music, and voice plus effects only, so the user can add a trending song from YouTube's own Shorts sound picker. Never put a commercial song in the file.

## Voice

Default is Kokoro `am_liam`, pitched up 1.28x and spoken at a relaxed speed. If the user supplies narration made with another stock voice they have rights to, fit it to the same line timings. Never clone a real person.

## Steps

1. MANDATORY originality check BEFORE writing: draft five rules, then search YouTube for each one with a browser (several wordings) and read the Shorts titles. Drop any rule that already has more than two close matches. The template episode skipped this and landed on a premise that a dozen channels had already posted.
2. Copy `template/` to a new working folder and run `./setup.sh`.
3. Edit the line list `L` in `voice.py` (speaker, text, pause after). Run it. It writes `voice.wav` and `timing.json`.
4. Rewrite the shot list `Q` in `v1/main.js`: `[line index, start fraction, set, (p,s,X)=>{...}]`. `p` is 0..1 through the shot, `s` is seconds. Sets: town, cls, tab, gym in `v1/sets.js`; add at least one NEW set or prop per episode. `avatar()` in `v1/kit.js` makes new characters. Update KEY (yellow caption words) and the line numbers in the light, crowd and cloud conditions at the bottom.
5. `./build.sh stills`, then LOOK at `v1/sheet.jpg`. Fix faces that are hidden, cropped or dark, and check moving shots at several times: a tree once swung through the camera mid-shot. Repeat until every shot reads at thumbnail size.
6. Re-time `sound.py`: `st(line, fraction)` gives a shot's start. Change the music progression each episode. Run it.
7. `./build.sh final` in the background (about 10 to 15 minutes). Check frames from the MP4 and that its length matches `timing.json`.
8. Send both MP4s with a title, description, three hashtags and a pinned comment. Do not upload unless the user asks.
