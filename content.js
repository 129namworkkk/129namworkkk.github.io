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
    note: "The demo runs on simple hand-written rules, not on the trained model or real data.",
    model: {
      name: "A Spatially Informed Multimodal Virtual Cell for EGFR-mutant lung adenocarcinoma",
      status: "Master's project, planned over 24 months. Current step: building the cell-state reference from single-cell and spatial data; the first embeddings of Xenium spatial data are running now.",
      modules: [
        { name: "RNA encoder", text: "Nicheformer, pretrained on single-cell and spatial data, turns each cell's gene expression into a cell-state embedding." },
        { name: "Spatial niche head", text: "Learns how a cell's neighbours in the tissue shape its state, from Xenium and Visium sections." },
        { name: "RNA → protein", text: "A module trained on CITE-seq, inspired by CMC-VAE, that predicts surface proteins from RNA." },
        { name: "Perturbation model", text: "A CPA-style model that predicts how cell states shift under osimertinib." }
      ],
      questions: [
        "Which tumour cell states survive osimertinib, and which neighbours protect them?",
        "Do drug-tolerant cells share a niche before resistance appears?",
        "Which combinations might push surviving cells back towards a treatable state?"
      ]
    }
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

  // ---------- Paper notes (blog) ----------
  // link: dán link bài viết khi đã đăng (LinkedIn, Medium...). Để "" thì thẻ hiện "Coming soon".
  notesIntro: "Papers I've read closely, explained the way I understand them. I write from the biology side, so the AI parts come in plain language.",
  notes: [
    { topic: "AI in healthcare", title: "Reading Delphi-2M: can a transformer learn the natural history of disease?", meta: "Shmatko et al., Nature 2025", link: "" },
    { topic: "Virtual cell", title: "What people mean by a \"virtual cell\", for biologists", meta: "", link: "" },
    { topic: "Spatial", title: "Visium, Xenium or CosMx? Picking a platform for a tumour study", meta: "", link: "" }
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
