import type { Dispatch, FormEvent, SetStateAction } from "react";
import { Label } from "../../../components/ui/typography/Label";
import { Button } from "../../../components/ui/global/Button";
import { Input } from "../../../components/ui/global/Input";
import { Select } from "../../../components/ui/global/Select";
import { Modal } from "../../../components/ui/global/Modal";
import { TextArea } from "../../../components/ui/global/TextArea";
import { Alert } from "../../../components/ui/global/Alert";
import {
  activityCategories,
  type ActivityCategory,
  type ActivityFormState,
} from "./activities.data";

interface ActivityFormModalProps {
  open: boolean;
  isEditing: boolean;
  formState: ActivityFormState;
  setFormState: Dispatch<SetStateAction<ActivityFormState>>;
  formError: string | null;
  onClose: () => void;
  onSaveDraft: () => void;
  onSubmit: (event: FormEvent) => void;
}

export function ActivityFormModal({
  open,
  isEditing,
  formState,
  setFormState,
  formError,
  onClose,
  onSaveDraft,
  onSubmit,
}: ActivityFormModalProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEditing ? "Edit activity" : "Add activity"}
      width="460px"
    >
      <form className="activity-modal-stack" onSubmit={onSubmit}>
        {formError && (
          <Alert variant="error" title="Missing information">
            {formError}
          </Alert>
        )}

        <div className="activity-modal-field">
          <Label htmlFor="activity-form-title" size="small" required>
            Activity title
          </Label>
          <Input
            id="activity-form-title"
            fullWidth
            placeholder="e.g. Design Thinking Bootcamp"
            value={formState.title}
            onChange={(event) =>
              setFormState((prev) => ({ ...prev, title: event.target.value }))
            }
          />
        </div>

        <Select
          id="activity-form-category"
          label="Category"
          fullWidth
          value={formState.category}
          onChange={(event) =>
            setFormState((prev) => ({
              ...prev,
              category: event.target.value as ActivityCategory,
            }))
          }
        >
          {activityCategories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </Select>

        <div className="activity-modal-field">
          <Label htmlFor="activity-form-org" size="small" required>
            Organization
          </Label>
          <Input
            id="activity-form-org"
            fullWidth
            placeholder="e.g. Innovate Club"
            value={formState.organization}
            onChange={(event) =>
              setFormState((prev) => ({
                ...prev,
                organization: event.target.value,
              }))
            }
          />
        </div>

        <div className="activity-modal-field">
          <Label htmlFor="activity-form-date" size="small" required>
            Date
          </Label>
          <Input
            id="activity-form-date"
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

        <Select
          id="activity-form-participation"
          label="Participation type"
          fullWidth
          value={formState.participationType}
          onChange={(event) =>
            setFormState((prev) => ({
              ...prev,
              participationType: event.target.value,
            }))
          }
        >
          <option value="attendance">attendance</option>
          <option value="participation">participation</option>
          <option value="contribution">contribution</option>
          <option value="organizing">organizing</option>
        </Select>

        <div className="activity-modal-field">
          <Label htmlFor="activity-form-description" size="small">
            Description
          </Label>
          <TextArea
            id="activity-form-description"
            rows={3}
            placeholder="Summarize what you did or learned..."
            value={formState.description}
            onChange={(event) =>
              setFormState((prev) => ({
                ...prev,
                description: event.target.value,
              }))
            }
          />
        </div>

        <div className="activity-modal-actions">
          <Button
            type="button"
            variant="outline"
            size="small"
            onClick={onSaveDraft}
          >
            Save as draft
          </Button>

          <Button type="submit" variant="primary" size="small">
            {isEditing ? "Save & submit" : "Submit activity"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
