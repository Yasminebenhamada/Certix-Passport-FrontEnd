import { Link } from "react-router-dom";
import { Title } from "../../../components/ui/typography/Title";
import { Body } from "../../../components/ui/typography/Body";
import { Card } from "../../../components/ui/global/Card";
import { sectionGuides } from "./help.data";

export function HelpSectionGuide() {
  return (
    <section id="help-section-guide" className="help-section">
      <div className="help-section-header">
        <Title size="medium">What goes where?</Title>
        <Body size="small">
          Choose the section that describes the record—not the evidence you
          attach.
        </Body>
      </div>

      <div className="help-grid-3">
        {sectionGuides.map(({ title, description, tip, to, Icon }) => (
          <Card key={title} className="help-card">
            <div className="help-card-icon" aria-hidden="true">
              <Icon size={18} />
            </div>

            <Title size="small">{title}</Title>
            <p className="help-card-copy">{description}</p>
            <p className="help-card-tip">{tip}</p>

            <Link to={to} className="help-card-link">
              Go to {title}
            </Link>
          </Card>
        ))}
      </div>
    </section>
  );
}
