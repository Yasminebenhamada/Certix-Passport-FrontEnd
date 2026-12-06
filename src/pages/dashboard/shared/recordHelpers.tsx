import { Check, Clock, FileText, X } from "lucide-react";

export type RecordStatus = "Verified" | "Pending" | "Rejected" | "Draft";

export const RECORD_STATUS_FILTERS = [
  "All",
  "Verified",
  "Pending",
  "Rejected",
  "Draft",
] as const;

export type RecordStatusFilter = (typeof RECORD_STATUS_FILTERS)[number];

export function getRecordStatusVariant(
  status: RecordStatus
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

export function renderRecordStatusIcon(status: RecordStatus) {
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

export function formatDisplayDate(isoDate: string): string {
  if (!isoDate) return "";
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(parsed);
}
