import { useMemo, useState } from "react";
import { Plus, Search, Trophy } from "lucide-react";
import { Title } from "../../components/ui/typography/Title";
import { Body } from "../../components/ui/typography/Body";
import { Label } from "../../components/ui/typography/Label";
import { Card } from "../../components/ui/global/Card";
import { Button } from "../../components/ui/global/Button";
import { Input } from "../../components/ui/global/Input";
import { Select } from "../../components/ui/global/Select";
import { Badge } from "../../components/ui/global/Badge";
import { Modal } from "../../components/ui/global/Modal";
import { Checkbox } from "../../components/ui/global/Checkbox";
import { useToast } from "../../components/ui/global/Toast";
import "./Achievements.css";

type Achievement = {
  id: number;
  title: string;
  description: string;
  category: string;
  verified: boolean;
  status: "earned" | "locked";
  progress: number;
  assignedTo: string[];
};

const initialAchievements: Achievement[] = [
  {
    id: 1,
    title: "First Steps",
    description: "Complete your first learning experience.",
    category: "Learning",
    verified: true,
    status: "earned",
    progress: 100,
    assignedTo: ["Ahmed"],
  },
  {
    id: 2,
    title: "Team Player",
    description: "Participate in a collaborative project.",
    category: "Teamwork",
    verified: true,
    status: "earned",
    progress: 100,
    assignedTo: [],
  },
  {
    id: 3,
    title: "Knowledge Seeker",
    description: "Complete five learning activities.",
    category: "Learning",
    verified: false,
    status: "locked",
    progress: 60,
    assignedTo: [],
  },
  {
    id: 4,
    title: "Creative Mind",
    description: "Submit your first personal project.",
    category: "Creativity",
    verified: false,
    status: "locked",
    progress: 30,
    assignedTo: [],
  },
];

const users = ["Ahmed", "Sara", "Youssef", "Mariem"];

export default function AchievementsPage() {
  const { showToast } = useToast();

  const [achievements, setAchievements] =
    useState<Achievement[]>(initialAchievements);

  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [details, setDetails] = useState<Achievement | null>(null);

  const [assignmentIds, setAssignmentIds] = useState<number[]>([]);
  const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
  const [showAssign, setShowAssign] = useState(false);

  const filteredAchievements = useMemo(() => {
    const query = search.trim().toLowerCase();

    return achievements.filter((item) => {
      const matchesSearch =
        !query ||
        item.title.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query);

      const matchesCategory =
        categoryFilter === "All" || item.category === categoryFilter;

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      return matchesSearch && matchesCategory && matchesStatus;
    });
  }, [achievements, search, categoryFilter, statusFilter]);

  const toggleSelection = (id: number) => {
    setSelectedIds((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const openAssignment = (ids: number[]) => {
    setAssignmentIds(ids);
    setSelectedUsers([]);
    setShowAssign(true);
  };

  const toggleUser = (name: string) => {
    setSelectedUsers((previous) =>
      previous.includes(name)
        ? previous.filter((user) => user !== name)
        : [...previous, name]
    );
  };

  const confirmAssignment = () => {
    if (selectedUsers.length === 0) return;

    setAchievements((previous) =>
      previous.map((item) =>
        assignmentIds.includes(item.id)
          ? {
              ...item,
              assignedTo: [
                ...new Set([...item.assignedTo, ...selectedUsers]),
              ],
            }
          : item
      )
    );

    showToast({
      title: "Achievement assigned",
      description: `Assigned to ${selectedUsers.join(", ")}.`,
      variant: "success",
    });

    setSelectedIds([]);
    setShowAssign(false);
    setAssignmentIds([]);
  };

  return (
    <div className="achievements-page">
      <div className="achievements-heading">
        <div className="achievements-heading-text">
          <Title size="large">Achievements</Title>
          <Body size="small">
            Discover, manage, and assign achievements across your workspace.
          </Body>
        </div>

        <Button
          type="button"
          variant="primary"
          size="medium"
          disabled={selectedIds.length === 0}
          onClick={() => openAssignment(selectedIds)}
        >
          <Plus size={16} />
          Bulk Assign ({selectedIds.length})
        </Button>
      </div>

      <div className="achievement-stats">
        <Card className="achievement-stat">
          <Body size="small">Total Achievements</Body>
          <strong>{achievements.length}</strong>
        </Card>

        <Card className="achievement-stat">
          <Body size="small">Earned</Body>
          <strong>
            {achievements.filter((a) => a.status === "earned").length}
          </strong>
        </Card>

        <Card className="achievement-stat">
          <Body size="small">Verified</Body>
          <strong>{achievements.filter((a) => a.verified).length}</strong>
        </Card>
      </div>

      <Card>
        <div className="achievement-filters">
          <div className="achievement-search">
            <Label htmlFor="achievementSearch">Search</Label>
            <div className="achievement-search-input">
              <Search size={16} aria-hidden="true" />
              <Input
                id="achievementSearch"
                type="search"
                size="medium"
                fullWidth
                placeholder="Search achievements..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <Select
            id="achievementCategory"
            label="Category"
            size="medium"
            fullWidth
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
          >
            <option value="All">All categories</option>
            <option value="Learning">Learning</option>
            <option value="Teamwork">Teamwork</option>
            <option value="Creativity">Creativity</option>
          </Select>

          <Select
            id="achievementStatus"
            label="Status"
            size="medium"
            fullWidth
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All statuses</option>
            <option value="earned">Earned</option>
            <option value="locked">Locked</option>
          </Select>
        </div>

        {filteredAchievements.length > 0 ? (
          <div className="achievement-grid">
            {filteredAchievements.map((item) => (
              <Card className="achievement-card" key={item.id}>
                <div className="achievement-card-top">
                  <Checkbox
                    label={item.category}
                    checked={selectedIds.includes(item.id)}
                    onChange={() => toggleSelection(item.id)}
                    aria-label={`Select ${item.title}`}
                  />

                  <div className="achievement-card-badges">
                    <Badge
                      variant={
                        item.status === "earned" ? "success" : "warning"
                      }
                      size="small"
                      dot
                    >
                      {item.status === "earned" ? "Earned" : "Locked"}
                    </Badge>

                    {item.verified && (
                      <Badge variant="primary" size="small">
                        Verified
                      </Badge>
                    )}
                  </div>
                </div>

                <Title size="small">{item.title}</Title>
                <Body size="small">{item.description}</Body>

                <div className="achievement-progress">
                  <div className="progress-label">
                    <Body size="small">Progress</Body>
                    <strong>{item.progress}%</strong>
                  </div>

                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{ width: `${item.progress}%` }}
                    />
                  </div>
                </div>

                <div className="achievement-card-actions">
                  <Button
                    type="button"
                    variant="outline"
                    size="small"
                    onClick={() => setDetails(item)}
                  >
                    View details
                  </Button>

                  <Button
                    type="button"
                    variant="primary"
                    size="small"
                    onClick={() => openAssignment([item.id])}
                  >
                    Assign
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="achievement-empty">
            <Trophy size={24} aria-hidden="true" />
            <Title size="small">No achievements found</Title>
            <Body size="small">
              Try adjusting your search or filter selection.
            </Body>
            <Button
              type="button"
              variant="secondary"
              size="small"
              onClick={() => {
                setSearch("");
                setCategoryFilter("All");
                setStatusFilter("All");
              }}
            >
              Clear filters
            </Button>
          </div>
        )}
      </Card>

      <Modal
        open={details !== null}
        onClose={() => setDetails(null)}
        title={details?.title ?? "Achievement details"}
        width="440px"
      >
        {details && (
          <div className="achievement-modal-stack">
            <Body size="small">{details.description}</Body>

            <div className="achievement-modal-meta-grid">
              <div className="achievement-modal-meta-item">
                <span className="achievement-modal-meta-label">Category</span>
                <Body size="small">{details.category}</Body>
              </div>

              <div className="achievement-modal-meta-item">
                <span className="achievement-modal-meta-label">Status</span>
                <Body size="small">{details.status}</Body>
              </div>

              <div className="achievement-modal-meta-item">
                <span className="achievement-modal-meta-label">
                  Verification
                </span>
                <Body size="small">
                  {details.verified ? "Verified" : "Not verified"}
                </Body>
              </div>

              <div className="achievement-modal-meta-item">
                <span className="achievement-modal-meta-label">
                  Assigned users
                </span>
                <Body size="small">
                  {details.assignedTo.length
                    ? details.assignedTo.join(", ")
                    : "No users assigned"}
                </Body>
              </div>
            </div>

            <Button
              type="button"
              variant="secondary"
              size="small"
              onClick={() => setDetails(null)}
            >
              Close
            </Button>
          </div>
        )}
      </Modal>

      <Modal
        open={showAssign}
        onClose={() => setShowAssign(false)}
        title="Assign Achievement"
        width="420px"
      >
        <div className="achievement-modal-stack">
          <Body size="small">
            Select the users who will receive{" "}
            {assignmentIds.length > 1
              ? "these achievements"
              : "this achievement"}
            .
          </Body>

          <div className="user-selection">
            {users.map((user) => (
              <div key={user} className="user-selection-item">
                <Checkbox
                  label={user}
                  checked={selectedUsers.includes(user)}
                  onChange={() => toggleUser(user)}
                />
              </div>
            ))}
          </div>

          <Button
            type="button"
            variant="primary"
            size="medium"
            fullWidth
            disabled={selectedUsers.length === 0}
            onClick={confirmAssignment}
          >
            Confirm Assignment
          </Button>
        </div>
      </Modal>
    </div>
  );
}
