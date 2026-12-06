import type { Experience, ExperienceGroup } from "./types";

export const experienceGroups: { id: ExperienceGroup; label: string }[] = [
  { id: "research", label: "Research" },
  { id: "industry", label: "Industry" },
  { id: "leadership", label: "Leadership and early work" },
];

export const experience: Experience[] = [
  // Research
  {
    id: "isro-nrsc",
    internship: true,
    mark: "ISRO",
    logo: "isro.png",
    org: "Indian Space Research Organisation",
    unit: "National Remote Sensing Centre (NRSC)",
    role: "Project Student, Atmospheric Science Division",
    place: "Hyderabad",
    period: { start: "2025-11", end: "2026-05" },
    group: "research",
    supervisor: "Dr. Mahesh Pathakoti",
    research: "hourly-surface-co2",
    highlight:
      "Built AETHER-CO₂ to reconstruct hourly surface CO₂; validated it at five independent stations, with a first-author manuscript under review.",
    points: [
      "Joined after first place at COSMOCON 2025, when an ISRO Associate Director on the jury introduced the team to NRSC.",
      "Developed AETHER-CO₂, a hybrid machine-learning and boundary-layer-physics framework that reconstructs hourly surface CO₂ from OCO-2, OCO-3 and GOSAT overpasses, with regime-aware blending learned from elevation and season.",
      "Validated it at five independent stations across distinct atmospheric regimes, and downscaled NOAA CarbonTracker CO₂ over India from more than 600,000 satellite observations using spatial block cross-validation.",
      "First author of the manuscript on the framework (under review). Selected for the ISRS ICON Awards 2026 and presented at ACRS 2026, New Delhi.",
    ],
  },
  {
    id: "csir-iict",
    internship: true,
    mark: "IICT",
    logo: "iict.png",
    org: "CSIR-Indian Institute of Chemical Technology",
    role: "Project Intern",
    place: "Hyderabad",
    period: { start: "2024-05", end: "2024-10" },
    group: "research",
    highlight:
      "Published first-author research on zero-shot text classification in the International Journal of Computer Applications.",
    points: [
      "Built AI research software for CSIR scientists that uses zero-shot learning to store, retrieve and analyse publications and large datasets.",
      "Published the work as first author in the International Journal of Computer Applications (2024), comparing pretrained language models including BERT, ALBERT, RoBERTa and T5.",
    ],
  },
  {
    id: "drdo",
    internship: true,
    mark: "DRDO",
    logo: "drdo.png",
    org: "Defence Research and Development Organisation",
    role: "Research Intern and Team Leader",
    place: "Hyderabad",
    period: { start: "2023", end: "2024" },
    group: "research",
    highlight:
      "Selected from 50 hackathon teams to lead an explainable-AI project for source-code analysis.",
    points: [
      "Selected through a college hackathon (second of 50 teams) to lead an explainable-AI framework for C/C++ source code.",
      "Combined CodeBERT embeddings, graph-based code representations and machine-learning classifiers for bug prediction and identification of vulnerability-related patterns, with an interactive interface that explains predictions at code level.",
    ],
  },
  // Industry
  {
    id: "dhruva-space",
    internship: true,
    mark: "DS",
    logo: "dhruva.png",
    org: "Dhruva Space",
    role: "Software Engineer, AI",
    place: "Hyderabad",
    period: { start: "2026-05", end: "present" },
    group: "industry",
    research: "satellite-ai",
    highlight:
      "Moved from AI intern to full-time engineer within five weeks; builds and benchmarks models for efficient edge deployment.",
    points: [
      "Joined as an AI Engineering Intern and was offered a full-time role within five weeks (June 2026).",
      "Built benchmarking pipelines for segmentation of mining sites and clouds in SAR and optical imagery, so that the team’s model choices rest on measured accuracy, F1 and runtime.",
      "Distilled, quantised and profiled models for a neural-processor platform (ONNX FP32, FP16 and INT8), and redesigned large-scene inference as a memory-efficient sliding window.",
      "Designed a Kalman-based state-estimation method that associates satellite vessel detections with AIS tracks, to help identify non-broadcasting (“dark”) vessels.",
    ],
  },
  {
    id: "rugved-soft",
    internship: true,
    mark: "RS",
    org: "Rugved Soft",
    role: "Software Engineering Intern, AI/ML and Full-Stack",
    place: "Hyderabad",
    period: { start: "2025-04", end: "2025-09" },
    group: "industry",
    highlight:
      "Built and deployed document-intelligence software supporting English, Hindi and Telugu.",
    points: [
      "Built and deployed a document-intelligence platform for English, Hindi and Telugu using OCR, transformer-based NLP (named-entity recognition, clause classification, semantic search) and learning from user feedback.",
      "Delivered it as Docker microservices with a secure web dashboard.",
    ],
  },
  {
    id: "hr-footprints",
    internship: true,
    mark: "HRF",
    logo: "hrfp.png",
    org: "HR Footprints",
    role: "Applied AI Intern",
    place: "Hyderabad",
    period: { start: "2025-05", end: "2025-07" },
    group: "industry",
    highlight:
      "Built AI analytics for a survey platform and a role-play coach with instant feedback.",
    points: [
      "Developed AI analytics for Insyte360, a corporate survey platform built on Supabase.",
      "Built Conwisely, a role-play chatbot for HR training with personality analysis and instant feedback.",
    ],
  },
  // Leadership and early work
  {
    id: "rnd-club",
    mark: "R&D",
    logo: "mvsr.jpg",
    org: "MVSR Engineering College R&D Club",
    role: "First Student President",
    place: "Hyderabad",
    period: { start: "2025", end: "2026" },
    group: "leadership",
    highlight:
      "Grew the student R&D Club to 600+ members, ran five hackathons and ideathons, and led an autonomous rover project.",
    points: [
      "Joined as one of the club’s first members; as its first Student President, grew it to more than 600 members and ran five hackathons and ideathons.",
      "Team lead and main builder of Serenity, an autonomous ROS rover for exploring and mapping unknown terrain, extended with a lunar-terrain simulation built from NASA elevation data.",
    ],
  },
  {
    id: "mvsr-web",
    internship: true,
    mark: "MVSR",
    logo: "mvsr.jpg",
    org: "MVSR Engineering College",
    role: "Web Developer Intern and Team Lead",
    place: "Hyderabad",
    period: { start: "2023" },
    group: "leadership",
    highlight:
      "Selected from 350+ candidates to lead a 20-person team building the college’s adopted website.",
    points: [
      "Selected from more than 350 candidates, then led a 20-member team of juniors, peers and senior students that redesigned the college’s official website, which the college adopted.",
    ],
  },
  {
    id: "pranathi",
    internship: true,
    mark: "PJC",
    logo: "pranathi.jpg",
    org: "Pranathi Junior College",
    role: "Intern, Web and Marketing",
    period: { start: "2023-10", end: "2024-03" },
    group: "leadership",
    highlight: "Contributed to web development and marketing work.",
    points: [],
  },
  {
    id: "aim-academy",
    internship: true,
    mark: "AIM",
    logo: "aim.jpg",
    org: "AIM Academy",
    role: "Intern, Web Development and Online Transition",
    period: { start: "2023-05", end: "2023-08" },
    group: "leadership",
    highlight: "Supported the academy’s shift to online learning through web development.",
    points: [],
  },
];
