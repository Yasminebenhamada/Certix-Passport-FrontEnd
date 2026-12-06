import type { RecordStatus } from "../shared/recordHelpers";

export type ActivityCategory = "workshop" | "talk" | "community" | "event";

export type ActivityRecord = {
  id: number;
  category: ActivityCategory;
  title: string;
  organization: string;
  date: string;
  isoDate: string;
  participationType: string;
  submissionState: "Submitted" | "Draft";
  status: RecordStatus;
  description: string;
  rejectionReason?: string;
};

export type ActivityFormState = {
  title: string;
  category: ActivityCategory;
  organization: string;
  isoDate: string;
  participationType: string;
  description: string;
};

export const activityCategories: ActivityCategory[] = [
  "workshop",
  "talk",
  "community",
  "event",
];

export const emptyActivityForm: ActivityFormState = {
  title: "",
  category: "workshop",
  organization: "",
  isoDate: "",
  participationType: "attendance",
  description: "",
};

export const initialActivities: ActivityRecord[] = [
  {
    id: 1,
    category: "workshop",
    title: "Design Thinking Bootcamp",
    organization: "Innovate Club",
    date: "18 Oct 2026",
    isoDate: "2026-10-18",
    participationType: "attendance",
    submissionState: "Submitted",
    status: "Verified",
    description:
      "Full-day hands-on workshop covering user empathy mapping, rapid prototyping, and usability testing.",
  },
  {
    id: 2,
    category: "workshop",
    title: "Design Systems Workshop",
    organization: "Innovate Club",
    date: "2 Oct 2026",
    isoDate: "2026-10-02",
    participationType: "attendance",
    submissionState: "Submitted",
    status: "Rejected",
    description:
      "Practical session on building scalable UI token libraries and component documentation in Figma.",
    rejectionReason:
      "Uploaded attendance proof was unreadable. Please attach a clear certificate or organizer confirmation and resubmit.",
  },
  {
    id: 3,
    category: "talk",
    title: "Founder Fireside: Building in Tunisia",
    organization: "Innovate Club",
    date: "28 Sept 2026",
    isoDate: "2026-09-28",
    participationType: "attendance",
    submissionState: "Submitted",
    status: "Verified",
    description:
      "Interactive Q&A with local tech founders on product-market fit, early hiring, and bootstrapping.",
  },
  {
    id: 4,
    category: "community",
    title: "UI Critique Circle",
    organization: "UX Tunisia Collective",
    date: "22 Aug 2026",
    isoDate: "2026-08-22",
    participationType: "attendance",
    submissionState: "Submitted",
    status: "Verified",
    description:
      "Peer review session focused on improving visual hierarchy, contrast, and responsive layouts.",
  },
  {
    id: 5,
    category: "workshop",
    title: "Accessibility in Product Design",
    organization: "Open Design MENA",
    date: "19 Jul 2026",
    isoDate: "2026-07-19",
    participationType: "attendance",
    submissionState: "Submitted",
    status: "Verified",
    description:
      "Deep dive into WCAG 2.2 AA guidelines, keyboard navigation, and screen-reader-friendly patterns.",
  },
  {
    id: 6,
    category: "event",
    title: "Campus Entrepreneurship Week",
    organization: "University of Carthage",
    date: "10 Jun 2026",
    isoDate: "2026-06-10",
    participationType: "attendance",
    submissionState: "Submitted",
    status: "Verified",
    description:
      "Three-day campus summit featuring startup pitches, mentoring clinics, and networking booths.",
  },
  {
    id: 7,
    category: "workshop",
    title: "Frontend Performance Clinic",
    organization: "Web Craft Tunisia",
    date: "14 May 2026",
    isoDate: "2026-05-14",
    participationType: "participation",
    submissionState: "Submitted",
    status: "Verified",
    description:
      "Measured Core Web Vitals and optimized bundle splitting on a sample React application.",
  },
  {
    id: 8,
    category: "talk",
    title: "AI-Assisted Prototyping",
    organization: "Product Guild",
    date: "30 Apr 2026",
    isoDate: "2026-04-30",
    participationType: "attendance",
    submissionState: "Submitted",
    status: "Verified",
    description:
      "Explored workflows for turning early product specs into testable interactive prototypes.",
  },
  {
    id: 9,
    category: "community",
    title: "Open Source Saturday",
    organization: "TunisJS",
    date: "11 Apr 2026",
    isoDate: "2026-04-11",
    participationType: "contribution",
    submissionState: "Submitted",
    status: "Verified",
    description:
      "Contributed documentation improvements and UI bug fixes to community-maintained libraries.",
  },
  {
    id: 10,
    category: "event",
    title: "Spring Hackathon Demo Day",
    organization: "Innovate Club",
    date: "22 Mar 2026",
    isoDate: "2026-03-22",
    participationType: "participation",
    submissionState: "Submitted",
    status: "Verified",
    description:
      "Presented a 48-hour student civic-tech prototype to a panel of industry mentors.",
  },
  {
    id: 11,
    category: "workshop",
    title: "Git & Collaborative Workflows",
    organization: "University of Carthage",
    date: "05 Mar 2026",
    isoDate: "2026-03-05",
    participationType: "attendance",
    submissionState: "Submitted",
    status: "Verified",
    description:
      "Hands-on training on branching strategies, pull request reviews, and resolving merge conflicts.",
  },
  {
    id: 12,
    category: "talk",
    title: "Career Paths in Product Engineering",
    organization: "Alumni Network",
    date: "18 Feb 2026",
    isoDate: "2026-02-18",
    participationType: "attendance",
    submissionState: "Submitted",
    status: "Verified",
    description:
      "Panel discussion with alumni working across frontend engineering and product design.",
  },
  {
    id: 13,
    category: "community",
    title: "Portfolio Review Night",
    organization: "UX Tunisia Collective",
    date: "29 Jan 2026",
    isoDate: "2026-01-29",
    participationType: "attendance",
    submissionState: "Submitted",
    status: "Verified",
    description:
      "1-on-1 feedback sessions on case study storytelling and project presentation.",
  },
];
