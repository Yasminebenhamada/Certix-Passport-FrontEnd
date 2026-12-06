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
import type { ActivityRecord } from "./activities.data";

interface ActivityDetailsModalProps {
  activity: ActivityRecord | null;
  onClose: () => void;
  onEdit: (activity: ActivityRecord) => void;
  onResubmit: (activity: ActivityRecord) => void;
}

export function ActivityDetailsModal({
  activity,
  onClose,
  onEdit,
  onResubmit,
}: ActivityDetailsModalProps) {
  return (
    <Modal
      open={activity !== null}
      onClose={onClose}
      title={activity?.title ?? "Activity record"}
      width="460px"
    >
      {activity && (
        <div className="activity-modal-stack">
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <Badge
              variant={getRecordStatusVariant(activity.status)}
              size="small"
            >
              {renderRecordStatusIcon(activity.status)}
              {activity.status}
            </Badge>
            <span className="activity-record-category">
              {activity.category}
            </span>
          </div>

          {activity.status === "Rejected" && activity.rejectionReason && (
            <Alert variant="error" title="Review feedback">
              {activity.rejectionReason}
            </Alert>
          )}

          <div className="activity-modal-meta-grid">
            <div className="activity-modal-meta-item">
              <span className="activity-modal-meta-label">Organization</span>
              <Body size="small">{activity.organization}</Body>
            </div>

            <div className="activity-modal-meta-item">
              <span className="activity-modal-meta-label">Date</span>
              <Body size="small">{activity.date}</Body>
            </div>

            <div className="activity-modal-meta-item">
              <span className="activity-modal-meta-label">Participation</span>
              <Body size="small">{activity.participationType}</Body>
            </div>

            <div className="activity-modal-meta-item">
              <span className="activity-modal-meta-label">Submission</span>
              <Body size="small">{activity.submissionState}</Body>
            </div>
          </div>

          <div className="activity-modal-field">
            <Label size="small">Description</Label>
            <Body size="small">{activity.description}</Body>
          </div>

          <div className="activity-modal-actions">
            {activity.status !== "Verified" && (
              <Button
                type="button"
                variant="outline"
                size="small"
                onClick={() => onEdit(activity)}
              >
                Edit
              </Button>
            )}

            {activity.status === "Rejected" && (
              <Button
                type="button"
                variant="primary"
                size="small"
                onClick={() => onResubmit(activity)}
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
