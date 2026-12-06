export type PassportRecordType =
  | "achievement"
  | "certification"
  | "experience"
  | "activity";

export type PassportFilter = "all" | PassportRecordType;

export type VerifiedRecord = {
  id: number;
  type: PassportRecordType;
  date: string;
  title: string;
  organization: string;
  description: string;
};

export const passportFilterOptions: PassportFilter[] = [
  "all",
  "achievement",
  "certification",
  "experience",
  "activity",
];

export const verifiedPassportRecords: VerifiedRecord[] = [
  {
    id: 1,
    type: "activity",
    date: "2026-10-18",
    title: "Design Thinking Bootcamp",
    organization: "Innovate Club",
    description:
      "Full-day hands-on workshop covering user empathy mapping, rapid prototyping, and usability testing.",
  },
  {
    id: 2,
    type: "achievement",
    date: "2026-10-14",
    title: "National Innovation Challenge — 1st Place",
    organization: "Enactus Tunisia",
    description:
      "Awarded 1st place in the national social entrepreneurship pitch competition for an accessible civic-tech solution.",
  },
  {
    id: 3,
    type: "certification",
    date: "2026-10-10",
    title: "Google UX Design",
    organization: "Google / Coursera",
    description:
      "Completed the 7-course UX design specialization covering user research, wireframing, prototyping, and usability testing.",
  },
  {
    id: 4,
    type: "achievement",
    date: "2026-10-03",
    title: "Outstanding Club Contributor",
    organization: "Innovate Club",
    description:
      "Recognized for leading design workshops and mentoring new club members throughout the semester.",
  },
  {
    id: 5,
    type: "activity",
    date: "2026-09-28",
    title: "Founder Fireside: Building in Tunisia",
    organization: "Innovate Club",
    description:
      "Interactive Q&A with local tech founders on product-market fit, early hiring, and bootstrapping.",
  },
  {
    id: 6,
    type: "certification",
    date: "2026-08-24",
    title: "Product Strategy Foundations",
    organization: "Reforge Essentials",
    description:
      "Strategic product frameworks for growth loops, retention modeling, and prioritization.",
  },
  {
    id: 7,
    type: "activity",
    date: "2026-08-22",
    title: "UI Critique Circle",
    organization: "UX Tunisia Collective",
    description:
      "Peer review session focused on improving visual hierarchy, contrast, and responsive layouts.",
  },
  {
    id: 8,
    type: "experience",
    date: "2025-09-01",
    title: "Communications Lead",
    organization: "Innovate Club",
    description:
      "Managed club communications, event announcements, and member outreach initiatives.",
  },
  {
    id: 9,
    type: "experience",
    date: "2025-02-15",
    title: "Peer Tutor — Intro to UX",
    organization: "University of Carthage",
    description:
      "Conducted weekly UX study groups and design critique clinics for first-year students.",
  },
];
