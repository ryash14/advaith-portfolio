import type { Manuscript, Presentation, Publication } from "./types";

/**
 * Published, peer-reviewed work. Titles, author order, venues and DOIs are
 * taken from the Crossref records (checked 5 Dec 2026).
 */
export const publications: Publication[] = [
  {
    id: "no2-discover-ai-2026",
    title:
      "Regionally adaptive representation learning for surface-level nitrogen dioxide reconstruction from satellite and auxiliary data",
    shortTitle: "Kilometre-scale NO₂ reconstruction from satellite and ground data",
    authors: [
      { name: "Krishna Advaith Siddhartha Rangavajjula", self: true },
      { name: "Shivanaga Venkata Sai Hari Subhash Vadrevu" },
      { name: "Raviteja Sattu" },
      { name: "Abhinav Reddy Madireddy" },
    ],
    venue: "Discover Artificial Intelligence",
    locator: "6, 1769",
    year: 2026,
    doi: "10.1007/s44163-026-01854-4",
    kind: "journal",
    openAccess: true,
    role: "First author",
    summary:
      "Reconstructs surface NO₂ at kilometre scale from Sentinel-5P retrievals and ground-station data, with separate urban and rural models. This is the paper behind Pavan.AI.",
    research: "no2-reconstruction",
  },
  {
    id: "swinunet3d-procedia-2026",
    title:
      "Integrating Global Multi-Head Self Attention into SwinUNet3D for Enhanced Long-Range Feature Modeling in 3D Medical Images",
    shortTitle: "Global attention for long-range features in 3D medical images",
    authors: [
      { name: "B. Sirisha" },
      { name: "Adavi Surya Lalith Shourie" },
      { name: "Rangavajjula Krishna Advaith Siddhartha", self: true },
      { name: "Sattu Raviteja" },
    ],
    venue: "Procedia Computer Science",
    locator: "283, 2753–2761",
    conference: "International Conference on Machine Learning and Data Engineering (ICMLDE)",
    year: 2026,
    doi: "10.1016/j.procs.2026.06.344",
    kind: "proceedings",
    openAccess: true,
    role: "Third author",
    summary:
      "Adds global multi-head self-attention to the SwinUNet3D architecture to model long-range structure in volumetric medical images.",
  },
  {
    id: "zero-shot-ijca-2024",
    title:
      "A Supervised Approach to Zero-Shot Learning for Field Classification of Texts: Leveraging File Data for Improved Text Categorization",
    shortTitle: "Zero-shot text classification for unseen subject areas",
    authors: [
      { name: "Krishna Advaith Siddhartha Rangavajjula", self: true },
      { name: "Anil Kumar Pulipaka" },
    ],
    venue: "International Journal of Computer Applications",
    locator: "186(39), 40–47",
    year: 2024,
    doi: "10.5120/ijca2024923974",
    kind: "journal",
    role: "First author",
    summary:
      "A supervised zero-shot framework built on pretrained language models (BERT, ALBERT, RoBERTa, T5) for classifying text into unseen fields. The work comes from my internship at CSIR-IICT.",
  },
];

/** Not yet published. Statuses are shown only when known. */
export const manuscripts: Manuscript[] = [
  {
    id: "regime-aware-co2",
    title:
      "A Regime-Aware Hybrid Machine Learning–Physics Framework for Hourly Surface CO₂ Reconstruction from Single-Overpass Satellite and FTIR Observations Across India",
    shortTitle: "A regime-aware framework for hourly surface CO₂ reconstruction",
    role: "First author",
    status: "Under review",
    summary:
      "The journal manuscript on AETHER-CO₂, submitted for review: machine learning and boundary-layer physics, blended by regime, to recover the 24-hour CO₂ cycle.",
    research: "hourly-surface-co2",
  },
  {
    id: "aether-co2",
    title:
      "Satellite-based Surface CO₂ at Hourly Interval: Atmospheric Estimation Through Hybrid Ensemble Reconstruction of Surface CO₂ (AETHER-CO₂)",
    shortTitle: "AETHER-CO₂: hourly surface estimates from one overpass",
    role: "Second author",
    status: "Approved",
    form: "Algorithm Theoretical Basis Document (ATBD)",
    summary:
      "The algorithm theoretical basis document for AETHER-CO₂, completed in June 2026 under ISRO’s NICES programme and approved by NRSC leadership. It is a technical document, not a journal paper.",
    research: "hourly-surface-co2",
  },
  {
    id: "indo-pacific-hotspots",
    title:
      "Remarkable Intensification of Atmospheric Hotspots Using Remote Sensing over the Indo-Pacific Region: Status of India’s Air Quality",
    shortTitle: "Atmospheric hotspot trends across the Indo-Pacific",
    role: "Third author",
    status: "In progress",
    summary:
      "A 20-year satellite study of tropospheric NO₂ hotspots across Indo-Pacific countries, in which I was the second-highest computational contributor.",
  },
];

export const presentations: Presentation[] = [
  {
    id: "acrs-2026",
    topic: "Research on satellite-based atmospheric intelligence for surface CO₂",
    event: "Asian Conference on Remote Sensing (ACRS 2026)",
    place: "New Delhi",
    date: "2026",
  },
];
