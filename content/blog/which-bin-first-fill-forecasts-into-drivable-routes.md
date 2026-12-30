---
title: Which bin first? Turning fill forecasts into routes a truck can actually drive
date: 2026-12-30
summary: Predicting how full a bin is turns out to be the easy half. Notes from Smart Waste on fuzzy urgency scoring, capacity-aware vehicle routing, and why straight-line distance quietly ruins a plan.
tags: Python, Optimisation, FastAPI, PostGIS, Machine Learning
---

The pitch for a smart waste system writes itself: sensors report how full each bin is, trucks skip the empty ones, the city saves fuel. Every part of that sentence is true and the system still does not work, because the pitch stops exactly where the engineering starts.

Two questions sit between a fill reading and a truck leaving the depot. Which bin matters most? And what route visits those bins without the truck filling up halfway round? Smart Waste is my attempt at both.

## "Fullest first" is the wrong rule

Sort by fill percentage and you get a plausible-looking list that is wrong in practice. A bin at 70% outside a fish market is not the same problem as a bin at 70% in a quiet office park, and a bin at 55% that nobody has emptied for three days is a different problem again. Fullness is one input, not the answer.

The urgency score takes three: current fill, hours since the last collection, and a criticality rating for the location. It combines them with zero-order Sugeno fuzzy inference — trapezoidal membership functions over *low / medium / high* fill, *recent / aging / overdue* time, and *low / medium / high* criticality, each firing rule weights that collapse to a single number.

The reason for a fuzzy rule base rather than a trained model is honesty about the data. Thresholds in this domain are genuinely vague: nobody can tell you the fill percentage at which a bin becomes urgent, because there is not one. A model fitted to synthetic data would produce a precise-looking boundary with nothing real behind it. Membership functions let the vagueness stay visible, and a supervisor can read the rules and disagree with them. That is a feature.

## The routing problem is not "nearest next"

With a priority list you still need routes. The obvious approach — repeatedly drive to the nearest unvisited bin — breaks the moment capacity enters the picture. A truck that greedily sweeps the nearest bins fills up on one side of the city and has to cross it empty to reach the depot.

This is a capacity-constrained vehicle routing problem, and it is solved properly with OR-Tools: a routing index manager over the collection points, demand per bin, a capacity dimension per vehicle, and a cost over the distance matrix. The output is a set of tours that each respect what one truck can carry.

## Where the distance comes from

The distance matrix is the part that decides whether the plan survives contact with a city, and it is easy to get casually wrong.

Straight-line distance between two points is a few lines of code. It is also a lie in any real street network: it drives through buildings, over rivers and the wrong way down one-way roads. Two bins four hundred metres apart as the crow flies can be a two-kilometre drive if there is a railway between them. Optimise the crow-flies matrix perfectly and you get an optimal solution to a city that does not exist.

So the backend queries an OSRM road-routing service for real driving distances, with a great-circle calculation as the fallback when no routing service is configured. The fallback is fine for a demo and should never be what a city plans against, which is the kind of distinction worth writing down rather than discovering later.

## What runs today

There is a [live demo](https://smartwasteproject-glmvz89ttkxfktcssfdfuc.streamlit.app/): an operations workspace over thirty collection points and four vehicles, with the priority queue, the forecast and the route plan. It sleeps when nobody has used it for a while, so the first visit may take a minute to wake.

Behind it sit a FastAPI service, PostgreSQL with PostGIS, SQLAlchemy and Alembic migrations, a Random Forest fill forecaster, and OR-Tools for the routing.

## What is not true yet

The demo's data is synthetic. The training file holds 14,401 generated rows, the workspace seeds its own state per session, and nothing in it came off a real bin. No sensor has ever reported to this system.

That matters most for the claim everyone wants to make. I have not measured a saving, because measuring one honestly needs a baseline — the route a city drives today, over the same days, with the same bins — and I do not have one. A percentage computed by comparing my optimiser against a straw-man route I invented would be a number about my imagination.

The release checklist has twenty open items against four done, and the two that would change the most are a measured baseline and a routing service that is not a public demo endpoint.

There is also a design problem I think is more interesting than any of this: the whole system assumes sensors that almost no Indian city has installed. A version that learns each bin's fill rate from its own collection history — when it was emptied, how full it was — would need no hardware at all, and could start in a city tomorrow. That is where I would take it next.
