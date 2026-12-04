---
title: 'From Autocomplete to Agents'
description: 'AI coding tools graduated from finishing my sentences to finishing my tasks. What changed when the robot got hands, and how I use it on real-time simulation work.'
pubDate: '2025-06-22'
heroImage: '../../assets/posts/engine-test.jpg'
tags: ['Agentic AI', 'Unreal Engine', 'AI-Assisted Development', 'Simulation']
---

Two years ago I wrote about ChatGPT as my new coding buddy. Looking back, that setup already feels like dial-up. I'd ask a question, copy the answer into my editor, run it, paste the error back in, and repeat. I was the hands. The AI was just a very smart voice in my ear.

This year the AI got hands.

## So What Is an "Agent," Anyway?

"Agent" is the buzzword of the year, so here's the plain-English version: an agent is an AI in a loop that can *use tools*. Instead of just talking, it can open files, run commands, look at what happened and decide what to do next, over and over, until the job is done or it needs to ask you something.

It's the difference between a friend telling you how to fix your sink and a friend who shows up with a wrench.

A few things came together to make this work:

- **Smarter models** that can follow a plan for many steps without wandering off to chase butterflies.
- **Coding agents that live in your terminal**, like Anthropic's Claude Code and OpenAI's Codex CLI, which work right inside your project instead of in a separate chat window.
- **The Model Context Protocol (MCP)**, an open standard from late last year for plugging AI into other tools and data. Think of it as a universal adapter: build the plug once, and lots of different AIs can use it.

## Why I'm Excited About It (in Unreal)

Since late 2023 I've been freelancing, building Unreal Engine simulations for aerospace: launch pads, engine test stands and digital twins of real places. Basically, I build very expensive-looking toy rockets that obey real-ish physics. One feature can touch C++, Blueprints, Python, data files and the build system all at once.

That's exactly where an agent shines. My requests have grown from "write me a function" to something like "add this telemetry number to the display, wire it through from the simulation, and make sure the project still builds." The agent hunts down the right files, makes the changes, runs the build, reads the angry red compiler errors and fixes them.

Does it always nail it? Nope. But it changes my job. I spend less time typing and more time doing what I did as a CG supervisor: setting direction, reviewing the work and deciding when it's done.

## Same Job, New Crew

That supervisor comparison keeps coming up because it explains both the magic and the mess.

A good supervisor gives clear notes: here's the reference, here are the limits, here's what done looks like. Same with agents. Clear brief, great result. Vague brief, confident nonsense, just like a vague note in dailies.

A good supervisor also never approves a shot without looking at it. Agents can crank out a *lot* of code very fast, and the danger is waving it through because it *looks* finished. Tests, builds and actually reading the work matter more now, not less.

## Where This Is Headed

fast.ai taught me to learn by doing instead of starting with a mountain of theory. Agents take that further. Now you can build something real *while* learning how it works, with a sidekick that will explain every step if you ask. Patiently. At 2 a.m.

The interesting question isn't "can AI write code?" anymore. It's "how do we build a good process around it?" That means clear instructions, honest checks and humans making the calls that matter. That's a pipeline problem. And pipelines? Those I know a little something about.
