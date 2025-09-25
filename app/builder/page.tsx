"use client";

import { useState } from "react";
import Link from "next/link";
import { SECTION_DEFINITIONS } from "@/data/sections";
import type { ReportMeta, ReportState, SectionFormData } from "@/lib/types";
import ReportMetaForm from "@/components/ReportMetaForm";
import SectionSelector from "@/components/SectionSelector";
import SectionForm from "@/components/SectionForm";
import SummaryTable from "@/components/SummaryTable";
import ExportButton from "@/components/ExportButton";

const today = new Date().toISOString().split("T")[0];

function emptyMeta(): ReportMeta {
  return { title: "", projectName: "", clientName: "", reportDate: today };
}

function emptySection(sectionId: string): SectionFormData {
  return { sectionId, fields: {}, equipmentId: "" };
}

export default function BuilderPage() {
  const [meta, setMeta] = useState<ReportMeta>(emptyMeta);
  const [selectedSections, setSelectedSections] = useState<string[]>([]);
  const [sectionData, setSectionData] = useState<Record<string, SectionFormData>>({});

  const state: ReportState = { meta, selectedSections, sectionData };

  function toggleSection(id: string) {
    setSelectedSections((prev) => {
      if (prev.includes(id)) {
        return prev.filter((s) => s !== id);
      }
      if (!sectionData[id]) {
        setSectionData((d) => ({ ...d, [id]: emptySection(id) }));
      }
      return [...prev, id];
    });
  }

  function updateSection(data: SectionFormData) {
    setSectionData((prev) => ({ ...prev, [data.sectionId]: data }));
  }

  const canExport = meta.title.trim().length > 0 && selectedSections.length > 0;

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-gray-400 mb-6">
        <Link href="/" className="hover:text-gray-600">
          Home
        </Link>
        <span>/</span>
        <span className="text-gray-600">Report Builder</span>
      </div>

      <div className="flex items-center justify-between mb-8">
        <h1 className="text-xl font-bold text-gray-900">Build Report</h1>
        <ExportButton state={state} sectionDefs={SECTION_DEFINITIONS} disabled={!canExport} />
      </div>

      {!canExport && (
        <div className="mb-4 text-xs text-gray-400">
          {meta.title.trim() === "" && "Add a report title to enable export. "}
          {selectedSections.length === 0 && "Select at least one section to enable export."}
        </div>
      )}

      <div className="flex flex-col gap-6">
        {/* Step 1: Report metadata */}
        <ReportMetaForm meta={meta} onChange={setMeta} />

        {/* Step 2: Section selection */}
        <SectionSelector
          sections={SECTION_DEFINITIONS}
          selected={selectedSections}
          onToggle={toggleSection}
        />

        {/* Step 3: Section forms */}
        {selectedSections.map((id) => {
          const def = SECTION_DEFINITIONS.find((s) => s.id === id);
          if (!def) return null;
          const data = sectionData[id] ?? emptySection(id);
          return (
            <SectionForm
              key={id}
              section={def}
              data={data}
              onChange={updateSection}
            />
          );
        })}

        {/* Step 4: Live summary */}
        <SummaryTable state={state} sectionDefs={SECTION_DEFINITIONS} />

        {/* Export */}
        <div className="flex justify-end pb-6">
          <ExportButton
            state={state}
            sectionDefs={SECTION_DEFINITIONS}
            disabled={!canExport}
          />
        </div>
      </div>
    </div>
  );
}
