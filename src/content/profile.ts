import type { Education, Link, SkillGroup } from "./types";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://advaith-siddhartha.vercel.app"
).replace(/\/$/, "");

const aboutStatement =
  "I question everything and think deeply about complex systems. I’m passionate about AI, physics, and building impactful solutions. I see challenges as opportunities to learn, grow, and leave a meaningful mark through technology, creativity, and perseverance.";

export const profile = {
  /** Full name as it appears on publications. */
  name: "Krishna Advaith Siddhartha Rangavajjula",
  /** Name used in running text. */
  shortName: "Advaith",
  citationName: "K. A. S. Rangavajjula",
  field: "AI, physics & applied technology",
  location: "Hyderabad, India",
  email: "krishnaadvaith23@gmail.com",
  description:
    "Krishna Advaith Siddhartha Rangavajjula thinks deeply about complex systems and builds impactful technology across artificial intelligence, physics and software.",
  /** Hero statement, one paragraph per entry. */
  statement: [aboutStatement],
  /** Hero copy: what he builds first, current work second. */
  hero: {
    tagline: "I build AI solutions, and I research the atmosphere from space.",
    line: "I have worked across research at ISRO NRSC, CSIR-IICT and DRDO, product teams and student leadership. My research covers hourly surface CO₂, kilometre-scale NO₂ and explainable code analysis.",
  },
  now: {
    role: "Software Engineer, AI",
    org: "Dhruva Space",
    place: "Hyderabad",
    /** Plain description of the current work (qualitative, from the experience entry). */
    focus: "Solving space problems with AI: benchmarking segmentation of SAR and optical imagery, running models efficiently on neural-processor hardware, and tracking vessels that do not broadcast their position.",
  },
  previously: {
    role: "Project Student, Atmospheric Science Division",
    org: "ISRO National Remote Sensing Centre",
  },
  /** Research interests in plain words. */
  interests: [
    "Artificial intelligence and machine learning",
    "Physics-informed and data-driven modelling",
    "Complex systems and computational methods",
    "Computer vision and intelligent sensing",
    "Efficient software and edge deployment",
  ],
  english: { test: "IELTS", result: "8.5", detail: "Overall band" },
  headline: aboutStatement,
  about: [aboutStatement],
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
    level: "Engineering (B.E.)",
    institution: "MVSR Engineering College",
    qualification: "Bachelor of Engineering, Computer Science and Engineering",
    detail: "Affiliated to Osmania University",
    result: "CGPA 9.12\u00a0/\u00a010",
    place: "Hyderabad",
    period: { start: "2022", end: "2026" },
  },
  {
    level: "Intermediate (12th)",
    institution: "Sri Chaitanya Junior Kalasala",
    qualification: "Intermediate (Mathematics, Physics, Chemistry)",
    result: "97.2%",
    place: "Hyderabad",
    period: { start: "2020", end: "2022" },
  },
  {
    level: "Secondary (10th)",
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
