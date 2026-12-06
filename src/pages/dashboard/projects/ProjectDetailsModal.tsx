import { Body } from "../../../components/ui/typography/Body";
import { Button } from "../../../components/ui/global/Button";
import { Modal } from "../../../components/ui/global/Modal";
import { ProjectPreview } from "./ProjectPreview";
import type { PersonalProject } from "./projects.data";

interface ProjectDetailsModalProps {
  project: PersonalProject | null;
  onClose: () => void;
  onEdit: (project: PersonalProject) => void;
}

export function ProjectDetailsModal({
  project,
  onClose,
  onEdit,
}: ProjectDetailsModalProps) {
  return (
    <Modal
      open={project !== null}
      onClose={onClose}
      title={project?.title ?? "Project details"}
      width="480px"
    >
      {project && (
        <div className="project-modal-stack">
          <ProjectPreview imageUrl={project.imageUrl} title={project.title} />

          <span className="project-card-category">{project.category}</span>

          <Body size="small">{project.description}</Body>

          <div className="project-skills">
            {project.skills.map((skill) => (
              <span key={skill} className="project-skill-pill">
                {skill}
              </span>
            ))}
          </div>

          <div className="project-modal-meta-grid">
            <div className="project-modal-meta-item">
              <span className="project-modal-meta-label">Period</span>
              <Body size="small">{project.period}</Body>
            </div>

            <div className="project-modal-meta-item">
              <span className="project-modal-meta-label">Role</span>
              <Body size="small">{project.role}</Body>
            </div>

            <div className="project-modal-meta-item">
              <span className="project-modal-meta-label">Collaborators</span>
              <Body size="small">{project.collaborators}</Body>
            </div>

            <div className="project-modal-meta-item">
              <span className="project-modal-meta-label">Repository</span>
              <Body size="small">
                {project.githubUrl ? "Linked" : "Not added yet"}
              </Body>
            </div>
          </div>

          <div className="project-modal-actions">
            <Button
              type="button"
              variant="outline"
              size="small"
              onClick={() => onEdit(project)}
            >
              Edit
            </Button>

            <Button
              type="button"
              variant="secondary"
              size="small"
              onClick={onClose}
            >
              Close
            </Button>
          </div>
        </div>
      )}
    </Modal>
  );
}
