import { Trophy } from "lucide-react";
import { Title } from "../../../components/ui/typography/Title";
import { Body } from "../../../components/ui/typography/Body";
import { Card } from "../../../components/ui/global/Card";
import { Badge } from "../../../components/ui/global/Badge";
import {
  getRecordStatusVariant,
  renderRecordStatusIcon,
} from "../shared/recordHelpers";
import type { AchievementRecord } from "./achievements.data";

interface AchievementCardProps {
  achievement: AchievementRecord;
  onView: (record: AchievementRecord) => void;
  onEdit: (record: AchievementRecord) => void;
  onResubmit: (record: AchievementRecord) => void;
}

export function AchievementCard({
  achievement,
  onView,
  onEdit,
  onResubmit,
}: AchievementCardProps) {
  return (
    <Card className="achievement-record-card">
      <div className="achievement-record-top">
        <div className="achievement-record-icon" aria-hidden="true">
          <Trophy size={18} />
        </div>

        <div className="achievement-record-heading">
          <Title size="small">{achievement.title}</Title>
          <span className="achievement-record-category">
            {achievement.category}
          </span>
        </div>

        <Badge
          variant={getRecordStatusVariant(achievement.status)}
          size="small"
        >
          {renderRecordStatusIcon(achievement.status)}
          {achievement.status}
        </Badge>
      </div>

      <div className="achievement-record-details">
        <Body size="small">{achievement.organization}</Body>
        <span className="achievement-record-date">{achievement.date}</span>
      </div>

      <div className="achievement-record-actions">
        <button type="button" onClick={() => onView(achievement)}>
          View record
        </button>

        {achievement.status !== "Verified" && (
          <button type="button" onClick={() => onEdit(achievement)}>
            Edit
          </button>
        )}

        {achievement.status === "Rejected" && (
          <button type="button" onClick={() => onResubmit(achievement)}>
            Resubmit
          </button>
        )}
      </div>
    </Card>
  );
}
