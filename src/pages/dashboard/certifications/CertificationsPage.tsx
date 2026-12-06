import { useMemo, useState, type FormEvent } from "react";
import { Award, Search, Upload } from "lucide-react";
import { Title } from "../../../components/ui/typography/Title";
import { Body } from "../../../components/ui/typography/Body";
import { Label } from "../../../components/ui/typography/Label";
import { Card } from "../../../components/ui/global/Card";
import { Button } from "../../../components/ui/global/Button";
import { Input } from "../../../components/ui/global/Input";
import { Select } from "../../../components/ui/global/Select";
import { useToast } from "../../../components/ui/global/Toast";
import {
  RECORD_STATUS_FILTERS,
  formatDisplayDate,
  type RecordStatusFilter,
} from "../shared/recordHelpers";
import {
  certificationCategories,
  emptyCertificationForm,
  initialCertifications,
  type CertificationFormState,
  type CertificationRecord,
} from "./certifications.data";
import { CertificationCard } from "./CertificationCard";
import { CertificationDetailsModal } from "./CertificationDetailsModal";
import { CertificationFormModal } from "./CertificationFormModal";

export default function CertificationsPage() {
  const { showToast } = useToast();

  const [certifications, setCertifications] = useState<CertificationRecord[]>(
    initialCertifications
  );
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState<"newest" | "oldest">("newest");
  const [activeFilter, setActiveFilter] = useState<RecordStatusFilter>("All");

  const [viewingCert, setViewingCert] = useState<CertificationRecord | null>(
    null
  );
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingCertId, setEditingCertId] = useState<number | null>(null);
  const [formState, setFormState] = useState<CertificationFormState>(
    emptyCertificationForm
  );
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

  const getStatusCount = (status: RecordStatusFilter) => {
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
    setFormState(emptyCertificationForm);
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
            {certificationCategories.map((item) => (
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

        <div className="certifications-status-filters">
          {RECORD_STATUS_FILTERS.map((status) => (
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

        {filteredCertifications.length > 0 ? (
          <div className="certifications-grid">
            {filteredCertifications.map((cert) => (
              <CertificationCard
                key={cert.id}
                certification={cert}
                onView={setViewingCert}
                onEdit={openEditModal}
                onResubmit={handleResubmit}
              />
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

      <CertificationDetailsModal
        certification={viewingCert}
        onClose={() => setViewingCert(null)}
        onEdit={openEditModal}
        onResubmit={handleResubmit}
      />

      <CertificationFormModal
        open={isFormOpen}
        isEditing={editingCertId !== null}
        formState={formState}
        setFormState={setFormState}
        formError={formError}
        onClose={closeFormModal}
        onSaveDraft={() => saveCertification("Draft")}
        onSubmit={handleFormSubmit}
      />
    </div>
  );
}
