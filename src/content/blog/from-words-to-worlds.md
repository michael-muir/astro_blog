---
title: 'From Words to Worlds: The Idea Nobody Wanted Comes Back'
description: 'In 2021 I pitched an AI that builds 3D environments from a description and got a room full of raised eyebrows. This summer, Epic announced it is going all in on AI for Unreal Engine 6 and showed agents building worlds in the editor over MCP.'
pubDate: '2026-08-04'
heroImage: '../../assets/posts/words-to-worlds-city.jpg'
tags: ['Agentic AI', 'MCP', 'Unreal Engine', 'Real-Time', 'Ideas']
---

Five summers ago, a few months into my job at Epic, I pitched an idea and watched it land with a soft thud. I wrote about it at the time in [The Idea Nobody Wanted (Yet)](../the-idea-nobody-wanted-yet/).

The pitch: give an AI a written description, something like *"misty pine forest at dawn, mossy rocks, a trail winding uphill,"* plus a few reference pictures, and get back a real, editable 3D scene. Not a finished level. A first draft, built in minutes instead of weeks, out of real assets an artist could grab and polish.

The room was not convinced. I sulked for one evening, filed the idea under "later," and promised that when "later" arrived, I'd be gracious about it.

Well. Later has arrived. Let's see how gracious I can be.

## Epic Is Going All In

This summer, Epic announced **Unreal Engine 6**, and AI is one of its three headline features, right alongside Verse and moving content and code between Unreal and Fortnite. At the State of Unreal in Chicago in June, Epic said UE6 will build popular AI models, such as Claude and Gemini, right into the engine to help with the tedious parts of making content: setting up levels, rigging characters, tweaking lighting. They also said you'll be able to bring your own favourite models.

Then came the demo that made me sit bolt upright. Someone typed a request into a chat window, and the editor furnished a virtual apartment from the asset library. Then it changed the time of day on a city.

Words in. A world out. Built from real assets, and still fully editable by a human.

I may have used my hands a lot while watching.

## The Plug That Made It Possible

The piece that ties it together is the **Model Context Protocol**, or **MCP**, which has only been around as an open standard since November 2024. I've called it the universal plug for AI before, and it's the most honest description I have. Instead of every AI tool needing a custom adapter for every app, the app exposes an MCP server, and any compatible AI assistant can use its tools.

Unreal now has one built in. **Unreal MCP** runs a small MCP server inside the editor itself. It's still marked *Experimental*, but the list of things an agent can do through it is already long: spawn and edit actors, build Blueprints and widgets, author materials, set up PCG, Niagara and Sequencer content, run automation tests and more. You point your AI assistant at the editor, and it can do what you'd otherwise do with a mouse and a lot of patience.

The talk that really got me was **[From Words to Worlds: Integrating MCP into the Unreal Editor](https://www.youtube.com/watch?v=lDf_y-YPELo&t=1205s)** from Unreal Fest Chicago 2026. Around the twenty-minute mark, you can watch an agent drive Unreal Engine 5.8 over MCP and build out an environment. Not a blurry picture of an environment. An actual scene with actual actors, the kind you can fly through, select and fix.

That's my 2021 pitch, almost word for word. Even the title of the talk is the pitch.

## Why It Works Now (and Didn't Then)

The skeptics in 2021 weren't wrong; they were early. Their three big objections were:

- **"The results won't be good enough."** In 2021, AI images looked like dreams after too much pizza. The trick that changed everything was not asking the AI to *paint* the world. With MCP, the AI doesn't invent pixels. It drives the tools artists already trust, using assets that already look great. The model is the stage manager, not the set.
- **"Artists won't trust it."** Fair, and still fair. But this time, everything the AI makes is ordinary, editable content in the level. If it puts the couch in the wrong place, you move the couch. No black box, just a very fast assistant with questionable taste in couches.
- **"It's a research project, not a product."** It was. Large language models learned to use tools, MCP gave them a standard way to reach those tools, and suddenly the hard part was already done.

There was also a bigger reason the room couldn't picture it: in 2021, the large language models we lean on today simply weren't in the public consciousness yet. I was working with neural networks, which meant gathering a dataset, training a model for one narrow job and wiring everything around it by hand. There were no chat assistants that could follow instructions, no models that knew how to call a tool, and none of the plumbing we now take for granted. My pitch needed an assistant that could *understand* "misty pine forest at dawn" and then *operate* an editor. In 2021, that meant inventing most of the stack yourself. In 2026, it comes in the box.

And it isn't just Unreal. Over the last year or so, MCP servers have popped up for all sorts of DCC tools. Blender, for example, has a community one, so an assistant can build and adjust a scene there too. The community has also built several Unreal MCP servers with tools for landscapes, foliage, lighting, water and weather. Every tool that gets a plug is one more instrument the AI can play.

## Learn, Unlearn, Relearn

Here's my favourite part. The idea didn't come true the way I imagined it.

In 2021, I pictured training one big neural network that would *make* environments. What actually happened is smarter: general-purpose models that *use the editor*, the same way an artist does, one tool call at a time. I had to unlearn my own version of the idea to recognise it when it showed up.

That's the whole point of this blog's name. Being right about the destination doesn't mean you were right about the road.

## The Fine Print

None of this replaces environment artists, and Epic isn't claiming it does. Their own pitch is about doing the boring work faster while the artist keeps creative control, which is exactly what I hoped for. The AI blocks out the forest. The artist decides why the forest matters to the story.

There's still lots to figure out: how studios keep control of their assets, how artists get credit for their work, and how we keep the humans in charge of taste. Those questions deserve serious answers, and I'll keep writing about them.

## Being Gracious About It

In 2021 I promised that when the idea came back, I'd be gracious.

So here goes: Congratulations to the teams at Epic and in the community who built this. It's a wonderful piece of work, and I can't wait to see what artists make with it.

I'm not saying I told you so.

I'm just saying I wrote it down. With a date on it. And a hyperlink.

---

<small>Header image: A city environment in Unreal Engine, captured from Epic's Unreal Fest Chicago 2026 talk "From Words to Worlds: Integrating MCP into the Unreal Editor."</small>
