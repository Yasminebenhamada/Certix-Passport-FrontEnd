import { useMemo, useState, type FormEvent } from "react";
import { Check, Clock, FileText, Search, Trophy, Upload, X } from "lucide-react";
import { Title } from "../../components/ui/typography/Title";
import { Body } from "../../components/ui/typography/Body";
import { Label } from "../../components/ui/typography/Label";
import { Card } from "../../components/ui/global/Card";
import { Button } from "../../components/ui/global/Button";
import { Input } from "../../components/ui/global/Input";
import { Select } from "../../components/ui/global/Select";
import { Badge } from "../../components/ui/global/Badge";
import { Modal } from "../../components/ui/global/Modal";
import { TextArea } from "../../components/ui/global/TextArea";
import { Alert } from "../../components/ui/global/Alert";
import { useToast } from "../../components/ui/global/Toast";
import "./Achievements.css";

type AchievementStatus = "Verified" | "Pending" | "Rejected" | "Draft";
type AchievementCategory =
  | "competition"
  | "recognition"
  | "scholarship"
  | "honor";

type AchievementRecord = {
  id: number;
  category: AchievementCategory;
  title: string;
  organization: string;
  date: string;
  isoDate: string;
  status: AchievementStatus;
  description: string;
  rejectionReason?: string;
};

type AchievementFormState = {
  title: string;
  category: AchievementCategory;
  organization: string;
  isoDate: string;
  description: string;
};

const initialAchievements: AchievementRecord[] = [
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

const statusFilters = [
  "All",
  "Verified",
  "Pending",
  "Rejected",
  "Draft",
] as const;

type StatusFilter = (typeof statusFilters)[number];

const categoryOptions: AchievementCategory[] = [
  "competition",
  "recognition",
  "scholarship",
  "honor",
];

const emptyFormState: AchievementFormState = {
  title: "",
  category: "competition",
  organization: "",
  isoDate: "",
  description: "",
};

function getStatusVariant(
  status: AchievementStatus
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

function renderStatusIcon(status: AchievementStatus) {
  switch (status) {
    case "Verified":
      return <Check size={12} aria-hidden="true" />;
    case "Rejected":
      return <X size={12} aria-hidden="true" />;
    case "Pending":
      return <Clock size={12} aria-hidden="true" />;
    case "Draft":
      return <FileText size={12} aria-hidden="true" />;
  }
}

function formatDisplayDate(isoDate: string): string {
  if (!isoDate) return "";
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(parsed);
}

export default function AchievementsPage() {
  const { showToast } = useToast();

  const [achievements, setAchievements] =
    useState<AchievementRecord[]>(initialAchievements);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState<"newest" | "oldest">("newest");
  const [activeFilter, setActiveFilter] = useState<StatusFilter>("All");

  const [viewingAchievement, setViewingAchievement] =
    useState<AchievementRecord | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [formState, setFormState] =
    useState<AchievementFormState>(emptyFormState);
  const [formError, setFormError] = useState<string | null>(null);

  const filteredAchievements = useMemo(() => {
    const query = search.trim().toLowerCase();

    const result = achievements.filter((item) => {
      const matchesSearch =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.organization.toLowerCase().includes(query);

      const matchesCategory =
        category === "all" ||
        item.category.toLowerCase() === category.toLowerCase();

      const matchesStatus =
        activeFilter === "All" || item.status === activeFilter;

      return matchesSearch && matchesCategory && matchesStatus;
    });

    return [...result].sort((a, b) => {
      const timeA = Date.parse(a.isoDate) || a.id;
      const timeB = Date.parse(b.isoDate) || b.id;
      return sort === "newest" ? timeB - timeA : timeA - timeB;
    });
  }, [achievements, search, category, sort, activeFilter]);

  const getStatusCount = (status: StatusFilter) => {
    if (status === "All") return achievements.length;
    return achievements.filter((item) => item.status === status).length;
  };

  const resetFilters = () => {
    setSearch("");
    setCategory("all");
    setSort("newest");
    setActiveFilter("All");
  };

  const openAddModal = () => {
    setEditingId(null);
    setFormState(emptyFormState);
    setFormError(null);
    setIsFormOpen(true);
  };

  const openEditModal = (record: AchievementRecord) => {
    setViewingAchievement(null);
    setEditingId(record.id);
    setFormState({
      title: record.title,
      category: record.category,
      organization: record.organization,
      isoDate: record.isoDate,
      description: record.description,
    });
    setFormError(null);
    setIsFormOpen(true);
  };

  const closeFormModal = () => {
    setIsFormOpen(false);
    setEditingId(null);
    setFormError(null);
  };

  const saveAchievement = (targetStatus: "Pending" | "Draft") => {
    const trimmedTitle = formState.title.trim();
    const trimmedOrg = formState.organization.trim();

    if (!trimmedTitle || !trimmedOrg || !formState.isoDate) {
      setFormError("Please fill in the title, organization, and date.");
      return;
    }

    const displayDate = formatDisplayDate(formState.isoDate);

    if (editingId !== null) {
      setAchievements((prev) =>
        prev.map((item) =>
          item.id === editingId
            ? {
                ...item,
                title: trimmedTitle,
                category: formState.category,
                organization: trimmedOrg,
                isoDate: formState.isoDate,
                date: displayDate,
                description: formState.description.trim(),
                status: targetStatus,
                rejectionReason:
                  targetStatus === "Pending" ? undefined : item.rejectionReason,
              }
            : item
        )
      );

      showToast({
        title:
          targetStatus === "Draft" ? "Draft updated" : "Achievement updated",
        description: `"${trimmedTitle}" has been saved.`,
        variant: "success",
      });
    } else {
      const nextId =
        achievements.reduce((max, item) => Math.max(max, item.id), 0) + 1;

      const newRecord: AchievementRecord = {
        id: nextId,
        title: trimmedTitle,
        category: formState.category,
        organization: trimmedOrg,
        isoDate: formState.isoDate,
        date: displayDate,
        description:
          formState.description.trim() ||
          "No additional description provided.",
        status: targetStatus,
      };

      setAchievements((prev) => [newRecord, ...prev]);

      showToast({
        title:
          targetStatus === "Draft" ? "Saved as draft" : "Achievement submitted",
        description:
          targetStatus === "Draft"
            ? `"${trimmedTitle}" was saved to your drafts.`
            : `"${trimmedTitle}" is now pending verification.`,
        variant: "success",
      });
    }

    closeFormModal();
  };

  const handleFormSubmit = (event: FormEvent) => {
    event.preventDefault();
    saveAchievement("Pending");
  };

  const handleResubmit = (record: AchievementRecord) => {
    setAchievements((prev) =>
      prev.map((item) =>
        item.id === record.id
          ? { ...item, status: "Pending", rejectionReason: undefined }
          : item
      )
    );

    if (viewingAchievement?.id === record.id) {
      setViewingAchievement({
        ...record,
        status: "Pending",
        rejectionReason: undefined,
      });
    }

    showToast({
      title: "Achievement resubmitted",
      description: `"${record.title}" has been sent back for review.`,
      variant: "info",
    });
  };

  return (
    <div className="achievements-page">
      <div className="achievements-page-header">
        <div className="achievements-page-heading">
          <Title size="large">Achievements</Title>
          <Body size="small">
            Highlight competitions, recognitions, honors, and scholarships you
            have earned.
          </Body>
        </div>
      </div>

      <Card>
        <div className="achievements-section-header">
          <div>
            <Title size="medium">Achievement Records</Title>
            <Body size="small">
              Manage, filter, and submit your achievement records for
              verification.
            </Body>
          </div>

          <Button
            type="button"
            variant="primary"
            size="medium"
            onClick={openAddModal}
          >
            <Upload size={16} />
            Add achievement
          </Button>
        </div>

        {/* Filters */}
        <div className="achievements-filters">
          <div className="achievements-search">
            <Label htmlFor="achievementSearch">Search</Label>

            <div className="achievements-search-input">
              <Search size={16} aria-hidden="true" />

              <Input
                id="achievementSearch"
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
            id="achievementCategory"
            label="Category"
            size="medium"
            fullWidth
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="all">all</option>
            {categoryOptions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </Select>

          <Select
            id="achievementSort"
            label="Sort"
            size="medium"
            fullWidth
            value={sort}
            onChange={(event) =>
              setSort(event.target.value as "newest" | "oldest")
            }
          >
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
          </Select>
        </div>

        {/* Status filters */}
        <div className="achievements-status-filters">
          {statusFilters.map((status) => (
            <button
              key={status}
              type="button"
              className={`achievements-status-filter ${
                activeFilter === status
                  ? "achievements-status-filter--active"
                  : ""
              }`}
              onClick={() => setActiveFilter(status)}
              aria-pressed={activeFilter === status}
            >
              {status}
              <span>({getStatusCount(status)})</span>
            </button>
          ))}

          <button
            type="button"
            className="achievements-clear-filters"
            onClick={resetFilters}
          >
            Clear filters
          </button>
        </div>

        {/* Cards */}
        {filteredAchievements.length > 0 ? (
          <div className="achievements-grid">
            {filteredAchievements.map((item) => (
              <Card key={item.id} className="achievement-record-card">
                <div className="achievement-record-top">
                  <div className="achievement-record-icon" aria-hidden="true">
                    <Trophy size={18} />
                  </div>

                  <div className="achievement-record-heading">
                    <Title size="small">{item.title}</Title>

                    <span className="achievement-record-category">
                      {item.category}
                    </span>
                  </div>

                  <Badge variant={getStatusVariant(item.status)} size="small">
                    {renderStatusIcon(item.status)}
                    {item.status}
                  </Badge>
                </div>

                <div className="achievement-record-details">
                  <Body size="small">{item.organization}</Body>
                  <span className="achievement-record-date">{item.date}</span>
                </div>

                <div className="achievement-record-actions">
                  <button
                    type="button"
                    onClick={() => setViewingAchievement(item)}
                  >
                    View record
                  </button>

                  {item.status !== "Verified" && (
                    <button type="button" onClick={() => openEditModal(item)}>
                      Edit
                    </button>
                  )}

                  {item.status === "Rejected" && (
                    <button type="button" onClick={() => handleResubmit(item)}>
                      Resubmit
                    </button>
                  )}
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="achievements-empty-state">
            <div className="achievements-empty-icon">
              <Trophy size={22} />
            </div>

            <Title size="small">No achievements found</Title>

            <Body size="small">
              Try changing your search query or clearing your active filters.
            </Body>

            <Button
              type="button"
              variant="secondary"
              size="small"
              onClick={resetFilters}
            >
              Clear filters
            </Button>
          </div>
        )}
      </Card>

      {/* View record modal */}
      <Modal
        open={viewingAchievement !== null}
        onClose={() => setViewingAchievement(null)}
        title={viewingAchievement?.title ?? "Achievement record"}
        width="460px"
      >
        {viewingAchievement && (
          <div className="achievement-modal-stack">
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <Badge
                variant={getStatusVariant(viewingAchievement.status)}
                size="small"
              >
                {renderStatusIcon(viewingAchievement.status)}
                {viewingAchievement.status}
              </Badge>
              <span className="achievement-record-category">
                {viewingAchievement.category}
              </span>
            </div>

            {viewingAchievement.status === "Rejected" &&
              viewingAchievement.rejectionReason && (
                <Alert variant="error" title="Review feedback">
                  {viewingAchievement.rejectionReason}
                </Alert>
              )}

            <div className="achievement-modal-meta-grid">
              <div className="achievement-modal-meta-item">
                <span className="achievement-modal-meta-label">
                  Organization
                </span>
                <Body size="small">{viewingAchievement.organization}</Body>
              </div>

              <div className="achievement-modal-meta-item">
                <span className="achievement-modal-meta-label">Date</span>
                <Body size="small">{viewingAchievement.date}</Body>
              </div>
            </div>

            <div className="achievement-modal-field">
              <Label size="small">Description</Label>
              <Body size="small">{viewingAchievement.description}</Body>
            </div>

            <div className="achievement-modal-actions">
              {viewingAchievement.status !== "Verified" && (
                <Button
                  type="button"
                  variant="outline"
                  size="small"
                  onClick={() => openEditModal(viewingAchievement)}
                >
                  Edit
                </Button>
              )}

              {viewingAchievement.status === "Rejected" && (
                <Button
                  type="button"
                  variant="primary"
                  size="small"
                  onClick={() => handleResubmit(viewingAchievement)}
                >
                  Resubmit
                </Button>
              )}

              <Button
                type="button"
                variant="secondary"
                size="small"
                onClick={() => setViewingAchievement(null)}
              >
                Close
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Add / Edit achievement modal */}
      <Modal
        open={isFormOpen}
        onClose={closeFormModal}
        title={editingId !== null ? "Edit achievement" : "Add achievement"}
        width="460px"
      >
        <form className="achievement-modal-stack" onSubmit={handleFormSubmit}>
          {formError && (
            <Alert variant="error" title="Missing information">
              {formError}
            </Alert>
          )}

          <div className="achievement-modal-field">
            <Label htmlFor="achievement-form-title" size="small" required>
              Achievement title
            </Label>
            <Input
              id="achievement-form-title"
              fullWidth
              placeholder="e.g. National Innovation Challenge — 1st Place"
              value={formState.title}
              onChange={(event) =>
                setFormState((prev) => ({ ...prev, title: event.target.value }))
              }
            />
          </div>

          <Select
            id="achievement-form-category"
            label="Category"
            fullWidth
            value={formState.category}
            onChange={(event) =>
              setFormState((prev) => ({
                ...prev,
                category: event.target.value as AchievementCategory,
              }))
            }
          >
            {categoryOptions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </Select>

          <div className="achievement-modal-field">
            <Label htmlFor="achievement-form-org" size="small" required>
              Organization
            </Label>
            <Input
              id="achievement-form-org"
              fullWidth
              placeholder="e.g. Enactus Tunisia"
              value={formState.organization}
              onChange={(event) =>
                setFormState((prev) => ({
                  ...prev,
                  organization: event.target.value,
                }))
              }
            />
          </div>

          <div className="achievement-modal-field">
            <Label htmlFor="achievement-form-date" size="small" required>
              Date
            </Label>
            <Input
              id="achievement-form-date"
              type="date"
              fullWidth
              value={formState.isoDate}
              onChange={(event) =>
                setFormState((prev) => ({
                  ...prev,
                  isoDate: event.target.value,
                }))
              }
            />
          </div>

          <div className="achievement-modal-field">
            <Label htmlFor="achievement-form-description" size="small">
              Description
            </Label>
            <TextArea
              id="achievement-form-description"
              rows={3}
              placeholder="Describe the achievement and your contribution..."
              value={formState.description}
              onChange={(event) =>
                setFormState((prev) => ({
                  ...prev,
                  description: event.target.value,
                }))
              }
            />
          </div>

          <div className="achievement-modal-actions">
            <Button
              type="button"
              variant="outline"
              size="small"
              onClick={() => saveAchievement("Draft")}
            >
              Save as draft
            </Button>

            <Button type="submit" variant="primary" size="small">
              {editingId !== null ? "Save & submit" : "Submit achievement"}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
