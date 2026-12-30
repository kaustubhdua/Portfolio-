---
title: Satellites and air quality: taking part in the ISRO Bharatiya Antariksh Hackathon 2026
date: 2026-10-18
summary: A short account of the satellite-assisted air-quality prototype my team worked on for the ISRO Bharatiya Antariksh Hackathon, and why two kinds of data beat one.
tags: ISRO, Hackathon, Data, Spatial
---

In 2026 I took part in the **ISRO Bharatiya Antariksh Hackathon**, a national innovation initiative presented by the Indian Space Research Organisation (ISRO) and powered by Hack2skill. I received a certificate of participation for a successful idea submission.

## The problem

We tackled **satellite-assisted environmental monitoring**. The prototype ingests live datasets from India's Central Pollution Control Board (CPCB) together with NASA FIRMS satellite feeds, in order to detect air-quality index trends and HCHO (formaldehyde) pollution hotspots in real time.

## Why two kinds of data

Ground stations and satellites see different things.

- **CPCB monitoring stations** report measured air quality at specific places. They are direct readings, but they only exist where a station has been installed.
- **NASA FIRMS** (the Fire Information for Resource Management System) delivers near-real-time satellite detections of active fires and thermal anomalies. A satellite sees wide areas at once, but its view is indirect and needs to be matched to what is happening on the ground.

Putting the two side by side is what makes a hotspot worth flagging: a pattern in the readings that a satellite signal can help explain, or a satellite signal that the ground data can confirm.

## What I practised

The challenge pulled together three skills I enjoy using on real problems: **full-stack development** to make the result usable, **spatial algorithms** to reason about where things are, and **data processing** to turn live feeds into something a person can act on.

## The same idea at Smart India Hackathon

We also took the project, called **AkashChalak**, to the internal round of **Smart India Hackathon 2026** at JIIT Noida on 24 and 25 August. The working version does four things:

- **Fills the gaps on the map.** Stations are far apart, so air quality between them is estimated from the nearest readings.
- **Finds possible hotspots.** Nearby formaldehyde and fire signals are grouped into areas worth checking.
- **Shows the wind.** Wind direction hints at where pollution may be drifting.
- **Puts it on one map.** The interface uses React and Leaflet, with Python and FastAPI behind it.

The values between stations are estimates. They are useful for deciding where to look, not for health advice. The [code is on GitHub](https://github.com/kaustubhdua/Akash-Chalak).

## An honest label

This was a hackathon prototype, and the certificate is one of participation. I mention that because I like projects to say plainly what they are. I am grateful for the chance to point those skills at a real space-technology challenge.
