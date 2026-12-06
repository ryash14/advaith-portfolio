import type { Honour, Project } from "./types";

/** Ordered by significance, not date. */
export const honours: Honour[] = [
  {
    id: "isrs-icon-2026",
    featured: true,
    title: "ISRS ICON Awards 2026, selected nominee",
    date: "2026",
    detail: "Selected as a nominee for the Indian Society of Remote Sensing’s national awards.",
  },
  {
    id: "acrs-2026",
    featured: true,
    title: "Asian Conference on Remote Sensing (ACRS 2026), presenter",
    date: "2026-10",
    detail: "Presented research in New Delhi to an international remote-sensing audience.",
  },
  {
    id: "sih-2024",
    featured: true,
    stat: { value: "Top 5", label: "of 80,000+ teams" },
    title: "Smart India Hackathon 2024, national top five",
    date: "2024-12",
    detail: "Led MVSR’s only finalist team to the national top five among 80,000+ teams.",
  },
  {
    id: "rnd-club",
    stat: { value: "600+", label: "club members" },
    title: "First Student President, MVSR R&D Club",
    detail: "Led the student R&D Club as it grew to 600+ members and ran five hackathons and ideathons.",
    experience: "rnd-club",
  },
  {
    id: "cosmocon-2025",
    stat: { value: "1st", label: "national expo" },
    title: "COSMOCON 2025, first prize",
    date: "2025",
    detail: "Won first place; an ISRO jury member invited the team to continue the work at NRSC.",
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
    detail: "Placed second among 100+ teams.",
  },
  {
    id: "drdo-hackathon",
    stat: { value: "2nd", label: "of 50 teams" },
    title: "College hackathon with DRDO, second place",
    date: "2024",
    detail: "Placed second among 50 teams and was selected to lead a DRDO research internship.",
  },
  {
    id: "sih-jury",
    title: "Smart India Hackathon jury member, MVSR Engineering College",
    detail: "Invited back to evaluate teams in the college’s internal selection round.",
  },
  {
    id: "nsdc",
    title: "Nextwave–NSDC placement examination, first in college",
    detail: "Ranked first in college.",
  },
  {
    id: "algorithms",
    stat: { value: "400+", label: "problems solved" },
    title: "Competitive programming",
    detail: "Solved 400+ algorithmic problems on LeetCode and other platforms.",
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
    url: "https://anantha-sirius.vercel.app/",
    image: {
      src: "/projects/anantha.webp",
      alt: "Anantha: a dark data-analysis workspace with a conversation sidebar and four modes, Visualizations, Data Tables, Theory and Insights, and Advanced Reasoning",
      note: "Screenshot of the deployed interface",
    },
    problem: "Two decades of ARGO float profiles are hard to explore without writing queries.",
    outcome: "Questions in plain language are answered from the float profiles, with forecasting and anomaly detection in dashboards.",
    architecture: ["ARGO profiles", "PostgreSQL · ChromaDB", "FastAPI · Redis", "LLM retrieval · LSTM", "Dashboards"],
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
    problem: "A rover has to explore and map terrain it has no map of.",
    outcome: "A ROS rover that maps as it explores, extended with a lunar-terrain simulation built from NASA elevation data.",
    architecture: ["ROS rover", "SLAM mapping", "Path planning", "Gazebo lunar terrain"],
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
    image: {
      src: "/projects/heykrishna.webp",
      alt: "HeyKrishna home page: a dark interface with the title, the line 'Get Guidance from Krishna, Anytime' and an Ask Krishna Now button",
      note: "Interface rendered from the project’s repository",
    },
    problem: "Well-being support that stays anonymous and answers from a fixed source text.",
    outcome: "Serves more than 3,000 requests a day to over 100 active users without storing identities.",
    architecture: ["Question", "FAISS · 700 verses", "Redis buffer", "Gemini API", "Answer"],
  },
];
