---
title: 'Two Vendors, One Render Farm: Bringing Deadline to Unreal Engine'
description: 'How working hand in hand with the AWS Thinkbox Deadline team turned a plugin revamp into something both of our customers could use, and why it was one of the most rewarding projects of my time at Epic.'
pubDate: '2023-10-08'
heroImage: '../../assets/posts/meerkat-deadline.jpg'
tags: ['Unreal Engine', 'Rendering', 'Collaboration', 'Product Management']
---

There's a joke in visual effects that the render farm is the only member of the crew who never complains, never sleeps and never gets credit. This post is about giving it a little love, and about the people who helped Unreal Engine talk to it properly.

## The Problem: Real Time, Then Waiting

Unreal's big promise is that artists can work at or near final quality in real time. Drag a light, see the change. But when it's time to render final frames for a film or series, many studios still want those frames rendered on a farm, so their artists can keep working instead of watching a progress bar.

Lots of those studios already run **AWS Thinkbox Deadline**, the software that hands out work to all the machines on a render farm, whether they sit down the hall or in the cloud. The trouble was the bridge between Unreal and Deadline. It existed, but it needed a lot of love, and our customers kept telling us so.

## Two Teams, One Set of Customers

That's where Andy Hayes from AWS Thinkbox comes in. On paper we worked for two different companies with two different products. In practice, we were looking at the same people: studios using Unreal *and* Deadline, stuck in the gap between them.

Once we framed it that way, the project got simple. The question wasn't "whose problem is this?" but "what do our shared customers need?"

Together we did a **full revamp of the Deadline plugin for Unreal Engine** and the way the two programs connect. Artists can now send work to Deadline right from inside Unreal, including their Movie Render Queue jobs, and save their farm settings in the project so they don't have to set them up again every time. Underneath, there's a set of tools that lets pipeline teams send more than just renders to the farm.

## The Unglamorous Part That Matters Most

A tool nobody can set up is a very expensive paperweight. So Andy and I spent real time on the **tutorials and documentation**: step-by-step setup guides, walkthroughs and examples, so a studio could go from "this sounds great" to "it's rendering" without needing a phone call.

In August, AWS published [a walkthrough of the new plugins](https://aws.amazon.com/blogs/media/scheduling-epic-games-unreal-engine-pipelines-with-aws-thinkbox-deadline/), which I co-authored with Andy, Marshall, Dario, Mike and Sean. It's where the meerkat at the top of this page comes from: a little fellow balancing on an eggshell, rendered through Deadline. Honestly, that's a pretty good picture of what a plugin launch feels like.

## Unreal Fest

Then we rolled it out at **Unreal Fest**. After months of builds, test renders and documentation drafts, getting to stand up and tell customers "this is ready for you" was a great feeling. Even better was hearing studios say it was the thing they'd been waiting for.

## What I'll Remember

As a product manager, it's easy to think of your job as building *your* product. This project reminded me that customers don't live inside one company's product. They live in a pipeline made of lots of tools from lots of vendors, and the best thing you can do is make those tools work together.

Working with Andy and the rest of the AWS team, Marshall Jackson, Dario Macagnano, Mike Owen and Sean Wallitsch, was a real partnership. Two teams, shared goals, and nobody keeping score about whose code was whose. The result helped both of our customers, which was really just one set of customers all along.

Learn, unlearn, relearn: I learned that sometimes the best feature you can ship is a good handshake. And the render farm? It still never complains. But now at least it gets a meerkat.
