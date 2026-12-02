---
title: scDRP: disentangled representation learning for predicting single-cell responses to perturbations and estimating individual treatment effects
authors: Sun J, Stojanov P, Zhang K
journal: Briefings in Bioinformatics
year: 2026
date: 2026-11-30
doi: 10.1093/bib/bbag482
link: 
tags: Perturbation
summary: Splits each cell's latent space into what the cell is and how it responds, then uses conditional optimal transport to pair control and treated cells and estimate a treatment effect for every cell.
---

## The question
Sequencing destroys the cell, so no one can measure the same cell before and after a perturbation. The effect on an individual cell, the individual treatment effect, is therefore never observed, and most perturbation models only predict the average response of a population.

## How it works
scDRP is a generative model that splits the latent space into two parts: an invariant part describing who the cell is, and a perturbation-dependent part describing how it responds. The split is enforced with a β-VAE plus conditional-independence and sparsity penalties. To decide which control cell corresponds to which treated cell, the model assumes a perturbation preserves each cell's rank in sensitivity among similar cells, and uses conditional optimal transport on the response part to pair them, producing a counterfactual twin for every control cell. It was applied to CRISPRa Perturb-seq and to drug- and cytokine-treated single-cell data.

## What it found
In simulation, the only place where the true per-cell effect is known, scDRP had lower error than CINEMA-OT and scGEN. On four real datasets its generated cells matched the treated distribution better than both. Clustering the matrix of per-cell effects gave cell-type-specific gene modules, and the model extrapolated to unmeasured doses and to combinations, though only in magnitude, not direction.

## Where I'd push back
The baselines are too few. There is no "nothing changes" baseline, no cell-type mean shift and no linear model on principal components, and Ahlmann-Eltze and colleagues (Nature Methods 2025) showed those are the real test for this class of model. The simulated data are generated under the model's own assumptions. And on real data the evidence is at the level of distributions, while the biology is read from per-cell effects; a model can match distributions well and still pair individual cells wrongly.

## What I took from it
Separating identity from response is a useful way to think about perturbations. And every perturbation paper should report the trivial baselines first.
