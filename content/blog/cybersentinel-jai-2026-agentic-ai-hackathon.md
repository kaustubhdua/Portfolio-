---
title: Two days of agentic AI: building CyberSentinel at JAI 2026
date: 2026-12-31
summary: What I worked on at the Jaypee Agentic AI Hackathon, a security tool that studies network traffic records, and why its agents only simulate blocking anything.
tags: Hackathon, Agentic AI, Cybersecurity, Python, Machine Learning
---

On 30 and 31 October 2026 I took part in **JAI 2026**, the Jaypee Agentic AI Hackathon, organised by the JIIT Youth Club at JIIT's Sector 128 campus. I worked on **CyberSentinel**, a project about using software agents to help with security decisions.

## The problem

A network produces a long list of *flow records*: who connected to whom, for how long, and how much data moved. Most of it is normal. A small part may be an attack. No person can read it all, so the question is how software can point to the part worth reading.

## What it does

CyberSentinel takes a file of flow records and helps you study it:

- **Clean the data.** Public security datasets use different column names and units. Adapters bring them into one shape.
- **Look for unusual traffic.** An Isolation Forest can flag odd records without needing labelled examples. A Random Forest learns from labelled ones.
- **Pass it through agents.** Five agents each handle a step, and the result is an allow or block decision you can inspect.

The interface is built with React and TypeScript, with a FastAPI and Python backend behind it.

## The hard part was the data

I expected the agents to be the difficult bit. The data took more care.

Two datasets can both have a column called "duration" and measure it in different units. Two datasets can both label something an attack and mean different things. If you miss that, the model still trains and still prints a score. The score is just meaningless.

There is a second trap. A model tested on the same dataset it learned from can look excellent and then do badly on another network. So the project can train on one dataset and test on a different one, and it shows how far apart the two are.

## Why the agents do not block anything

The allow and block decisions are **simulated**. CyberSentinel reads files you give it. It does not capture live traffic, and it does not change a firewall.

That was a deliberate limit. An agent that wrongly flags a record wastes a minute of someone's time. An agent that wrongly blocks a connection can take a service down. I would want much stronger evidence before letting software make that second kind of mistake on its own.

## What I took away

Agentic AI sounds like it is about the agents. In practice, most of the work was in what they were given to read and what they were allowed to do.

The [code is on GitHub](https://github.com/kaustubhdua/jai-hack), where you can also see the other contributors' work, and there is a [demo to look around](https://jai-hack-steel.vercel.app).
