import { Check } from "lucide-react";
import { Body } from "../../../components/ui/typography/Body";
import { Badge } from "../../../components/ui/global/Badge";
import { Button } from "../../../components/ui/global/Button";
import { Modal } from "../../../components/ui/global/Modal";
import type { VerifiedRecord } from "./passport.data";

interface PassportDetailsModalProps {
  record: VerifiedRecord | null;
  onClose: () => void;
}

export function PassportDetailsModal({
  record,
  onClose,
}: PassportDetailsModalProps) {
  return (
    <Modal
      open={record !== null}
      onClose={onClose}
      title={record?.title ?? "Verified record"}
      width="440px"
    >
      {record && (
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
              <Body size="small">{record.type}</Body>
            </div>

            <div className="passport-modal-meta-item">
              <span className="passport-modal-meta-label">Date</span>
              <Body size="small">{record.date}</Body>
            </div>

            <div className="passport-modal-meta-item">
              <span className="passport-modal-meta-label">Organization</span>
              <Body size="small">{record.organization}</Body>
            </div>
          </div>

          <Body size="small">{record.description}</Body>

          <Button
            type="button"
            variant="secondary"
            size="small"
            onClick={onClose}
          >
            Close
          </Button>
        </div>
      )}
    </Modal>
  );
}
