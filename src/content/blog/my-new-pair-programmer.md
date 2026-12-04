---
title: 'My New Pair Programmer Has Never Seen a Render Farm'
description: 'ChatGPT and GPT-4 write pretty good pipeline code, until they confidently invent functions that do not exist. Notes from a TD with a new, very chatty coworker.'
pubDate: '2023-04-09'
heroImage: '../../assets/posts/pd-eniac.jpg'
tags: ['LLMs', 'Pipeline', 'Python', 'ChatGPT']
---

When ChatGPT launched at the end of November, I used it the way everyone did. I asked it to write limericks about pizza and explain quantum physics like I'm five. Then, a few weeks later, I asked it to write a Python script, and it quietly moved into my workflow and started leaving its socks on the floor.

In March, OpenAI released **GPT-4**, and the jump in smarts was big enough that I want to write this down before everything changes again. Which, at this rate, will be Tuesday.

## Pipeline Code: The Perfect Taste Test

A lot of my career has been writing the code nobody sees: scripts that rename hundreds of files, dig through render logs, shuffle assets between programs, and check that a shot is set up right before it goes to the farm. It's the plumbing of filmmaking. Nobody notices it until it leaks.

That makes it a perfect test for a chatbot. My experiments were the sort of thing I used to write from scratch or dig out of an old project:

- Scan a folder of frames and tell me which ones went missing.
- Turn a messy spreadsheet of shot notes into something tidy.
- Write little Unreal Python and Blueprint helpers for chores I'm tired of doing by hand.

For the everyday stuff, it's great. It knows Python's standard library better than I do, writes nice comments and never sighs when I ask for the fourth rewrite.

## Confidently, Spectacularly Wrong

It also has a habit that should make every programmer nervous: it **makes stuff up, with a straight face**.

My biggest test case was **Katana**, the lighting and look development tool I've used for years. And let me tell you, it did *not* go well.

Ask it for Python or Lua that uses Katana's API, and it will happily hand you functions that look totally real and simply don't exist. The names sound right. The arguments look sensible. It's like asking for directions and getting a very confident answer to a street that was never built. I'd paste the code in, run it, and get an error telling me that the very helpful function my new buddy wrote was pure fiction. Then I'd ask again, and it would apologize and invent a *different* function. Very polite. Very wrong.

This makes sense once you know what's going on inside. A language model is basically super-powered autocomplete: it predicts the most likely next word. Popular libraries show up thousands of times in what it learned from. A specialized film tool's API shows up much less often, so the model fills in the blanks with what that API *probably* looks like. Fluent guessing, in other words.

Katana is a perfect storm for this. It's a specialized tool used mostly inside film and animation studios, so there's very little Katana code out on the public internet and not much documentation compared with everyday Python libraries. The model simply hasn't seen enough real Katana code to know what it looks like, so it improvises. Lua makes it even harder, since there's even less Katana Lua out there than Python.

## Still Worth It (Surprisingly)

So was it a bust? Funny enough, no.

Even when it got the Katana parts wrong, it nailed everything *around* them: the file handling, string wrangling, data parsing, error checking and all the general plumbing that makes up most of a pipeline script. I'd let it write the scaffolding, then fix the Katana-specific calls myself with the real documentation open in another window. It's like having an assistant who can build the whole house but keeps installing doors that open onto brick walls. You still come out ahead; you just check every door.

The result: I got my work done at a slightly faster pace than normal. Not magic, not ten times faster, but noticeably quicker. Over a few weeks, those small savings added up, and my overall productivity really did improve.

## My House Rules

I've settled on a few rules:

1. **Treat it like a brilliant new junior TD.** Fast, well-read, eager, and has never seen *our* pipeline. Check everything.
2. **Show it the real stuff.** Paste in actual function names or a sample of the data, and the answers get dramatically better.
3. **Test before you trust.** If a script touches files, try it on a copy first. Every TD learns this lesson once. Once is plenty.
4. **Ask "why?"** Asking it to explain its choices has taught me more modern Python than years of copy-and-paste.

## The Big Picture

At work I spend my days translating between what artists need and what engineers build. In a funny way, these models are translators too: from plain English to code, from a fuzzy wish to something that actually runs.

I don't think they'll replace people who understand production. I *do* think they'll make those people a lot more effective. The key skill is shifting from *writing* code to *describing and reviewing* it, which, conveniently, is what supervisors have been doing all along. Turns out my years of giving notes in dailies were training for this.

---

<small>Header image: Glen Beck and Betty Snyder programming ENIAC, the original pair programmers (U.S. Army photo). Public domain, via Wikimedia Commons.</small>
