import { useState } from "react";
import { Link } from "react-router-dom";
import {
  BookOpen,
  ExternalLink,
  Send,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import { Title } from "../../../components/ui/typography/Title";
import { Body } from "../../../components/ui/typography/Body";
import { Card } from "../../../components/ui/global/Card";
import { Button } from "../../../components/ui/global/Button";
import { helpNavItems, type HelpTabId } from "./help.data";
import { HelpSectionGuide } from "./HelpSectionGuide";
import { HelpFaqSection } from "./HelpFaqSection";
import { HelpContactSection } from "./HelpContactSection";

export default function HelpPage() {
  const [activeTab, setActiveTab] = useState<HelpTabId>("getting-started");

  const scrollToSection = (id: HelpTabId) => {
    setActiveTab(id);
    const el = document.getElementById(`help-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className="help-page">
      <div className="help-banner">
        <div className="help-banner-text">
          <Title size="medium">Need a hand from your club?</Title>
          <Body size="small">
            Start with the guides below, or find the right administrator for
            your question.
          </Body>
        </div>

        <Button
          type="button"
          variant="outline"
          size="medium"
          onClick={() => scrollToSection("contact")}
        >
          <ExternalLink size={16} />
          Contact administrators
        </Button>
      </div>

      <nav className="help-nav" aria-label="Help sections">
        {helpNavItems.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`help-nav-item ${
              activeTab === item.id ? "help-nav-item--active" : ""
            }`}
            onClick={() => scrollToSection(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <section id="help-getting-started" className="help-section">
        <div className="help-section-header">
          <Title size="medium">Getting started</Title>
        </div>

        <div className="help-grid-2">
          <Card className="help-card">
            <div className="help-card-icon" aria-hidden="true">
              <UserCheck size={18} />
            </div>

            <Title size="small">1. Make your profile yours</Title>

            <p className="help-card-copy">
              Open Settings and complete your name, university, study program,
              year, and club. Add a profile photo, save your changes, and review
              your privacy choices.
            </p>

            <p className="help-card-tip">
              Tip: use the same name shown on your supporting evidence.
            </p>

            <Link to="/dashboard/settings" className="help-card-link">
              Complete my profile
            </Link>
          </Card>

          <Card className="help-card">
            <div className="help-card-icon" aria-hidden="true">
              <BookOpen size={18} />
            </div>

            <Title size="small">2. Explore your digital passport</Title>

            <p className="help-card-copy">
              My Digital Passport brings your journey together. Use the sidebar
              to add records in the right section, then return to your passport
              to review your story.
            </p>

            <p className="help-card-tip">
              Only approved records belong on a shared passport. Check privacy
              settings before sharing.
            </p>

            <Link to="/dashboard/passport" className="help-card-link">
              Open my digital passport
            </Link>
          </Card>
        </div>
      </section>

      <HelpSectionGuide />

      <section id="help-submission" className="help-section">
        <div className="help-section-header">
          <Title size="medium">Submission &amp; Verification</Title>
        </div>

        <div className="help-grid-2">
          <Card id="help-verification" className="help-card">
            <div className="help-card-icon" aria-hidden="true">
              <Send size={18} />
            </div>
            <Title size="small">How submission works</Title>
            <p className="help-card-copy">
              You can save any record as a Draft while gathering details, then
              submit it when ready. Once submitted, its status becomes Pending
              until a club reviewer checks your supporting details.
            </p>
          </Card>

          <Card className="help-card">
            <div className="help-card-icon" aria-hidden="true">
              <ShieldCheck size={18} />
            </div>
            <Title size="small">Verification standards</Title>
            <p className="help-card-copy">
              Reviewers verify the event title, organization, date, and your
              participation role. If something is unclear, you will receive
              feedback and can edit and resubmit right away.
            </p>
          </Card>
        </div>
      </section>

      <section id="help-badges" className="help-section">
        <div className="help-section-header">
          <Title size="medium">Badges &amp; Milestones</Title>
        </div>

        <Card className="help-card">
          <p className="help-card-copy">
            Badges recognize consistent participation across workshops,
            leadership, and projects. Once your required records reach{" "}
            <strong>Verified</strong> status, eligible badges appear on your
            Badges &amp; Milestones page and can be featured on your Digital
            Passport.
          </p>
        </Card>
      </section>

      <HelpFaqSection />

      <HelpContactSection />
    </div>
  );
}
