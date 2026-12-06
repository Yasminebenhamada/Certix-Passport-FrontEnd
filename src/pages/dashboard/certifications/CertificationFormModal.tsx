import type { Dispatch, FormEvent, SetStateAction } from "react";
import { Label } from "../../../components/ui/typography/Label";
import { Button } from "../../../components/ui/global/Button";
import { Input } from "../../../components/ui/global/Input";
import { Select } from "../../../components/ui/global/Select";
import { Modal } from "../../../components/ui/global/Modal";
import { TextArea } from "../../../components/ui/global/TextArea";
import { Alert } from "../../../components/ui/global/Alert";
import {
  certificationCategories,
  type CertificationCategory,
  type CertificationFormState,
} from "./certifications.data";

interface CertificationFormModalProps {
  open: boolean;
  isEditing: boolean;
  formState: CertificationFormState;
  setFormState: Dispatch<SetStateAction<CertificationFormState>>;
  formError: string | null;
  onClose: () => void;
  onSaveDraft: () => void;
  onSubmit: (event: FormEvent) => void;
}

export function CertificationFormModal({
  open,
  isEditing,
  formState,
  setFormState,
  formError,
  onClose,
  onSaveDraft,
  onSubmit,
}: CertificationFormModalProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEditing ? "Edit certification" : "Add certification"}
      width="460px"
    >
      <form className="certification-modal-stack" onSubmit={onSubmit}>
        {formError && (
          <Alert variant="error" title="Missing information">
            {formError}
          </Alert>
        )}

        <div className="certification-modal-field">
          <Label htmlFor="cert-form-title" size="small" required>
            Certification title
          </Label>
          <Input
            id="cert-form-title"
            fullWidth
            placeholder="e.g. Google UX Design"
            value={formState.title}
            onChange={(event) =>
              setFormState((prev) => ({ ...prev, title: event.target.value }))
            }
          />
        </div>

        <Select
          id="cert-form-category"
          label="Category"
          fullWidth
          value={formState.category}
          onChange={(event) =>
            setFormState((prev) => ({
              ...prev,
              category: event.target.value as CertificationCategory,
            }))
          }
        >
          {certificationCategories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </Select>

        <div className="certification-modal-field">
          <Label htmlFor="cert-form-org" size="small" required>
            Issuing organization
          </Label>
          <Input
            id="cert-form-org"
            fullWidth
            placeholder="e.g. Google / Coursera"
            value={formState.organization}
            onChange={(event) =>
              setFormState((prev) => ({
                ...prev,
                organization: event.target.value,
              }))
            }
          />
        </div>

        <div className="certification-modal-field">
          <Label htmlFor="cert-form-date" size="small" required>
            Issue date
          </Label>
          <Input
            id="cert-form-date"
            type="date"
            fullWidth
            value={formState.isoDate}
            onChange={(event) =>
              setFormState((prev) => ({ ...prev, isoDate: event.target.value }))
            }
          />
        </div>

        <div className="certification-modal-field">
          <Label htmlFor="cert-form-cred-id" size="small">
            Credential ID
          </Label>
          <Input
            id="cert-form-cred-id"
            fullWidth
            placeholder="Optional credential ID"
            value={formState.credentialId}
            onChange={(event) =>
              setFormState((prev) => ({
                ...prev,
                credentialId: event.target.value,
              }))
            }
          />
        </div>

        <div className="certification-modal-field">
          <Label htmlFor="cert-form-cred-url" size="small">
            Credential URL
          </Label>
          <Input
            id="cert-form-cred-url"
            type="url"
            fullWidth
            placeholder="https://..."
            value={formState.credentialUrl}
            onChange={(event) =>
              setFormState((prev) => ({
                ...prev,
                credentialUrl: event.target.value,
              }))
            }
          />
        </div>

        <div className="certification-modal-field">
          <Label htmlFor="cert-form-description" size="small">
            Description
          </Label>
          <TextArea
            id="cert-form-description"
            rows={3}
            placeholder="Skills or topics covered by this certification..."
            value={formState.description}
            onChange={(event) =>
              setFormState((prev) => ({
                ...prev,
                description: event.target.value,
              }))
            }
          />
        </div>

        <div className="certification-modal-actions">
          <Button
            type="button"
            variant="outline"
            size="small"
            onClick={onSaveDraft}
          >
            Save as draft
          </Button>

          <Button type="submit" variant="primary" size="small">
            {isEditing ? "Save & submit" : "Submit certification"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
