---
title: Comprehensive benchmarking of RNA velocity methods across single-cell datasets
authors: Wu Y, Kong C, Liao X, Lin Z, Sun X, Liu J
journal: Genome Biology
year: 2026
date: 2026-11-29
doi: 10.1186/s13059-026-04182-z
link: 
tags: Benchmarks, Dynamics
summary: Tests 30 RNA velocity methods from 19 tools on 34 datasets and eight tasks. No method wins everywhere, and methods best at getting direction right tend to invent flow in negative controls.
---

## The question
RNA velocity uses the ratio of unspliced to spliced mRNA to guess where a cell is heading, and between 2018 and 2025 dozens of tools appeared. Earlier comparisons covered a few methods on a few datasets, or merged variants of the same tool. Which method should you actually use?

## How it works
The authors built a framework covering 19 tools expanded into 30 methods: 25 RNA-only methods scored on eight tasks and 5 multimodal methods scored on integration. They used 34 datasets, 26 real and 8 simulated. The four core tasks ask whether the direction is biologically right, whether latent time is in the right order, whether the method invents flow in fully differentiated cells, and whether results hold up when sequencing depth drops. They also propose a new metric for how strongly a method commits to a direction.

## What it found
No method was strong on all four core tasks, and two of them pull against each other: rank on direction correlated negatively with rank on the negative control (Spearman ρ = −0.572, P = 0.003). The paper ends with recommendations by context rather than one ranking, and names three open gaps: modelling dependencies between genes, inferring time, and multimodal architectures.

## Where I'd push back
Each task rests on few datasets (10, 8, 5 and 3 for the four core tasks), so the ranks are soft; bootstrapping over datasets would give them confidence intervals. Two trivial baselines are missing: random velocity of the same magnitude, and the gradient of a diffusion pseudotime. And cell-type labels come from clustering the same spliced matrix the methods use, so the direction score is not fully independent of the input. All methods also used 2,000 highly variable genes and default settings.

## What I took from it
A negative control belongs in the evaluation, not in a footnote. A method that confidently draws arrows everywhere can look good on direction and still be wrong.
