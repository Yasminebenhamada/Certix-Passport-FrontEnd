import { Check } from "lucide-react";
import { Title } from "../../../components/ui/typography/Title";
import { Card } from "../../../components/ui/global/Card";
import { Badge } from "../../../components/ui/global/Badge";
import type { VerifiedRecord } from "./passport.data";

interface PassportRecordCardProps {
  record: VerifiedRecord;
  onSelect: (record: VerifiedRecord) => void;
}

export function PassportRecordCard({
  record,
  onSelect,
}: PassportRecordCardProps) {
  return (
    <Card className="passport-record-card" onClick={() => onSelect(record)}>
      <span className="passport-record-meta">
        {record.type} • {record.date}
      </span>

      <Title size="small">{record.title}</Title>

      <span className="passport-record-org">{record.organization}</span>

      <Badge variant="success" size="small" className="passport-record-badge">
        <Check size={12} aria-hidden="true" />
        Verified
      </Badge>
    </Card>
  );
}
