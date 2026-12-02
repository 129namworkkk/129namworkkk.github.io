## The question
Given a cell in its control state and an intervention (a drug, a gene knockdown or knockout, a cytokine), what will the cell's expression look like afterwards? The problem is hard for three reasons: there are far more interventions than anyone can test, every lab works in a different cell line, and most of the signal sits in a few dozen genes out of twenty thousand.

## How it works
The authors take Gemma 4 E4B, a small language model, and teach it to read cells as sentences. A cell is its 1,000 most expressed genes in rank order, with no numbers. A drug is its SMILES string; a gene or cytokine is written as its twenty strongest partners in the STRING network. Each gene gets its own token, 19,881 of them added to the vocabulary.

The key move is a residual decomposition. A plain rule first predicts the outcome: the control cell plus the average known effect of that intervention. The language model only writes out where that rule is wrong, as a signed, ranked list of genes. A small separate network turns that list back into magnitudes, with a cap so a predicted decrease can never go below switching the gene off, and a loss that punishes overshooting fifty times harder than undershooting.

## What it found
On normalised recovery of the perturbation effect, CellGemma reached 48.9% against 32.7% for mean-shift and 30.8% for TxPert, and it beat mean-shift in all 32 settings across ten datasets, including Tahoe-100M and the Replogle and Norman screens. Training on 5% of the data already gave 0.453, against 0.489 with all of it.

## Where I'd push back
The headline Benchmark Score counts any setting a method cannot run as zero, which mixes accuracy with coverage. On the 13 settings CellGemma shares with Rhaister the gap is 50.5% versus 42.9%, not the threefold difference the summary score suggests, and Rhaister still wins on L1000 and Parse. The leakage check looks for copied text, but cannot rule out that the base model has read papers describing classic perturbations. And because the residual list is truncated, the model is weak at ranking all genes.

## What I took from it
Give the repeated, predictable part of a problem to statistics and keep the model for the surprises. It is also a reminder of how strong the mean-shift baseline is: knowing nothing about the specific cell, it still gets about two thirds of the way.
