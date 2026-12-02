/*
  =====================================================================
  NỘI DUNG CỦA TRANG — muốn cập nhật portfolio, chỉ cần sửa file này.
  (All the text on the site lives here. Edit this file to update it.)
  =====================================================================

  Quy tắc nhỏ khi sửa:
  - Chữ nằm giữa hai dấu nháy: "như thế này". Nếu trong chữ có dấu nháy kép,
    viết là \" (ví dụ: "a \"virtual cell\"").
  - Mỗi mục trong danh sách cách nhau bằng dấu phẩy.
  - Có thể dùng <em>chữ nghiêng</em> cho tên loài, ví dụ <em>Aeromonas</em>.
  - Sửa xong, bấm "Commit changes" trên GitHub. Khoảng 1 phút sau trang tự cập nhật.
*/

window.SITE = {

  // ---------- Phần đầu trang ----------
  greeting: "Hi, I'm",
  name: ["Phan", "Hoang Nam"],               // hai dòng của tên
  role: "Bioinformatics · virtual cell",
  lead: "Master's student at National Taiwan University. I work across genomics, single-cell and spatial transcriptomics and molecular dynamics. Right now I'm studying how tumour cells become drug-tolerant.",
  bigWord: ["MULTI", "OMICS"],               // chữ xanh khổng lồ phía sau ảnh

  // Ảnh chân dung đã tách nền (PNG). Tải ảnh vào thư mục assets/img rồi ghi tên file.
  // Để trống "" thì trang hiện hình bóng người tạm.
  photo: "",                                  // ví dụ: "assets/img/portrait.png"

  // File CV (PDF) trong thư mục assets/cv. Để trống "" thì nút Download CV bị ẩn.
  cv: "",                                     // ví dụ: "assets/cv/CV_PhanHoangNam.pdf"

  quickFacts: [
    { label: "Now",      text: "MSc student, NTU" },
    { label: "Learning", text: "virtual cell models of cancer" },
    { label: "Based in", text: "Taipei, Taiwan" }
  ],

  marquee: ["Comparative genomics", "scRNA-seq", "snRNA-seq", "CITE-seq", "Visium", "Xenium", "CosMx", "Molecular dynamics", "Docking", "MM/GBSA"],

  // ---------- About ----------
  about: {
    title: ["From biology", "to data."],
    paragraphs: [
      "Bioinformatics and computer science have given me far more than technical skills. They opened doors to many new research directions, and the ones I care most about are genomics, drug discovery, personalised medicine and multi-omics.",
      "I started out in bacterial genomics. My undergraduate thesis at VNU-HCMUS looked at antibiotic resistance in <em>Aeromonas</em> isolated in the Mekong Delta, both in the lab and in genome data. Along the way I learned molecular dynamics and docking, and contributed to a few co-authored papers.",
      "At Pythia Biosciences I curated public scRNA-seq, spatial and CITE-seq datasets so other people could analyse them. Now I'm a master's student in Smart Medicine and Health Informatics at NTU, on an NVIDIA Scholarship.",
      "The question I keep coming back to: how do tumour cells move from treatment-naive to drug-tolerant to resistant, and what do their neighbours in the tissue have to do with it?"
    ],
    steps: [
      { title: "Map the states", text: "A reference of cell types and tumour cell states from patient scRNA-seq." },
      { title: "Add the tissue", text: "Spatial data to see which cells sit together and which signals pass between them." },
      { title: "Then model it",  text: "A disease-level virtual cell, for trying treatments before going to the lab." }
    ]
  },

  // ---------- Dự án ----------
  // art: kiểu hình minh hoạ — "cells", "spatial", "genome", "grid", "video", "protein", "bars"
  // link: để "" nếu chưa có trang riêng
  projects: [
    {
      title: "Cell states in EGFR-mutant lung and ovarian cancer",
      meta: "Ongoing · master's research",
      art: "cells",
      text: "Building a reference of tumour cell states from patient scRNA-seq, following cells from treatment-naive through drug-tolerant to resistant. Spatial data comes next, then a virtual cell model for testing treatments in silico.",
      tags: ["scRNA-seq", "Spatial", "Machine learning"],
      link: ""
    },
    {
      title: "Immune access in colorectal liver metastases",
      meta: "Proposal · 2026",
      art: "spatial",
      text: "Do blood vessels and stromal cells limit how far CD8 T cells get into liver metastases, and does that depend on the histopathological growth pattern? A computational study on spatial transcriptomics data.",
      tags: ["Spatial transcriptomics", "Tumour immunology"],
      link: ""
    },
    {
      title: "Antibiotic resistance in Mekong Delta Aeromonas",
      meta: "BSc thesis · 2023–25",
      art: "genome",
      text: "Antibiotic resistance in <em>Aeromonas hydrophila</em> and <em>A. dhakensis</em> isolated in the Mekong Delta, studied in vitro and in silico with MSc. Truong Ha Minh Nhat. With Assoc. Prof. Nguyen Duc Hoang I also built an <em>Aeromonas</em> genome database, found species-specific genes and designed PCR/qPCR primers and probes to tell the species apart.",
      tags: ["Comparative genomics", "Pan/core genome", "Resistance genes", "qPCR design"],
      link: ""
    },
    {
      title: "Molecular dynamics and docking pipeline",
      meta: "Independent · 2024–now",
      art: "protein",
      text: "A Linux/Bash pipeline that checks how stable a molecular complex is, using MM/GBSA plus RMSD, RMSF, SASA, radius of gyration and hydrogen-bond analysis. Pockets and interfaces come from ARCTIC-3D; docking runs in CB-Dock2 and HADDOCK3 for protein–ligand, protein–protein, protein–DNA, protein–RNA and protein–peptide systems.",
      tags: ["GROMACS", "MM/GBSA", "HADDOCK3", "PyMOL"],
      link: "https://github.com/129namworkkk/gromacs-md-protocols"
    },
    {
      title: "Single-cell data curation",
      meta: "Pythia Biosciences · 2025–26",
      art: "grid",
      text: "Curated and harmonised public GEO scRNA-seq, spatial and CITE-seq datasets into analysis-ready h5ad objects with standardised metadata.",
      tags: ["GEO", "h5ad", "Metadata"],
      link: ""
    },
    {
      title: "Charlie – Surgical Video Intelligence",
      meta: "DevFest Cloud Hanoi · 2026",
      art: "video",
      text: "With Nguyen Huynh Thien Kim. Charlie turns robotic surgery video into instrument–verb–target text for training review, designed to sit alongside FHIR records (TW Core IG).",
      tags: ["Computer vision", "FHIR", "Surgical training"],
      link: ""
    }
  ],

  // ---------- Virtual cell (mô phỏng tương tác) ----------
  virtualCell: {
    title: ["A virtual cell,", "in miniature."],
    intro: "This is the question behind my master's project, shrunk down to one cell you can play with. Add growth factor and follow the signal from the receptor to the nucleus, where genes switch on and new protein is made. Then add osimertinib: the signal drops, and if you wait, a few receptors mutate and escape the drug. The real model is meant to answer this kind of question from patient data.",
    note: "The demo runs on simple hand-written rules, not on the trained model or real data."
  },

  // ---------- Kinh nghiệm (hiển thị kiểu LinkedIn) ----------
  // start / end: "YYYY-MM" hoặc "YYYY". end: "" nghĩa là đang làm (Present). Thời lượng tự tính.
  // logo: chữ viết tắt hiện trong ô vuông, hoặc đường dẫn ảnh logo, ví dụ "assets/img/ntu.png"
  experience: [
    {
      role: "Data Curator",
      org: "Pythia Biosciences",
      type: "Contract · Remote",
      logo: "PB",
      start: "2025-10", end: "2026-08",
      location: "San Diego, California, United States",
      points: [
        "Curated and harmonised public GEO scRNA-seq, spatial transcriptomic and CITE-seq datasets from 10x Genomics platforms.",
        "Standardised metadata and ran QC preprocessing so the data could be reused reliably downstream."
      ],
      skills: ["scRNA-seq", "Spatial transcriptomics", "CITE-seq", "Data curation"]
    },
    {
      role: "Independent Researcher",
      org: "Molecular dynamics & docking",
      type: "Self-directed",
      logo: "MD",
      start: "2024", end: "",
      location: "",
      points: [
        "Built a Linux/Bash molecular dynamics pipeline to assess complex stability with MM/GBSA and trajectory metrics (RMSD, RMSF, SASA, radius of gyration, hydrogen bonds).",
        "Predicted binding sites with ARCTIC-3D and docked protein–ligand, protein–protein, protein–DNA, protein–RNA and protein–peptide systems with CB-Dock2 and HADDOCK3; visualised results in PyMOL, UCSF Chimera and Discovery Studio."
      ],
      skills: ["GROMACS", "MM/GBSA", "HADDOCK3", "PyMOL"]
    },
    {
      role: "Undergraduate Researcher",
      org: "University of Science, VNU-HCM",
      type: "Research",
      logo: "US",
      start: "2023", end: "2025",
      location: "Ho Chi Minh City, Vietnam",
      points: [
        "Thesis on antibiotic resistance in <em>Aeromonas hydrophila</em> and <em>A. dhakensis</em> isolated in the Mekong Delta, in vitro and in silico, with MSc. Truong Ha Minh Nhat.",
        "Predicted mobile genetic elements in <em>Aeromonas</em> from striped catfish and clinical samples.",
        "With Assoc. Prof. Nguyen Duc Hoang: predicted antibiotic resistance determinants in <em>Bacillus subtilis</em>, built an <em>Aeromonas</em> genome database, and designed PCR/qPCR primers and probes to tell species apart."
      ],
      skills: ["Comparative genomics", "Pan/core genome", "Antimicrobial resistance", "qPCR design"]
    }
  ],
  education: [
    { school: "National Taiwan University", degree: "Master's degree, Smart Medicine and Health Informatics", logo: "NTU", start: "2026", end: "", note: "International College · NVIDIA Scholarship" },
    { school: "University of Science, VNU-HCM", degree: "Bachelor's degree, Biotechnology (Advanced Program)", logo: "US", start: "2021", end: "2025", note: "Odon Vallet Scholarship" }
  ],
  volunteering: [
    { role: "Executive Committee Member", org: "Biology–Biotechnology Student Union, University of Science, VNU-HCM", logo: "SU", start: "2022", end: "2024" }
  ],
  dataTypes: ["Bacterial genomes", "scRNA-seq", "snRNA-seq", "CITE-seq", "Visium", "Xenium", "CosMx", "scTCR / BCR", "Bulk RNA-seq"],
  tools: ["Linux / Bash", "R", "GROMACS", "MM/GBSA", "ARCTIC-3D", "CB-Dock2", "HADDOCK3", "PyMOL", "UCSF Chimera", "Discovery Studio", "NCHC Taiwania 3"],

  // ---------- Bài báo ----------
  // Tên bạn trong danh sách tác giả sẽ tự động được in đậm.
  highlightName: "Nam Hoang Phan",
  publications: [
    {
      year: "2026",
      title: "In silico discovery of natural compounds from a Vietnamese essential oils database with target binding to cancer-related proteins",
      authors: "Thang Truong Le, Chau Dao Minh Huynh, Nam Hoang Phan, Nguyen Xuan Hanh Ngo, Phuc Dao Thien Nguyen, Viet Hoang, Thach Phan Van",
      venue: "<em>Molecular Diversity</em>",
      doi: "10.1007/s11030-026-11597-0"
    },
    {
      year: "2026",
      title: "An antibiotic phenotype and genotype assessment of <em>Aeromonas</em> spp. isolates from striped catfish with motile Aeromonas septicemia in Vietnam",
      authors: "Nhat Ha Minh Truong, Nam Hoang Phan, Vy Le Thao Tran, et al.",
      venue: "<em>Vietnam Journal of Biotechnology</em> 24(2): 237–248",
      doi: "10.15625/vjbt-23764"
    },
    {
      year: "2026",
      title: "Biological activities of <em>Zanthoxylum avicennae</em> (Lam.) DC. essential oil: in vitro and in silico investigations",
      authors: "Ngau Tran Hoang, Dung Tien Nguyen, Nam Hoang Phan, et al.",
      venue: "<em>Indonesian Journal of Biotechnology</em>",
      doi: "10.22146/ijbiotech.116354"
    },
    {
      year: "2025",
      title: "Chemical composition and antifungal activities of <em>Vitex rotundifolia</em> essential oil from Vietnam: in vitro and in silico study",
      authors: "Tien-Dung Nguyen, Chau Dao Minh Huynh, Thang Truong Le, …, Nam Hoang Phan, …, Viet Hoang",
      venue: "<em>Journal of Essential Oil-Bearing Plants</em> 28(6): 1369–1380",
      doi: "10.1080/0972060X.2025.2596848"
    }
  ],
  conference: [
    {
      year: "2025",
      title: "In silico evaluation of the virulence and antibiotic resistance potential of <em>Edwardsiella ictaluri</em> isolated from diseased pangasius catfish in Dong Thap",
      authors: "Thao Vy Le Tran, Nam Hoang Phan, Minh Thu Nguyen Thi, Minh Nhat Truong Ha, Phuong Vo Hong, Hoang Duc Nguyen",
      venue: "National Biotechnology Conference 2025",
      doi: ""
    }
  ],
  scholarships: [
    { year: "2026", title: "NVIDIA Scholarship", text: "MSc study, National Taiwan University" },
    { year: "2025", title: "Odon Vallet Scholarship", text: "Awarded during my BSc in biotechnology" }
  ],
  outside: "I helped run activities for my faculty's student union (2022–2024), taught Scratch programming to primary and secondary school students in Ho Chi Minh City as a volunteer, and helped organise the Microbiology Nova Winter Contest 2025.",

  // ---------- Paper notes: tóm tắt các bài báo đã đọc ----------
  // Thêm bài mới: chép một khối { ... } và dán lên đầu danh sách. tags dùng để lọc theo chủ đề.
  notesIntro: "Papers I've read closely, summarised the way I understand them. Most of them feed into my virtual cell work on single-cell and spatial data.",
  reading: [
    {
      title: "CellGemma",
      authors: "Wang E, Mahmoudieh P, … Baker DJ, Azizi S",
      venue: "Google DeepMind technical report (not yet peer reviewed)", year: "2026", doi: "", url: "",
      tags: ["Perturbation", "Foundation models"],
      summary: "Turns a small language model (Gemma 4 E4B) into a perturbation predictor. A cell is written as its 1,000 most expressed genes in rank order, a drug as its SMILES string, and a gene as its closest partners in the STRING network. The model does not predict the whole response: it predicts only where a simple baseline (control cell plus the known average effect) is wrong, and a small network turns that ranked list back into numbers. Across ten datasets, including Tahoe-100M, Replogle and Norman screens and cytokine data, it beat the mean-shift baseline in all 32 settings.",
      takeaway: "Hand the easy, repeated part to statistics and keep the model for the surprises. And 5% of the training data already reached most of the final score (0.453 vs 0.489)."
    },
    {
      title: "Nicheformer: a foundation model for single-cell and spatial omics",
      authors: "Tejada-Lapuerta A, Schaar AC, … Theis FJ",
      venue: "Nature Methods", year: "2025", doi: "10.1038/s41592-025-02814-z",
      tags: ["Foundation models", "Spatial"],
      summary: "A transformer trained on about 110 million cells, half dissociated scRNA-seq and half image-based spatial data (MERFISH, Xenium, CosMx), so that each cell's embedding also carries information about its neighbourhood. It is judged on spatial tasks such as predicting a cell's niche, tissue region and neighbour composition, not only cell-type labels.",
      takeaway: "Tissue context can be learned into the embedding itself. This is the encoder I'm starting with for spatial data in my own project."
    },
    {
      title: "Multi-omics causal deep learning reveals regulatory structure while interventions refine perturbation predictions (CMC-VAE)",
      authors: "Goudarzi S, Nandi V, Liu N, Goodarzi H",
      venue: "bioRxiv (preprint)", year: "2026", doi: "10.64898/2026.11.22.768440",
      tags: ["CITE-seq", "Perturbation"],
      summary: "A variational autoencoder whose RNA and protein latent variables are joined by a learnable network (gene–gene, protein–protein, gene to protein, protein to gene). Trained on 809,130 observational CITE-seq blood cells, it recovers co-expression, regulons and RNA-to-protein links and ranks knockout-responsive genes better than correlation, but cannot tell the direction of gene–gene regulation. Fine-tuning on about 1,000 Perturb-seq perturbations recovers part of that.",
      takeaway: "Observational data takes you surprisingly far; direction still needs interventions."
    },
    {
      title: "highSpaClone enables copy number alteration inference and tumor subclone analysis for high-resolution spatial transcriptomics",
      authors: "Zang C, … Wei P, Li Z",
      venue: "Cell Reports Methods", year: "2026", doi: "10.1016/j.crmeth.2026.101600",
      tags: ["Spatial", "Cancer"],
      summary: "Infers DNA copy-number changes and tumour subclones from RNA alone on Xenium and Visium HD, by comparing tumour cells with non-malignant cells in the same section. A spatial Laplacian penalty pulls neighbouring cells towards the same profile, with a strength the user has to choose.",
      takeaway: "Smoothing can make neighbours look clonal, and the border a pathologist draws need not match the genomic one."
    },
    {
      title: "Normalizing and denoising protein expression data from droplet-based single cell profiling (dsb)",
      authors: "Mulè MP, Martins AJ, Tsang JS",
      venue: "Nature Communications", year: "2022", doi: "10.1038/s41467-022-29356-8",
      tags: ["CITE-seq", "Statistics"],
      summary: "Shows that most of the background in CITE-seq protein counts is free antibody captured in droplets, which can be measured from empty droplets, plus a per-cell technical part shared by isotype controls. Removing both gives protein values where zero means background, with one threshold that worked across eight datasets.",
      takeaway: "A preprocessing step can change the biology you report: in the paper it corrected a mislabelled NK cluster and a MAIT cluster."
    },
    {
      title: "scDRP: disentangled representation learning for predicting single-cell responses to perturbations and estimating individual treatment effects",
      authors: "Sun J, Stojanov P, Zhang K",
      venue: "Briefings in Bioinformatics", year: "2026", doi: "10.1093/bib/bbag482",
      tags: ["Perturbation"],
      summary: "Splits each cell's latent space into what the cell is and how it responds, then uses conditional optimal transport to pair every control cell with a treated counterpart. That gives a treatment effect per cell instead of an average, and it beat CINEMA-OT and scGEN where the true effect was known.",
      takeaway: "Sequencing destroys the cell, so per-cell effects have to be inferred; this is a clean way to do it."
    },
    {
      title: "Comprehensive benchmarking of RNA velocity methods across single-cell datasets",
      authors: "Wu Y, Kong C, Liao X, Lin Z, Sun X, Liu J",
      venue: "Genome Biology", year: "2026", doi: "10.1186/s13059-026-04182-z",
      tags: ["Benchmarks", "Dynamics"],
      summary: "Tests 30 RNA velocity methods from 19 tools on 34 datasets and eight tasks. No method wins everywhere, and the methods best at getting direction right tend to invent flow in fully differentiated cells used as negative controls.",
      takeaway: "Pick a method for the question at hand, and always run a negative control."
    },
    {
      title: "Multiomics and deep learning dissect regulatory syntax in human development (HDMA)",
      authors: "Liu BB, Jessa S, Kim SH, Ng YT, et al.",
      venue: "Nature", year: "2026", doi: "10.1038/s41586-026-10326-9",
      tags: ["Gene regulation", "Multiome"],
      summary: "Paired RNA and chromatin accessibility (SHARE-seq) from 817,740 fetal cells across 12 organs. Per-cell-type ChromBPNet models predict accessibility from DNA sequence, revealing 508 motifs, rigid and soft rules for how motifs combine, and a small group of motifs that close chromatin.",
      takeaway: "A sequence model trained well can double as an in silico perturbation tool."
    },
    {
      title: "Multiscale learning of gene network-driven phenotypic dynamics of single cells (GRNvelo)",
      authors: "Zhang D, Li J, Nie Q, Sun X",
      venue: "Molecular Systems Biology", year: "2026", doi: "10.1038/s44320-026-00220-x",
      tags: ["Dynamics", "Cancer"],
      summary: "Connects gene-network equations inside each cell to an equation for how the cell population moves through state space, solved with physics-informed neural networks from a few time-course snapshots. The real data include PC9 lung cancer cells treated with erlotinib.",
      takeaway: "Close to my own question: how EGFR-mutant cells drift into drug tolerance over time."
    }
  ],

  // ---------- Liên hệ ----------
  contact: {
    title: ["Got a dataset?", "Let's talk."],
    text: "I'm open to collaborations, PhD positions and bioinformatics work. Email is the quickest way to reach me.",
    email: "129nam.work@gmail.com",
    links: [
      { label: "LinkedIn", text: "linkedin.com/in/phnam1209", url: "https://www.linkedin.com/in/phnam1209" },
      { label: "GitHub",   text: "github.com/129namworkkk",  url: "https://github.com/129namworkkk" }
      // Thêm Google Scholar / ORCID khi có, ví dụ:
      // ,{ label: "Google Scholar", text: "Publications", url: "https://scholar.google.com/citations?user=..." }
    ],
    location: "Taipei, Taiwan"
  }
};
