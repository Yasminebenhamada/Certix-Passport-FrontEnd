
import { useMemo, useState } from "react";
//import "../../styles/achievements.css";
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
    return achievements.filter((item) => {
      const matchesSearch =
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.description.toLowerCase().includes(search.toLowerCase());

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

    setSelectedIds([]);
    setShowAssign(false);
    setAssignmentIds([]);
  };

  return (
    <div className="achievements-page">
      <div className="achievements-heading">
        <div>
          <h1>Achievements</h1>
          <p>Discover, manage and assign achievements.</p>
        </div>

        <button
          className="assign-main-btn"
          disabled={selectedIds.length === 0}
          onClick={() => openAssignment(selectedIds)}
        >
          + Bulk Assign ({selectedIds.length})
        </button>
      </div>

      <div className="achievement-stats">
        <div className="achievement-stat">
          <span>Total Achievements</span>
          <strong>{achievements.length}</strong>
        </div>

        <div className="achievement-stat">
          <span>Earned</span>
          <strong>
            {achievements.filter((a) => a.status === "earned").length}
          </strong>
        </div>

        <div className="achievement-stat">
          <span>Verified</span>
          <strong>
            {achievements.filter((a) => a.verified).length}
          </strong>
        </div>
      </div>

      <div className="achievement-filters">
        <input
          type="text"
          placeholder="Search achievements..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
        >
          <option value="All">All categories</option>
          <option value="Learning">Learning</option>
          <option value="Teamwork">Teamwork</option>
          <option value="Creativity">Creativity</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="All">All statuses</option>
          <option value="earned">Earned</option>
          <option value="locked">Locked</option>
        </select>
      </div>

      <div className="achievement-grid">
        {filteredAchievements.map((item) => (
          <div className="achievement-card" key={item.id}>
            <div className="achievement-card-top">
              <input
                type="checkbox"
                checked={selectedIds.includes(item.id)}
                onChange={() => toggleSelection(item.id)}
                aria-label={`Select ${item.title}`}
              />

              <span className={`achievement-status ${item.status}`}>
                {item.status === "earned" ? "Earned" : "Locked"}
              </span>
            </div>

          
            <h3>{item.title}</h3>
            <p>{item.description}</p>

            {item.verified && (
              <span className="verified-badge">
                ✓ Verified achievement
              </span>
            )}

            <div className="achievement-progress">
              <div className="progress-label">
                <span>Progress</span>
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
              <button
                className="details-btn"
                onClick={() => setDetails(item)}
              >
                View details
              </button>

              <button
                className="assign-btn"
                onClick={() => openAssignment([item.id])}
              >
                Assign
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredAchievements.length === 0 && (
        <div className="achievement-empty">
          No achievements found.
        </div>
      )}

      {details && (
        <div className="achievement-overlay" onClick={() => setDetails(null)}>
          <div
            className="achievement-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setDetails(null)}
            >
              ×
            </button>

          
            <h2>{details.title}</h2>
            <p>{details.description}</p>

            <div className="detail-row">
              <span>Category</span>
              <strong>{details.category}</strong>
            </div>

            <div className="detail-row">
              <span>Status</span>
              <strong>{details.status}</strong>
            </div>

            <div className="detail-row">
              <span>Verification</span>
              <strong>{details.verified ? "Verified ✓" : "Not verified"}</strong>
            </div>

            <div className="detail-row">
              <span>Assigned users</span>
              <strong>
                {details.assignedTo.length
                  ? details.assignedTo.join(", ")
                  : "No users assigned"}
              </strong>
            </div>
          </div>
        </div>
      )}

      {showAssign && (
        <div
          className="achievement-overlay"
          onClick={() => setShowAssign(false)}
        >
          <div
            className="achievement-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setShowAssign(false)}
            >
              ×
            </button>

            <h2>Assign Achievement</h2>
            <p>
              Select the users who will receive{" "}
              {assignmentIds.length > 1
                ? "these achievements"
                : "this achievement"}.
            </p>

            <div className="user-selection">
              {users.map((user) => (
                <label key={user}>
                  <input
                    type="checkbox"
                    checked={selectedUsers.includes(user)}
                    onChange={() => toggleUser(user)}
                  />
                  {user}
                </label>
              ))}
            </div>

            <button
              className="assign-main-btn modal-assign-btn"
              disabled={selectedUsers.length === 0}
              onClick={confirmAssignment}
            >
              Confirm Assignment
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
