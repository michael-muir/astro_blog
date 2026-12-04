---
title: 'Connecting the Dots: Designing the Movie Render Graph'
description: 'How listening to film studios, design labs and artists led me to design a node-based render system for Unreal Engine, and why I bet on nodes even though they can be a bit of a knot.'
pubDate: '2023-10-15'
heroImage: '../../assets/posts/movie-render-graph.png'
tags: ['Unreal Engine', 'Movie Render Graph', 'Product Management', 'Rendering']
---

Last month, Unreal Engine 5.3 shipped with something I'm very proud of: the **Movie Render Graph**, released as Experimental. I was the primary designer of this system, and as I wrap up my time at Epic, I want to tell the story of how it came together, because it didn't start with a clever idea. It started with a lot of listening.

## The Wish List

As a product manager for Media & Entertainment, I spent my days talking with the studios bringing Unreal Engine into their productions: film and VFX houses, animation studios, and teams outside entertainment too, like Tesla's Design Lab. Different industries, different projects, but the same request kept popping up like a stubborn bug in dailies.

They needed a reliable way to:

- **Define render passes**: beauty, holdouts, separate layers for characters, environments and effects, ready for compositing.
- **Define outputs consistently**: the same naming, formats and folder structure every time, shot after shot.
- **Drive all of it procedurally**: a rule set up once that applies itself to hundreds of shots, rather than someone hand-tweaking settings per shot at 2 a.m.

The existing Movie Render Queue was great at rendering beautiful frames. But setting up complex, multi-layer renders across a whole show was too manual. For a big production, "manual" is a polite word for "risky."

## Borrowing From the Best

I didn't have to invent the answer from scratch. I just had to remember where I came from.

During my years at Sony Pictures Imageworks, I chaired the Rendering Technology Committee, which helped the studio adopt tools like **Katana**. Katana handles this exact problem for feature film lighting. You build a recipe of nodes that describes how the scene should be split up, overridden and rendered, and that recipe can be reused across every shot in a sequence.

![A Katana node graph: scene elements merged, materials assigned, lighting set up in a Gaffer node, and render settings at the end of the chain](../../assets/posts/katana-node-graph.png)
*A simple Katana recipe: elements merge, get materials, get lit and flow into render settings. (Image: Foundry Katana documentation)*

More recently, SideFX built **Solaris** in Houdini around the same philosophy, using USD. Its LOP networks let artists build and edit a scene as a chain of non-destructive operations.

![A Houdini Solaris LOP network: spheres and cubes are transformed, merged into layers, then edited and transformed further](../../assets/posts/solaris-lop-network.jpg)
*A Solaris LOP network: each node adds or edits a layer of the USD stage. (Image: SideFX Houdini documentation)*

Both tools prove the same point. When the problem is "describe a complicated, repeatable render setup that a whole team can share," a node graph is a natural fit.

## Why Nodes? (Even Though They Can Tie You in Knots)

Let me be honest: nodes aren't always the most intuitive interface. A new user can stare at a big graph the way I stare at IKEA instructions. A simple form with checkboxes is easier on day one.

But I wasn't designing for day one. I was designing for day three hundred of a production, when the show has grown, the deliverables have changed twice and the pipeline team needs to bolt on something nobody planned for. Nodes win there:

- **Flexibility.** Branch the graph to render different layers different ways, such as a path-traced beauty pass next to a deferred utility pass, all in one setup.
- **Extensibility.** Studios can build their own nodes and plug them in, instead of waiting on us to add a feature.
- **Procedural control.** Variables and conditions drive the graph, so one graph can adapt to every shot instead of being rebuilt for each one.
- **Readability at scale.** Once you know the language, a graph shows you the *whole* render setup at a glance: what goes in, what changes and what comes out.

![The Unreal Engine Movie Render Graph: globals flow along the top, while a branch below splits the scene into collections, applies modifiers and creates separate render layers for environment, characters and effects, each wired to its own output](../../assets/posts/movie-render-graph.png)
*The Movie Render Graph: one graph splits a shot into render layers with their own modifiers and outputs. (Image: Epic Games, Unreal Engine documentation)*

## The Best Part of the Job

Designing the graph was fun, but my favorite part was the people. Sitting with lighters, compositors, pipeline engineers and supervisors, hearing what slowed them down, sketching ideas and bringing them back to see if we'd got it right. Then doing it again. And again. (Learn, unlearn, relearn, remember?)

There's a special kind of joy in watching an artist try an early build and say, "Oh, *that's* how it should have always worked." I spent years on the other side of that conversation as a CG supervisor, asking vendors for exactly these kinds of tools. Getting to be the one who listens, designs and delivers felt like completing a circle.

Product management turned out to be the perfect home for someone like me, a translator between artists and engineers. It's not about having all the answers. It's about asking the right questions, connecting the dots between dozens of conversations, and building something that makes artists' lives a little easier.

The Movie Render Graph is still Experimental, and I can't wait to see where the studios take it. Nodes and all.
