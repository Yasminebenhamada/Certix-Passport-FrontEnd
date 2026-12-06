import type { RecordStatus } from "../shared/recordHelpers";

export type CertificationCategory = "professional" | "technical" | "management";

export type CertificationRecord = {
  id: number;
  category: CertificationCategory;
  title: string;
  organization: string;
  date: string;
  isoDate: string;
  credentialId: string;
  credentialUrl: string;
  status: RecordStatus;
  description: string;
  rejectionReason?: string;
};

export type CertificationFormState = {
  title: string;
  category: CertificationCategory;
  organization: string;
  isoDate: string;
  credentialId: string;
  credentialUrl: string;
  description: string;
};

export const certificationCategories: CertificationCategory[] = [
  "professional",
  "technical",
  "management",
];

export const emptyCertificationForm: CertificationFormState = {
  title: "",
  category: "professional",
  organization: "",
  isoDate: "",
  credentialId: "",
  credentialUrl: "",
  description: "",
};

export const initialCertifications: CertificationRecord[] = [
  {
    id: 1,
    category: "professional",
    title: "Google UX Design",
    organization: "Google / Coursera",
    date: "10 Oct 2026",
    isoDate: "2026-10-10",
    credentialId: "",
    credentialUrl: "",
    status: "Verified",
    description:
      "Completed the 7-course UX design specialization covering user research, wireframing, prototyping, and usability testing.",
  },
  {
    id: 2,
    category: "technical",
    title: "Advanced React Development",
    organization: "Frontend Masters",
    date: "8 Oct 2026",
    isoDate: "2026-10-08",
    credentialId: "",
    credentialUrl: "",
    status: "Pending",
    description:
      "In-depth React patterns covering state machines, concurrent rendering, performance profiling, and TypeScript architecture.",
  },
  {
    id: 3,
    category: "professional",
    title: "Product Strategy Foundations",
    organization: "Reforge Essentials",
    date: "24 Aug 2026",
    isoDate: "2026-08-24",
    credentialId: "",
    credentialUrl: "",
    status: "Verified",
    description:
      "Strategic product frameworks for growth loops, retention modeling, and prioritization.",
  },
  {
    id: 4,
    category: "technical",
    title: "Data Visualization with Python",
    organization: "IBM Skills Network",
    date: "16 Apr 2026",
    isoDate: "2026-04-16",
    credentialId: "",
    credentialUrl: "",
    status: "Verified",
    description:
      "Built interactive data dashboards and statistical charts using Matplotlib, Seaborn, and Plotly.",
  },
  {
    id: 5,
    category: "management",
    title: "Agile Project Management",
    organization: "PMI Student",
    date: "18 Dec 2025",
    isoDate: "2025-12-18",
    credentialId: "",
    credentialUrl: "",
    status: "Verified",
    description:
      "Agile delivery lifecycle, sprint planning, stakeholder communication, and retrospective facilitation.",
  },
];
