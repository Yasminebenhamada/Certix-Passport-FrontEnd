import { Award } from "lucide-react";
import { Title } from "../../../components/ui/typography/Title";
import { Body } from "../../../components/ui/typography/Body";
import { Card } from "../../../components/ui/global/Card";
import { Badge } from "../../../components/ui/global/Badge";
import {
  getRecordStatusVariant,
  renderRecordStatusIcon,
} from "../shared/recordHelpers";
import type { CertificationRecord } from "./certifications.data";

interface CertificationCardProps {
  certification: CertificationRecord;
  onView: (cert: CertificationRecord) => void;
  onEdit: (cert: CertificationRecord) => void;
  onResubmit: (cert: CertificationRecord) => void;
}

export function CertificationCard({
  certification,
  onView,
  onEdit,
  onResubmit,
}: CertificationCardProps) {
  return (
    <Card className="certification-record-card">
      <div className="certification-record-top">
        <div className="certification-record-icon" aria-hidden="true">
          <Award size={18} />
        </div>

        <div className="certification-record-heading">
          <Title size="small">{certification.title}</Title>
          <span className="certification-record-category">
            {certification.category}
          </span>
        </div>

        <Badge
          variant={getRecordStatusVariant(certification.status)}
          size="small"
        >
          {renderRecordStatusIcon(certification.status)}
          {certification.status}
        </Badge>
      </div>

      <div className="certification-record-details">
        <Body size="small">{certification.organization}</Body>
        <span className="certification-record-date">{certification.date}</span>
      </div>

      <div className="certification-mini-preview">
        <span className="certification-mini-kicker">
          Certificate of Completion
        </span>
        <span className="certification-mini-org">
          {certification.organization}
        </span>
        <span className="certification-mini-credential">
          Credential — {certification.credentialId || "—"}
        </span>
        <span className="certification-mini-seal" aria-hidden="true">
          <Award size={14} />
        </span>
      </div>

      <div className="certification-record-actions">
        <button type="button" onClick={() => onView(certification)}>
          View record
        </button>

        {certification.status !== "Verified" && (
          <button type="button" onClick={() => onEdit(certification)}>
            Edit
          </button>
        )}

        {certification.status === "Rejected" && (
          <button type="button" onClick={() => onResubmit(certification)}>
            Resubmit
          </button>
        )}
      </div>
    </Card>
  );
}
