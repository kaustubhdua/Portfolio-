---
title: Which AI model can your laptop actually run?
date: 2026-12-31
summary: Running AI on your own computer often ends in a memory error after a very large download. Adapt AI, a four-person project, checks the hardware first and then suggests a model that fits.
tags: Local AI, Ollama, Python, FastAPI, Open Source
---

Running an AI model on your own computer sounds simple. You pick one, download several gigabytes, and start it. Then it either stops with an out-of-memory error or replies so slowly that you give up.

The usual cause is not a bug. The model was too big for the machine, and nothing said so before the download.

**Adapt AI** is a project I worked on with three teammates to fix that order: check the computer first, then choose the model.

## Look at the hardware first

The size of model you can run depends mostly on memory. If you have an NVIDIA graphics card, its own memory (VRAM) matters most. If you do not, the model has to fit in ordinary RAM and will run more slowly.

Adapt AI reads both, scores the machine, and recommends a model from a list that runs through [Ollama](https://ollama.com). The list goes from very small models up to ones that need a 24 GB graphics card. You see the suggestion **before** you download anything.

## Then give people somewhere to use it

A recommendation alone leaves you at a command line, so the app also includes a workspace:

- **Chat** that shows the reply as it is written.
- **Live charts** of memory use, so you can see how close to the limit you are.
- **File attachments**, and a place to run Python from the chat.

The backend is FastAPI. The front end is plain JavaScript with Chart.js.

## Why run it locally at all?

Mainly privacy. In the main app, your prompts and chat history are not sent to a cloud AI service. You need the internet to download a model the first time. After that, chatting works offline.

There is a cost. A model that fits on a laptop is smaller than the large ones behind popular online assistants, and it will be weaker at hard tasks. For notes, summaries and simple questions, that can be a fair trade. It should be your choice, made with the facts in front of you.

## My part

This was a team of four, and my teammates wrote most of the main app. My main contribution is the **experimental coding platform** that sits next to it. It connects coding assistants to models on your own computer, or to free online providers if you choose those. The privacy point above is about the main app, not about those online providers.

I measured the coding platform on my own laptop, which has no usable graphics card. On a private set of 18 small coding tasks, a 7B model passed 14 and a 1.5B model passed 7. The bigger one was also much slower, at roughly 3 tokens per second against 11.

That is the whole project in one result. The better model is not always the right one. The right one is the best model your computer can run at a speed you can live with.

The [code is on GitHub](https://github.com/ManOfDiamond/adapt-ai).
