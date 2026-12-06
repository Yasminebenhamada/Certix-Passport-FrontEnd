import type { Dispatch, FormEvent, SetStateAction } from "react";
import { Label } from "../../../components/ui/typography/Label";
import { Button } from "../../../components/ui/global/Button";
import { Input } from "../../../components/ui/global/Input";
import { Select } from "../../../components/ui/global/Select";
import { Modal } from "../../../components/ui/global/Modal";
import { TextArea } from "../../../components/ui/global/TextArea";
import { Alert } from "../../../components/ui/global/Alert";
import {
  achievementCategories,
  type AchievementCategory,
  type AchievementFormState,
} from "./achievements.data";

interface AchievementFormModalProps {
  open: boolean;
  isEditing: boolean;
  formState: AchievementFormState;
  setFormState: Dispatch<SetStateAction<AchievementFormState>>;
  formError: string | null;
  onClose: () => void;
  onSaveDraft: () => void;
  onSubmit: (event: FormEvent) => void;
}

export function AchievementFormModal({
  open,
  isEditing,
  formState,
  setFormState,
  formError,
  onClose,
  onSaveDraft,
  onSubmit,
}: AchievementFormModalProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEditing ? "Edit achievement" : "Add achievement"}
      width="460px"
    >
      <form className="achievement-modal-stack" onSubmit={onSubmit}>
        {formError && (
          <Alert variant="error" title="Missing information">
            {formError}
          </Alert>
        )}

        <div className="achievement-modal-field">
          <Label htmlFor="achievement-form-title" size="small" required>
            Achievement title
          </Label>
          <Input
            id="achievement-form-title"
            fullWidth
            placeholder="e.g. National Innovation Challenge — 1st Place"
            value={formState.title}
            onChange={(event) =>
              setFormState((prev) => ({ ...prev, title: event.target.value }))
            }
          />
        </div>

        <Select
          id="achievement-form-category"
          label="Category"
          fullWidth
          value={formState.category}
          onChange={(event) =>
            setFormState((prev) => ({
              ...prev,
              category: event.target.value as AchievementCategory,
            }))
          }
        >
          {achievementCategories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </Select>

        <div className="achievement-modal-field">
          <Label htmlFor="achievement-form-org" size="small" required>
            Organization
          </Label>
          <Input
            id="achievement-form-org"
            fullWidth
            placeholder="e.g. Enactus Tunisia"
            value={formState.organization}
            onChange={(event) =>
              setFormState((prev) => ({
                ...prev,
                organization: event.target.value,
              }))
            }
          />
        </div>

        <div className="achievement-modal-field">
          <Label htmlFor="achievement-form-date" size="small" required>
            Date
          </Label>
          <Input
            id="achievement-form-date"
            type="date"
            fullWidth
            value={formState.isoDate}
            onChange={(event) =>
              setFormState((prev) => ({
                ...prev,
                isoDate: event.target.value,
              }))
            }
          />
        </div>

        <div className="achievement-modal-field">
          <Label htmlFor="achievement-form-description" size="small">
            Description
          </Label>
          <TextArea
            id="achievement-form-description"
            rows={3}
            placeholder="Describe the achievement and your contribution..."
            value={formState.description}
            onChange={(event) =>
              setFormState((prev) => ({
                ...prev,
                description: event.target.value,
              }))
            }
          />
        </div>

        <div className="achievement-modal-actions">
          <Button
            type="button"
            variant="outline"
            size="small"
            onClick={onSaveDraft}
          >
            Save as draft
          </Button>

          <Button type="submit" variant="primary" size="small">
            {isEditing ? "Save & submit" : "Submit achievement"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
