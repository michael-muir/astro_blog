---
title: 'I Took Grok Bot Apart. Putting It Back Together Was the Hard Part.'
description: 'Using REA (Reverse Engineer Anything) to study Grok Bot and rebuild it as SmartyPrompts, with a brand-new back end behind the same playful spirit. What I learned about design, and why ideas are becoming the most valuable thing in software.'
pubDate: '2026-11-24'
heroImage: '../../assets/posts/smarty-prompts.jpg'
tags: ['Reverse Engineering', 'REA', 'Agentic AI', 'SmartyPrompts']
---

Last month the internet lost its mind over **ArtCraft**, an open-source project that used AI to build free look-alikes of big-name creative apps like Photoshop and Premiere. Whatever you think of it, the message was loud and clear: rebuilding software that took companies decades to make is now something a small team, or one stubborn person, can attempt in a matter of weeks.

Around the same time, a tool I'd been playing with was getting a lot of attention too: **REA**, short for *Reverse Engineer Anything*. It hooks AI coding agents up to serious reverse-engineering tools, so an agent can open a compiled app, pick it apart and explain how it works. So naturally, I had to try it on something.

## The Patient: Grok Bot

I picked **Grok Bot**, the agent app from xAI and Cursor. I like it a lot. It has a cheerful, lighthearted design: little character bots you name and chat with, each one off doing real work for you. It makes AI agents feel friendly instead of intimidating.

What I wanted was that same friendly feel, but with my *own* engine underneath. I wanted to choose which AI model powers each bot (Claude, OpenAI, Gemini or a local model running on my own machine), run the bots on my computer, and have them work on my files and talk to each other.

So the plan was simple: keep the spirit of the front end, and swap out the whole back end. A heart transplant, basically, but for software. (Spoiler: the patient survived. It's called **[SmartyPrompts](https://github.com/michael-muir/smarty-prompts)**, and you can find it on GitHub.)

## Opening the Hood

This is where REA shines. I pointed it at the installed app and asked my agent to map it out: how the screens are put together, how a bot's conversation flows, what happens when a bot uses a tool, and how the app talks to its servers.

Honestly, it was a little eerie how easy it was. Things that used to take a specialist weeks with a disassembler came back in an afternoon as a readable report. *This is how a message moves. This is where tool approvals happen. This is how the app keeps track of each bot.* It felt like getting the blueprints to a building just by walking around inside it.

If you'd told me in 2021, when I was struggling through my first fast.ai notebooks, that I'd one day have an AI assistant explaining someone else's compiled app to me over breakfast, I'd have asked what was in the cereal.

## Taking It Apart Is Easy. Putting It Back Together Is Not.

Here's the big lesson, and the reason I'm writing this post: **reverse engineering tells you *what* a tool does. It doesn't tell you what *your* tool should do.**

The moment I started replacing the back end, I was making design decisions every few minutes:

- **Which model runs each bot, and how do you switch?** Grok Bot only had to think about its own models. Mine had to treat very different AI providers as interchangeable, each with its own quirks.
- **Where does the bot's "computer" live?** In the cloud, on my machine, in a folder? Every answer changes what the bot can safely touch.
- **What needs my approval?** An agent that can edit files and browse the web needs sensible guardrails, and "approve everything" gets old fast.
- **What happens when bots talk to each other?** Fun in a demo. In practice, you need rules so two bots don't politely ask each other questions forever.

None of those answers were in the original app, because the original app never had to ask those questions. A blueprint shows you where the walls are. It doesn't tell you where *you* want the kitchen.

As a former CG supervisor and product manager, I found this oddly comforting. The hard part of making software was never really the typing. It was always the decisions: what to build, for whom, and what to leave out.

## Meet SmartyPrompts

The result is **[SmartyPrompts](https://github.com/michael-muir/smarty-prompts)**, a desktop agent app where each bot can run on a different AI back end: Claude, OpenAI-compatible APIs, Gemini or local models through Ollama and LM Studio. Bots can work on files, browse the web and message each other, and you can see everything they're doing as they do it.

Under the hood it's all new: an agent gateway with its own API, a transcript store, approvals and plug-in adapters for each AI provider, with automated checks on Windows, Linux and macOS. On the surface, I kept what I loved: friendly little bots with personality, doing real work without making you feel like you're operating a nuclear reactor.

A quick note, because it matters: I used REA to *understand* how a well-designed app works, and then wrote my own system. Just because you *can* open something up doesn't mean every part inside is yours to take. Respect licenses and trademarks, and build your own thing.

## Software Is Becoming a Commodity

Zoom out from my little project, and I think something big is happening.

When tools like REA can explain any app, and AI agents can rebuild what they learn, the code itself stops being rare. For decades, software was valuable partly because it was *hard to make*. If a competitor wanted your features, they needed years and a big team. That moat is draining fast. Like electricity or bottled water, software is turning into a commodity: useful, everywhere, and not something anyone pays a premium for just because it exists.

So what *will* be valuable?

**Ideas.** Taste. Knowing which problem is worth solving and how it should *feel* to use. And here's the part that excites me most: those ideas don't have to come from programmers anymore.

The best idea for a tool might come from a nurse who knows exactly what slows down her shift, a teacher with a better way to grade essays, or a lighting artist who has wished for the same button for fifteen years. Until now, most of those ideas died in a notebook because their owners couldn't build them. That barrier is falling.

## What Comes Next

I'm genuinely excited to see what people build. Not the engineers (we'll be fine, and we'll stay busy), but everyone else. The artists, the tinkerers, the people who never had a background in programming or systems design but have spent years quietly knowing exactly what's broken.

Five years ago I started this blog because I wanted to learn how AI works. Now the tools are good enough that *anyone* can take something apart, learn from it, and build something new. Learn, unlearn, relearn, and then rebuild.

Just remember: taking the watch apart is the easy part. Making it tell *your* time is where the fun begins.

> **Try it yourself:** SmartyPrompts is open source on GitHub at **[github.com/michael-muir/smarty-prompts](https://github.com/michael-muir/smarty-prompts)**. Take a look, kick the tires and let me know what you build.
