import {
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { FolderKanban, ImagePlus, Search, Upload } from "lucide-react";
import { Title } from "../../../components/ui/typography/Title";
import { Body } from "../../../components/ui/typography/Body";
import { Label } from "../../../components/ui/typography/Label";
import { Card } from "../../../components/ui/global/Card";
import { Button } from "../../../components/ui/global/Button";
import { Input } from "../../../components/ui/global/Input";
import { Select } from "../../../components/ui/global/Select";
import { Modal } from "../../../components/ui/global/Modal";
import { TextArea } from "../../../components/ui/global/TextArea";
import { Alert } from "../../../components/ui/global/Alert";
import { useToast } from "../../../components/ui/global/Toast";

type ProjectCategory = "Open source" | "Academic" | "Personal" | "Client";

type PersonalProject = {
  id: number;
  category: ProjectCategory;
  title: string;
  description: string;
  skills: string[];
  period: string;
  role: string;
  collaborators: string;
  githubUrl: string;
  liveDemoUrl: string;
  liveDemoLabel: string;
  imageUrl?: string;
};

type ProjectFormState = {
  title: string;
  category: ProjectCategory;
  description: string;
  skillsText: string;
  period: string;
  role: string;
  collaborators: string;
  githubUrl: string;
  liveDemoUrl: string;
  imageUrl: string;
};

const initialProjects: PersonalProject[] = [
  {
    id: 1,
    category: "Open source",
    title: "Open Library UI accessible component kit",
    description:
      "Contributed to an open-source component kit for library systems with keyboard-first patterns, contrast checks, and reusable documentation examples.",
    skills: ["Accessibility", "Design systems", "TypeScript"],
    period: "Mar 2026 – Ongoing",
    role: "Accessibility contributor",
    collaborators: "Distributed open-source maintainers",
    githubUrl: "",
    liveDemoUrl: "#demo-open-library",
    liveDemoLabel: "Live demo (Sample link)",
    imageUrl: "/images/projects/open-library-ui.jpg",
  },
  {
    id: 2,
    category: "Academic",
    title: "EcoPulse academic energy visualizer",
    description:
      "Created an academic dashboard visualizing classroom energy usage patterns and reduction opportunities for university facilities planning.",
    skills: ["Data visualization", "D3", "UX research"],
    period: "Oct 2025 – Feb 2026",
    role: "Data visualization lead",
    collaborators: "Research teammate and faculty advisor",
    githubUrl: "",
    liveDemoUrl: "#demo-ecopulse",
    liveDemoLabel: "Live demo (Sample link)",
    imageUrl: "/images/projects/ecopulse-energy.jpg",
  },
  {
    id: 3,
    category: "Personal",
    title: "Certix Passport portfolio companion",
    description:
      "Designed and built a lightweight web companion to organize verified student records, badges, and shareable project showcases.",
    skills: ["React", "TypeScript", "CSS tokens"],
    period: "Jan 2026 – Apr 2026",
    role: "Frontend developer",
    collaborators: "Solo project",
    githubUrl: "https://github.com/example/certix-companion",
    liveDemoUrl: "#demo-certix",
    liveDemoLabel: "Live demo (Sample link)",
    imageUrl: "/images/projects/certix-companion.jpg",
  },
];

const categoryOptions: ProjectCategory[] = [
  "Open source",
  "Academic",
  "Personal",
  "Client",
];

const emptyFormState: ProjectFormState = {
  title: "",
  category: "Personal",
  description: "",
  skillsText: "",
  period: "",
  role: "",
  collaborators: "",
  githubUrl: "",
  liveDemoUrl: "",
  imageUrl: "",
};

function ProjectPreview({
  imageUrl,
  title,
}: {
  imageUrl?: string;
  title: string;
}) {
  return (
    <div className="project-preview">
      {imageUrl ? (
        <img src={imageUrl} alt={title} className="project-preview-image" />
      ) : (
        <div className="project-preview-placeholder">
          <ImagePlus size={24} aria-hidden="true" />
          <span>No project image uploaded</span>
        </div>
      )}
    </div>
  );
}

export default function PersonalProjectsPage() {
  const { showToast } = useToast();

  const [projects, setProjects] = useState<PersonalProject[]>(initialProjects);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const [viewingProject, setViewingProject] =
    useState<PersonalProject | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProjectId, setEditingProjectId] = useState<number | null>(null);
  const [formState, setFormState] = useState<ProjectFormState>(emptyFormState);
  const [selectedFileName, setSelectedFileName] = useState<string>("");
  const [formError, setFormError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const filteredProjects = useMemo(() => {
    const query = search.trim().toLowerCase();

    return projects.filter((project) => {
      const matchesSearch =
        !query ||
        project.title.toLowerCase().includes(query) ||
        project.description.toLowerCase().includes(query) ||
        project.skills.some((skill) => skill.toLowerCase().includes(query));

      const matchesCategory =
        category === "all" ||
        project.category.toLowerCase() === category.toLowerCase();

      return matchesSearch && matchesCategory;
    });
  }, [projects, search, category]);

  const openAddModal = () => {
    setEditingProjectId(null);
    setFormState(emptyFormState);
    setSelectedFileName("");
    setFormError(null);
    setIsFormOpen(true);
  };

  const openEditModal = (project: PersonalProject) => {
    setViewingProject(null);
    setEditingProjectId(project.id);
    setFormState({
      title: project.title,
      category: project.category,
      description: project.description,
      skillsText: project.skills.join(", "),
      period: project.period,
      role: project.role,
      collaborators: project.collaborators,
      githubUrl: project.githubUrl,
      liveDemoUrl: project.liveDemoUrl,
      imageUrl: project.imageUrl ?? "",
    });
    setSelectedFileName("");
    setFormError(null);
    setIsFormOpen(true);
  };

  const closeFormModal = () => {
    setIsFormOpen(false);
    setEditingProjectId(null);
    setSelectedFileName("");
    setFormError(null);
  };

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
        setFormState((prev) => ({ ...prev, imageUrl: reader.result as string }));
        setFormError(null);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFormSubmit = (event: FormEvent) => {
    event.preventDefault();

    const trimmedTitle = formState.title.trim();
    const trimmedDescription = formState.description.trim();

    if (!trimmedTitle || !trimmedDescription) {
      setFormError("Please enter a project title and description.");
      return;
    }

    const parsedSkills = formState.skillsText
      .split(",")
      .map((item) => item.trim())
      .filter(Boolean);

    const payload = {
      title: trimmedTitle,
      category: formState.category,
      description: trimmedDescription,
      skills: parsedSkills.length > 0 ? parsedSkills : ["Frontend"],
      period: formState.period.trim() || "Ongoing",
      role: formState.role.trim() || "Creator",
      collaborators: formState.collaborators.trim() || "Solo project",
      githubUrl: formState.githubUrl.trim(),
      liveDemoUrl: formState.liveDemoUrl.trim(),
      liveDemoLabel: formState.liveDemoUrl.trim()
        ? "Live demo"
        : "Live demo (Sample link)",
      imageUrl: formState.imageUrl || undefined,
    };

    if (editingProjectId !== null) {
      setProjects((prev) =>
        prev.map((item) =>
          item.id === editingProjectId ? { ...item, ...payload } : item
        )
      );

      showToast({
        title: "Project updated",
        description: `"${trimmedTitle}" has been updated.`,
        variant: "success",
      });
    } else {
      const nextId =
        projects.reduce((max, item) => Math.max(max, item.id), 0) + 1;

      setProjects((prev) => [{ id: nextId, ...payload }, ...prev]);

      showToast({
        title: "Project added",
        description: `"${trimmedTitle}" was added to your personal projects.`,
        variant: "success",
      });
    }

    closeFormModal();
  };

  return (
    <div className="projects-page">
      <div className="projects-page-header">
        <div className="projects-page-heading">
          <Title size="large">Personal Projects</Title>
          <Body size="small">
            Showcase your side projects, open-source contributions, and academic
            builds.
          </Body>
        </div>
      </div>

      <Card>
        <div className="projects-section-header">
          <div>
            <Title size="medium">Project Portfolio</Title>
            <span className="projects-count">
              {filteredProjects.length}{" "}
              {filteredProjects.length === 1 ? "project" : "projects"}
            </span>
          </div>

          <Button
            type="button"
            variant="primary"
            size="medium"
            onClick={openAddModal}
          >
            <Upload size={16} />
            Add Project
          </Button>
        </div>

        <div className="projects-filters">
          <div className="projects-search">
            <Label htmlFor="projectSearch">Search</Label>

            <div className="projects-search-input">
              <Search size={16} aria-hidden="true" />

              <Input
                id="projectSearch"
                name="search"
                type="search"
                size="medium"
                fullWidth
                placeholder="Search title, description, skills"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>
          </div>

          <Select
            id="projectCategory"
            label="Category"
            size="medium"
            fullWidth
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="all">All categories</option>
            {categoryOptions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </Select>
        </div>

        {filteredProjects.length > 0 ? (
          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <Card key={project.id} className="project-card">
                <ProjectPreview
                  imageUrl={project.imageUrl}
                  title={project.title}
                />

                <span className="project-card-category">
                  {project.category}
                </span>

                <Title size="small">{project.title}</Title>

                <p className="project-card-description">
                  {project.description}
                </p>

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
                        if (project.liveDemoUrl.startsWith("#")) {
                          event.preventDefault();
                          showToast({
                            title: "Sample preview",
                            description: `Opening sample demo for "${project.title}".`,
                            variant: "info",
                          });
                        }
                      }}
                      target={
                        project.liveDemoUrl.startsWith("#")
                          ? undefined
                          : "_blank"
                      }
                      rel={
                        project.liveDemoUrl.startsWith("#")
                          ? undefined
                          : "noreferrer"
                      }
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
                    onClick={() => setViewingProject(project)}
                  >
                    View details
                  </Button>

                  <Button
                    type="button"
                    variant="outline"
                    size="small"
                    onClick={() => openEditModal(project)}
                  >
                    Edit
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="projects-empty-state">
            <div className="projects-empty-icon">
              <FolderKanban size={22} />
            </div>

            <Title size="small">No projects found</Title>

            <Body size="small">
              Try adjusting your search or category filter.
            </Body>

            <Button
              type="button"
              variant="secondary"
              size="small"
              onClick={() => {
                setSearch("");
                setCategory("all");
              }}
            >
              Clear filters
            </Button>
          </div>
        )}
      </Card>

      {/* View details modal */}
      <Modal
        open={viewingProject !== null}
        onClose={() => setViewingProject(null)}
        title={viewingProject?.title ?? "Project details"}
        width="480px"
      >
        {viewingProject && (
          <div className="project-modal-stack">
            <ProjectPreview
              imageUrl={viewingProject.imageUrl}
              title={viewingProject.title}
            />

            <span className="project-card-category">
              {viewingProject.category}
            </span>

            <Body size="small">{viewingProject.description}</Body>

            <div className="project-skills">
              {viewingProject.skills.map((skill) => (
                <span key={skill} className="project-skill-pill">
                  {skill}
                </span>
              ))}
            </div>

            <div className="project-modal-meta-grid">
              <div className="project-modal-meta-item">
                <span className="project-modal-meta-label">Period</span>
                <Body size="small">{viewingProject.period}</Body>
              </div>

              <div className="project-modal-meta-item">
                <span className="project-modal-meta-label">Role</span>
                <Body size="small">{viewingProject.role}</Body>
              </div>

              <div className="project-modal-meta-item">
                <span className="project-modal-meta-label">Collaborators</span>
                <Body size="small">{viewingProject.collaborators}</Body>
              </div>

              <div className="project-modal-meta-item">
                <span className="project-modal-meta-label">Repository</span>
                <Body size="small">
                  {viewingProject.githubUrl ? "Linked" : "Not added yet"}
                </Body>
              </div>
            </div>

            <div className="project-modal-actions">
              <Button
                type="button"
                variant="outline"
                size="small"
                onClick={() => openEditModal(viewingProject)}
              >
                Edit
              </Button>

              <Button
                type="button"
                variant="secondary"
                size="small"
                onClick={() => setViewingProject(null)}
              >
                Close
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Add / Edit project modal */}
      <Modal
        open={isFormOpen}
        onClose={closeFormModal}
        title={editingProjectId !== null ? "Edit Project" : "Add Project"}
        width="480px"
      >
        <form className="project-modal-stack" onSubmit={handleFormSubmit}>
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
                setFormState((prev) => ({
                  ...prev,
                  title: event.target.value,
                }))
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
            {categoryOptions.map((item) => (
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
                setFormState((prev) => ({
                  ...prev,
                  period: event.target.value,
                }))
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
                setFormState((prev) => ({
                  ...prev,
                  role: event.target.value,
                }))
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
              onClick={closeFormModal}
            >
              Cancel
            </Button>

            <Button type="submit" variant="primary" size="small">
              {editingProjectId !== null ? "Save changes" : "Add Project"}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
