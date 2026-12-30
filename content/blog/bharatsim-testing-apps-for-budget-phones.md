---
title: Does your app work on a cheap phone? Building BharatSim
date: 2026-12-31
summary: Most apps are tested on good phones and fast internet. BharatSim tests them the other way round. Notes from hackFront India 2026 and from the failure search engine I built afterwards.
tags: Android, Testing, Python, FastAPI, Hackathon
---

BharatSim started with a simple question: does your app actually work for someone using a budget Android phone on an unreliable connection?

Many people in India use exactly that. Yet apps are often tested on a recent phone, on office Wi-Fi, with plenty of free storage. The app passes, and then it fails for the people who had the least room for it to fail.

## The hackathon version

I took BharatSim to **hackFront India 2026** at IIIT Delhi, where I took part as a team of four. We called it *The Cheap Phone Test*. That version had the main ideas in place:

- **Budget phone personas:** profiles that describe a type of phone and its limits, instead of one ideal device.
- **Log analysis:** reading Android's own logs to find crashes, freezes and memory problems.
- **Failure DNA:** grouping failures that look alike, so the same bug is not reported many times.
- **A readiness score:** a short summary of how well the app coped.

We worked across design, the front end, the back end, Android testing and machine learning, with plenty of debugging in between. I also learned a lot from the mentors, who shared what they knew with every team.

## What fixed personas miss

After the event I kept working on it, and one weakness bothered me. A persona is a fixed list of conditions. Some bugs need two conditions *and* an event at the wrong moment, such as low memory, a slow network and the screen rotating during checkout. A fixed list finds that only by luck.

So in December I added a **failure discovery engine**. It works in three steps:

1. **Search.** It tries combinations of memory, processor load, battery saver, storage, network and background limits, along with events such as a dropped connection or a restarted app.
2. **Shrink.** When something breaks, it removes conditions one by one until only the ones that matter are left.
3. **Replay.** It runs the small version again, next to a control run with nothing applied, to check that the failure is real.

## A useful surprise

I recorded a full search on an Android 15 emulator, using a test app that is fragile on purpose. It found three distinct failures. One was a crash at launch.

The crash came back 3 times out of 3 under the conditions that first caused it. That looks like proof. But the control run crashed too, 2 times out of 3, with nothing applied at all. The conditions were not the cause. The app simply crashed at launch some of the time.

Without the control run, I would have written a confident and wrong bug report. That is the lesson I took from this project: **a failure you can repeat is not the same as a failure you can explain.**

## What it is not

BharatSim is a controlled beta. The recorded results come from test apps on an emulator, not from a wide range of real phones. The readiness score is a summary to help you decide where to look, not a certificate. Running apps uploaded by the public is switched off until that can be done safely.

You can [try the preview](https://bharat-sim-81g2.vercel.app/) or [read the code](https://github.com/kaustubhdua/Bharat-Sim).
