---
title: Multi-omics causal deep learning reveals regulatory structure while interventions refine perturbation predictions (CMC-VAE)
authors: Goudarzi S, Nandi V, Liu N, Goodarzi H
journal: bioRxiv (preprint)
year: 2026
date: 2026-11-29
doi: 10.64898/2026.11.22.768440
link: 
tags: CITE-seq, Perturbation
summary: A variational autoencoder that links RNA and protein through a learnable network. Trained on 809,130 observational CITE-seq cells, it recovers co-expression and RNA-to-protein links but not the direction of gene regulation; a small amount of Perturb-seq data recovers part of that.
---

## The question
Observational single-cell data shows which genes change together, not which gene drives which. Perturbation data answers that, but it is rare, especially with more than one modality. How far does observational multi-omic data get you, and how much intervention data do you need on top?

## How it works
CMC-VAE is a variational autoencoder whose RNA and protein latent variables are joined by a network with four kinds of edges: gene to gene, protein to protein, gene to protein and protein to gene. The network can be projected back onto individual genes and proteins, so it can be read. It is trained on 809,130 CITE-seq cells from peripheral blood, then the latent network alone is fine-tuned on about 1,000 perturbations from a large Perturb-seq screen.

## What it found
From observation alone, the model recovers co-expression (AUROC 0.98), STRING interactions (0.76) and DoRothEA regulons (0.68), and an RNA-to-protein map enriched for matching transcript–protein pairs. It ranks knockout-responsive genes better than a correlation baseline and can translate an RNA response into a protein response. What it cannot learn is direction: the gene–gene network comes out nearly symmetric. Fine-tuning on the perturbations recovers a small part of each gene's specific effect, including for genes it had not seen.

## Where I'd push back
The data come from 138 donors, but the split is by cell, not by donor. Holding out whole donors, or training on one cohort and testing on another, would show whether the model learns biology or donor features. The gene vocabulary adds chosen transcription factors, RNA-binding proteins and perturbation targets, so the main results should be repeated with highly variable genes only. To their credit, the authors say plainly that the observational network is correlational, despite "causal" in the title.

## What I took from it
Correlation, association and prediction are not causation, and this paper measures the gap honestly. Direction needs interventions, and evaluation needs donor-level splits.
