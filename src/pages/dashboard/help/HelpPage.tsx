import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  Activity,
  Award,
  BookOpen,
  BriefcaseBusiness,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FolderKanban,
  Mail,
  Medal,
  Send,
  ShieldCheck,
  Trophy,
  UserCheck,
} from "lucide-react";
import { Title } from "../../../components/ui/typography/Title";
import { Body } from "../../../components/ui/typography/Body";
import { Label } from "../../../components/ui/typography/Label";
import { Card } from "../../../components/ui/global/Card";
import { Button } from "../../../components/ui/global/Button";
import { Input } from "../../../components/ui/global/Input";
import { Select } from "../../../components/ui/global/Select";
import { TextArea } from "../../../components/ui/global/TextArea";
import { Alert } from "../../../components/ui/global/Alert";
import { useToast } from "../../../components/ui/global/Toast";

type HelpTabId =
  | "getting-started"
  | "section-guide"
  | "submission"
  | "verification"
  | "badges"
  | "faq"
  | "contact";

const helpNavItems: { id: HelpTabId; label: string }[] = [
  { id: "getting-started", label: "Getting started" },
  { id: "section-guide", label: "Section guide" },
  { id: "submission", label: "Submission" },
  { id: "verification", label: "Verification" },
  { id: "badges", label: "Badges" },
  { id: "faq", label: "FAQ" },
  { id: "contact", label: "Contact" },
];

const sectionGuides = [
  {
    title: "Achievements",
    description:
      "Competitions, honors, dean's list awards, and milestone recognitions.",
    tip: "Include the issuing organization and date of recognition.",
    to: "/dashboard/achievements",
    Icon: Trophy,
  },
  {
    title: "Certifications",
    description:
      "Verified courses, technical credentials, and professional certificates.",
    tip: "Attach a credential ID or verification link when available.",
    to: "/dashboard/certifications",
    Icon: Award,
  },
  {
    title: "Experience",
    description:
      "Internships, club leadership roles, tutoring, and part-time positions.",
    tip: "Specify your role, organization, and start/end dates.",
    to: "/dashboard/experiences",
    Icon: BriefcaseBusiness,
  },
  {
    title: "Activities",
    description:
      "Workshops, talks, community meetups, and campus event participation.",
    tip: "Save drafts anytime and submit once attendance proof is ready.",
    to: "/dashboard/activities",
    Icon: Activity,
  },
  {
    title: "Personal Projects",
    description:
      "Open-source contributions, academic builds, and independent web apps.",
    tip: "Add a project preview image, skill tags, and repository link.",
    to: "/dashboard/projects",
    Icon: FolderKanban,
  },
  {
    title: "Badges & Milestones",
    description:
      "Club-issued badges and verified milestones unlocked across your journey.",
    tip: "Badges appear automatically once linked records are approved.",
    to: "/dashboard/badges",
    Icon: Medal,
  },
];

const faqItems = [
  {
    question: "How long does record verification take?",
    answer:
      "Club administrators typically review submitted records within 3 to 5 business days. You can track each item's status (Pending, Verified, or Rejected) directly from its section page.",
  },
  {
    question: "What should I do if a record is rejected?",
    answer:
      "Open the rejected record to read the reviewer's feedback, click Edit to update details or attach clearer supporting evidence, and click Resubmit to send it back for review.",
  },
  {
    question: "Which records appear on my shared Digital Passport?",
    answer:
      "Only verified and approved records are included on your public Digital Passport. Drafts and pending items remain private to your workspace.",
  },
  {
    question: "Can I update my name or club information later?",
    answer:
      "Yes. Visit Settings to update your profile photo, display name, university, study program, and privacy preferences at any time.",
  },
];

export default function HelpPage() {
  const { showToast } = useToast();
  const [activeTab, setActiveTab] = useState<HelpTabId>("getting-started");
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const [contactTopic, setContactTopic] = useState("verification");
  const [contactSubject, setContactSubject] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [contactError, setContactError] = useState<string | null>(null);

  const scrollToSection = (id: HelpTabId) => {
    setActiveTab(id);
    const el = document.getElementById(`help-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleContactSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!contactSubject.trim() || !contactMessage.trim()) {
      setContactError("Please enter both a subject and a message.");
      return;
    }

    setContactError(null);
    setContactSubject("");
    setContactMessage("");
    showToast({
      title: "Message sent",
      description:
        "Your question has been routed to your club administrators.",
      variant: "success",
    });
  };

  return (
    <div className="help-page">
      {/* Top banner */}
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

      {/* Section navigation */}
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

      {/* Getting started */}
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

      {/* Section guide */}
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

      {/* Submission & Verification */}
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

      {/* Badges */}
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

      {/* FAQ */}
      <section id="help-faq" className="help-section">
        <div className="help-section-header">
          <Title size="medium">Frequently asked questions</Title>
        </div>

        <div className="help-faq-list">
          {faqItems.map((item, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <div key={item.question} className="help-faq-item">
                <button
                  type="button"
                  className="help-faq-trigger"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                >
                  <span>{item.question}</span>
                  {isOpen ? (
                    <ChevronUp size={16} aria-hidden="true" />
                  ) : (
                    <ChevronDown size={16} aria-hidden="true" />
                  )}
                </button>

                {isOpen && <p className="help-faq-answer">{item.answer}</p>}
              </div>
            );
          })}
        </div>
      </section>

      {/* Contact */}
      <section id="help-contact" className="help-section">
        <div className="help-section-header">
          <Title size="medium">Contact club administrators</Title>
          <Body size="small">
            Have a question about verification, missing events, or your digital
            passport? Send a message below.
          </Body>
        </div>

        <div className="help-grid-2">
          <Card className="help-card">
            <div className="help-card-icon" aria-hidden="true">
              <Mail size={18} />
            </div>
            <Title size="small">Club support desk</Title>
            <p className="help-card-copy">
              <strong>CertiX Club</strong> — Member workspace support
            </p>
            <p className="help-card-copy">
              Email: <strong>support@certix-club.org</strong>
            </p>
            <p className="help-card-tip">
              Typical response time: 1–2 business days during academic semesters.
            </p>
          </Card>

          <Card className="help-card">
            <form className="help-contact-form" onSubmit={handleContactSubmit}>
              {contactError && (
                <Alert variant="error" title="Missing details">
                  {contactError}
                </Alert>
              )}

              <Select
                id="help-contact-topic"
                label="Topic"
                fullWidth
                value={contactTopic}
                onChange={(event) => setContactTopic(event.target.value)}
              >
                <option value="verification">Record verification</option>
                <option value="profile">Profile &amp; settings</option>
                <option value="badges">Badges &amp; milestones</option>
                <option value="other">Other question</option>
              </Select>

              <div className="help-contact-field">
                <Label htmlFor="help-contact-subject" size="small" required>
                  Subject
                </Label>
                <Input
                  id="help-contact-subject"
                  fullWidth
                  placeholder="Briefly summarize your question"
                  value={contactSubject}
                  onChange={(event) => setContactSubject(event.target.value)}
                />
              </div>

              <div className="help-contact-field">
                <Label htmlFor="help-contact-message" size="small" required>
                  Message
                </Label>
                <TextArea
                  id="help-contact-message"
                  rows={3}
                  placeholder="Share any relevant record title or details..."
                  value={contactMessage}
                  onChange={(event) => setContactMessage(event.target.value)}
                />
              </div>

              <div>
                <Button type="submit" variant="primary" size="small">
                  <Send size={14} />
                  Send message
                </Button>
              </div>
            </form>
          </Card>
        </div>
      </section>
    </div>
  );
}
