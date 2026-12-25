// assets/js/publications-data.js
//
// `rank` adds a venue badge to the publication card. Every tier maps to a
// published ranking a reader can verify, so only set it from the actual source:
//   conferences -> CORE, portal.core.edu.au/conf-ranks
//   journals    -> Scopus/SJR quartile, scimagojr.com
// Omit the field entirely for unranked venues.
//
//   "A*"  gold    CORE A*  CVPR, ICCV, ECCV, NeurIPS, ICML, ICLR, AAAI, ACL, ...
//   "A"   indigo  CORE A   MICCAI, WACV, BMVC, ACM MM, ICASSP, ...
//   "Q1"  green   Q1       TPAMI, TMI, MedIA, CMIG, BSPC, Pattern Recognition, ...
//
// Only A*, A and Q1 are shown on the cards. "B" stays a valid value here so the
// real CORE tier is still on record, but it renders without a badge — see
// RANK_TIERS in loaders/publications-load.js.
//
// POSTERS
// Add `poster` inside `links` to show a "Poster" button on the card; clicking it
// opens the poster in the same viewer used on the Research page. Drop the image
// in assets/images/posters/papers/ and point at it. Omit the field and no button
// is rendered — papers without a poster are unaffected.
//
//   links: { pdf: "...", poster: "./assets/images/posters/papers/my-poster.jpg" }

var publications = [

    {
    year: "2026",
    date: "2026-12-16",  // arXiv v1
    badge: "Submitted",
    type: "Conference",
    topics: ["Natural Language Processing", "Multimodal Learning"],
    title: "Generative vs. Embedding-Based Emotion Recognition in Dialogue: The Role of Symbolic Multimodal Cues",
    authors: "Prajwal Vijay Kajare, Vivek Sapkal, Priyanshu Priya, Bikash Santra, Asif Ekbal",
    // No `rank`: this is submitted to PAKDD, not accepted, and the badge states
    // the venue a paper appeared in. Add `rank` if it is accepted.
    venue: "December 2026. [Submitted to PAKDD 2027]",
    links: {
      arxiv: "https://arxiv.org/abs/2612.25920",
      pdf: "https://arxiv.org/pdf/2612.25920"
    }
},
    
{
    year: "2026",
    date: "2026-12-10",  // arXiv v1
    badge: "Submitted",
    type: "Conference",
    topics: ["Computer Vision", "Continual Learning"],
    title: "Mix Once, Learn Together: Budgeted Latent Mixing for One-Shot Federated Learning",
    authors: "Ripu Daman Singh Bankawat, Bikash Santra",
    // No `rank`: CVPR is CORE A*, but this is submitted, not accepted, and the
    // badge states the venue a paper appeared in. Add rank: "A*" if it is accepted.
    venue: "December 2026. [Submitted to CVPR 2027]",
    links: {
      arxiv: "https://arxiv.org/abs/2612.17569",
      pdf: "https://arxiv.org/pdf/2612.17569"
    }
},
  
  {
    year: "2026",
    date: "2026-12-10",  // arXiv v1
    badge: "Submitted",
    type: "Conference",
    topics: ["Computer Vision", "Federated Learning"],
    title: "Learning Without Looking Back: Spherical Prototype Routing and Chebyshev Adaptation for Domain-Incremental Learning",
    authors: "Soham Lahiri, Bikash Santra",
    // No `rank`: CVPR is CORE A*, but this is submitted, not accepted, and the
    // badge states the venue a paper appeared in. Add rank: "A*" if it is accepted.
    venue: "December 2026. [Submitted to CVPR 2027]",
    links: {
      arxiv: "https://arxiv.org/abs/2612.17312",
      pdf: "https://arxiv.org/pdf/2612.17312"
    }
  },


  {
    year: "2026",
    date: "2026-07-01",  // ACL 2026, July, San Diego
    badge: "Accepted",
    rank: "A*",
    type: "Conference",
    topics: ["Multimodal", "Dialogue Systems", "Reinforcement Learning"],
    title: "PRISMA: Preference-Reinforced Self-Training Approach for Interpretable Emotionally Intelligent Negotiation Dialogues",
    authors: "Prajwal Vijay Kajare, Priyanshu Priya, Bikash Santra, Asif Ekbal",
    venue: "Association for Computational Linguistics (ACL 2026).",
    links: {
      pdf: "https://aclanthology.org/2026.acl-long.2113.pdf",
      poster: "./assets/images/posters/papers/prisma-acl2026.png",
      bibtex: "https://scholar.googleusercontent.com/scholar.bib?q=info:uOUpYqRa4RUJ:scholar.google.com/&output=citation&scisdr=CsnI33X6EMX2m76eF0Y:AM1tuoMAAAAAanWYD0Ywvyno2xaeipgCaHZGVPI&scisig=AM1tuoMAAAAAanWYD6jbU9uw2ONWIyw931qwLcs&scisf=4&ct=citation&cd=-1&hl=en"
    }
  },

  {
    year: "2026",
    date: "2026-04-01",  // ISBI 2026, April
    rank: "B",
    type: "Conference",
    topics: ["Medical Imaging", "Computer Vision"],
    title: "Cross-Modal Image Learning for HER2 Status Detection from H&E Histopathology Images",
    authors: "S. Mishra, D. Roy, S. R. Mathur, and B. Santra",
    venue: "IEEE International Symposium on Biomedical Imaging (ISBI 2026). IEEE, 2026.",
    links: {
      pdf: "https://biomedicalimaging.org/2026/",
    }
  },

  {
    year: "2026",
    date: "2026-04-01",  // ISBI 2026, April
    rank: "B",
    type: "Conference",
    topics: ["Medical Imaging", "Computer Vision"],
    title: "Synthesizing Functional Insights from Structural MRI for Alzheimer’s Detection Using Deep Correlation Multimodal Image Learning",
    authors: "S. Lahiri, P. Srivastava, N. S. Punn, and B. Santra",
    venue: "IEEE International Symposium on Biomedical Imaging (ISBI 2026)",
    links: {
      pdf: "https://biomedicalimaging.org/2026/",
      bibtex: "#"
    }
  },

  {
    year: "2026",
    date: "2026-03-01",  // update with exact publication date
    rank: "Q1",
    type: "Journal",
    conferenceName: "Biomedical Signal Processing and Control",
    topics: ["Multimodal", "Medical Imaging", "Computer Vision"],
    title: "DINOv2KAN: Kolmogorov–Arnold Network with DINOv2 Vision Transformer for enhanced characterization of Alzheimer’s Disease",
    authors: "Soham Lahiri, Akanksha Dhar, Narinder Singh Punn, Bikash Santra,",
    venue: "Biomedical Signal Processing and Control, 2026",
    links: {
      pdf: "https://doi.org/10.1016/j.bspc.2026.109975",
      poster: "./assets/images/posters/papers/dinov2kan-bspc2026.svg",
      code: "https://github.com/lahirisoham2004/DINOv2-KAN"
    }
  },

  {
    year: "2025",
    date: "2025-12-01",  // CVIP 2025, December
    type: "Conference",
    topics: ["Medical Imaging", "Computer Vision"],
    title: "Optimodnet: A unet-transformer hybrid with grouped-query and channel attention for optic disc and cup segmentation",
    authors: "S. Ghosh, D. Roy, A. Das, and B. Santra",
    venue: "International Conference on Computer Vision and Image Processing. Springer, 2025.",
    links: {
      pdf: "https://iitrpr.ac.in/cvip2025",
      bibtex: "#"
    }
  },

  {
    year: "2025",
    date: "2025-12-01",  // CVIP 2025, December
    type: "Conference",
    topics: ["Medical Imaging", "Computer Vision", "Federated Learning"],
    title: "Feddermaseg: Federated learning for dermatological image segmentation",
    authors: "A. Pal, G. Patidar, and B. Santra",
    venue: "International Conference on Computer Vision and Image Processing. Springer, 2025",
    links: {
      pdf: "https://iitrpr.ac.in/cvip2025",
      poster: "./assets/images/posters/papers/feddermaseg-cvip2025.svg",
      bibtex: "#"
    }
  },

  {
    year: "2025",
    date: "2025-03-01",  // update with exact publication date
    rank: "Q1",
    type: "Journal",
    topics: ["Medical Imaging", "Computer Vision"],
    title: "Utilizing Domain Knowledge to Improve the Classification of Intravenous Contrast Phase of CT Scans",
    authors: "L. Liu, J. Liu, B. Santra, P. Mukherjee, Y. Zhu, C. Parnell, A. Anand, T. S. Mathai and R. M. Summers",
    venue: "Computerized Medical Imaging and Graphics, 119:102458, 2025",
    links: {
      pdf: "https://doi.org/10.1016/j.compmedimag.2024.102458",
      bibtex: "#",
      code: "https://github.com/rsummers11/CT_Contrast_Phase_Classifier"
    }
  },

  {
    year: "2025",
    date: "2025-02-01",  // SPIE Medical Imaging, February
    type: "Conference",
    topics: ["Medical Imaging", "Computer Vision", "Genomics"],
    title: "Enhanced identification of pheochromocytoma and paragangliomas’ genetic clusters from CT",
    authors: "O. Makroo, B. Santra, P. Mukherjee, T. S. Mathai, A. Jha, M. Patel, K. Pacak, and R. M. Summers",
    venue: "Medical Imaging 2025: Computer-Aided Diagnosis, vol. 13407, pp. 314–318. SPIE, 2025",
    links: {
      pdf: "https://spie.org/MI25/conferencedetails/computer-aided-diagnosis#_=_",
      bibtex: "#"
    }
  },

  {
    year: "2024",
    date: "2024-11-01",  // IVCNZ 2024, November
    type: "Conference",
    topics: ["Multimodal", "Computer Vision"],
    title: "Which Region Proposal to Choose? A Case Study for Automatic Identification of Retail Products",
    authors: "B. Santra, and D. P. Mukherjee",
    venue: "39th International Conference on Image and Vision Computing New Zealand, pages 1–6. IEEE, 2024",
    links: {
      pdf: "https://ivcnz2024.csse.canterbury.ac.nz/",
      bibtex: "#"
    }
  },

  {
    year: "2024",
    date: "2024-06-01",  // update with exact publication date
    rank: "Q1",
    type: "Journal",
    topics: ["Medical Imaging", "Computer Vision"],
    title: "Weakly supervised detection of pheochromocytomas and paragangliomas in CT using noisy data",
    authors: "David Oluigbo, Tejas Sudharshan Mathai, Bikash Santra, Pritam Mukherjee, Jianfei Liu, Abhishek Jha, Mayank Patel, Karel Pacak, Ronald M. Summers",
    venue: "Computerized Medical Imaging and Graphics, 2024",
    links: {
      pdf: "https://doi.org/10.1016/j.compmedimag.2024.102419",
      bibtex: "#"
    }
  },

];
