import type { Education, Link, SkillGroup } from "./types";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://advaith-siddhartha.vercel.app"
).replace(/\/$/, "");

export const profile = {
  /** Full name as it appears on publications. */
  name: "Krishna Advaith Siddhartha Rangavajjula",
  /** Name used in running text. */
  shortName: "Advaith",
  citationName: "K. A. S. Rangavajjula",
  field: "Machine learning for Earth observation",
  location: "Hyderabad, India",
  email: "krishnaadvaith23@gmail.com",
  description:
    "Krishna Advaith Siddhartha Rangavajjula builds machine-learning methods for Earth observation: hourly surface CO₂ from a single satellite overpass, kilometre-scale NO₂ reconstruction, and satellite-imagery AI.",
  /** Hero statement, one paragraph per entry. */
  statement: [
    "I build machine-learning methods that recover what satellites do not measure directly.",
    "At ISRO’s National Remote Sensing Centre I developed AETHER-CO₂, which reconstructs the full 24-hour cycle of surface CO₂ from a single daily satellite overpass by combining machine learning with boundary-layer physics. Earlier, my first-author paper in Discover Artificial Intelligence reconstructed surface NO₂ at kilometre scale from coarse satellite retrievals. I now work on satellite computer vision and edge inference on neural-processor hardware at Dhruva Space.",
  ],
  now: {
    role: "Software Engineer, AI",
    org: "Dhruva Space",
    place: "Hyderabad",
  },
  previously: {
    role: "Project Student, Atmospheric Science Division",
    org: "ISRO National Remote Sensing Centre",
  },
  /** Research interests in plain words. */
  interests: [
    "Machine learning for Earth observation",
    "Hybrid machine-learning and physics models",
    "Downscaling and reconstruction of atmospheric trace gases",
    "Satellite computer vision and edge inference",
    "State estimation and multi-sensor tracking",
  ],
  english: { test: "IELTS", result: "8.5", detail: "Overall band" },
  /** Opening sentence; [[double brackets]] mark the highlighted phrase (at most one). */
  headline:
    "I build [[machine-learning methods for satellite data]] and test them against physics and independent measurements.",
  headlineNote:
    "Hybrid machine-learning and physics models for surface CO₂ at ISRO’s National Remote Sensing Centre; satellite computer vision and edge inference at Dhruva Space.",
  about: [
    "I am a computer-science graduate of MVSR Engineering College, Hyderabad (CGPA 9.12), working on machine learning for satellite data. At ISRO’s National Remote Sensing Centre I developed AETHER-CO₂, which combines machine learning with boundary-layer physics to reconstruct the 24-hour cycle of surface CO₂ from one satellite observation a day, and validated it at five stations in different atmospheric regimes. My first-author paper in Discover Artificial Intelligence downscales Sentinel-5P NO₂ to roughly 1 km. I now work at Dhruva Space on segmentation models for satellite imagery, their deployment on neural-processor hardware, and state estimation for matching ships in images to their AIS records.",
    "Alongside research I was the first student president of my college’s R&D Club, which grew to more than 600 members and ran five hackathons and ideathons, and I led a 20-member team that rebuilt the college’s official website. I have completed internships across government laboratories, industry and education, including ISRO, DRDO, CSIR-IICT and Dhruva Space.",
  ],
  city: { name: "Hyderabad", timeZone: "Asia/Kolkata", location: [17.385, 78.4867] as [number, number] },
} as const;

export const links: Record<"email" | "linkedin" | "github" | "semanticScholar" | "cv", Link> = {
  email: { label: "Email", href: `mailto:${profile.email}` },
  cv: { label: "CV (PDF)", href: "/cv.pdf" },
  linkedin: { label: "LinkedIn", href: "https://www.linkedin.com/in/advaithsidd" },
  github: { label: "GitHub", href: "https://github.com/advaithsiddhartha" },
  semanticScholar: {
    label: "Semantic Scholar",
    href: "https://www.semanticscholar.org/author/2584538721",
  },
};

/** Profiles to add once created (ORCID, Google Scholar). Empty entries are not rendered. */
export const pendingProfiles: Link[] = [];

export const education: Education[] = [
  {
    institution: "MVSR Engineering College",
    qualification: "Bachelor of Engineering, Computer Science and Engineering",
    detail: "Affiliated to Osmania University",
    result: "CGPA 9.12\u00a0/\u00a010",
    place: "Hyderabad",
    period: { start: "2022", end: "2026" },
  },
  {
    institution: "Sri Chaitanya Junior Kalasala",
    qualification: "Intermediate (Mathematics, Physics, Chemistry)",
    result: "97.2%",
    place: "Hyderabad",
    period: { start: "2020", end: "2022" },
  },
  {
    institution: "Gautami Group of Schools",
    qualification: "Secondary School Certificate",
    result: "CGPA 10.0\u00a0/\u00a010",
    place: "Hyderabad",
    period: { start: "2010", end: "2020" },
  },
];

export const skills: SkillGroup[] = [
  {
    label: "Methods",
    items: [
      "Spatiotemporal deep learning (LSTM, transformers)",
      "gradient boosting and ensembles",
      "Gaussian processes and kriging",
      "Kalman filtering and data association",
      "semantic segmentation",
      "retrieval-augmented generation",
    ],
  },
  {
    label: "Earth observation",
    items: [
      "NASA OCO-2 / OCO-3",
      "JAXA GOSAT",
      "Sentinel-5P TROPOMI",
      "SAR and optical imagery",
      "AIS vessel data",
      "Google Earth Engine",
    ],
  },
  {
    label: "Deployment",
    items: [
      "ONNX (FP32, FP16, INT8)",
      "NXP eIQ Neutron NPU profiling",
      "Docker",
      "FastAPI",
      "PostgreSQL, Redis",
      "FAISS, ChromaDB",
    ],
  },
  {
    label: "Languages and frameworks",
    items: ["Python", "PyTorch", "TensorFlow / Keras", "C and C++", "Java", "SQL", "JavaScript, React"],
  },
];
