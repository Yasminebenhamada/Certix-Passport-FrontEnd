import { Calendar } from "lucide-react";
import { Title } from "../../../components/ui/typography/Title";
import { Body } from "../../../components/ui/typography/Body";
import { Card } from "../../../components/ui/global/Card";
import { Badge } from "../../../components/ui/global/Badge";
import {
  getRecordStatusVariant,
  renderRecordStatusIcon,
} from "../shared/recordHelpers";
import type { ActivityRecord } from "./activities.data";

interface ActivityCardProps {
  activity: ActivityRecord;
  onView: (activity: ActivityRecord) => void;
  onEdit: (activity: ActivityRecord) => void;
  onResubmit: (activity: ActivityRecord) => void;
}

export function ActivityCard({
  activity,
  onView,
  onEdit,
  onResubmit,
}: ActivityCardProps) {
  return (
    <Card className="activity-record-card">
      <div className="activity-record-top">
        <div className="activity-record-icon" aria-hidden="true">
          <Calendar size={18} />
        </div>

        <div className="activity-record-heading">
          <Title size="small">{activity.title}</Title>
          <span className="activity-record-category">{activity.category}</span>
        </div>

        <Badge variant={getRecordStatusVariant(activity.status)} size="small">
          {renderRecordStatusIcon(activity.status)}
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
        <button type="button" onClick={() => onView(activity)}>
          View record
        </button>

        {activity.status !== "Verified" && (
          <button type="button" onClick={() => onEdit(activity)}>
            Edit
          </button>
        )}

        {activity.status === "Rejected" && (
          <button type="button" onClick={() => onResubmit(activity)}>
            Resubmit
          </button>
        )}
      </div>
    </Card>
  );
}
