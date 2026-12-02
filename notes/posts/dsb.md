## The question
In CITE-seq, each surface protein becomes an antibody-derived count per cell, but the counts are noisy enough that proteins which should be absent still look positive. The authors look for the source of the noise before choosing a formula.

## How it works
They spiked a few unstained cells into the stained pool just before droplet formation and compared their protein levels with those in empty droplets. The two were strongly correlated, so most of each protein's background is free antibody packed into droplets. A second source sits in each droplet: isotype controls and non-expressed proteins rise and fall together within a cell, so their shared variation measures that droplet's technical noise. dsb removes both in two steps, first scaling against the empty-droplet background, then regressing out the per-cell technical factor. It was tested on eight datasets from four technologies.

## What it found
Protein values now have a meaningful zero, equal to background, and a single threshold of 3.5 worked across every dataset in the paper. Two cell clusters were read differently as a result: an NK cluster that had been assigned a B-cell marker, and a MAIT cluster that the usual CLR normalisation made look like conventional T cells.

## Where I'd push back
The second step may remove biology. The technical factor correlates with total protein per cell, which also reflects real differences such as cell size, and the paper does not measure how much signal is lost; mixing two cell lines of known, different sizes would test it. The method assumes each cell has many negative proteins, which fails for small or lineage-focused panels (the authors skip step two for a 10-antibody panel). There is no benchmark with a known answer, and empty droplets may not perfectly represent background in droplets that contain a cell.

## What I took from it
Find the source of noise before picking a normalisation. Here, a preprocessing choice changed the cell types reported from the same count matrix.
