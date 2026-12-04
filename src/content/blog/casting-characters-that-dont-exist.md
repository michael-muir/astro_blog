---
title: "Casting Characters Who Don't Exist"
description: 'I held auditions for three actors who are not real: designing, animating and voicing characters in ComfyUI, and fighting the oldest problem in the book, keeping a character looking like themselves.'
pubDate: '2026-11-13'
heroImage: '../../assets/posts/aiko-sheet.jpg'
tags: ['Generative AI', 'ComfyUI', 'Character Design', 'Art']
---

Back in 2022 I joked that AI image generators had never heard of a continuity sheet. Ask for the same character twice and you'd get two strangers who might, at best, be distant cousins.

This fall I wanted to see how far things have come, so I held auditions. My cast: **Aiko**, **Crankwell** and **Zorla**. None of them exist. Each one went from a written description to a character sheet, a turntable and a short voiced audition, all inside [ComfyUI](https://www.comfy.org/) using workflow templates from [Studio5090](https://github.com/Studio5090) by Alan Rosenfeld.

## Write the Character Before You Draw the Character

The best decision I made was writing each character the way a real production would, *before* generating a single pixel.

Aiko is a thoughtful, quietly confident business consultant from Yokohama. Crankwell is a 62-year-old retired dock-loading robot with a sense of humor as dry as toast. Zorla is a 340-year-old alien cargo pilot who has been stuck on Earth for decades and has stopped believing anyone will give her a ride home. Each description covers personality, backstory and, importantly, **voice**: how high or low, how fast, how gravelly, and how they sound in the room.

That write-up becomes the reference for everything after, just like a character bible on an animated movie. When something drifted, I could check it against the description instead of my mood that day.

## The Character Sheet Is the Anchor

In animation and VFX, a character stays consistent because there's one *model*. You build it once and film it from every angle. AI image models don't have a model like that. Every picture is a brand-new guess.

The trick is to make a **character sheet** first, the same character from several angles on one page, and then use it as the reference for everything else. The turntable and the audition are both steered by that sheet. It's not a 3D model, but it does the same job: one source of truth that says "*this* is what Zorla looks like. No improvising."

## Node Graphs: Home Sweet (Spaghetti) Home

ComfyUI works with nodes, little boxes wired together. If you've spent years in Nuke, Houdini or Katana, it *should* feel like slipping into your favorite old hoodie. You hook up loaders, samplers and decoders the way you'd hook up reads, merges and color grades in a comp.

And the idea really is great. With a node graph you can *see* exactly what made each frame, change one thing and run it again. Compared with typing wishes into a chat box, it's the difference between a real lighting setup and a happy accident.

But then you zoom out.

Many ComfyUI nodes have a *lot* of inputs and outputs: models, CLIP, VAE, conditioning, latents, images, masks, seeds. Every one of them needs its own wire, often to several places at once. Before long, your tidy graph looks like a bowl of spaghetti somebody dropped on the floor. I've spent more time untangling noodles than I'd like to admit, and I've been reading node graphs for a living for over twenty years.

### Pipes, Please

I think there's a better way, and Unreal Engine already shows it. In Unreal's material editor you can use **material attributes**: instead of running a separate wire for base color, roughness, normal and everything else, you bundle them all into a *single* stream. When you need to change one thing, you break out just that attribute, tweak it, and set it back into the stream. Everything else rides along untouched.

Imagine ComfyUI working like that. One fat "pipe" carrying the model, CLIP, VAE, conditioning and latents from node to node. You'd pull out only the stream you want to mess with, say the conditioning, adjust it and push it back into the pipe. One wire instead of eight. Graphs you can read at a glance. Fewer noodles, more art.

Some community custom nodes already experiment with "pipe" ideas, which tells me I'm not the only one hungry for a cleaner plate. I'd love to see it become the standard way of working rather than an add-on.

## What's Still Tricky

It's miles ahead of 2022, but it's not magic yet:

- **Little details still wander off**, like earrings, patterns and the exact shape of a collar, especially once things start moving.
- **You can suggest a performance, but not really direct one.** You can set the mood of an audition, but you can't hit an exact beat the way an animator can.
- **Taste is still the job.** The tools give you lots of options. Picking the one that *is* the character, and knowing why the others aren't, uses the same eye I spent twenty years training in dailies.

## Learn, Unlearn, Relearn

When I started this blog in 2021, I was a CG supervisor trying to figure out what a neural network even was. Five years later I'm casting characters made by diffusion models, writing simulation code with AI agents, and still leaning on instincts from film sets and screening rooms.

Some things I had to unlearn, like the idea that every image has to be built by hand, pixel by pixel. Others turned out to be more valuable than ever: good reference, consistency, a clear brief, and knowing when a shot is done.

You can meet all three of my imaginary actors on [my website](https://michael-muir.com). They're very professional. They never ask for a trailer.

## Credits

A big thank-you to **Alan Rosenfeld** of [Studio5090](https://github.com/Studio5090). Aiko, Crankwell and Zorla were all created in ComfyUI using his workflow templates, which did a lot of the heavy lifting: the character sheets, turntables and voiced auditions all started from his work. If you want to try this yourself, his templates are a great place to start.
