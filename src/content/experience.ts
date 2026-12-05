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
    org: "Indian Space Research Organisation",
    unit: "National Remote Sensing Centre (NRSC), Atmospheric Science Division",
    role: "Project Student, Atmospheric Intelligence and Remote Sensing",
    place: "Hyderabad",
    period: { start: "2025-10", end: "2026-05" },
    group: "research",
    supervisor: "Dr. Mahesh Pathakoti",
    research: "hourly-surface-co2",
    points: [
      "Developed AETHER-CO₂, a satellite-driven framework that uses NASA OCO-2/OCO-3 and GOSAT observations to reconstruct spatiotemporal CO₂ distributions, with downscaling, gap-filling and temporal reconstruction pipelines.",
      "Combined machine learning with boundary-layer physics and regime-aware blending to recover the 24-hour surface CO₂ cycle from a single daily overpass.",
      "Selected for the ISRS I-CON Awards 2026 and presented at ACRS 2026; recognised by NRSC leadership for potential national-scale deployment.",
    ],
  },
  {
    id: "csir-iict",
    org: "CSIR-Indian Institute of Chemical Technology",
    role: "Project Intern",
    place: "Hyderabad",
    period: { start: "2024-05", end: "2024-10" },
    group: "research",
    points: [
      "Built AI-driven research software for CSIR scientists, using zero-shot learning for automated storage, retrieval and analysis of publications and large datasets.",
      "Led first-author research on supervised zero-shot text classification with pretrained language models (BERT, ALBERT, RoBERTa, T5, GPT-3), published in the International Journal of Computer Applications.",
    ],
  },
  {
    id: "drdo",
    org: "Defence Research and Development Organisation",
    role: "Research Intern and Team Leader",
    place: "Hyderabad",
    period: { start: "2023", end: "2024" },
    group: "research",
    points: [
      "Selected through a hackathon to lead an explainable-AI framework for C/C++ source-code analysis, combining CodeBERT embeddings, graph-based code representations and machine-learning classifiers for bug prediction and vulnerability-pattern identification.",
      "Designed the end-to-end pipeline and an interactive interface that turns model predictions into interpretable, code-level explanations.",
    ],
  },
  // Industry
  {
    id: "dhruva-space",
    org: "Dhruva Space",
    role: "Software Engineer, AI",
    place: "Hyderabad",
    period: { start: "2026-05", end: "present" },
    group: "industry",
    research: "satellite-ai",
    points: [
      "Joined as an AI Engineering Intern and was converted to a full-time role in June 2026.",
      "Developed satellite-imagery models for mining-site segmentation, cloud detection and vessel identification across SAR and optical imagery.",
      "Built an edge-inference pipeline for a neural processor, benchmarking more than ten ONNX variants across FP32, FP16 and INT8 with operator-level NPU profiling and sliding-window inference.",
      "Designed Kalman-filter-based AIS–satellite vessel correlation and tracking to support detection of non-broadcasting (dark) vessels.",
    ],
  },
  {
    id: "rugved-soft",
    org: "Rugved Soft",
    role: "Software Engineering Intern, AI/ML and Full-Stack",
    place: "Hyderabad",
    period: { start: "2025-04", end: "2025-09" },
    group: "industry",
    points: [
      "Built and deployed a multilingual (English, Hindi, Telugu) document-intelligence platform using OCR, transformer-based NLP (named-entity recognition, clause classification, semantic search) and learning from user feedback, improving retrieval precision by 60%.",
    ],
  },
  {
    id: "hr-footprints",
    org: "HR Footprints",
    role: "Applied AI Intern",
    place: "Hyderabad",
    period: { start: "2025-05", end: "2025-07" },
    group: "industry",
    points: [
      "Developed AI features for Insyte360, a corporate survey-analytics platform, and built Conwisely, a role-play chatbot for HR training with personality analysis and instant feedback.",
    ],
  },
  // Leadership and early work
  {
    id: "rnd-club",
    org: "MVSR Engineering College R&D Club",
    role: "First Student President",
    place: "Hyderabad",
    group: "leadership",
    points: [
      "Grew the club to more than 600 members, ran five hackathons and ideathons, and led the development of Serenity, a ROS-based autonomous rover for lunar-habitat exploration.",
    ],
  },
  {
    id: "mvsr-web",
    org: "MVSR Engineering College",
    role: "Web Developer and Team Lead",
    place: "Hyderabad",
    period: { start: "2023" },
    group: "leadership",
    points: [
      "Selected from more than 350 candidates, then led a 20-member team that redesigned the college’s official website, which the college adopted.",
    ],
  },
  {
    id: "pranathi",
    org: "Pranathi Junior College",
    role: "Intern, Web and Marketing",
    period: { start: "2023-10", end: "2024-03" },
    group: "leadership",
    points: [],
  },
  {
    id: "aim-academy",
    org: "AIM Academy",
    role: "Intern, Web Development and Online Transition",
    period: { start: "2023-05", end: "2023-08" },
    group: "leadership",
    points: [],
  },
];
