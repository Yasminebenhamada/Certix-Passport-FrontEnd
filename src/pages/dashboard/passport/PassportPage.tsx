import { useMemo, useState } from "react";
import { Check } from "lucide-react";
import { Title } from "../../../components/ui/typography/Title";
import { Body } from "../../../components/ui/typography/Body";
import { Card } from "../../../components/ui/global/Card";
import { Avatar } from "../../../components/ui/global/Avatar";
import { Badge } from "../../../components/ui/global/Badge";
import { Modal } from "../../../components/ui/global/Modal";
import { Button } from "../../../components/ui/global/Button";

type PassportRecordType =
  | "achievement"
  | "certification"
  | "experience"
  | "activity";

type PassportFilter = "all" | PassportRecordType;

type VerifiedRecord = {
  id: number;
  type: PassportRecordType;
  date: string;
  title: string;
  organization: string;
  description: string;
};

const filterOptions: PassportFilter[] = [
  "all",
  "achievement",
  "certification",
  "experience",
  "activity",
];

const verifiedRecords: VerifiedRecord[] = [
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

export default function PassportPage() {
  const [activeFilter, setActiveFilter] = useState<PassportFilter>("all");
  const [selectedRecord, setSelectedRecord] = useState<VerifiedRecord | null>(
    null
  );

  const filteredRecords = useMemo(() => {
    if (activeFilter === "all") return verifiedRecords;
    return verifiedRecords.filter((record) => record.type === activeFilter);
  }, [activeFilter]);

  return (
    <div className="passport-page">
      {/* Profile summary card */}
      <Card className="passport-profile-card">
        <div className="passport-profile-main">
          <Avatar name="Bayrem Agrebi" size="large" />

          <div className="passport-profile-info">
            <Title size="medium">Bayrem Agrebi</Title>
            <span className="passport-profile-meta">
              Computer Science BSc • Year 3
            </span>
            <span className="passport-profile-meta">
              University of Carthage • Innovate Club
            </span>
          </div>
        </div>

        <Badge
          variant="success"
          size="medium"
          className="passport-verified-pill"
        >
          <Check size={14} aria-hidden="true" />
          27 verified
        </Badge>
      </Card>

      {/* Filter pills */}
      <div className="passport-filters" role="group" aria-label="Filter records">
        {filterOptions.map((filter) => (
          <button
            key={filter}
            type="button"
            className={`passport-filter-pill ${
              activeFilter === filter ? "passport-filter-pill--active" : ""
            }`}
            onClick={() => setActiveFilter(filter)}
            aria-pressed={activeFilter === filter}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Verified records list */}
      <div className="passport-records-list">
        {filteredRecords.map((record) => (
          <Card
            key={record.id}
            className="passport-record-card"
            onClick={() => setSelectedRecord(record)}
          >
            <span className="passport-record-meta">
              {record.type} • {record.date}
            </span>

            <Title size="small">{record.title}</Title>

            <span className="passport-record-org">{record.organization}</span>

            <Badge
              variant="success"
              size="small"
              className="passport-record-badge"
            >
              <Check size={12} aria-hidden="true" />
              Verified
            </Badge>
          </Card>
        ))}
      </div>

      {/* Record details modal */}
      <Modal
        open={selectedRecord !== null}
        onClose={() => setSelectedRecord(null)}
        title={selectedRecord?.title ?? "Verified record"}
        width="440px"
      >
        {selectedRecord && (
          <div className="passport-modal-stack">
            <div>
              <Badge
                variant="success"
                size="small"
                className="passport-record-badge"
              >
                <Check size={12} aria-hidden="true" />
                Verified
              </Badge>
            </div>

            <div className="passport-modal-meta-grid">
              <div className="passport-modal-meta-item">
                <span className="passport-modal-meta-label">Section</span>
                <Body size="small">{selectedRecord.type}</Body>
              </div>

              <div className="passport-modal-meta-item">
                <span className="passport-modal-meta-label">Date</span>
                <Body size="small">{selectedRecord.date}</Body>
              </div>

              <div className="passport-modal-meta-item">
                <span className="passport-modal-meta-label">Organization</span>
                <Body size="small">{selectedRecord.organization}</Body>
              </div>
            </div>

            <Body size="small">{selectedRecord.description}</Body>

            <Button
              type="button"
              variant="secondary"
              size="small"
              onClick={() => setSelectedRecord(null)}
            >
              Close
            </Button>
          </div>
        )}
      </Modal>
    </div>
  );
}
