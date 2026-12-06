import { useState, type FormEvent } from "react";
import { Mail, Send } from "lucide-react";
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

export function HelpContactSection() {
  const { showToast } = useToast();
  const [contactTopic, setContactTopic] = useState("verification");
  const [contactSubject, setContactSubject] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [contactError, setContactError] = useState<string | null>(null);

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
  );
}
