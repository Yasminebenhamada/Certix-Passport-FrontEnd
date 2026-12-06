import { Title } from "../../../components/ui/typography/Title";
import { Card } from "../../../components/ui/global/Card";
import { Button } from "../../../components/ui/global/Button";
import { ProjectPreview } from "./ProjectPreview";
import type { PersonalProject } from "./projects.data";

interface ProjectCardProps {
  project: PersonalProject;
  onView: (project: PersonalProject) => void;
  onEdit: (project: PersonalProject) => void;
  onSampleDemo: (title: string) => void;
}

export function ProjectCard({
  project,
  onView,
  onEdit,
  onSampleDemo,
}: ProjectCardProps) {
  const isSampleDemo = project.liveDemoUrl.startsWith("#");

  return (
    <Card className="project-card">
      <ProjectPreview imageUrl={project.imageUrl} title={project.title} />

      <span className="project-card-category">{project.category}</span>

      <Title size="small">{project.title}</Title>

      <p className="project-card-description">{project.description}</p>

      <div className="project-skills">
        {project.skills.map((skill) => (
          <span key={skill} className="project-skill-pill">
            {skill}
          </span>
        ))}
      </div>

      <div className="project-meta">
        <span>{project.period}</span>
        <span>
          {project.role} · {project.collaborators}
        </span>
      </div>

      <div className="project-links">
        {project.githubUrl ? (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="project-link"
          >
            GitHub repository
          </a>
        ) : (
          <span className="project-link-muted">
            Add a GitHub repository via Edit.
          </span>
        )}

        {project.liveDemoUrl && (
          <a
            href={project.liveDemoUrl}
            onClick={(event) => {
              if (isSampleDemo) {
                event.preventDefault();
                onSampleDemo(project.title);
              }
            }}
            target={isSampleDemo ? undefined : "_blank"}
            rel={isSampleDemo ? undefined : "noreferrer"}
            className="project-link"
          >
            {project.liveDemoLabel}
          </a>
        )}
      </div>

      <div className="project-card-actions">
        <Button
          type="button"
          variant="outline"
          size="small"
          onClick={() => onView(project)}
        >
          View details
        </Button>

        <Button
          type="button"
          variant="outline"
          size="small"
          onClick={() => onEdit(project)}
        >
          Edit
        </Button>
      </div>
    </Card>
  );
}
