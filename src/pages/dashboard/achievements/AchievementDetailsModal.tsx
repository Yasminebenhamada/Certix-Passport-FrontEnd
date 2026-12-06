import { Body } from "../../../components/ui/typography/Body";
import { Label } from "../../../components/ui/typography/Label";
import { Badge } from "../../../components/ui/global/Badge";
import { Button } from "../../../components/ui/global/Button";
import { Modal } from "../../../components/ui/global/Modal";
import { Alert } from "../../../components/ui/global/Alert";
import {
  getRecordStatusVariant,
  renderRecordStatusIcon,
} from "../shared/recordHelpers";
import type { AchievementRecord } from "./achievements.data";

interface AchievementDetailsModalProps {
  achievement: AchievementRecord | null;
  onClose: () => void;
  onEdit: (record: AchievementRecord) => void;
  onResubmit: (record: AchievementRecord) => void;
}

export function AchievementDetailsModal({
  achievement,
  onClose,
  onEdit,
  onResubmit,
}: AchievementDetailsModalProps) {
  return (
    <Modal
      open={achievement !== null}
      onClose={onClose}
      title={achievement?.title ?? "Achievement record"}
      width="460px"
    >
      {achievement && (
        <div className="achievement-modal-stack">
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <Badge
              variant={getRecordStatusVariant(achievement.status)}
              size="small"
            >
              {renderRecordStatusIcon(achievement.status)}
              {achievement.status}
            </Badge>
            <span className="achievement-record-category">
              {achievement.category}
            </span>
          </div>

          {achievement.status === "Rejected" &&
            achievement.rejectionReason && (
              <Alert variant="error" title="Review feedback">
                {achievement.rejectionReason}
              </Alert>
            )}

          <div className="achievement-modal-meta-grid">
            <div className="achievement-modal-meta-item">
              <span className="achievement-modal-meta-label">Organization</span>
              <Body size="small">{achievement.organization}</Body>
            </div>

            <div className="achievement-modal-meta-item">
              <span className="achievement-modal-meta-label">Date</span>
              <Body size="small">{achievement.date}</Body>
            </div>
          </div>

          <div className="achievement-modal-field">
            <Label size="small">Description</Label>
            <Body size="small">{achievement.description}</Body>
          </div>

          <div className="achievement-modal-actions">
            {achievement.status !== "Verified" && (
              <Button
                type="button"
                variant="outline"
                size="small"
                onClick={() => onEdit(achievement)}
              >
                Edit
              </Button>
            )}

            {achievement.status === "Rejected" && (
              <Button
                type="button"
                variant="primary"
                size="small"
                onClick={() => onResubmit(achievement)}
              >
                Resubmit
              </Button>
            )}

            <Button
              type="button"
              variant="secondary"
              size="small"
              onClick={onClose}
            >
              Close
            </Button>
          </div>
        </div>
      )}
    </Modal>
  );
}
