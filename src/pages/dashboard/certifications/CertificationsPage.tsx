import { useMemo, useState, type FormEvent } from "react";
import { Award, Check, Clock, FileText, Search, Upload, X } from "lucide-react";
import { Title } from "../../../components/ui/typography/Title";
import { Body } from "../../../components/ui/typography/Body";
import { Label } from "../../../components/ui/typography/Label";
import { Card } from "../../../components/ui/global/Card";
import { Button } from "../../../components/ui/global/Button";
import { Input } from "../../../components/ui/global/Input";
import { Select } from "../../../components/ui/global/Select";
import { Badge } from "../../../components/ui/global/Badge";
import { Modal } from "../../../components/ui/global/Modal";
import { TextArea } from "../../../components/ui/global/TextArea";
import { Alert } from "../../../components/ui/global/Alert";
import { useToast } from "../../../components/ui/global/Toast";

type CertificationStatus = "Verified" | "Pending" | "Rejected" | "Draft";
type CertificationCategory = "professional" | "technical" | "management";

type CertificationRecord = {
  id: number;
  category: CertificationCategory;
  title: string;
  organization: string;
  date: string;
  isoDate: string;
  credentialId: string;
  credentialUrl: string;
  status: CertificationStatus;
  description: string;
  rejectionReason?: string;
};

type CertificationFormState = {
  title: string;
  category: CertificationCategory;
  organization: string;
  isoDate: string;
  credentialId: string;
  credentialUrl: string;
  description: string;
};

const initialCertifications: CertificationRecord[] = [
  {
    id: 1,
    category: "professional",
    title: "Google UX Design",
    organization: "Google / Coursera",
    date: "10 Oct 2026",
    isoDate: "2026-10-10",
    credentialId: "",
    credentialUrl: "",
    status: "Verified",
    description:
      "Completed the 7-course UX design specialization covering user research, wireframing, prototyping, and usability testing.",
  },
  {
    id: 2,
    category: "technical",
    title: "Advanced React Development",
    organization: "Frontend Masters",
    date: "8 Oct 2026",
    isoDate: "2026-10-08",
    credentialId: "",
    credentialUrl: "",
    status: "Pending",
    description:
      "In-depth React patterns covering state machines, concurrent rendering, performance profiling, and TypeScript architecture.",
  },
  {
    id: 3,
    category: "professional",
    title: "Product Strategy Foundations",
    organization: "Reforge Essentials",
    date: "24 Aug 2026",
    isoDate: "2026-08-24",
    credentialId: "",
    credentialUrl: "",
    status: "Verified",
    description:
      "Strategic product frameworks for growth loops, retention modeling, and prioritization.",
  },
  {
    id: 4,
    category: "technical",
    title: "Data Visualization with Python",
    organization: "IBM Skills Network",
    date: "16 Apr 2026",
    isoDate: "2026-04-16",
    credentialId: "",
    credentialUrl: "",
    status: "Verified",
    description:
      "Built interactive data dashboards and statistical charts using Matplotlib, Seaborn, and Plotly.",
  },
  {
    id: 5,
    category: "management",
    title: "Agile Project Management",
    organization: "PMI Student",
    date: "18 Dec 2025",
    isoDate: "2025-12-18",
    credentialId: "",
    credentialUrl: "",
    status: "Verified",
    description:
      "Agile delivery lifecycle, sprint planning, stakeholder communication, and retrospective facilitation.",
  },
];

const statusFilters = [
  "All",
  "Verified",
  "Pending",
  "Rejected",
  "Draft",
] as const;

type StatusFilter = (typeof statusFilters)[number];

const categoryOptions: CertificationCategory[] = [
  "professional",
  "technical",
  "management",
];

const emptyFormState: CertificationFormState = {
  title: "",
  category: "professional",
  organization: "",
  isoDate: "",
  credentialId: "",
  credentialUrl: "",
  description: "",
};

function getStatusVariant(
  status: CertificationStatus
): "success" | "warning" | "danger" | "default" {
  switch (status) {
    case "Verified":
      return "success";
    case "Pending":
      return "warning";
    case "Rejected":
      return "danger";
    case "Draft":
      return "default";
  }
}

function renderStatusIcon(status: CertificationStatus) {
  switch (status) {
    case "Verified":
      return <Check size={12} aria-hidden="true" />;
    case "Rejected":
      return <X size={12} aria-hidden="true" />;
    case "Pending":
      return <Clock size={12} aria-hidden="true" />;
    case "Draft":
      return <FileText size={12} aria-hidden="true" />;
  }
}

function formatDisplayDate(isoDate: string): string {
  if (!isoDate) return "";
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(parsed);
}

export default function CertificationsPage() {
  const { showToast } = useToast();

  const [certifications, setCertifications] = useState<CertificationRecord[]>(
    initialCertifications
  );
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState<"newest" | "oldest">("newest");
  const [activeFilter, setActiveFilter] = useState<StatusFilter>("All");

  const [viewingCert, setViewingCert] = useState<CertificationRecord | null>(
    null
  );
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCertId, setEditingCertId] = useState<number | null>(null);
  const [formState, setFormState] =
    useState<CertificationFormState>(emptyFormState);
  const [formError, setFormError] = useState<string | null>(null);

  const filteredCertifications = useMemo(() => {
    const query = search.trim().toLowerCase();

    const result = certifications.filter((cert) => {
      const matchesSearch =
        !query ||
        cert.title.toLowerCase().includes(query) ||
        cert.organization.toLowerCase().includes(query);

      const matchesCategory =
        category === "all" ||
        cert.category.toLowerCase() === category.toLowerCase();

      const matchesStatus =
        activeFilter === "All" || cert.status === activeFilter;

      return matchesSearch && matchesCategory && matchesStatus;
    });

    return [...result].sort((a, b) => {
      const timeA = Date.parse(a.isoDate) || a.id;
      const timeB = Date.parse(b.isoDate) || b.id;
      return sort === "newest" ? timeB - timeA : timeA - timeB;
    });
  }, [certifications, search, category, sort, activeFilter]);

  const getStatusCount = (status: StatusFilter) => {
    if (status === "All") return certifications.length;
    return certifications.filter((item) => item.status === status).length;
  };

  const resetFilters = () => {
    setSearch("");
    setCategory("all");
    setSort("newest");
    setActiveFilter("All");
  };

  const openAddModal = () => {
    setEditingCertId(null);
    setFormState(emptyFormState);
    setFormError(null);
    setIsFormOpen(true);
  };

  const openEditModal = (cert: CertificationRecord) => {
    setViewingCert(null);
    setEditingCertId(cert.id);
    setFormState({
      title: cert.title,
      category: cert.category,
      organization: cert.organization,
      isoDate: cert.isoDate,
      credentialId: cert.credentialId,
      credentialUrl: cert.credentialUrl,
      description: cert.description,
    });
    setFormError(null);
    setIsFormOpen(true);
  };

  const closeFormModal = () => {
    setIsFormOpen(false);
    setEditingCertId(null);
    setFormError(null);
  };

  const saveCertification = (targetStatus: "Pending" | "Draft") => {
    const trimmedTitle = formState.title.trim();
    const trimmedOrg = formState.organization.trim();

    if (!trimmedTitle || !trimmedOrg || !formState.isoDate) {
      setFormError("Please fill in the title, organization, and issue date.");
      return;
    }

    const displayDate = formatDisplayDate(formState.isoDate);

    if (editingCertId !== null) {
      setCertifications((prev) =>
        prev.map((item) =>
          item.id === editingCertId
            ? {
                ...item,
                title: trimmedTitle,
                category: formState.category,
                organization: trimmedOrg,
                isoDate: formState.isoDate,
                date: displayDate,
                credentialId: formState.credentialId.trim(),
                credentialUrl: formState.credentialUrl.trim(),
                description: formState.description.trim(),
                status: targetStatus,
                rejectionReason:
                  targetStatus === "Pending" ? undefined : item.rejectionReason,
              }
            : item
        )
      );

      showToast({
        title:
          targetStatus === "Draft" ? "Draft updated" : "Certification updated",
        description: `"${trimmedTitle}" has been saved.`,
        variant: "success",
      });
    } else {
      const nextId =
        certifications.reduce((max, item) => Math.max(max, item.id), 0) + 1;

      const newCert: CertificationRecord = {
        id: nextId,
        title: trimmedTitle,
        category: formState.category,
        organization: trimmedOrg,
        isoDate: formState.isoDate,
        date: displayDate,
        credentialId: formState.credentialId.trim(),
        credentialUrl: formState.credentialUrl.trim(),
        description:
          formState.description.trim() ||
          "No additional description provided.",
        status: targetStatus,
      };

      setCertifications((prev) => [newCert, ...prev]);

      showToast({
        title:
          targetStatus === "Draft"
            ? "Saved as draft"
            : "Certification submitted",
        description:
          targetStatus === "Draft"
            ? `"${trimmedTitle}" was saved to your drafts.`
            : `"${trimmedTitle}" is now pending verification.`,
        variant: "success",
      });
    }

    closeFormModal();
  };

  const handleFormSubmit = (event: FormEvent) => {
    event.preventDefault();
    saveCertification("Pending");
  };

  const handleResubmit = (cert: CertificationRecord) => {
    setCertifications((prev) =>
      prev.map((item) =>
        item.id === cert.id
          ? { ...item, status: "Pending", rejectionReason: undefined }
          : item
      )
    );

    if (viewingCert?.id === cert.id) {
      setViewingCert({
        ...cert,
        status: "Pending",
        rejectionReason: undefined,
      });
    }

    showToast({
      title: "Certification resubmitted",
      description: `"${cert.title}" has been sent back for review.`,
      variant: "info",
    });
  };

  return (
    <div className="certifications-page">
      <div className="certifications-page-header">
        <div className="certifications-page-heading">
          <Title size="large">Certifications</Title>
          <Body size="small">
            Manage your verified courses, technical credentials, and
            professional certificates.
          </Body>
        </div>
      </div>

      <Card>
        <div className="certifications-section-header">
          <div>
            <Title size="medium">Certification Records</Title>
            <Body size="small">
              Track, filter, and submit your certificates for verification.
            </Body>
          </div>

          <Button
            type="button"
            variant="primary"
            size="medium"
            onClick={openAddModal}
          >
            <Upload size={16} />
            Add certification
          </Button>
        </div>

        {/* Filters */}
        <div className="certifications-filters">
          <div className="certifications-search">
            <Label htmlFor="certificationSearch">Search</Label>

            <div className="certifications-search-input">
              <Search size={16} aria-hidden="true" />

              <Input
                id="certificationSearch"
                name="search"
                type="search"
                size="medium"
                fullWidth
                placeholder="Search title or organization"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
              />
            </div>
          </div>

          <Select
            id="certificationCategory"
            label="Category"
            size="medium"
            fullWidth
            value={category}
            onChange={(event) => setCategory(event.target.value)}
          >
            <option value="all">all</option>
            {categoryOptions.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </Select>

          <Select
            id="certificationSort"
            label="Sort"
            size="medium"
            fullWidth
            value={sort}
            onChange={(event) =>
              setSort(event.target.value as "newest" | "oldest")
            }
          >
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
          </Select>
        </div>

        {/* Status filters */}
        <div className="certifications-status-filters">
          {statusFilters.map((status) => (
            <button
              key={status}
              type="button"
              className={`certifications-status-filter ${
                activeFilter === status
                  ? "certifications-status-filter--active"
                  : ""
              }`}
              onClick={() => setActiveFilter(status)}
              aria-pressed={activeFilter === status}
            >
              {status}
              <span>({getStatusCount(status)})</span>
            </button>
          ))}

          <button
            type="button"
            className="certifications-clear-filters"
            onClick={resetFilters}
          >
            Clear filters
          </button>
        </div>

        {/* Cards */}
        {filteredCertifications.length > 0 ? (
          <div className="certifications-grid">
            {filteredCertifications.map((cert) => (
              <Card key={cert.id} className="certification-record-card">
                <div className="certification-record-top">
                  <div className="certification-record-icon" aria-hidden="true">
                    <Award size={18} />
                  </div>

                  <div className="certification-record-heading">
                    <span className="certification-record-category">
                      {cert.category}
                    </span>

                    <Title size="small">{cert.title}</Title>
                  </div>

                  <Badge variant={getStatusVariant(cert.status)} size="small">
                    {renderStatusIcon(cert.status)}
                    {cert.status}
                  </Badge>
                </div>

                <div className="certification-record-details">
                  <Body size="small">{cert.organization}</Body>
                  <span className="certification-record-date">{cert.date}</span>
                </div>

                <div className="certification-mini-preview">
                  <span className="certification-mini-kicker">
                    Certificate of Completion
                  </span>
                  <span className="certification-mini-org">
                    {cert.organization}
                  </span>
                  <span className="certification-mini-credential">
                    Credential — {cert.credentialId || "—"}
                  </span>
                  <span className="certification-mini-seal" aria-hidden="true">
                    <Award size={14} />
                  </span>
                </div>

                <div className="certification-record-actions">
                  <button type="button" onClick={() => setViewingCert(cert)}>
                    View record
                  </button>

                  {cert.status !== "Verified" && (
                    <button type="button" onClick={() => openEditModal(cert)}>
                      Edit
                    </button>
                  )}

                  {cert.status === "Rejected" && (
                    <button type="button" onClick={() => handleResubmit(cert)}>
                      Resubmit
                    </button>
                  )}
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="certifications-empty-state">
            <div className="certifications-empty-icon">
              <Award size={22} />
            </div>

            <Title size="small">No certifications found</Title>

            <Body size="small">
              Try changing your search query or clearing your active filters.
            </Body>

            <Button
              type="button"
              variant="secondary"
              size="small"
              onClick={resetFilters}
            >
              Clear filters
            </Button>
          </div>
        )}
      </Card>

      {/* View record modal */}
      <Modal
        open={viewingCert !== null}
        onClose={() => setViewingCert(null)}
        title={viewingCert?.title ?? "Certification record"}
        width="460px"
      >
        {viewingCert && (
          <div className="certification-modal-stack">
            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
              <Badge
                variant={getStatusVariant(viewingCert.status)}
                size="small"
              >
                {renderStatusIcon(viewingCert.status)}
                {viewingCert.status}
              </Badge>
              <span className="certification-record-category">
                {viewingCert.category}
              </span>
            </div>

            {viewingCert.status === "Rejected" &&
              viewingCert.rejectionReason && (
                <Alert variant="error" title="Review feedback">
                  {viewingCert.rejectionReason}
                </Alert>
              )}

            <div className="certification-modal-meta-grid">
              <div className="certification-modal-meta-item">
                <span className="certification-modal-meta-label">
                  Issuing organization
                </span>
                <Body size="small">{viewingCert.organization}</Body>
              </div>

              <div className="certification-modal-meta-item">
                <span className="certification-modal-meta-label">
                  Issue date
                </span>
                <Body size="small">{viewingCert.date}</Body>
              </div>

              <div className="certification-modal-meta-item">
                <span className="certification-modal-meta-label">
                  Credential ID
                </span>
                <Body size="small">{viewingCert.credentialId || "—"}</Body>
              </div>

              <div className="certification-modal-meta-item">
                <span className="certification-modal-meta-label">
                  Credential link
                </span>
                <Body size="small">
                  {viewingCert.credentialUrl ? (
                    <a
                      href={viewingCert.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Verify credential
                    </a>
                  ) : (
                    "Not provided"
                  )}
                </Body>
              </div>
            </div>

            <div className="certification-modal-field">
              <Label size="small">Description</Label>
              <Body size="small">{viewingCert.description}</Body>
            </div>

            <div className="certification-modal-actions">
              {viewingCert.status !== "Verified" && (
                <Button
                  type="button"
                  variant="outline"
                  size="small"
                  onClick={() => openEditModal(viewingCert)}
                >
                  Edit
                </Button>
              )}

              {viewingCert.status === "Rejected" && (
                <Button
                  type="button"
                  variant="primary"
                  size="small"
                  onClick={() => handleResubmit(viewingCert)}
                >
                  Resubmit
                </Button>
              )}

              <Button
                type="button"
                variant="secondary"
                size="small"
                onClick={() => setViewingCert(null)}
              >
                Close
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Add / Edit certification modal */}
      <Modal
        open={isFormOpen}
        onClose={closeFormModal}
        title={
          editingCertId !== null ? "Edit certification" : "Add certification"
        }
        width="460px"
      >
        <form className="certification-modal-stack" onSubmit={handleFormSubmit}>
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
            {categoryOptions.map((item) => (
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
                setFormState((prev) => ({
                  ...prev,
                  isoDate: event.target.value,
                }))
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
              onClick={() => saveCertification("Draft")}
            >
              Save as draft
            </Button>

            <Button type="submit" variant="primary" size="small">
              {editingCertId !== null
                ? "Save & submit"
                : "Submit certification"}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
