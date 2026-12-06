import type { Credential, CredentialCategory } from "./types";

export const credentialTabs: { id: "all" | CredentialCategory; label: string }[] = [
  { id: "all", label: "All" },
  { id: "letter", label: "Letters of Recommendation" },
  { id: "experience", label: "Experience Certificates" },
  { id: "technical", label: "Technical Certifications" },
  { id: "activity", label: "Activities" },
];

export const categoryLabel: Record<CredentialCategory, string> = {
  letter: "Letter",
  experience: "Experience",
  technical: "Certification",
  activity: "Activity",
};

/**
 * Titles come from file names and issuers only where the name states one.
 * Dates are left out until confirmed. Edit this file to add them.
 * Letters of recommendation are confidential: no file is published (the PDFs
 * live in the git-ignored private/ folder).
 */
export const credentials: Credential[] = [
  // Letters of recommendation (listed only)
  { id: "lor-isro", category: "letter", title: "Letter of recommendation, Dr. Mahesh Pathakoti", issuer: "ISRO National Remote Sensing Centre" },
  { id: "lor-mvsr", category: "letter", title: "Letter of recommendation, Dr. Sandhya Banda", issuer: "MVSR Engineering College" },
  { id: "lor-dhruva", category: "letter", title: "Letter of recommendation, Srujan Reddy Maram", issuer: "Dhruva Space" },

  // Experience certificates
  { id: "exp-dhruva", category: "experience", title: "Dhruva Space experience certificate", issuer: "Dhruva Space", file: "/internships/Dhruva Space.pdf" },
  { id: "exp-isro", category: "experience", title: "ISRO project certificate", issuer: "ISRO", file: "/internships/Advaith isro.pdf" },
  { id: "exp-iict", category: "experience", title: "CSIR-IICT internship certificate", issuer: "CSIR-IICT", file: "/internships/CSIR-IICT Certificate.pdf" },
  { id: "exp-mvsr", category: "experience", title: "MVSR Engineering College certificate", issuer: "MVSR Engineering College", file: "/internships/MVSREC Certificate.pdf" },
  { id: "exp-rd", category: "experience", title: "R&D Club president certificate", issuer: "MVSR R&D Club", file: "/internships/President R&D.pdf" },

  // Technical certifications
  { id: "tech-sih", category: "technical", title: "Smart India Hackathon certificate", issuer: "Smart India Hackathon", file: "/certificates/SIH Certificate.pdf" },
  { id: "tech-cosmocon", category: "technical", title: "COSMOCON certificate", issuer: "COSMOCON", file: "/certificates/COSMOCON win.pdf" },
  { id: "tech-encode", category: "technical", title: "Encode certificate", issuer: "Encode", file: "/certificates/ENCODE runner.pdf" },
  { id: "tech-csi", category: "technical", title: "CSI certificate", issuer: "CSI", file: "/certificates/CSI CERTIFICATE.pdf" },
  { id: "tech-nsdc", category: "technical", title: "NxtWave NSDC certificate", issuer: "NxtWave · NSDC", file: "/certificates/NXTWAVE NSDC.pdf" },
  { id: "tech-jury", category: "technical", title: "Jury appreciation certificate", file: "/certificates/JURY APPRECIATION-Siddartha.pdf" },
  { id: "tech-robotics", category: "technical", title: "Robotics certificate", file: "/certificates/ROBOTICS.pdf" },
  { id: "tech-codeathon", category: "technical", title: "Codeathon coordinator certificate", file: "/certificates/coordinator CODEATHON.pdf" },
  { id: "tech-ideasprint", category: "technical", title: "IdeaSprint coordinator certificate", file: "/certificates/coordinator IDEASPRINT.pdf" },

  // Activities
  { id: "act-nova", category: "activity", title: "Nova Club coordinator certificate", file: "/certificates/coordinator NOVA CLUB.pdf" },
  { id: "act-science", category: "activity", title: "Science Day certificate", file: "/certificates/SCIENCE DAY.pdf" },
  { id: "act-prose", category: "activity", title: "Prose-writing certificate", file: "/certificates/prose-writing certificate.pdf" },
  { id: "act-speaking", category: "activity", title: "Speaking certificate", file: "/certificates/speaking certificate.pdf" },
  { id: "act-theatre", category: "activity", title: "Theatre certificates", file: "/certificates/theater certificates.pdf" },
  { id: "act-badminton", category: "activity", title: "Badminton certificate", file: "/certificates/badminton certificate.pdf" },
  { id: "act-street-mvsr", category: "activity", title: "Street Cause certificate, MVSR 2023–24", issuer: "Street Cause", file: "/certificates/Street Cause MVSR 23-24.pdf" },
  { id: "act-street-eforce", category: "activity", title: "Street Cause certificate, EFORCE 2024–25", issuer: "Street Cause", file: "/certificates/Street cause EFORCE 24-25.pdf" },
  { id: "act-street-water", category: "activity", title: "Street Cause Water Project certificate, 2025–26", issuer: "Street Cause", file: "/certificates/Street cause Water Project 25-26.pdf" },
];
