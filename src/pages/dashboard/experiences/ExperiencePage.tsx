import { useMemo, useState } from "react";
import {
  BriefcaseBusiness,
  Plus,
  Search,
  CalendarDays,
  ExternalLink,
} from "lucide-react";
import { Title } from "../../../components/ui/typography/Title";
import { Body } from "../../../components/ui/typography/Body";
import { Card } from "../../../components/ui/global/Card";
import { Button } from "../../../components/ui/global/Button";
import { Label } from "../../../components/ui/typography/Label";
import { Input } from "../../../components/ui/global/Input";
import { Badge } from "../../../components/ui/global/Badge";
import { Select } from "../../../components/ui/global/Select";


type ExperienceStatus = "Verified" | "Pending" | "Rejected" | "Draft";

type Experience = {
  id: number;
  category: string;
  title: string;
  organization: string;
  date: string;
  role: string;
  period: string;
  status: ExperienceStatus;
};

const initialExperiences: Experience[] = [
  {
    id: 1,
    category: "Internship",
    title: "Product design intern",
    organization: "Nexa Labs",
    date: "1 Jul, 2026",
    role: "Intern",
    period: "1 Jul, 2026 to 1 Sep, 2026",
    status: "Pending",
  },
  {
    id: 2,
    category: "Leadership",
    title: "Communications Lead",
    organization: "Innovate Club",
    date: "1 Sep, 2025",
    role: "Lead",
    period: "Current",
    status: "Verified",
  },
  {
    id: 3,
    category: "Teaching",
    title: "Peer Tutor — Intro to UX",
    organization: "University of Carthage",
    date: "15 Feb, 2025",
    role: "Tutor",
    period: "15 Feb, 2025 to 28 Jun, 2025",
    status: "Verified",
  },
  {
    id: 4,
    category: "Operations",
    title: "Community Events Coordinator",
    organization: "Innovate Club",
    date: "1 Oct, 2024",
    role: "Coordinator",
    period: "1 Oct, 2024 to 30 May, 2025",
    status: "Verified",
  },
];

const statusFilters = [
  "All",
  "Verified",
  "Pending",
  "Rejected",
  "Draft",
] as const;

type StatusFilter = (typeof statusFilters)[number];
function getStatusVariant(
  status: ExperienceStatus
): "success" | "warning" | "danger" | "default" {
  switch (status) {
    case "Verified":
      return "success";
    case "Pending":
      return "warning";
    case "Rejected":
      return "danger";
    case "Draft":
      return "default";
  }
}
export default function ExperiencePage() {
  const [experiences] = useState(initialExperiences);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("newest");
  const [activeFilter, setActiveFilter] = useState<StatusFilter>("All");

  const categories = useMemo(
    () => [...new Set(experiences.map((item) => item.category))],
    [experiences]
  );

  const filteredExperiences = useMemo(() => {
    const query = search.trim().toLowerCase();

    const result = experiences.filter((experience) => {
      const matchesSearch =
        !query ||
        experience.title.toLowerCase().includes(query) ||
        experience.organization.toLowerCase().includes(query);

      const matchesCategory =
        category === "all" ||
        experience.category.toLowerCase() === category.toLowerCase();

      const matchesStatus =
        activeFilter === "All" || experience.status === activeFilter;

      return matchesSearch && matchesCategory && matchesStatus;
    });

    return [...result].sort((a, b) => {
      return sort === "newest"
        ? b.id - a.id
        : a.id - b.id;
    });
  }, [experiences, search, category, sort, activeFilter]);

  const getStatusCount = (status: StatusFilter) => {
    if (status === "All") return experiences.length;

    return experiences.filter((item) => item.status === status).length;
  };

  const handleAddExperience = () => {
    // Navigate to your Add Experience page or open its modal.
  };

  const handleViewRecord = (id: number) => {
    // Navigate to the experience details page.
    console.log("View experience:", id);
  };

  const handleEditRecord = (id: number) => {
    // Navigate to the edit experience page.
    console.log("Edit experience:", id);
  };

  return (
    <div className="experience-page">
      {/* Page heading */}
      <div className="experience-page-header">
        <div className="experience-page-heading">
          <Title size="large">Experience</Title>
          <Body size="small">
            The roles, projects, and people that shaped your journey.
          </Body>
        </div>
      </div>

      {/* Experience records */}
      <Card>
        <div className="experience-section-header">
          <div>
            <Title size="medium">Experience records</Title>
            <Body size="small">
              Manage and track your professional and extracurricular
              experiences.
            </Body>
          </div>

          <Button
            type="button"
            variant="primary"
            size="medium"
            onClick={handleAddExperience}
          >
            <Plus size={16} />
            Add experience
          </Button>
        </div>

        {/* Filters */}
<div className="experience-filters">
<div className="experience-search">
  <Label htmlFor="experienceSearch">Search</Label>

  <div className="experience-search-input">
    <Search size={16} />

    <Input
      id="experienceSearch"
      name="search"
      type="search"
      size="medium"
      fullWidth
      placeholder="Search title or organization"
      value={search}
      onChange={(event) => setSearch(event.target.value)}
    />
  </div>
</div>

  <Select
    id="experienceCategory"
    label="Category"
    size="medium"
    fullWidth
    value={category}
    onChange={(event) => setCategory(event.target.value)}
  >
    <option value="all">All categories</option>

    {categories.map((item) => (
      <option key={item} value={item}>
        {item}
      </option>
    ))}
  </Select>

  <Select
    id="experienceSort"
    label="Sort"
    size="medium"
    fullWidth
    value={sort}
    onChange={(event) => setSort(event.target.value)}
  >
    <option value="newest">Newest</option>
    <option value="oldest">Oldest</option>
  </Select>
</div>
        {/* Status filters */}
        <div className="experience-status-filters">
          {statusFilters.map((status) => (
            <button
              key={status}
              type="button"
              className={`experience-status-filter ${
                activeFilter === status
                  ? "experience-status-filter--active"
                  : ""
              }`}
              onClick={() => setActiveFilter(status)}
              aria-pressed={activeFilter === status}
            >
              {status}
              <span>{getStatusCount(status)}</span>
            </button>
          ))}

          {(search || category !== "all" || activeFilter !== "All") && (
            <button
              type="button"
              className="experience-clear-filters"
              onClick={() => {
                setSearch("");
                setCategory("all");
                setActiveFilter("All");
              }}
            >
              Clear filters
            </button>
          )}
        </div>

        {/* Experience cards */}
        {filteredExperiences.length > 0 ? (
          <div className="experience-grid">
            {filteredExperiences.map((experience) => (
              <Card
                key={experience.id}
                className="experience-record-card"
              >
                <div className="experience-record-top">
                  <div className="experience-record-icon">
                    <BriefcaseBusiness size={18} />
                  </div>

                  <div className="experience-record-heading">
                    <Title size="small">
                      {experience.title}
                    </Title>

                    <span className="experience-record-category">
                      {experience.category}
                    </span>
                  </div>
<Badge variant={getStatusVariant(experience.status)} size="small" dot>
  {experience.status}
</Badge>
                </div>

                <div className="experience-record-details">
                  <Body size="small">
                    {experience.organization}
                  </Body>

                  <div className="experience-record-date">
                    <CalendarDays size={13} />
                    <span>{experience.date}</span>
                  </div>

                  <Body size="small">
                    {experience.role} • {experience.period}
                  </Body>
                </div>

                <div className="experience-record-actions">
                  <button
                    type="button"
                    onClick={() => handleViewRecord(experience.id)}
                  >
                    View record
                    <ExternalLink size={13} />
                  </button>

                  {experience.status !== "Rejected" && (
                    <button
                      type="button"
                      onClick={() => handleEditRecord(experience.id)}
                    >
                      Edit
                    </button>
                  )}
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="experience-empty-state">
            <div className="experience-empty-icon">
              <BriefcaseBusiness size={22} />
            </div>

            <Title size="small">No experiences found</Title>

            <Body size="small">
              Try changing your search or filters.
            </Body>

            <Button
              type="button"
              variant="secondary"
              size="small"
              onClick={() => {
                setSearch("");
                setCategory("all");
                setActiveFilter("All");
              }}
            >
              Clear filters
            </Button>
          </div>
        )}
      </Card>
    </div>
  );
}