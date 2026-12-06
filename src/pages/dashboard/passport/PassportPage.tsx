import { useMemo, useState } from "react";
import {
  passportFilterOptions,
  verifiedPassportRecords,
  type PassportFilter,
  type VerifiedRecord,
} from "./passport.data";
import { PassportProfileCard } from "./PassportProfileCard";
import { PassportRecordCard } from "./PassportRecordCard";
import { PassportDetailsModal } from "./PassportDetailsModal";

export default function PassportPage() {
  const [activeFilter, setActiveFilter] = useState<PassportFilter>("all");
  const [selectedRecord, setSelectedRecord] = useState<VerifiedRecord | null>(
    null
  );

  const filteredRecords = useMemo(() => {
    if (activeFilter === "all") return verifiedPassportRecords;
    return verifiedPassportRecords.filter(
      (record) => record.type === activeFilter
    );
  }, [activeFilter]);

  return (
    <div className="passport-page">
      <PassportProfileCard
        name="Bayrem Agrebi"
        program="Computer Science BSc • Year 3"
        institution="University of Carthage • Innovate Club"
        verifiedCount={27}
      />

      <div
        className="passport-filters"
        role="group"
        aria-label="Filter records"
      >
        {passportFilterOptions.map((filter) => (
          <button
            key={filter}
            type="button"
            className={`passport-filter-pill ${
              activeFilter === filter ? "passport-filter-pill--active" : ""
            }`}
            onClick={() => setActiveFilter(filter)}
            aria-pressed={activeFilter === filter}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="passport-records-list">
        {filteredRecords.map((record) => (
          <PassportRecordCard
            key={record.id}
            record={record}
            onSelect={setSelectedRecord}
          />
        ))}
      </div>

      <PassportDetailsModal
        record={selectedRecord}
        onClose={() => setSelectedRecord(null)}
      />
    </div>
  );
}
