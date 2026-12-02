---
title: highSpaClone enables copy number alteration inference and tumor subclone analysis for high-resolution spatial transcriptomics
authors: Zang C, … Wei P, Li Z
journal: Cell Reports Methods
year: 2026
date: 2026-12-02
doi: 10.1016/j.crmeth.2026.101600
link: 
tags: Spatial, Cancer
summary: Infers DNA copy-number changes and tumour subclones from RNA alone on Xenium and Visium HD, with a spatial penalty that pulls neighbouring cells towards the same profile.
---

## The question
The paper separates three questions that are often blurred. Does this cell carry copy-number changes, when all you measured is RNA? Are two neighbouring cells alike because they share a lineage, or because the method smoothed them together? And does the border a pathologist draws match the border the genome draws?

## How it works
Genes are grouped into genomic bins, and each tumour cell's expression is compared with the average of non-malignant reference cells from the same sample. The method then minimises a reconstruction error plus a spatial penalty, λ times a graph-Laplacian term, which pushes neighbouring cells towards similar copy-number profiles. It runs on Xenium (313- and 380-gene panels), Visium HD and standard Visium, using a scRNA-seq reference for imputation, and clusters the result into subclones.

## What it found
On high-resolution data the inferred subclones line up well with annotated tumour regions, and the spatial penalty gives cleaner, more contiguous clones than methods that treat cells independently.

## Where I'd push back
The evaluation compares clones with pathology labels, which are morphological, not genomic truth. A low agreement score could mean the method is wrong, or that one lineage spans two morphological regions. Simulated copy-number changes, single-cell DNA sequencing or FISH on several loci would settle it. The smoothing weight and the number of clones seem to be chosen on the same data being reported; choosing λ on one held-out sample and applying it to the rest would be more convincing. And the construction of the neighbour graph, which controls the whole penalty, is not stated.

## What I took from it
Spatial smoothing is a modelling choice, and it can manufacture the clonality you then report. Whenever a method makes neighbours alike, ask how much of the structure came from the data and how much from λ.
