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
    "At ISRO’s National Remote Sensing Centre I developed AETHER-CO₂, which reconstructs the full 24-hour cycle of surface CO₂ across India from a single daily satellite overpass, by combining machine learning with boundary-layer physics. Earlier, my first-author paper in Discover Artificial Intelligence reconstructed surface NO₂ at kilometre scale from coarse satellite retrievals. I now work on satellite-imagery and on-board AI at Dhruva Space.",
  ],
  now: {
    role: "Software Engineer, AI",
    org: "Dhruva Space",
    place: "Hyderabad",
  },
  previously: {
    role: "Project Student, Atmospheric Science",
    org: "ISRO National Remote Sensing Centre",
  },
  interests: [
    "Machine learning for Earth observation",
    "Hybrid machine-learning and physics models",
    "Spatiotemporal reconstruction and downscaling of atmospheric trace gases",
    "Satellite computer vision and on-board inference",
    "State estimation and multi-sensor tracking",
  ],
  english: { test: "IELTS", result: "8.5", detail: "Overall band" },
  status: "Applying to master’s programmes",
  /** Opening sentence; [[double brackets]] mark the highlighted phrase. */
  headline: "I build [[machine learning for Earth observation]], recovering what satellites cannot measure directly.",
  headlineNote:
    "From hourly CO₂ at ISRO’s National Remote Sensing Centre to AI for satellite imagery at Dhruva Space. B.E. Computer Science, CGPA 9.12.",
  affiliations: [
    { name: "ISRO", detail: "National Remote Sensing Centre" },
    { name: "Dhruva Space", detail: "Satellite AI" },
    { name: "DRDO", detail: "Research intern" },
    { name: "CSIR-IICT", detail: "Project intern" },
  ],
  facts: [
    { value: "3", label: "peer-reviewed papers, 2 as first author" },
    { value: "9.12", label: "CGPA in Computer Science" },
    { value: "8.5", label: "IELTS overall band" },
    { value: "Top 5", label: "of 80,000+ teams, Smart India Hackathon" },
  ],
  about: [
    "I am a computer-science graduate from MVSR Engineering College, Hyderabad, working where machine learning meets remote sensing. My research reconstructs atmospheric fields that satellites cannot observe directly, and I care as much about validation and physical consistency as about accuracy.",
    "I have worked across government research labs, industry and education, including eight internships at organisations such as ISRO, DRDO, CSIR-IICT and Dhruva Space. Outside research, I was the first student president of my college’s R&D Club, which grew to more than 600 members, and I build tools that people use every day.",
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
      "Gradient boosting and ensembles",
      "Gaussian processes and kriging",
      "Kalman filtering and data association",
      "Semantic segmentation",
      "Retrieval-augmented generation",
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
