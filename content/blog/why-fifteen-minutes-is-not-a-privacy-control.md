---
title: Why a fifteen-minute window is not a privacy control
date: 2026-12-30
summary: A genomic query service can refuse every individual request and still give a person away. Measured results from GenomeGuard comparing a sliding-window monitor against a lifetime disclosure ledger.
tags: Privacy, Security, Python, PostgreSQL, Genomics
---

A genomic beacon answers questions about a population, never about a person. Ask how many people in a cohort of two hundred carry a variant and the answer tells you nothing about any one of them. That is the premise the whole field rests on, and the usual safeguard is a minimum cohort size: refuse anything below `k_min`.

The premise is wrong, and the safeguard does not fix it.

## The attack is subtraction

Ask for a cohort of two hundred. Then ask for the same two hundred minus one person, on the same variants. Both answers are ordinary aggregates, both far above any sensible `k_min`, and both are refused by nothing. Subtract one from the other and you have that person's genotype exactly.

No individual request broke a rule. The disclosure lives in the relationship between two requests, so a system that judges requests one at a time cannot see it, no matter how strict it is.

## The usual answer, and where it runs out

The common fix is an anomaly monitor over a sliding window: keep recent queries in memory, look for suspicious pairs, refuse. Fifteen minutes is a typical window.

I built one of these, then built a second strategy to compare it against: a cumulative disclosure ledger that records the row space of every answered query for the lifetime of the account, durably, and reasons over combinations of any length rather than pairs. Then I ran both against the same attackers on the same synthetic cohort — 600 donors, 3000 variants, 40 trials per arm — with a third arm using per-request rules only.

The differencing attack, by the gap the attacker leaves between the two halves:

| Gap between queries | Per-request rules | Sliding window | Cumulative ledger |
| --- | --- | --- | --- |
| 5 seconds | 0% prevented | 100% | 100% |
| 10 minutes | 0% prevented | 100% | 100% |
| 20 minutes | 0% prevented | 0% | 100% |
| 1 day | 0% prevented | 0% | 100% |

The window works, right up to its own edge. Past that it prevents nothing. The attacker does not need to be clever, or to disguise anything, or to find a flaw. They need to wait twenty minutes. The cost of defeating the control is patience, and patience is free.

A ledger whose rows never expire gives waiting nothing to buy.

## Collusion makes it worse

Per-account monitoring has a second blind spot. Split the same attack across three institutions, thirty minutes to two hours apart, each issuing only a handful of queries, and no single account looks unusual — because no single account **is** unusual. The window stopped 0% of these runs. Assessing an organisation's accounts as one principal stopped 85%, after a median of fifteen queries.

This is not a tuning problem. It is what "per requester" means.

## The part that did not work

Nested triangulation shrinks a cohort toward one person, swapping a variant at a time. The ledger halts every run where the window does not. But it does **not** improve the smallest cohort the attacker gets answered for: in a pure nested-shrinking attack the cohorts stay large and nested, no individual's genotype is determined, and `k_min` is already the thing bounding that number.

I report the metric anyway, because reporting only the arms you win looks like a result and is not one. The firewall measures individual identification. On a measure it does not govern, it changes nothing, and saying otherwise would be unsupported.

## The cost to honest users

A control nobody can work under gets switched off. So the same run measured false positives across benign traffic archetypes, including `refine_filter` — researchers issuing nested cohorts on identical variants, which is exactly the pattern the firewall hunts, and therefore the hardest case.

Across 300 benign sessions the ledger refused 0.0%, with a 95% confidence interval of [0.0%, 1.3%]. Not zero as a promise: zero as an observation, with the interval that observation actually supports.

## What this is and is not

Everything above runs on a synthetic cohort with a fixed seed. No real genomic data has gone near it, and the comparison is a research prototype rather than a deployed system. A real beacon faces attackers who do not restrict themselves to the three strategies I modelled — in particular, inference across variants in linkage disequilibrium, which never repeats a row and so leaves a row-space ledger with less to work with. That is the next thing I want to measure, and I expect it to be harder.

What the numbers do support is narrow and, I think, worth saying plainly: a time-boxed monitor is a control against an attacker in a hurry. Privacy leaks do not expire, so the memory that guards them should not either.

The evaluation is generated by a script in the repository, not written by hand, and the table above is its output.
