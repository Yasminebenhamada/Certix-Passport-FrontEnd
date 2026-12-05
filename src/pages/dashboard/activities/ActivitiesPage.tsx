import { useMemo, useState, type FormEvent } from "react";
import {
  Activity as ActivityIcon,
  Calendar,
  Check,
  Clock,
  FileText,
  Search,
  Upload,
  X,
} from "lucide-react";
import { Title } from "../../../components/ui/typography/Title";
import { Body } from "../../../components/ui/typography/Body";
import { Label } from "../../../components/ui/typography/Label";
import { Card } from "../../../components/ui/global/Card";
import { Button } from "../../../components/ui/global/Button";
import { Input } from "../../../components/ui/global/Input";
import { Select } from "../../../components/ui/global/Select";
import { Badge } from "../../../components/ui/global/Badge";
import { Modal } from "../../../components/ui/global/Modal";
import { TextArea } from "../../../components/ui/global/TextArea";
import { Alert } from "../../../components/ui/global/Alert";
import { useToast } from "../../../components/ui/global/Toast";

type ActivityStatus = "Verified" | "Pending" | "Rejected" | "Draft";
type ActivityCategory = "workshop" | "talk" | "community" | "event";

type ActivityRecord = {
  id: number;
  category: ActivityCategory;
  title: string;
  organization: string;
  date: string;
  isoDate: string;
  participationType: string;
  submissionState: "Submitted" | "Draft";
  status: ActivityStatus;
  description: string;
  rejectionReason?: string;
};

type ActivityFormState = {
  title: string;
  category: ActivityCategory;
  organization: string;
  isoDate: string;
  participationType: string;
  description: string;
};

const initialActivities: ActivityRecord[] = [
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

const statusFilters = [
  "All",
  "Verified",
  "Pending",
  "Rejected",
  "Draft",
] as const;

type StatusFilter = (typeof statusFilters)[number];

const categoryOptions: ActivityCategory[] = [
  "workshop",
  "talk",
  "community",
  "event",
];

const emptyFormState: ActivityFormState = {
  title: "",
  category: "workshop",
  organization: "",
  isoDate: "",
  participationType: "attendance",
  description: "",
};

function getStatusVariant(
  status: ActivityStatus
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

function renderStatusIcon(status: ActivityStatus) {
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

export default function ActivitiesPage() {
  const { showToast } = useToast();

  const [activities, setActivities] =
    useState<ActivityRecord[]>(initialActivities);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState<"newest" | "oldest">("newest");
  const [activeFilter, setActiveFilter] = useState<StatusFilter>("All");

  const [viewingActivity, setViewingActivity] =
    useState<ActivityRecord | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingActivityId, setEditingActivityId] = useState<number | null>(
    null
  );
  const [formState, setFormState] =
    useState<ActivityFormState>(emptyFormState);
  const [formError, setFormError] = useState<string | null>(null);

  const filteredActivities = useMemo(() => {
    const query = search.trim().toLowerCase();

    const result = activities.filter((activity) => {
      const matchesSearch =
        !query ||
        activity.title.toLowerCase().includes(query) ||
        activity.organization.toLowerCase().includes(query);

      const matchesCategory =
        category === "all" ||
        activity.category.toLowerCase() === category.toLowerCase();

      const matchesStatus =
        activeFilter === "All" || activity.status === activeFilter;

      return matchesSearch && matchesCategory && matchesStatus;
    });

    return [...result].sort((a, b) => {
      const timeA = Date.parse(a.isoDate) || a.id;
      const timeB = Date.parse(b.isoDate) || b.id;
      return sort === "newest" ? timeB - timeA : timeA - timeB;
    });
  }, [activities, search, category, sort, activeFilter]);

  const getStatusCount = (status: StatusFilter) => {
    if (status === "All") return activities.length;
    return activities.filter((item) => item.status === status).length;
  };

  const resetFilters = () => {
    setSearch("");
    setCategory("all");
    setSort("newest");
    setActiveFilter("All");
  };

  const openAddModal = () => {
    setEditingActivityId(null);
    setFormState(emptyFormState);
    setFormError(null);
    setIsFormOpen(true);
  };

  const openEditModal = (activity: ActivityRecord) => {
    setViewingActivity(null);
    setEditingActivityId(activity.id);
    setFormState({
      title: activity.title,
      category: activity.category,
      organization: activity.organization,
      isoDate: activity.isoDate,
      participationType: activity.participationType,
      description: activity.description,
    });
    setFormError(null);
    setIsFormOpen(true);
  };

  const closeFormModal = () => {
    setIsFormOpen(false);
    setEditingActivityId(null);
    setFormError(null);
  };

  const saveActivity = (targetStatus: "Pending" | "Draft") => {
    const trimmedTitle = formState.title.trim();
    const trimmedOrg = formState.organization.trim();

    if (!trimmedTitle || !trimmedOrg || !formState.isoDate) {
      setFormError("Please fill in the title, organization, and date.");
      return;
    }

    const displayDate = formatDisplayDate(formState.isoDate);
    const submissionState = targetStatus === "Draft" ? "Draft" : "Submitted";

    if (editingActivityId !== null) {
      setActivities((prev) =>
        prev.map((item) =>
          item.id === editingActivityId
            ? {
                ...item,
                title: trimmedTitle,
                category: formState.category,
                organization: trimmedOrg,
                isoDate: formState.isoDate,
                date: displayDate,
                participationType:
                  formState.participationType.trim() || "attendance",
                description: formState.description.trim(),
                submissionState,
                status: targetStatus,
                rejectionReason:
                  targetStatus === "Pending" ? undefined : item.rejectionReason,
              }
            : item
        )
      );

      showToast({
        title: targetStatus === "Draft" ? "Draft updated" : "Activity updated",
        description: `"${trimmedTitle}" has been saved.`,
        variant: "success",
      });
    } else {
      const nextId =
        activities.reduce((max, item) => Math.max(max, item.id), 0) + 1;

      const newActivity: ActivityRecord = {
        id: nextId,
        title: trimmedTitle,
        category: formState.category,
        organization: trimmedOrg,
        isoDate: formState.isoDate,
        date: displayDate,
        participationType:
          formState.participationType.trim() || "attendance",
        submissionState,
        status: targetStatus,
        description:
          formState.description.trim() ||
          "No additional description provided.",
      };

      setActivities((prev) => [newActivity, ...prev]);

      showToast({
        title:
          targetStatus === "Draft" ? "Saved as draft" : "Activity submitted",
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
    saveActivity("Pending");
  };

  const handleResubmit = (activity: ActivityRecord) => {
    setActivities((prev) =>
      prev.map((item) =>
        item.id === activity.id
          ? {
              ...item,
              status: "Pending",
              submissionState: "Submitted",
              rejectionReason: undefined,
            }
          : item
      )
    );

    if (viewingActivity?.id === activity.id) {
      setViewingActivity({
        ...activity,
        status: "Pending",
        submissionState: "Submitted",
        rejectionReason: undefined,
      });
    }

    showToast({
      title: "Activity resubmitted",
      description: `"${activity.title}" has been sent back for review.`,
      variant: "info",
    });
  };

  return (
    <div className="activities-page">
      {/* Page heading */}
      <div className="activities-page-header">
        <div className="activities-page-heading">
          <Title size="large">Activities</Title>
          <Body size="small">
            Track your workshops, talks, community events, and campus
            participation.
          </Body>
        </div>
      </div>

      {/* Activity records */}
      <Card>
        <div className="activities-section-header">
          <div>
            <Title size="medium">Activity Records</Title>
            <Body size="small">
              Manage, filter, and submit your extracurricular activity records.
            </Body>
          </div>

          <Button
            type="button"
            variant="primary"
            size="medium"
            onClick={openAddModal}
          >
            <Upload size={16} />
            Add activity
          </Button>
        </div>

        {/* Filters */}
        <div className="activities-filters">
          <div className="activities-search">
            <Label htmlFor="activitySearch">Search</Label>

            <div className="activities-search-input">
              <Search size={16} aria-hidden="true" />

              <Input
                id="activitySearch"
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
            id="activityCategory"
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
            id="activitySort"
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
        <div className="activities-status-filters">
          {statusFilters.map((status) => (
            <button
              key={status}
              type="button"
              className={`activities-status-filter ${
                activeFilter === status
                  ? "activities-status-filter--active"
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
            className="activities-clear-filters"
            onClick={resetFilters}
          >
            Clear filters
          </button>
        </div>

        {/* Activity cards */}
        {filteredActivities.length > 0 ? (
          <div className="activities-grid">
            {filteredActivities.map((activity) => (
              <Card key={activity.id} className="activity-record-card">
                <div className="activity-record-top">
                  <div className="activity-record-icon" aria-hidden="true">
                    <Calendar size={18} />
                  </div>

                  <div className="activity-record-heading">
                    <Title size="small">{activity.title}</Title>

                    <span className="activity-record-category">
                      {activity.category}
                    </span>
                  </div>

                  <Badge
                    variant={getStatusVariant(activity.status)}
                    size="small"
                  >
                    {renderStatusIcon(activity.status)}
                    {activity.status}
                  </Badge>
                </div>

                <div className="activity-record-details">
                  <Body size="small">{activity.organization}</Body>

                  <div className="activity-record-date">
                    <Calendar size={13} aria-hidden="true" />
                    <span>{activity.date}</span>
                  </div>

                  <span className="activity-record-meta">
                    {activity.participationType} • {activity.submissionState}
                  </span>
                </div>

                <div className="activity-record-actions">
                  <button
                    type="button"
                    onClick={() => setViewingActivity(activity)}
                  >
                    View record
                  </button>

                  {activity.status !== "Verified" && (
                    <button
                      type="button"
                      onClick={() => openEditModal(activity)}
                    >
                      Edit
                    </button>
                  )}

                  {activity.status === "Rejected" && (
                    <button
                      type="button"
                      onClick={() => handleResubmit(activity)}
                    >
                      Resubmit
                    </button>
                  )}
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="activities-empty-state">
            <div className="activities-empty-icon">
              <ActivityIcon size={22} />
            </div>

            <Title size="small">No activities found</Title>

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
        open={viewingActivity !== null}
        onClose={() => setViewingActivity(null)}
        title={viewingActivity?.title ?? "Activity record"}
        width="460px"
      >
        {viewingActivity && (
          <div className="activity-modal-stack">
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <Badge
                variant={getStatusVariant(viewingActivity.status)}
                size="small"
              >
                {renderStatusIcon(viewingActivity.status)}
                {viewingActivity.status}
              </Badge>
              <span className="activity-record-category">
                {viewingActivity.category}
              </span>
            </div>

            {viewingActivity.status === "Rejected" &&
              viewingActivity.rejectionReason && (
                <Alert variant="error" title="Review feedback">
                  {viewingActivity.rejectionReason}
                </Alert>
              )}

            <div className="activity-modal-meta-grid">
              <div className="activity-modal-meta-item">
                <span className="activity-modal-meta-label">Organization</span>
                <Body size="small">{viewingActivity.organization}</Body>
              </div>

              <div className="activity-modal-meta-item">
                <span className="activity-modal-meta-label">Date</span>
                <Body size="small">{viewingActivity.date}</Body>
              </div>

              <div className="activity-modal-meta-item">
                <span className="activity-modal-meta-label">Participation</span>
                <Body size="small">{viewingActivity.participationType}</Body>
              </div>

              <div className="activity-modal-meta-item">
                <span className="activity-modal-meta-label">Submission</span>
                <Body size="small">{viewingActivity.submissionState}</Body>
              </div>
            </div>

            <div className="activity-modal-field">
              <Label size="small">Description</Label>
              <Body size="small">{viewingActivity.description}</Body>
            </div>

            <div className="activity-modal-actions">
              {viewingActivity.status !== "Verified" && (
                <Button
                  type="button"
                  variant="outline"
                  size="small"
                  onClick={() => openEditModal(viewingActivity)}
                >
                  Edit
                </Button>
              )}

              {viewingActivity.status === "Rejected" && (
                <Button
                  type="button"
                  variant="primary"
                  size="small"
                  onClick={() => handleResubmit(viewingActivity)}
                >
                  Resubmit
                </Button>
              )}

              <Button
                type="button"
                variant="secondary"
                size="small"
                onClick={() => setViewingActivity(null)}
              >
                Close
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Add / Edit activity modal */}
      <Modal
        open={isFormOpen}
        onClose={closeFormModal}
        title={editingActivityId !== null ? "Edit activity" : "Add activity"}
        width="460px"
      >
        <form className="activity-modal-stack" onSubmit={handleFormSubmit}>
          {formError && (
            <Alert variant="error" title="Missing information">
              {formError}
            </Alert>
          )}

          <div className="activity-modal-field">
            <Label htmlFor="activity-form-title" size="small" required>
              Activity title
            </Label>
            <Input
              id="activity-form-title"
              fullWidth
              placeholder="e.g. Design Thinking Bootcamp"
              value={formState.title}
              onChange={(event) =>
                setFormState((prev) => ({
                  ...prev,
                  title: event.target.value,
                }))
              }
            />
          </div>

          <Select
            id="activity-form-category"
            label="Category"
            fullWidth
            value={formState.category}
            onChange={(event) =>
              setFormState((prev) => ({
                ...prev,
                category: event.target.value as ActivityCategory,
              }))
            }
          >
            {categoryOptions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </Select>

          <div className="activity-modal-field">
            <Label htmlFor="activity-form-org" size="small" required>
              Organization
            </Label>
            <Input
              id="activity-form-org"
              fullWidth
              placeholder="e.g. Innovate Club"
              value={formState.organization}
              onChange={(event) =>
                setFormState((prev) => ({
                  ...prev,
                  organization: event.target.value,
                }))
              }
            />
          </div>

          <div className="activity-modal-field">
            <Label htmlFor="activity-form-date" size="small" required>
              Date
            </Label>
            <Input
              id="activity-form-date"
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

          <Select
            id="activity-form-participation"
            label="Participation type"
            fullWidth
            value={formState.participationType}
            onChange={(event) =>
              setFormState((prev) => ({
                ...prev,
                participationType: event.target.value,
              }))
            }
          >
            <option value="attendance">attendance</option>
            <option value="participation">participation</option>
            <option value="contribution">contribution</option>
            <option value="organizing">organizing</option>
          </Select>

          <div className="activity-modal-field">
            <Label htmlFor="activity-form-description" size="small">
              Description
            </Label>
            <TextArea
              id="activity-form-description"
              rows={3}
              placeholder="Summarize what you did or learned..."
              value={formState.description}
              onChange={(event) =>
                setFormState((prev) => ({
                  ...prev,
                  description: event.target.value,
                }))
              }
            />
          </div>

          <div className="activity-modal-actions">
            <Button
              type="button"
              variant="outline"
              size="small"
              onClick={() => saveActivity("Draft")}
            >
              Save as draft
            </Button>

            <Button type="submit" variant="primary" size="small">
              {editingActivityId !== null ? "Save & submit" : "Submit activity"}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
