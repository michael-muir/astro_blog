---
title: 'I Built a Software Factory (and Then I Caught Up to the Models)'
description: 'Inspired by ZazenCodes, I built a small agentic software factory to learn how skills, gates and dashboards turn AI coding into a real development process. Then the latest models made half of it optional.'
pubDate: '2026-11-21'
heroImage: '../../assets/site-banner.jpg'
tags: ['Agentic AI', 'Software Factory', 'Claude Code', 'Automation']
---

Every few years the visual effects industry rediscovers that a pipeline is just a very polite way of saying "nobody touches anything by hand." This month I tried the same idea on software, and built a software factory.

## Where the Idea Came From

The spark was the [ZazenCodes YouTube channel](https://www.youtube.com/@ZazenCodes), which has been walking through building an AI "software factory" with Claude Code: an orchestrator, a team of specialist agents, a backlog, and a dashboard to watch it all happen. I watched it the way I used to watch making-of featurettes. "Oh, *that's* how they did it. I want to try."

I had two things I wanted to understand:

1. **Skills for specialization.** Could I give each agent one clear job, like a department on a film, instead of asking one agent to be the whole crew?
2. **Monitoring.** If a bunch of agents are working at once, how do I *see* what's going on without reading a thousand lines of logs?

## Normal Software Development vs. a Software Factory

Underneath, a software factory is the normal development process, just with the people-shaped steps automated. Here's how the two line up:

| Step | Normal software development | Software factory |
|---|---|---|
| Idea | Someone files an issue or ticket | Same, plus a label that says "factory, this one's yours" |
| Triage | A lead decides if it's worth doing and how risky it is | An intake agent decides, and asks questions on the issue if it's unsure |
| Spec | A developer writes up the plan | A spec agent writes it |
| Build | A developer writes code on a branch | A builder agent writes code in its own git worktree |
| Testing | CI runs tests, lint and type checks | The same checks, run as a **gate** the build can't skip |
| Review | Teammates review the pull request | Reviewer agents, more of them when the risk is higher |
| Merge | A human approves and merges | An approver merges what it's sure of, and hands the rest to a human |
| Visibility | Stand-ups and a project board | A live dashboard |

The big lesson was that the automation is only as good as the gates. The agents are talented, but enthusiastic. Without a real test suite standing at the door like a bouncer, "it compiles on my machine" quickly becomes "it compiles on nobody's machine." The exercise made me get comfortable with the boring, essential parts of software development: tests, checks, branches, reviews and clear handoffs, all wired up so they run every single time.

## What I Built

My second version, [simple-software-factory-v2](https://github.com/michael-muir/simple-software-factory-v2), is small on purpose: one Claude Code skill, eight subagents, three little Python scripts and some markdown. You label a GitHub issue `factory`, run `/factory run`, and watch on the dashboard as the issue moves from intake to spec to build to review. Your own test suite gates every build, and every job ends as a pull request. Anything the approver isn't sure about gets labelled for a human.

It felt a lot like running a show at a VFX studio: departments, handoffs, dailies and a production board on the wall. Just with fewer bagels.

## The Plot Twist

Then, a few days ago, Google released Gemini 4 Neon, on the heels of the latest Claude models, and I noticed something slightly humbling.

The newest frontier models are so good that you can get most of a software-factory workflow with **skills alone**, in Claude Code or with Gemini. Describe the process in a skill (triage it, spec it, build it, test it, review it, don't merge anything that fails the gate) and the model just... follows the process. No orchestrator scripts. No elaborate plumbing. Just good instructions to a capable model.

Which means I may have spent a few weekends and a respectable pile of tokens building a factory, only to discover the model was perfectly happy to work from home. I built the assembly line, and the worker said, "Thanks, I'll just follow the checklist."

And the factory itself is already being reinvented. The slowest part of agentic software development isn't the agents anymore. It's **human attention**: how many pull requests, questions and approvals one person can actually keep up with. So the hand-built factories and fixed workflows are giving way to **swarms**, where agents cast themselves into roles based on the skills in their toolkit and then run the whole thing like a software factory, no assembly line required. It's like a film crew where everyone reads the call sheet and shows up in the right department without being told. Meanwhile I'm the director, and my bottleneck is how fast I can watch dailies.

## Was It a Waste?

Not at all. It's like learning to develop film the year digital cameras got good. You might not need the darkroom anymore, but you'll never look at a photograph the same way again.

Building the factory taught me *why* the process matters: where the gates belong, what each specialist should own, and what a human needs to see to trust the result. Now when I write a skill, I'm writing it like a pipeline TD, not like someone hoping for the best. Learn, unlearn, relearn: I built the factory so I'd know what to ask for when I no longer needed one.

And if anyone needs a slightly used, very small software factory, it's on my GitHub. Low mileage. Previous owner was mostly a hobbyist.
