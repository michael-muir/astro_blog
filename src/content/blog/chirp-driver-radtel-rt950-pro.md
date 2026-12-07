---
title: 'Thirty Minutes to Talk to a Radio: A CHIRP Driver for the Radtel RT-950 Pro'
description: 'I fought a ham radio for weeks trying to make it share its memories with CHIRP. Then I reverse engineered the manufacturer''s own software, and the driver worked in about half an hour.'
pubDate: '2026-12-03'
heroImage: '../../assets/posts/radtel-rt950-pro.jpg'
tags: ['Ham Radio', 'Reverse Engineering', 'AI Agents', 'Python']
---

Ham radio operators love two things: talking to strangers across the planet, and spending an entire weekend programming the radio so they *can* talk to strangers across the planet. This post is about the second one.

Yes, I'm one of them. Apparently spending my career on render farms, shaders and Python wasn't quite nerdy enough, so I had to become a ham radio operator too. Some people collect stamps. I collect hobbies that involve reading manuals for fun.

## Meet CHIRP (and the Problem)

A modern handheld radio holds hundreds of memory channels: frequencies, offsets, tones, names. You can punch them in one button at a time, the way you'd type a novel on a TV remote. Or you can plug the radio into a computer.

Every manufacturer ships its own programming software, known as **CPS**, which stands for **Customer Programming Software**. (Some manufacturers call it Computer Programming Software; either way, it's the program that lets you edit the radio's channels and settings from your computer instead of its tiny keypad.) It works, but each one only speaks to its own radios. Your carefully built list of local repeaters lives on one island, and your other radios live on other islands.

That's where **CHIRP** comes in. It's a free, open-source program that reads and writes memory channels for a huge list of radios. The magic trick is copy and paste: open your old radio's channels, open your new radio, copy, paste, done. No retyping. For hams it's the closest thing to a universal remote.

The catch? CHIRP needs a *driver* for every radio: a bit of Python that translates the raw bytes stored inside the radio into channels CHIRP understands, and back again. My **Radtel RT-950 Pro** didn't have one. As far as I can tell, people in the ham community have wanted one for over a year.

## Attempts One, Two and Three

I didn't start from scratch. Another ham radio operator had written a driver that handled some of the radio's features but was missing big portions of it, so I used that as my baseline and tried a few times to build on it. Reading from the radio sort of worked. Writing to it was the part that bit me. The bytes came back in the wrong places, the channels came back scrambled, and every test meant plugging the radio in, crossing my fingers, and hoping I hadn't just turned my repeater list into modern art.

In VFX terms, I was trying to fix a render by squinting at the final frame instead of looking at the shader. I was guessing at the radio's memory layout from the outside.

## Looking at the Shader Instead

So I changed tactics. Radtel's own CPS already knows exactly how to talk to this radio, and it's free to download from their website. Instead of guessing, why not ask the software that already gets it right?

I used **REA**, a reverse engineering toolkit that works with Claude, to take Radtel's CPS apart and study how it talks to the radio: the handshake, how memory is read and written in blocks, and where each field (frequency, tones, power, names) actually lives. Learn, unlearn, relearn: I had to throw out my guesses about the memory map and rebuild it from what the real software actually does.

With that map in hand, I had Claude build out the translation layer in Python: the piece that turns the radio's raw bytes into CHIRP memories and back again.

## A Virtual Radio on the Test Bench

Here's the part I'm proudest of. Instead of testing on the real radio every time, Claude built a **virtual radio**: a stand-in that behaves like the RT-950 Pro on the other end of the cable. Then it built a **virtual CHIRP test** that reads channels from that radio, changes them, writes them back, and checks that every byte lands where it should.

It's the same idea as a lighting test scene in film. You don't light the hero shot to find out whether your new light rig works. You light a grey ball first. The virtual radio was my grey ball, and it let me break things as often as I liked without risking the real hardware.

## Thirty Minutes

After weeks of fiddling, the new approach gave me a working driver in **about thirty minutes**. Reads were right. Writes were right. Channels copied in from another radio landed exactly where they belonged.

I'll be honest: that felt incredible. A problem the community had been chipping away at for over a year went from "someday" to "done" before my lunch got cold. Not because I suddenly became a radio firmware expert, but because the tools let me ask the right question (how does the real software do it?) and then test the answer properly. That's the most empowering thing about this moment in AI. The gap between "I wish this existed" and "I built it" keeps getting smaller.

## Paying It Forward

I've contributed the driver to the RT-950 Pro thread, in the hope that some or all of it will make its way into the final CHIRP driver, so every RT-950 Pro owner can copy and paste their channels like everyone else.

So if you own one of these radios, your weekend just freed up. Use it wisely. Go talk to a stranger across the planet. 73!
