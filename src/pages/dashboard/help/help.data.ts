import {
  Activity,
  Award,
  BriefcaseBusiness,
  FolderKanban,
  Medal,
  Trophy,
  type LucideIcon,
} from "lucide-react";

export type HelpTabId =
  | "getting-started"
  | "section-guide"
  | "submission"
  | "verification"
  | "badges"
  | "faq"
  | "contact";

export const helpNavItems: { id: HelpTabId; label: string }[] = [
  { id: "getting-started", label: "Getting started" },
  { id: "section-guide", label: "Section guide" },
  { id: "submission", label: "Submission" },
  { id: "verification", label: "Verification" },
  { id: "badges", label: "Badges" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
];

export type SectionGuideItem = {
  title: string;
  description: string;
  tip: string;
  to: string;
  Icon: LucideIcon;
};

export const sectionGuides: SectionGuideItem[] = [
  {
    title: "Achievements",
    description:
      "Competitions, honors, dean's list awards, and milestone recognitions.",
    tip: "Include the issuing organization and date of recognition.",
    to: "/dashboard/achievements",
    Icon: Trophy,
  },
  {
    title: "Certifications",
    description:
      "Verified courses, technical credentials, and professional certificates.",
    tip: "Attach a credential ID or verification link when available.",
    to: "/dashboard/certifications",
    Icon: Award,
  },
  {
    title: "Experience",
    description:
      "Internships, club leadership roles, tutoring, and part-time positions.",
    tip: "Specify your role, organization, and start/end dates.",
    to: "/dashboard/experiences",
    Icon: BriefcaseBusiness,
  },
  {
    title: "Activities",
    description:
      "Workshops, talks, community meetups, and campus event participation.",
    tip: "Save drafts anytime and submit once attendance proof is ready.",
    to: "/dashboard/activities",
    Icon: Activity,
  },
  {
    title: "Personal Projects",
    description:
      "Open-source contributions, academic builds, and independent web apps.",
    tip: "Add a project preview image, skill tags, and repository link.",
    to: "/dashboard/projects",
    Icon: FolderKanban,
  },
  {
    title: "Badges & Milestones",
    description:
      "Club-issued badges and verified milestones unlocked across your journey.",
    tip: "Badges appear automatically once linked records are approved.",
    to: "/dashboard/badges",
    Icon: Medal,
  },
];

export const faqItems = [
  {
    question: "How long does record verification take?",
    answer:
      "Club administrators typically review submitted records within 3 to 5 business days. You can track each item's status (Pending, Verified, or Rejected) directly from its section page.",
  },
  {
    question: "What should I do if a record is rejected?",
    answer:
      "Open the rejected record to read the reviewer's feedback, click Edit to update details or attach clearer supporting evidence, and click Resubmit to send it back for review.",
  },
  {
    question: "Which records appear on my shared Digital Passport?",
    answer:
      "Only verified and approved records are included on your public Digital Passport. Drafts and pending items remain private to your workspace.",
  },
  {
    question: "Can I update my name or club information later?",
    answer:
      "Yes. Visit Settings to update your profile photo, display name, university, study program, and privacy preferences at any time.",
  },
];
