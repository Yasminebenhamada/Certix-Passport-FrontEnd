import { useMemo, useState, type FormEvent } from "react";
import { Activity as ActivityIcon, Search, Upload } from "lucide-react";
import { Title } from "../../../components/ui/typography/Title";
import { Body } from "../../../components/ui/typography/Body";
import { Label } from "../../../components/ui/typography/Label";
import { Card } from "../../../components/ui/global/Card";
import { Button } from "../../../components/ui/global/Button";
import { Input } from "../../../components/ui/global/Input";
import { Select } from "../../../components/ui/global/Select";
import { useToast } from "../../../components/ui/global/Toast";
import {
  RECORD_STATUS_FILTERS,
  formatDisplayDate,
  type RecordStatusFilter,
} from "../shared/recordHelpers";
import {
  activityCategories,
  emptyActivityForm,
  initialActivities,
  type ActivityFormState,
  type ActivityRecord,
} from "./activities.data";
import { ActivityCard } from "./ActivityCard";
import { ActivityDetailsModal } from "./ActivityDetailsModal";
import { ActivityFormModal } from "./ActivityFormModal";

export default function ActivitiesPage() {
  const { showToast } = useToast();

  const [activities, setActivities] =
    useState<ActivityRecord[]>(initialActivities);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState<"newest" | "oldest">("newest");
  const [activeFilter, setActiveFilter] = useState<RecordStatusFilter>("All");

  const [viewingActivity, setViewingActivity] =
    useState<ActivityRecord | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingActivityId, setEditingActivityId] = useState<number | null>(
    null
  );
  const [formState, setFormState] =
    useState<ActivityFormState>(emptyActivityForm);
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

  const getStatusCount = (status: RecordStatusFilter) => {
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
    setFormState(emptyActivityForm);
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
      <div className="activities-page-header">
        <div className="activities-page-heading">
          <Title size="large">Activities</Title>
          <Body size="small">
            Track your workshops, talks, community events, and campus
            participation.
          </Body>
        </div>
      </div>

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
            {activityCategories.map((item) => (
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

        <div className="activities-status-filters">
          {RECORD_STATUS_FILTERS.map((status) => (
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

        {filteredActivities.length > 0 ? (
          <div className="activities-grid">
            {filteredActivities.map((activity) => (
              <ActivityCard
                key={activity.id}
                activity={activity}
                onView={setViewingActivity}
                onEdit={openEditModal}
                onResubmit={handleResubmit}
              />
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

      <ActivityDetailsModal
        activity={viewingActivity}
        onClose={() => setViewingActivity(null)}
        onEdit={openEditModal}
        onResubmit={handleResubmit}
      />

      <ActivityFormModal
        open={isFormOpen}
        isEditing={editingActivityId !== null}
        formState={formState}
        setFormState={setFormState}
        formError={formError}
        onClose={closeFormModal}
        onSaveDraft={() => saveActivity("Draft")}
        onSubmit={handleFormSubmit}
      />
    </div>
  );
}
