---
title: Multiomics and deep learning dissect regulatory syntax in human development (HDMA)
authors: Liu BB, Jessa S, Kim SH, Ng YT, et al.
journal: Nature
year: 2026
date: 2026-11-28
doi: 10.1038/s41586-026-10326-9
link: 
tags: Gene regulation, Multiome
summary: Paired RNA and chromatin accessibility from 817,740 fetal cells across 12 organs. Sequence models reveal 508 motifs, rigid and soft rules for how motifs combine, and motifs that close chromatin.
---

## The question
During human development, how does DNA sequence decide where chromatin opens, and what are the rules for how transcription factor binding sites are arranged? Earlier fetal chromatin maps were bulk, single-organ or single-modality, so cell-type-specific regulation could not be seen directly.

## How it works
The authors measured gene expression and chromatin accessibility in the same nuclei with SHARE-seq: 817,740 fetal cells from 12 organs, between 10 and 23 weeks after conception, giving more than a million accessible regulatory elements. For each cell type they trained a convolutional network (ChromBPNet) to predict the shape and size of the accessibility signal from local DNA sequence, then interpreted the models to extract 508 de novo motifs that drive accessibility. Using the trained models as simulators, they inserted pairs of motifs at every spacing and orientation to measure how they combine.

## What it found
Two kinds of syntax emerged: hard syntax, with fixed spacing and orientation, consistent with direct protein–protein contact; and soft syntax, flexible and consistent with competition against nucleosomes. They also found a small group of motifs that reduce accessibility, not reported before, and used the models to predict the effects of disease-associated variants.

## Where I'd push back
A Pearson correlation of 0.78 sounds good, but compared with what? I would want simple baselines: GC content alone, a linear model on known motif scores, and a model that predicts the mean. Because the peaks are already open regions, part of the variance being predicted may be coverage rather than biology. The authors are clear about other limits: motifs can only be assigned to TF families, not single factors, accessibility models miss regulators that act without opening chromatin, and validation against mouse enhancers covers an earlier developmental stage.

## What I took from it
A well-trained sequence model can double as an in silico perturbation tool. Its performance numbers still need a baseline before they mean anything.
