import {
  useRef,
  type ChangeEvent,
  type Dispatch,
  type FormEvent,
  type SetStateAction,
} from "react";
import { ImagePlus } from "lucide-react";
import { Label } from "../../../components/ui/typography/Label";
import { Button } from "../../../components/ui/global/Button";
import { Input } from "../../../components/ui/global/Input";
import { Select } from "../../../components/ui/global/Select";
import { Modal } from "../../../components/ui/global/Modal";
import { TextArea } from "../../../components/ui/global/TextArea";
import { Alert } from "../../../components/ui/global/Alert";
import {
  projectCategories,
  type ProjectCategory,
  type ProjectFormState,
} from "./projects.data";

interface ProjectFormModalProps {
  open: boolean;
  isEditing: boolean;
  formState: ProjectFormState;
  setFormState: Dispatch<SetStateAction<ProjectFormState>>;
  selectedFileName: string;
  setSelectedFileName: Dispatch<SetStateAction<string>>;
  formError: string | null;
  setFormError: Dispatch<SetStateAction<string | null>>;
  onClose: () => void;
  onSubmit: (event: FormEvent) => void;
}

export function ProjectFormModal({
  open,
  isEditing,
  formState,
  setFormState,
  selectedFileName,
  setSelectedFileName,
  formError,
  setFormError,
  onClose,
  onSubmit,
}: ProjectFormModalProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setFormError("Please select a valid image file.");
      return;
    }

    setSelectedFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setFormState((prev) => ({
          ...prev,
          imageUrl: reader.result as string,
        }));
        setFormError(null);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={isEditing ? "Edit Project" : "Add Project"}
      width="480px"
    >
      <form className="project-modal-stack" onSubmit={onSubmit}>
        {formError && (
          <Alert variant="error" title="Missing information">
            {formError}
          </Alert>
        )}

        <div className="project-modal-field project-image-upload">
          <Label htmlFor="project-form-image" size="small">
            Project image
          </Label>

          {formState.imageUrl && (
            <div className="project-image-preview-box">
              <img src={formState.imageUrl} alt="Project preview" />
            </div>
          )}

          <input
            ref={fileInputRef}
            id="project-form-image"
            type="file"
            accept="image/*"
            className="project-image-upload-input"
            onChange={handleImageUpload}
          />

          <div className="project-image-upload-controls">
            <Button
              type="button"
              variant="outline"
              size="small"
              onClick={() => fileInputRef.current?.click()}
            >
              <ImagePlus size={15} />
              {formState.imageUrl ? "Change image" : "Choose image"}
            </Button>

            {formState.imageUrl && (
              <Button
                type="button"
                variant="outline"
                size="small"
                onClick={() => {
                  setFormState((prev) => ({ ...prev, imageUrl: "" }));
                  setSelectedFileName("");
                  if (fileInputRef.current) {
                    fileInputRef.current.value = "";
                  }
                }}
              >
                Remove image
              </Button>
            )}

            <span className="project-image-upload-filename">
              {selectedFileName ||
                (formState.imageUrl
                  ? "Current project image"
                  : "No file selected")}
            </span>
          </div>
        </div>

        <div className="project-modal-field">
          <Label htmlFor="project-form-title" size="small" required>
            Project title
          </Label>
          <Input
            id="project-form-title"
            fullWidth
            placeholder="e.g. Open Library UI accessible component kit"
            value={formState.title}
            onChange={(event) =>
              setFormState((prev) => ({ ...prev, title: event.target.value }))
            }
          />
        </div>

        <Select
          id="project-form-category"
          label="Category"
          fullWidth
          value={formState.category}
          onChange={(event) =>
            setFormState((prev) => ({
              ...prev,
              category: event.target.value as ProjectCategory,
            }))
          }
        >
          {projectCategories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </Select>

        <div className="project-modal-field">
          <Label htmlFor="project-form-description" size="small" required>
            Description
          </Label>
          <TextArea
            id="project-form-description"
            rows={3}
            placeholder="Describe what you built and the impact..."
            value={formState.description}
            onChange={(event) =>
              setFormState((prev) => ({
                ...prev,
                description: event.target.value,
              }))
            }
          />
        </div>

        <div className="project-modal-field">
          <Label htmlFor="project-form-skills" size="small">
            Skills (comma-separated)
          </Label>
          <Input
            id="project-form-skills"
            fullWidth
            placeholder="e.g. Accessibility, Design systems, TypeScript"
            value={formState.skillsText}
            onChange={(event) =>
              setFormState((prev) => ({
                ...prev,
                skillsText: event.target.value,
              }))
            }
          />
        </div>

        <div className="project-modal-field">
          <Label htmlFor="project-form-period" size="small">
            Period
          </Label>
          <Input
            id="project-form-period"
            fullWidth
            placeholder="e.g. Mar 2026 – Ongoing"
            value={formState.period}
            onChange={(event) =>
              setFormState((prev) => ({ ...prev, period: event.target.value }))
            }
          />
        </div>

        <div className="project-modal-field">
          <Label htmlFor="project-form-role" size="small">
            Role
          </Label>
          <Input
            id="project-form-role"
            fullWidth
            placeholder="e.g. Accessibility contributor"
            value={formState.role}
            onChange={(event) =>
              setFormState((prev) => ({ ...prev, role: event.target.value }))
            }
          />
        </div>

        <div className="project-modal-field">
          <Label htmlFor="project-form-collaborators" size="small">
            Collaborators
          </Label>
          <Input
            id="project-form-collaborators"
            fullWidth
            placeholder="e.g. Distributed open-source maintainers"
            value={formState.collaborators}
            onChange={(event) =>
              setFormState((prev) => ({
                ...prev,
                collaborators: event.target.value,
              }))
            }
          />
        </div>

        <div className="project-modal-field">
          <Label htmlFor="project-form-github" size="small">
            GitHub repository URL
          </Label>
          <Input
            id="project-form-github"
            type="url"
            fullWidth
            placeholder="https://github.com/username/repository"
            value={formState.githubUrl}
            onChange={(event) =>
              setFormState((prev) => ({
                ...prev,
                githubUrl: event.target.value,
              }))
            }
          />
        </div>

        <div className="project-modal-field">
          <Label htmlFor="project-form-demo" size="small">
            Live demo URL
          </Label>
          <Input
            id="project-form-demo"
            type="url"
            fullWidth
            placeholder="https://example.com/demo"
            value={formState.liveDemoUrl}
            onChange={(event) =>
              setFormState((prev) => ({
                ...prev,
                liveDemoUrl: event.target.value,
              }))
            }
          />
        </div>

        <div className="project-modal-actions">
          <Button
            type="button"
            variant="outline"
            size="small"
            onClick={onClose}
          >
            Cancel
          </Button>

          <Button type="submit" variant="primary" size="small">
            {isEditing ? "Save changes" : "Add Project"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
