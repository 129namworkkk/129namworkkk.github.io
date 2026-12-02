---
title: Multiscale learning of gene network-driven phenotypic dynamics of single cells (GRNvelo)
authors: Zhang D, Li J, Nie Q, Sun X
journal: Molecular Systems Biology
year: 2026
date: 2026-11-27
doi: 10.1038/s44320-026-00220-x
link: 
tags: Dynamics, Cancer
summary: Connects gene-network equations inside each cell to an equation for how a cell population moves through state space, solved with physics-informed neural networks from a few time points.
---

## The question
With only a few scRNA-seq snapshots over time, can you go from gene regulation inside individual cells to the behaviour of the whole population?

## How it works
GRNvelo has two layers. Inside each cell, ordinary differential equations describe genes activating or repressing each other through Hill functions and decaying. At the population level, a partial differential equation of advection, diffusion and growth describes how cell density moves through phenotype space. The authors show that, for small and frequent state changes, the transition kernel converges to the advection term, with the gene-network velocity as its speed, which links the two layers. Two physics-informed neural networks solve the inverse problem: one learns the velocity and a latent time constrained to increase with the real sampling times, the other refines it to fit the density dynamics and estimates growth rates. Data include simulated 3- and 10-gene networks and four real datasets, among them PC9 lung cancer cells treated with erlotinib or crizotinib and lineage-traced scRNA-seq.

## What it found
GRNvelo recovered velocity, latent time and growth better than TrajectoryNet, MIOFlow, TIGON, PI-SDE and PRESCIENT, inferred gene networks better than ten network-inference methods, and its simulated perturbations correlated with experiments at r = 0.80.

## Where I'd push back
The perturbation simulation is a single linear step with a hand-set time increment, and the paper's own sensitivity analysis shows the main readouts scale almost linearly with it. So predicted effects say something about direction, not size. The "gene network" is learned on ten embedding dimensions and mapped back to genes through a projection of rank at most ten. The model also needs real time series, and has no spatial coordinates or cell–cell communication.

## What I took from it
Physical constraints make sparse time points go further. The size of a simulated effect should be read with care when it depends on a step size someone chose.
