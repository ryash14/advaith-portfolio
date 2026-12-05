import type { Research } from "./types";

export const research: Research[] = [
  {
    slug: "hourly-surface-co2",
    visual: "co2",
    homeOutcome: "AETHER-CO₂ reconstructs the full daily surface CO₂ cycle from one satellite observation.",
    outcome:
      "Reconstructed the [[24-hour cycle of surface CO₂]] from a single daily satellite overpass by combining machine learning with boundary-layer physics, weighted by each site’s atmospheric regime.",
    tags: [{ label: "First author", tone: "accent" }, { label: "Under review", tone: "warn" }, { label: "ISRS ICON 2026" }],
    title: "Hourly surface CO₂ from a single satellite overpass",
    short: "Hourly surface CO₂",
    org: "ISRO National Remote Sensing Centre",
    place: "Hyderabad",
    period: { start: "2025-10", end: "2026-05" },
    role: "Project Student, Atmospheric Science Division",
    supervisor: "Dr. Mahesh Pathakoti",
    summary:
      "Carbon-observing satellites see a given location in India about once a day. AETHER-CO₂ reconstructs the full 24-hour cycle of surface CO₂ from that one observation, by blending machine learning with a boundary-layer physical model whose weight adapts to each site’s regime.",
    contributions: [
      "Built AETHER-CO₂, a three-phase framework: LSTM networks fill gaps in the CO₂ and boundary-layer records, 24 gradient-boosting models each estimate one hour of the day, and a boundary-layer mass-balance correction is blended with the machine-learning output.",
      "When the model, trained at one station, did not transfer to coastal and rural sites, I found that elevation and season govern how strongly the physics controls surface CO₂, and added two meta-models that learn site- and season-specific blending weights.",
      "Trained on the Shadnagar station (2015–2021) and validated at five independent stations covering mountain, rural, suburban, coastal and urban regimes, with comparisons against the machine-learning component alone, linear interpolation and five progressively stronger baselines.",
      "Documented rejected designs, avoided variance-inflated metrics such as R² for diurnal profiles, and traced the remaining errors to the input data.",
      "In a companion study, downscaled NOAA CarbonTracker CO₂ over India from more than 600,000 satellite observations with spatial block cross-validation and a cross-instrument test, choosing Ridge regression because it generalised best in every season.",
    ],
    figure:
      "A day–night cycle in which one satellite overpass samples the CO₂ field and 24 hourly estimates are filled in outward from it. Schematic, not data.",
    keywords: ["OCO-2 / OCO-3", "GOSAT", "LSTM", "gradient boosting", "boundary-layer physics", "regime-aware blending"],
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
          "AETHER-CO₂ is a three-phase hybrid of machine learning and physics. LSTM networks first fill gaps in the CO₂ and boundary-layer records. Twenty-four histogram-based gradient-boosting models, one specialised to each hour of the day, then estimate the hourly profile. Finally, a correction derived from boundary-layer mass balance is blended with the machine-learning output. Atmospheric physics is outside my own discipline, so I worked with NRSC scientists to turn the theory into a component that could be tested.",
          "A model trained at one station did not transfer to others with a single, fixed blending weight. Elevation and season turned out to govern how strongly the physics controls surface CO₂, so I added two meta-models that learn site- and season-specific blending weights. This made the framework regime-aware: a learned weighting on top of a physical prior.",
        ],
      },
      {
        heading: "Validation",
        paragraphs: [
          "The system was trained on data from the Shadnagar station (2015–2021) and validated at five independent stations chosen to span distinct atmospheric regimes: mountain, rural, suburban, coastal and urban. It was compared with the machine-learning component alone and with linear interpolation, and benchmarked separately against five progressively stronger baselines. Rejected designs were documented, variance-inflated metrics such as R² were avoided for diurnal profiles, and the remaining weaknesses were traced to errors in the inputs and reported.",
          "A companion study downscaled NOAA CarbonTracker CO₂ over India using more than 600,000 satellite observations, evaluated with spatial block cross-validation so that neighbouring cells could not inflate the scores, and tested on retrievals from a different instrument. Of Ridge regression, random forest, XGBoost and Gaussian-process models, Ridge regression generalised best in every season, so it was the one chosen.",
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
      "Selected for the ISRS ICON Awards 2026, Indian Society of Remote Sensing",
      "Presented at the 47th Asian Conference on Remote Sensing (ACRS 2026), New Delhi",
    ],
  },
  {
    slug: "no2-reconstruction",
    visual: "no2",
    homeOutcome: "A first-author model maps surface NO₂ at roughly 1 km from coarser imagery.",
    outcome:
      "Downscaled Sentinel-5P NO₂ from 3.5 × 5.5 km to [[roughly 1 km]], with separate urban and rural models and a method chosen by distance to the nearest ground station. Published as a first-author paper in Discover Artificial Intelligence.",
    tags: [{ label: "First author", tone: "accent" }, { label: "Published 2026", tone: "ok" }, { label: "SIH 2024 national top 5" }],
    title: "Kilometre-scale surface NO₂ from coarse satellite retrievals",
    short: "Surface NO₂ reconstruction",
    org: "MVSR Engineering College",
    place: "Hyderabad",
    period: { start: "2024-07", end: "2026-08" },
    role: "Team leader at Smart India Hackathon 2024; first author",
    mentor: "Dr. Sandhya Banda",
    summary:
      "Pavan.AI began as ISRO’s Smart India Hackathon problem on air-quality mapping and became a first-author paper in Discover Artificial Intelligence. It downscales Sentinel-5P NO₂ from about 3.5 × 5.5 km to roughly 1 km, using models that adapt to urban and rural conditions and to the distance from the nearest ground station.",
    contributions: [
      "Formed and led a cross-discipline team for ISRO’s Problem Statement 1734 at Smart India Hackathon 2024, and built the first version of Pavan.AI in three days after going back to what the end users needed.",
      "Trained separate models for urban and rural areas, with LSTM-based gap-filling for missing data.",
      "Designed a three-tier scheme: direct measurement within 2 km of a ground station, a satellite–ground hybrid up to 5 km, and a satellite-only model beyond that.",
      "Combined random-forest, neural-network, LSTM and kriging models with NASA, Copernicus and OpenAQ data across more than 570 locations, adding NDVI analysis, heatmaps and forecasting.",
      "Validated the model against independent ground data and wrote it up as first author.",
    ],
    figure:
      "Coarse 3.5 × 5.5 km satellite pixels, with a lens that shows the same field at about 1 km. Schematic, not data.",
    keywords: ["Sentinel-5P TROPOMI", "downscaling", "random forests", "LSTM", "kriging", "Google Earth Engine"],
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
          "The platform combines random-forest, neural-network, LSTM and kriging models with NASA, Copernicus and OpenAQ data across more than 570 locations, and adds NDVI analysis, heatmaps, forecasting and a natural-language assistant for querying the maps.",
        ],
      },
      {
        heading: "Result",
        paragraphs: [
          "The model reached an R² of 0.76 against independent ground data. The team, the only finalist from MVSR Engineering College, was among the top five of more than 80,000 participating teams nationally. I presented the work to ISRO scientists and interacted with the Prime Minister of India.",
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
    homeOutcome: "Builds efficient vision models and vessel-tracking methods for edge deployment.",
    outcome:
      "Made satellite-imagery segmentation models run within a sub-second budget on neural-processor hardware, and designed a Kalman-based method that [[matches ships in images to their AIS tracks]] to help find dark vessels.",
    tags: [{ label: "Industry R&D" }, { label: "SAR and optical" }, { label: "Edge AI" }],
    title: "Satellite-imagery AI and maritime domain awareness",
    short: "Satellite-imagery AI",
    org: "Dhruva Space",
    place: "Hyderabad",
    period: { start: "2026-05", end: "present" },
    role: "Software Engineer, AI (from AI Engineering Intern)",
    summary:
      "At Dhruva Space I build models for SAR and optical satellite imagery, make them run on neural-processor hardware, and designed a tracking method that matches ships seen in images to their broadcast positions, to help find vessels that stop broadcasting.",
    contributions: [
      "Built reusable benchmarking pipelines that compare pretrained backbones and foundation models on identical data for mining-site segmentation and cloud detection, measuring segmentation accuracy, F1 and runtime.",
      "Distilled and quantised a segmentation model for a neural-processor platform, benchmarking more than ten ONNX variants across FP32, FP16 and INT8.",
      "Traced an unexpected INT8 slowdown, operator by operator, to operations falling back from the accelerator to the CPU and to data-conversion overhead, and replaced whole-scene tiling with a streaming sliding window that gives identical output with far lower memory use.",
      "Wrote a technical plan from the literature, then designed a bidirectional Kalman-based state estimator that predicts a probabilistic region for each vessel at image time and combines it with image detections, and compared it with a speed-and-course baseline.",
    ],
    figure:
      "A SAR-like sea with a satellite swath, ship detections, AIS tracks with uncertainty ellipses, and vessels with no AIS record flagged. Schematic, not data.",
    keywords: ["SAR and optical imagery", "segmentation", "ONNX quantisation", "NPU inference", "Kalman filtering", "AIS"],
    sections: [
      {
        heading: "Imagery models",
        paragraphs: [
          "I developed models for mining-site segmentation, cloud detection and maritime vessel identification across SAR and optical imagery, and built reusable benchmarking pipelines that compare pretrained backbones and foundation models on identical data, measuring segmentation accuracy, F1 and runtime, so that model choices rest on evidence.",
        ],
      },
      {
        heading: "Inference at the edge",
        paragraphs: [
          "The team needed sub-second inference on a neural-processor platform. I distilled a segmentation model into a smaller one, quantised it, and benchmarked more than ten ONNX model variants across FP32, FP16 and INT8. When the 8-bit models ran slower than full precision, I profiled both operator by operator with Netron and the NXP eIQ Neutron SDK, found operations falling back from the accelerator to the CPU, resolved unsupported operators, and traced the remaining slowdown to data-conversion overhead in the test environment.",
          "I also replaced whole-scene processing, which held every tile in memory until the end, with a sliding window that streams results into an output buffer: identical output with far lower memory use.",
        ],
      },
      {
        heading: "Finding dark vessels",
        paragraphs: [
          "A satellite image and a ship’s AIS broadcast are rarely captured at the same moment, so the central problem is deciding which ship in an image corresponds to which record, and which ships have no record at all. After working through the literature and writing a technical plan, I designed a bidirectional Kalman-based state estimator that predicts a probabilistic region for each vessel at the image acquisition time, including when vessels accelerate unevenly, and combines it with the detections in the image. I compared it with a conventional speed-and-course baseline, which only works for vessels that are stationary or moving steadily. The aim is to support identifying potentially non-broadcasting (“dark”) vessels.",
        ],
      },
    ],
    outputs: [],
  },
];

export const getResearch = (slug: string) => research.find((r) => r.slug === slug);
