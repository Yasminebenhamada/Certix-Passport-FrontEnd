import { Check } from "lucide-react";
import { Title } from "../../../components/ui/typography/Title";
import { Card } from "../../../components/ui/global/Card";
import { Avatar } from "../../../components/ui/global/Avatar";
import { Badge } from "../../../components/ui/global/Badge";

interface PassportProfileCardProps {
  name: string;
  program: string;
  institution: string;
  verifiedCount: number;
}

export function PassportProfileCard({
  name,
  program,
  institution,
  verifiedCount,
}: PassportProfileCardProps) {
  return (
    <Card className="passport-profile-card">
      <div className="passport-profile-main">
        <Avatar name={name} size="large" />

        <div className="passport-profile-info">
          <Title size="medium">{name}</Title>
          <span className="passport-profile-meta">{program}</span>
          <span className="passport-profile-meta">{institution}</span>
        </div>
      </div>

      <Badge variant="success" size="medium" className="passport-verified-pill">
        <Check size={14} aria-hidden="true" />
        {verifiedCount} verified
      </Badge>
    </Card>
  );
}
