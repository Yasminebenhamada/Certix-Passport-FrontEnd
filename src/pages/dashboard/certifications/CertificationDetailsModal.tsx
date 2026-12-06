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
import type { CertificationRecord } from "./certifications.data";

interface CertificationDetailsModalProps {
  certification: CertificationRecord | null;
  onClose: () => void;
  onEdit: (cert: CertificationRecord) => void;
  onResubmit: (cert: CertificationRecord) => void;
}

export function CertificationDetailsModal({
  certification,
  onClose,
  onEdit,
  onResubmit,
}: CertificationDetailsModalProps) {
  return (
    <Modal
      open={certification !== null}
      onClose={onClose}
      title={certification?.title ?? "Certification record"}
      width="460px"
    >
      {certification && (
        <div className="certification-modal-stack">
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <Badge
              variant={getRecordStatusVariant(certification.status)}
              size="small"
            >
              {renderRecordStatusIcon(certification.status)}
              {certification.status}
            </Badge>
            <span className="certification-record-category">
              {certification.category}
            </span>
          </div>

          {certification.status === "Rejected" &&
            certification.rejectionReason && (
              <Alert variant="error" title="Review feedback">
                {certification.rejectionReason}
              </Alert>
            )}

          <div className="certification-modal-meta-grid">
            <div className="certification-modal-meta-item">
              <span className="certification-modal-meta-label">
                Issuing organization
              </span>
              <Body size="small">{certification.organization}</Body>
            </div>

            <div className="certification-modal-meta-item">
              <span className="certification-modal-meta-label">Issue date</span>
              <Body size="small">{certification.date}</Body>
            </div>

            <div className="certification-modal-meta-item">
              <span className="certification-modal-meta-label">
                Credential ID
              </span>
              <Body size="small">{certification.credentialId || "—"}</Body>
            </div>

            <div className="certification-modal-meta-item">
              <span className="certification-modal-meta-label">
                Credential link
              </span>
              <Body size="small">
                {certification.credentialUrl ? (
                  <a
                    href={certification.credentialUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Verify credential
                  </a>
                ) : (
                  "Not provided"
                )}
              </Body>
            </div>
          </div>

          <div className="certification-modal-field">
            <Label size="small">Description</Label>
            <Body size="small">{certification.description}</Body>
          </div>

          <div className="certification-modal-actions">
            {certification.status !== "Verified" && (
              <Button
                type="button"
                variant="outline"
                size="small"
                onClick={() => onEdit(certification)}
              >
                Edit
              </Button>
            )}

            {certification.status === "Rejected" && (
              <Button
                type="button"
                variant="primary"
                size="small"
                onClick={() => onResubmit(certification)}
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
