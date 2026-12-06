import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Title } from "../../../components/ui/typography/Title";
import { faqItems } from "./help.data";

export function HelpFaqSection() {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  return (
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
  );
}
