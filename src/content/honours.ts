import type { Honour, Project } from "./types";

/** Ordered by significance, not date. */
export const honours: Honour[] = [
  {
    id: "isrs-icon-2026",
    featured: true,
    title: "ISRS ICON Awards 2026, selected nominee",
    date: "2026",
    detail:
      "Selected by the Indian Society of Remote Sensing for contributions to satellite-based atmospheric intelligence, and competed against professional scientists for the national Gold, Silver and Bronze distinctions in New Delhi.",
  },
  {
    id: "acrs-2026",
    featured: true,
    title: "Asian Conference on Remote Sensing (ACRS 2026), presenter",
    date: "2026-10",
    detail:
      "Presented satellite-based atmospheric intelligence research in New Delhi to an international audience, including senior leadership from ISRO and the Japanese space agency.",
  },
  {
    id: "sih-2024",
    featured: true,
    stat: { value: "Top 5", label: "of 80,000+ teams" },
    title: "Smart India Hackathon 2024, national top five",
    date: "2024-12",
    detail:
      "Led the only finalist team from MVSR Engineering College to the national top five of more than 80,000 teams, on an ISRO problem statement on satellite-based air-quality mapping, and interacted with the Prime Minister of India.",
  },
  {
    id: "cosmocon-2025",
    stat: { value: "1st", label: "national expo" },
    title: "COSMOCON 2025, first prize",
    date: "2025",
    detail:
      "First prize at a national space-technology expo organised by ASTRA and evaluated by ISRO scientists; an ISRO Associate Director on the jury invited the team to continue the work at ISRO, which led to the NRSC project.",
  },
  {
    id: "csi-expo-2025",
    stat: { value: "1st", label: "of 139 teams" },
    title: "Computer Society of India Project Expo 2025, first place",
    date: "2025",
    detail: "Led the team to first place among 139 teams.",
  },
  {
    id: "encode-2025",
    stat: { value: "2nd", label: "of 100+ teams" },
    title: "Encode 2025, second place",
    date: "2025",
    detail: "Second among more than 100 teams.",
  },
  {
    id: "drdo-hackathon",
    stat: { value: "2nd", label: "of 50 teams" },
    title: "College hackathon with DRDO, second place",
    date: "2024",
    detail:
      "Second of 50 teams; led to a DRDO research internship on an explainable-AI framework for C/C++ source code.",
  },
  {
    id: "sih-jury",
    title: "Smart India Hackathon jury member, MVSR Engineering College",
    detail: "Invited back by the college to evaluate student teams in its internal selection round.",
  },
  {
    id: "nsdc",
    stat: { value: "1st", label: "of 600+ students" },
    title: "Nextwave–NSDC placement examination, first in college",
    date: "2025",
    detail: "Ranked first among more than 600 students.",
  },
  {
    id: "algorithms",
    stat: { value: "400+", label: "problems solved" },
    title: "Competitive programming",
    detail: "Solved more than 400 algorithmic problems on LeetCode and other platforms.",
  },
];

export const projects: Project[] = [
  {
    id: "anantha",
    name: "Anantha",
    tagline: "Natural-language access to 23 years of ARGO ocean data",
    period: { start: "2025-09", end: "present" },
    points: [
      "Retrieval-augmented question answering over ARGO float profiles with LLMs and ChromaDB.",
      "FastAPI, Redis and PostgreSQL backend with LSTM forecasting and anomaly detection, explored through interactive dashboards.",
    ],
    stack: ["FastAPI", "PostgreSQL", "ChromaDB", "LSTM", "Transformers", "RAG", "Redis"],
  },
  {
    id: "serenity",
    name: "Serenity",
    tagline: "Autonomous rover for exploring and mapping unknown terrain",
    period: { start: "2025-01", end: "2025-05" },
    points: [
      "Team lead and main builder of a ROS-based rover with SLAM and path planning, developed as the major project and through the R&D Club.",
      "Extended with a lunar-terrain simulation built from NASA elevation data in Gazebo.",
    ],
    stack: ["ROS", "SLAM", "Path planning", "Gazebo", "Python"],
  },
  {
    id: "heykrishna",
    name: "HeyKrishna",
    tagline: "Privacy-first, anonymous well-being chatbot that answers from the 700 verses of the Bhagavad Gita",
    period: { start: "2024-04", end: "present" },
    points: [
      "Serves more than 3,000 requests a day to over 100 active users without storing identities.",
      "FAISS vector search over 700 verses, a Redis buffer and Gemini API routing with key rotation.",
    ],
    stack: ["Python", "FAISS", "Redis", "Gemini API"],
  },
];
