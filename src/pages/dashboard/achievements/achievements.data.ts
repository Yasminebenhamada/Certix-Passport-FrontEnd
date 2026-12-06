import type { RecordStatus } from "../shared/recordHelpers";

export type AchievementCategory =
  | "competition"
  | "recognition"
  | "scholarship"
  | "honor";

export type AchievementRecord = {
  id: number;
  category: AchievementCategory;
  title: string;
  organization: string;
  date: string;
  isoDate: string;
  status: RecordStatus;
  description: string;
  rejectionReason?: string;
};

export type AchievementFormState = {
  title: string;
  category: AchievementCategory;
  organization: string;
  isoDate: string;
  description: string;
};

export const achievementCategories: AchievementCategory[] = [
  "competition",
  "recognition",
  "scholarship",
  "honor",
];

export const emptyAchievementForm: AchievementFormState = {
  title: "",
  category: "competition",
  organization: "",
  isoDate: "",
  description: "",
};

export const initialAchievements: AchievementRecord[] = [
  {
    id: 1,
    category: "competition",
    title: "National Innovation Challenge — 1st Place",
    organization: "Enactus Tunisia",
    date: "14 Oct 2026",
    isoDate: "2026-10-14",
    status: "Verified",
    description:
      "Awarded 1st place in the national social entrepreneurship pitch competition for an accessible civic-tech solution.",
  },
  {
    id: 2,
    category: "competition",
    title: "Social Impact Challenge — Finalist",
    organization: "Social Ventures Forum",
    date: "9 Oct 2026",
    isoDate: "2026-10-09",
    status: "Pending",
    description:
      "Selected among the top 8 finalist teams presenting sustainable community-led digital products.",
  },
  {
    id: 3,
    category: "recognition",
    title: "Outstanding Club Contributor",
    organization: "Innovate Club",
    date: "3 Oct 2026",
    isoDate: "2026-10-03",
    status: "Verified",
    description:
      "Recognized for leading design workshops and mentoring new club members throughout the semester.",
  },
  {
    id: 4,
    category: "competition",
    title: "Smart Campus Hackathon — 2nd Place",
    organization: "University of Carthage",
    date: "12 Jun 2026",
    isoDate: "2026-06-12",
    status: "Verified",
    description:
      "Built a campus energy and room-availability web app in 48 hours with a 4-person cross-functional team.",
  },
  {
    id: 5,
    category: "recognition",
    title: "Student Mentor Appreciation Award",
    organization: "CS Department Council",
    date: "19 May 2026",
    isoDate: "2026-05-19",
    status: "Verified",
    description:
      "Honored by faculty and peers for running weekly intro-to-UX and frontend study sessions.",
  },
  {
    id: 6,
    category: "competition",
    title: "AI for Good Ideathon Finalist",
    organization: "Tech4Impact MENA",
    date: "3 Mar 2026",
    isoDate: "2026-03-03",
    status: "Verified",
    description:
      "Reached the regional finals with a prototype helping students organize verifiable learning portfolios.",
  },
  {
    id: 7,
    category: "honor",
    title: "Dean's Academic Excellence List",
    organization: "University of Carthage",
    date: "15 Feb 2026",
    isoDate: "2026-02-15",
    status: "Verified",
    description:
      "Placed in the top 5% of the cohort for Fall semester academic performance.",
  },
  {
    id: 8,
    category: "scholarship",
    title: "Women in Tech Leadership Grant",
    organization: "MENA Digital Foundation",
    date: "20 Jan 2026",
    isoDate: "2026-01-20",
    status: "Verified",
    description:
      "Recipient of a merit scholarship supporting student leaders in software engineering and design.",
  },
  {
    id: 9,
    category: "recognition",
    title: "Community Design Ambassador",
    organization: "Open Design MENA",
    date: "12 Dec 2025",
    isoDate: "2025-12-12",
    status: "Verified",
    description:
      "Selected as a student ambassador promoting inclusive design practices across campus clubs.",
  },
];
