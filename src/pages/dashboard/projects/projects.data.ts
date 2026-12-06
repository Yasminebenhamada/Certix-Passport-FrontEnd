export type ProjectCategory = "Open source" | "Academic" | "Personal" | "Client";

export type PersonalProject = {
  id: number;
  category: ProjectCategory;
  title: string;
  description: string;
  skills: string[];
  period: string;
  role: string;
  collaborators: string;
  githubUrl: string;
  liveDemoUrl: string;
  liveDemoLabel: string;
  imageUrl?: string;
};

export type ProjectFormState = {
  title: string;
  category: ProjectCategory;
  description: string;
  skillsText: string;
  period: string;
  role: string;
  collaborators: string;
  githubUrl: string;
  liveDemoUrl: string;
  imageUrl: string;
};

export const projectCategories: ProjectCategory[] = [
  "Open source",
  "Academic",
  "Personal",
  "Client",
];

export const emptyProjectForm: ProjectFormState = {
  title: "",
  category: "Personal",
  description: "",
  skillsText: "",
  period: "",
  role: "",
  collaborators: "",
  githubUrl: "",
  liveDemoUrl: "",
  imageUrl: "",
};

export const initialProjects: PersonalProject[] = [
  {
    id: 1,
    category: "Open source",
    title: "Open Library UI accessible component kit",
    description:
      "Contributed to an open-source component kit for library systems with keyboard-first patterns, contrast checks, and reusable documentation examples.",
    skills: ["Accessibility", "Design systems", "TypeScript"],
    period: "Mar 2026 – Ongoing",
    role: "Accessibility contributor",
    collaborators: "Distributed open-source maintainers",
    githubUrl: "",
    liveDemoUrl: "#demo-open-library",
    liveDemoLabel: "Live demo (Sample link)",
    imageUrl: "/images/projects/open-library-ui.jpg",
  },
  {
    id: 2,
    category: "Academic",
    title: "EcoPulse academic energy visualizer",
    description:
      "Created an academic dashboard visualizing classroom energy usage patterns and reduction opportunities for university facilities planning.",
    skills: ["Data visualization", "D3", "UX research"],
    period: "Oct 2025 – Feb 2026",
    role: "Data visualization lead",
    collaborators: "Research teammate and faculty advisor",
    githubUrl: "",
    liveDemoUrl: "#demo-ecopulse",
    liveDemoLabel: "Live demo (Sample link)",
    imageUrl: "/images/projects/ecopulse-energy.jpg",
  },
  {
    id: 3,
    category: "Personal",
    title: "Certix Passport portfolio companion",
    description:
      "Designed and built a lightweight web companion to organize verified student records, badges, and shareable project showcases.",
    skills: ["React", "TypeScript", "CSS tokens"],
    period: "Jan 2026 – Apr 2026",
    role: "Frontend developer",
    collaborators: "Solo project",
    githubUrl: "https://github.com/example/certix-companion",
    liveDemoUrl: "#demo-certix",
    liveDemoLabel: "Live demo (Sample link)",
    imageUrl: "/images/projects/certix-companion.jpg",
  },
];
