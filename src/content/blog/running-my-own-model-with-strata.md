---
title: 'My Own Model, Down the Hall: Running Qwen3.8 Locally with Strata'
description: 'I set up Strata on a workstation on my home network to run a 125-billion-parameter open model myself. Here is how it squeezes a giant model onto graphics cards, and what it is like to have your own AI next door.'
pubDate: '2026-12-04'
heroImage: '../../assets/posts/hal-9000.jpg'
tags: ['Local AI', 'Open Models', 'Strata', 'Hardware']
---

For most of this blog, the AI models I've used have lived somewhere else: in a data centre, behind an API, on someone else's very expensive electricity bill. This week I brought one home. Not a little one, either. A 125-billion-parameter model, running on a workstation on my own network.

## What Is Strata?

[Strata](https://stratallm.org/) is a free, open-source engine for running large open models on your own hardware. It started making the rounds this fall because of one headline: it can run **Qwen3.8-Flash-Next**, a 125-billion-parameter model, on [consumer graphics cards](https://news.lavx.hu/article/strata-runs-125b-parameter-qwen-model-on-consumer-gpus-with-one-click-install). Reports say a gaming card with 12 GB of memory can get it going, as long as the computer has plenty of system RAM to back it up.

That sounds impossible. A model that size normally wants a rack of data-centre GPUs. So how does it fit?

## How It Squeezes a Giant onto a Graphics Card

The trick is in how these models are built. Qwen3.8-Flash-Next is a **mixture-of-experts** model. Instead of one giant brain that fires all at once, it's more like a studio full of specialists. For each word it writes, only a few of those experts are called in; the rest sit quietly at their desks.

[Strata takes advantage of that](https://aiidelist.com/blog/what-is-strata-qwen). It keeps the busiest parts of the model on the graphics card, where things are fastest, and parks the rest in system RAM and on the drive, bringing them in when they're needed. It's like a film studio keeping the hero assets on the fast storage and the background crowd on the archive server.

A few other tricks help:

- **Quantization.** The model's numbers are stored with fewer bits, a bit like saving a texture as a compressed file instead of a giant uncompressed one. Strata's "IQ3_S" version of Qwen3.8 needs about 55 GB of memory instead of hundreds.
- **Drafting.** A quick helper guesses a few words ahead and the big model checks the guesses, which speeds things up when the guesses are good. Think of an assistant blocking out the shot so the director only has to approve it.
- **Familiar plumbing.** Strata runs a local server that speaks the same language as the big cloud APIs, so [tools like Claude Code can talk to it](https://vdf.ai/blog/strata-local-llm/) as if it were any other model provider.

## My Setup: Slightly Overqualified

Strata is designed to work on a gaming PC. I am not running it on a gaming PC.

I'm running it on an **HP Z8 workstation** with **two NVIDIA RTX PRO 6000 Blackwell Max-Q Workstation Edition** cards, each with 96 GB of graphics memory and a price tag of around $20,000, plus **256 GB of RAM** and a 60-core Intel Xeon. That's about 191 GB of graphics memory in total, and roughly the cost of a nice car sitting under a desk. For a tool built to squeeze a giant model onto a 12 GB card, this is like bringing a moving truck to pick up a sandwich. To be clear, this is not a typical machine you'd have at home. It's a professional workstation, and a real powerhouse for running AI locally.

![Strata's Models page showing Qwen3.8-Flash-Next loaded across two RTX PRO 6000 Blackwell Max-Q cards with a 512K context](../../assets/posts/strata-models.jpg)

The upside is that nothing has to be squeezed very hard. Strata spotted that both cards are identical and set them up on its own: one card as **Main**, doing the heavy lifting, and the other as **Helper**, holding part of the model. With that much memory, nothing has to be crammed in, so I could turn the conversation context all the way up to **512K tokens**. That's enough to hand it an entire codebase, or a very long novel, and still ask questions about chapter one.

Better still, Strata lets you tune the model for the job at hand. Tell it whether you're chatting or coding, and it rearranges how the neural network is spread across one or both graphics cards and the computer's virtual memory to get the best performance for that kind of work. It's like a lighting rig you can re-patch between scenes: same lights, set up differently depending on what the shot needs.

![Strata's "Tune this model" window measuring a starting speed of 1,379 tokens per second, then trying settings such as keeping more of the conversation in graphics memory](../../assets/posts/strata-tuning.jpg)

Tuning is refreshingly hands-off. Strata checks the PC, measures a starting speed (on my machine its benchmark started at about 1,379 tokens per second), then tries different settings, like keeping more of the conversation in graphics memory, and keeps whichever wins. It takes a little while, so it's a good moment to go stretch your legs. It's basically wedge testing for AI: render a few versions, keep the best one.

Even with the model loaded, the machine still has over 120 GB of graphics memory and over 100 GB of RAM free. There's a "Leave room for my work" setting too, so the model can share the workstation politely instead of eating everything in sight.

## Plugging It into My Tools

A fast model is nice. A fast model you can actually *work* with is better. Because Strata's server speaks the same language as the cloud APIs, I pointed [OpenCode](https://opencode.ai/), an open-source AI coding agent that runs in the terminal, at the workstation from another computer on my network. It showed up as just another model provider: "Strata Remote", running Qwen3.8 in its IQ3_S version.

![OpenCode in the terminal, connected to Qwen3.8 running on Strata on another machine on the local network](../../assets/posts/strata-opencode.jpg)

So now my everyday computer asks the questions and the workstation does the thinking. It's the render farm setup all over again: the artist's machine stays light and quick, and the heavy lifting happens on the big iron somewhere else.

And it isn't just a demo. Over the last few days this has become my everyday setup for coding: OpenCode on my machine, Qwen3.8 on the workstation, and no token meter running in the background.

## Why Bother Running It Myself?

The cloud models are excellent, and I'll keep using them. But having my own model on my own network has real perks:

- **Privacy.** What I send it stays on my network.
- **No meter running.** Once it's set up, I can experiment as much as I like without watching a token bill tick upward.
- **Learning.** Seeing exactly how much memory a model needs, where it lives and how the cards share the work taught me more about these models than any spec sheet.

There's a bigger reason too. The frontier labs make wonderful models, and I happily pay for them. But if the only way to use powerful AI is through a monthly subscription to a handful of companies, then those companies decide the price, the rules and what's available, and they can change any of it whenever they like. **Open models** keep the door open. Anyone can download them, study them, run them on their own hardware, adapt them to their own work and keep using them for as long as they want. That matters for students, researchers, small studios, and anyone whose work or ideas shouldn't have to pass through someone else's servers. A healthy ecosystem needs both: frontier labs pushing the edge, and open models making sure the edge doesn't belong to just a few.

It reminds me of the early days of rendering, when studios started building their own render farms instead of sending everything out. You learn a lot about your work when you own the machines that do it.

## So, How Fast Is It?

Fast. Very fast.

![Strata's Monitor page showing Qwen3.8-Flash-Next generating at 179 tokens per second, with GPU, memory, power and recent request stats](../../assets/posts/strata-monitor.jpg)

Strata comes with a native Windows app and a console version, and both let you keep an eye on its performance. The app's Monitor page shows everything live, and it's a hardware nerd's dream. In the middle of writing a reply, the model was generating **179 tokens per second**, and it read in that request's prompt at **613 tokens per second**. Across my recent requests, generation speeds landed between roughly **160 and 300 tokens per second**. For comparison, that's faster than I can read. Much faster than I can type.

A few other things jumped out:

- **It barely breaks a sweat.** Strata showed about 307 watts of power draw against a 600-watt limit, and the model was using about 69 GB of the 191 GB of graphics memory.
- **It remembers what it just read.** Strata reuses the parts of a prompt it has already processed. One request sent over 41,000 tokens of conversation, but almost all of it was reused, so the answer came back in 400 milliseconds. It's like a render cache: don't re-render the frames that haven't changed.
- **Room to grow.** That conversation had used only 8% of the 512K context window.

I wanted a second opinion, so I ran my own token throughput test from the coding agent: have the model write a burst of text into a file, time it, count the tokens, and subtract the fixed overhead of each tool call.

![A token speed test table: prose bursts at about 150 to 172 tokens per second, Python code at about 284 tokens per second, and 185 tokens per second overall](../../assets/posts/strata-token-test.png)

The results lined up nicely with Strata's own monitor. Plain English prose came out at about **150 to 175 tokens per second**, and very consistently. Python code came out at about **280 tokens per second**. That's not the model suddenly getting smarter at code. Code is full of repeated indentation, keywords and punctuation, which pack into fewer, more predictable tokens. Overall it averaged about **185 tokens per second**.

Then, because I can't leave well enough alone, I had the agent chart my numbers against published speed and price figures from [Artificial Analysis](https://artificialanalysis.ai/) for some of the big frontier and open-weights models.

![Charts comparing this setup's measured output speed (about 207 tokens per second on code and 133 on prose, end to end) with published figures for frontier and open-weights models, along with time to first token and price per million tokens](../../assets/posts/strata-speed-comparison.png)

Measured end to end, the way Artificial Analysis does it, my workstation came in at about **207 tokens per second on code** and **133 on prose**. That puts it near the top of the chart, behind only one hosted open model. A big caveat, which the chart spells out: this is not a fair fight. The published figures count the hidden "thinking" tokens that big reasoning models generate over long tasks, and my test only counted short bursts of answer text. And speed says nothing about how *smart* a model is. A sports car beats a moving van off the line, but you wouldn't move house in it.

Still, it's fun to see a box under a desk standing on the same chart as the data centres. And there's one column where it can't lose: the price. Once the hardware is paid for, every token after that is just electricity.

The most interesting finding wasn't about the model at all. Each tool call carried almost two seconds of fixed overhead, so roughly a fifth of an agent's turn wasn't spent generating anything. In other words, once the model is this fast, the plumbing around it starts to matter. Every VFX supervisor knows the feeling: the render's done, and now you're waiting on the file copy.

Six months ago, numbers like these would have meant renting time on someone else's data centre. Now they're coming out of a box on my local network.

Learn, unlearn, relearn: five years ago I was just starting fast.ai and wondering how these things work. Today I've got a 125-billion-parameter model running down the hall. It doesn't fetch, but it does write Python.

---

<small>Header image: HAL 9000 from *2001: A Space Odyssey* (1968), © Warner Bros. / Metro-Goldwyn-Mayer. Used for commentary.</small>
