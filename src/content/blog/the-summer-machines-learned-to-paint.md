---
title: 'The Summer the Machines Learned to Paint'
description: 'DALL·E 2, Midjourney and Stable Diffusion all showed up within months. A lighter tries to explain diffusion models without anyone falling asleep.'
pubDate: '2022-09-18'
heroImage: '../../assets/posts/pd-monet.jpg'
tags: ['Generative AI', 'Diffusion Models', 'Art']
---

A year ago, AI-generated pictures were cute experiments. This summer they started looking like actual *pictures*. Somebody hand the robots a beret.

In April, OpenAI showed off **DALL·E 2**. In July, **Midjourney** opened its doors to the public through Discord. Then on August 22, Stability AI released **Stable Diffusion** and gave away the model itself, so anyone with a decent graphics card could run it at home. In about five months we went from "join the waitlist" to "it's running on my gaming PC."

I installed Stable Diffusion the weekend it came out. Like many artists I know, I then lost several nights to typing "moody cinematic lighting" into a box.

## Diffusion, Explained for People Who Like Pictures

Here's the trick behind these models, and if you've ever watched a render clean up, you already get it.

During training, the model is shown pictures with more and more noise added, until they're pure TV static. Its job is to guess the noise so it can make a static-y picture slightly *less* static-y. To make a new image, you run that backwards: start with pure static and clean it up step by step, steering each step with your text prompt.

It's like a sculptor who starts with a block of snow-noise and chips away until a picture appears. Anyone who has watched a path-traced render slowly come into focus, or run a denoiser on a grainy frame, will recognize it. The big difference: a render denoiser is trying to recover the *real* picture of a scene that exists. A diffusion model is *inventing* a picture of a scene that doesn't exist, using nothing but words.

Stable Diffusion has one more trick that lets it run at home. It doesn't work on full-size pixels. It works in a squished-down **latent space**, a sort of zip file of the image, and unzips it to pixels at the end. That's the "latent" in latent diffusion, and it's why the whole thing fits on a consumer graphics card.

## What It's Great At (and Hilariously Bad At)

After a few hundred prompts, here's my honest scorecard as someone who has spent a career making images for film:

- **Mood: A+.** Lighting, atmosphere and color come out with real swagger. For quick concept ideas, it's amazing.
- **Continuity: F.** Ask for the same character twice and you get two different people. Hands look like a bag of sausages having an argument.
- **Control: "it's complicated."** Film work is rarely "make something pretty." It's "match *this* plate and change *only* the rim light." Prompting is more like art directing a very talented, very distracted intern.

## The Not-So-Fun Part

These models learned from huge piles of images scraped from the internet, including work by living artists who never said yes. Many of my friends are illustrators and concept artists, and their reactions this month range from curious to furious. Honestly, I don't think either reaction is wrong.

I don't have an answer yet. I do think artists should understand these tools well enough to have a real say in how they're used, instead of leaving that conversation to people who have never had to hit a deadline.

## Back to School (Sort Of)

This summer sent me back to fast.ai with fresh eyes. Jeremy Howard has just announced a new course that builds up to Stable Diffusion from scratch. For the first time, the math feels like it's describing something I've actually *seen*. Learn, unlearn, relearn, and then try "moody cinematic lighting" one more time.

---

<small>Header image: Claude Monet, *Impression, Sunrise* (1872). Public domain, via Wikimedia Commons.</small>
