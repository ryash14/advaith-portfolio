import type { Research } from "./types";

export const research: Research[] = [
  {
    slug: "hourly-surface-co2",
    visual: "co2",
    outcome:
      "Reconstructed the [[full 24-hour cycle of surface CO₂]] across India from a single daily satellite overpass, by blending machine learning with boundary-layer physics.",
    tags: [{ label: "First author", tone: "accent" }, { label: "Under review", tone: "warn" }, { label: "ISRS I-CON 2026" }],
    title: "Hourly surface CO₂ from a single satellite overpass",
    short: "Hourly surface CO₂",
    org: "ISRO National Remote Sensing Centre",
    place: "Hyderabad",
    period: { start: "2025-10", end: "2026-05" },
    role: "Project Student, Atmospheric Science Division",
    supervisor: "Dr. Mahesh Pathakoti",
    summary:
      "Carbon-observing satellites see a given location in India about once a day. AETHER-CO₂ reconstructs the full 24-hour cycle of surface CO₂ from that one observation, by blending machine learning with a boundary-layer physical model whose weight adapts to each site’s regime.",
    keywords: ["OCO-2 / OCO-3", "GOSAT", "LSTM", "Gradient boosting", "Boundary-layer physics", "Regime-aware blending"],
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "Satellites such as NASA’s OCO-2 and OCO-3 and JAXA’s GOSAT measure atmospheric CO₂ over a given location in India roughly once a day, near the hour when surface CO₂ is least representative of the day as a whole. Continuous ground stations that record the full daily cycle are few and costly. The task was to reconstruct a physically consistent 24-hour surface CO₂ profile from a single observation, a problem with no established solution.",
        ],
      },
      {
        heading: "Approach",
        paragraphs: [
          "AETHER-CO₂ is a three-phase hybrid of machine learning and physics. LSTM networks first fill gaps in the CO₂ and boundary-layer records. Twenty-four gradient-boosting models, one specialised to each hour of the day, then estimate the hourly profile. Finally, a correction derived from boundary-layer mass balance is blended with the machine-learning output.",
          "A model trained at one station did not transfer to others with a single, fixed blending weight. Elevation and season turned out to govern how strongly the physics controls surface CO₂, so I added two meta-models that learn site- and season-specific blending weights. This made the framework regime-aware: a learned weighting on top of a physical prior.",
        ],
      },
      {
        heading: "Validation",
        paragraphs: [
          "The system was trained on data from the Shadnagar station (2015–2021) and validated at five independent stations chosen to span distinct atmospheric regimes: mountain, rural, suburban, coastal and urban. It was benchmarked against five progressively stronger baselines, including the machine-learning component alone and linear interpolation, and the remaining weaknesses were traced to errors in the inputs and reported.",
          "A companion study downscaled NOAA CarbonTracker CO₂ over India using more than 600,000 satellite observations, evaluated with spatial block cross-validation so that neighbouring cells could not inflate the scores.",
        ],
      },
      {
        heading: "Outcome",
        paragraphs: [
          "The method is documented in an NRSC Algorithm Theoretical Basis Document (2026) under ISRO’s NICES programme, and was recognised by NRSC leadership for potential national-scale deployment within ISRO’s satellite data processing.",
        ],
      },
    ],
    outputs: ["regime-aware-co2", "aether-co2"],
    recognition: [
      "Selected for the ISRS I-CON Awards 2026, Indian Society of Remote Sensing",
      "Presented at the 47th Asian Conference on Remote Sensing (ACRS 2026), New Delhi",
    ],
  },
  {
    slug: "no2-reconstruction",
    visual: "no2",
    outcome:
      "Downscaled satellite NO₂ from 3.5 × 5.5 km to [[roughly 1 km]], with models that adapt to urban and rural conditions. Published as a first-author paper in Discover Artificial Intelligence.",
    tags: [{ label: "First author", tone: "accent" }, { label: "Published 2026", tone: "ok" }, { label: "SIH 2024 national top 5" }],
    title: "Kilometre-scale surface NO₂ from coarse satellite retrievals",
    short: "Surface NO₂ reconstruction",
    org: "MVSR Engineering College",
    place: "Hyderabad",
    period: { start: "2024-07", end: "2026-08" },
    role: "Team leader at Smart India Hackathon 2024; first author",
    summary:
      "Pavan.AI began as ISRO’s Smart India Hackathon problem on air-quality mapping and became a first-author paper in Discover Artificial Intelligence. It downscales Sentinel-5P NO₂ from about 3.5 × 5.5 km to roughly 1 km, using models that adapt to urban and rural conditions and to the distance from the nearest ground station.",
    keywords: ["Sentinel-5P TROPOMI", "Downscaling", "Random forests", "LSTM", "Kriging", "Google Earth Engine"],
    sections: [
      {
        heading: "The problem",
        paragraphs: [
          "ISRO’s Problem Statement 1734 at Smart India Hackathon 2024 asked for fine-scale surface nitrogen dioxide maps from coarse satellite data: Sentinel-5P observations at 3.5 × 5.5 km, needed at roughly 1 km for urban air-quality decisions.",
        ],
      },
      {
        heading: "Approach",
        paragraphs: [
          "Urban and rural areas behave differently, so the framework trains separate models for each, with LSTM-based gap-filling for missing data. A three-tier scheme chooses the prediction method by distance from the nearest ground station: direct measurement within 2 km, a satellite–ground hybrid up to 5 km, and a satellite-only model beyond that.",
          "The platform integrates NASA, Copernicus and OpenAQ data across more than 570 locations, and adds NDVI analysis, heatmaps, forecasting and a natural-language assistant for querying the maps.",
        ],
      },
      {
        heading: "Result",
        paragraphs: [
          "The model reached an R² of 0.76 against independent ground data. The team was among the top five of more than 80,000 participating teams nationally, and presented the work to ISRO scientists and to the Prime Minister of India.",
        ],
      },
    ],
    outputs: ["no2-discover-ai-2026"],
    recognition: [
      "Smart India Hackathon 2024: national top five, ISRO problem statement; team leader",
      "First prize, COSMOCON 2025 (ASTRA)",
    ],
  },
  {
    slug: "satellite-ai",
    visual: "maritime",
    outcome:
      "Built satellite-imagery models that run on neural-processor hardware, and a Kalman-filter tracker that matches ships in images to their AIS broadcasts to [[help find dark vessels]].",
    tags: [{ label: "Industry R&D" }, { label: "SAR and optical" }, { label: "Edge AI" }],
    title: "Satellite-imagery AI and maritime domain awareness",
    short: "Satellite-imagery AI",
    org: "Dhruva Space",
    place: "Hyderabad",
    period: { start: "2026-05", end: "present" },
    role: "Software Engineer, AI (from AI Engineering Intern)",
    summary:
      "At Dhruva Space I build models for SAR and optical satellite imagery, make them run on neural-processor hardware, and designed a tracking method that matches ships seen in images to their broadcast positions, to help find vessels that stop broadcasting.",
    keywords: ["SAR and optical imagery", "Segmentation", "ONNX quantisation", "NPU inference", "Kalman filtering", "AIS"],
    sections: [
      {
        heading: "Imagery models",
        paragraphs: [
          "I developed models for mining-site segmentation, cloud detection and maritime vessel identification across SAR and optical imagery, and built benchmarking pipelines that compare segmentation architectures and pretrained vision models on identical data and imaging conditions, so that model choices rest on evidence.",
        ],
      },
      {
        heading: "Inference at the edge",
        paragraphs: [
          "I engineered an inference pipeline for a neural-processor platform, benchmarking more than ten ONNX model variants across FP32, FP16 and INT8. Profiling NPU execution with Netron and the NXP eIQ Neutron SDK, I resolved unsupported operators and replaced whole-scene processing with memory-efficient sliding-window inference.",
        ],
      },
      {
        heading: "Finding dark vessels",
        paragraphs: [
          "A satellite image and a ship’s AIS broadcast are rarely captured at the same moment, so the central problem is deciding which ship in an image corresponds to which record, and which ships have no record at all. I designed custom Kalman-filter motion models that propagate each vessel’s position to the image acquisition time, with temporal alignment and probabilistic association between detections and tracks, to support identifying potentially non-broadcasting (“dark”) vessels.",
        ],
      },
    ],
    outputs: [],
  },
];

export const getResearch = (slug: string) => research.find((r) => r.slug === slug);
