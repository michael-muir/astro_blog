---
title: 'From Render Farm to Real Time'
description: 'I left Sony Pictures Imageworks after sixteen years, went to film camp in a game engine, joined Epic, and meanwhile the robots learned to doodle.'
pubDate: '2021-07-02'
heroImage: '../../assets/posts/fear.jpg'
tags: ['Real-Time', 'Unreal Engine', 'Career', 'Generative AI']
---

Six months ago I wrote my first post about starting fast.ai. Since then, life has rendered a few surprise frames.

In March I left Sony Pictures Imageworks after more than sixteen years. Why leave? Simple: I wanted to learn something new and take on a fresh challenge. Sixteen years is a long time in one place, and the itch to try something different had grown too loud to ignore. Imageworks is where I learned most of what I know about making things look good, and where I spent years on the Rendering Technology Committee helping the studio adopt tools like Katana, Arnold and Nuke. Leaving felt a bit like moving out of your parents' house, if your parents had a render farm.

## Summer Camp for Filmmakers (in a Game Engine)

This spring I joined Epic Games' Unreal Fellowship for virtual production. Imagine summer camp, except instead of canoes and campfires you get cameras, Sequencer and a deadline. In a few weeks you go from "where's the play button?" to a finished short film. Mine was called [*F.E.A.R.*](https://vimeo.com/1251963370) (go ahead, give it a watch).

Full disclosure: *F.E.A.R.* is not my best work, and it doesn't reflect the quality I normally aim for. The story wobbles, the timing is a bit off, and the animation has, let's say, *a lot* of room for improvement. But I'm still proud of it. I was learning a dozen new things at once, from cameras and Sequencer to a whole new way of lighting, and the film got made. It was a genuinely fun way to learn, and sometimes "done and learned a ton" beats "perfect and never finished."

For someone raised on offline rendering, this blew my mind. In film, a frame can take *hours* to render. You light it, send it off and check it the next morning like you're waiting for bread to rise. In Unreal you drag a light and the picture changes *while you're still dragging it*. The waiting just... disappears.

It made me braver. When trying something costs nothing, you try *everything*. That's exactly the fast.ai lesson again: grab the ball and play.

In April I joined Epic as a product manager for Media & Entertainment. My job is to figure out what film, animation and virtual production folks need from Unreal Engine, and help turn that into tools. I've gone from being the artist with the wish list to the person holding the wish list. Plot twist.

## Meanwhile, the Robots Learned to Doodle

While I was busy learning a new job, AI had a big spring too.

In January, OpenAI announced **DALL·E**, which makes pictures from words, and **CLIP**, which learned to tell how well a picture matches a sentence. CLIP is the sneaky-interesting one. It studied hundreds of millions of image-and-caption pairs from the internet, so now it can look at a picture and say, "Yep, that's an avocado armchair."

People quickly started pairing CLIP with image generators. The generator draws something, CLIP grades it against the description, and the image gets nudged toward a better grade, over and over. The results look like a dream after too much pizza, all smears and strange shapes, but they are unmistakably *made from words*.

As a lighter, this feels familiar. It's the same loop I've done for years: render, compare to the reference, tweak, render again. The difference is that the artist making the tweaks is an algorithm, and the reference is a sentence.

And just this week GitHub previewed **Copilot**, which suggests code as you type. I've written a mountain of Python, MEL and Lua to glue pipelines together. A robot that writes the boring parts? Yes please. Also, slightly spooky. Both feelings are allowed.

## The Takeaway

Real-time rendering and machine learning feel like two sides of the same coin. Both shrink the gap between "I have an idea" and "look, a picture!"

My fast.ai notebooks have gathered a bit of dust while I learn a new job, but I'm not quitting. If anything, this spring showed me why it matters. Artists' tools are about to change in a big way, and I want to understand what's under the hood, not just which buttons to push.
