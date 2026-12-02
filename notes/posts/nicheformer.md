---
title: Nicheformer: a foundation model for single-cell and spatial omics
authors: Tejada-Lapuerta A, Schaar AC, … Theis FJ
journal: Nature Methods
year: 2025
date: 2026-11-26
doi: 10.1038/s41592-025-02814-z
link: 
tags: Foundation models, Spatial
summary: A transformer trained on about 110 million cells, half dissociated scRNA-seq and half image-based spatial data, so that each cell's embedding also carries information about its neighbourhood.
---

## The question
Most single-cell foundation models learn only from dissociated cells, so they never see where a cell sat in the tissue. Can one model learn from dissociated and spatial data together, so that a cell's embedding also encodes its neighbourhood?

## How it works
Nicheformer is pretrained on SpatialCorpus-110M: roughly 57 million dissociated cells and 54 million cells from image-based spatial platforms (MERFISH, Xenium, CosMx, ISS). Each technology is normalised separately, and tokens mark the modality and context. The model is then tested on tasks that depend on space rather than identity alone: predicting a cell's niche label, tissue region, neighbourhood composition and local density, with a linear probe or after fine-tuning.

## What it found
Embeddings from the joint model carry spatial information that models trained only on dissociated data lack, and fine-tuned Nicheformer does best on most of the spatial tasks. A practical detail I liked: the context tokens have such large output norms that including them in the embedding hurts transfer between modalities, so they are left out.

## Where I'd push back
Cells are split at random into train and test within the same Xenium section, so a test cell's immediate neighbours are often in the training set and share almost the same density label. Spatial data needs block- or section-level splits. There is also no baseline that predicts neighbourhood composition from the cell's own type, which would show whether the model learns anything beyond identity. A many-component PCA with a linear probe matches or beats the frozen model on some tasks, and scVI does better on liver, so much of the advantage comes from fine-tuning a model with far more parameters than the baselines. The authors themselves note that coordinates and neighbour graphs are not used in pretraining.

## What I took from it
For spatial benchmarks, the split and the baselines decide what a result means. Before crediting a model with spatial understanding, check it against what the cell's type alone would predict.
