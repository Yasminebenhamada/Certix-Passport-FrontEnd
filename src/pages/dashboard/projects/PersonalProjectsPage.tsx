import { useMemo, useState, type FormEvent } from "react";
import { FolderKanban, Search, Upload } from "lucide-react";
import { Title } from "../../../components/ui/typography/Title";
import { Body } from "../../../components/ui/typography/Body";
import { Label } from "../../../components/ui/typography/Label";
import { Card } from "../../../components/ui/global/Card";
import { Button } from "../../../components/ui/global/Button";
import { Input } from "../../../components/ui/global/Input";
import { Select } from "../../../components/ui/global/Select";
import { useToast } from "../../../components/ui/global/Toast";
import {
  emptyProjectForm,
  initialProjects,
  projectCategories,
  type PersonalProject,
  type ProjectFormState,
} from "./projects.data";
import { ProjectCard } from "./ProjectCard";
import { ProjectDetailsModal } from "./ProjectDetailsModal";
import { ProjectFormModal } from "./ProjectFormModal";

export default function PersonalProjectsPage() {
  const { showToast } = useToast();

  const [projects, setProjects] = useState<PersonalProject[]>(initialProjects);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const [viewingProject, setViewingProject] =
    useState<PersonalProject | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProjectId, setEditingProjectId] = useState<number | null>(null);
  const [formState, setFormState] =
    useState<ProjectFormState>(emptyProjectForm);
  const [selectedFileName, setSelectedFileName] = useState("");
  const [formError, setFormError] = useState<string | null>(null);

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
    setFormState(emptyProjectForm);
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

  const handleSampleDemo = (title: string) => {
    showToast({
      title: "Sample preview",
      description: `Opening sample demo for "${title}".`,
      variant: "info",
    });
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
            {projectCategories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </Select>
        </div>

        {filteredProjects.length > 0 ? (
          <div className="projects-grid">
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onView={setViewingProject}
                onEdit={openEditModal}
                onSampleDemo={handleSampleDemo}
              />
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

      <ProjectDetailsModal
        project={viewingProject}
        onClose={() => setViewingProject(null)}
        onEdit={openEditModal}
      />

      <ProjectFormModal
        open={isFormOpen}
        isEditing={editingProjectId !== null}
        formState={formState}
        setFormState={setFormState}
        selectedFileName={selectedFileName}
        setSelectedFileName={setSelectedFileName}
        formError={formError}
        setFormError={setFormError}
        onClose={closeFormModal}
        onSubmit={handleFormSubmit}
      />
    </div>
  );
}
