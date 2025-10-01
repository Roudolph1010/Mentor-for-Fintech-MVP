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

const STEPS = ["Report Details", "Select Sections", "Fill Sections", "Summary & Export"];

function emptyMeta(): ReportMeta {
  return { title: "", projectName: "", clientName: "", reportDate: "" };
}

function emptySection(sectionId: string): SectionFormData {
  return { sectionId, fields: {}, equipmentId: "" };
}

export default function BuilderPage() {
  const [step, setStep] = useState(0);
  const [meta, setMeta] = useState<ReportMeta>(emptyMeta);
  const [selectedSections, setSelectedSections] = useState<string[]>([]);
  const [sectionData, setSectionData] = useState<Record<string, SectionFormData>>({});

  const state: ReportState = { meta, selectedSections, sectionData };

  function handleMetaChange(updated: ReportMeta) {
    setMeta(updated);
  }

  function toggleSection(id: string) {
    if (selectedSections.includes(id)) {
      setSelectedSections((prev) => prev.filter((s) => s !== id));
    } else {
      if (!sectionData[id]) {
        setSectionData((d) => ({ ...d, [id]: emptySection(id) }));
      }
      setSelectedSections((prev) => [...prev, id]);
    }
  }

  function updateSection(data: SectionFormData) {
    setSectionData((prev) => ({ ...prev, [data.sectionId]: data }));
  }

  const canProceedStep0 = meta.title.trim().length > 0;
  const canProceedStep1 = selectedSections.length > 0;
  const canExport = canProceedStep0 && canProceedStep1;

  function next() {
    setStep((s) => Math.min(s + 1, STEPS.length - 1));
  }
  function back() {
    setStep((s) => Math.max(s - 1, 0));
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-xs text-gray-400 mb-6">
        <Link href="/" className="hover:text-gray-600">Home</Link>
        <span>/</span>
        <span className="text-gray-600">Report Builder</span>
      </div>

      <h1 className="text-xl font-bold text-gray-900 mb-6">Build Report</h1>

      {/* Step indicator */}
      <div className="flex items-center gap-0 mb-8 overflow-x-auto">
        {STEPS.map((label, i) => (
          <div key={i} className="flex items-center shrink-0">
            <div className="flex items-center gap-2">
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold border-2 transition-colors ${
                  i < step
                    ? "bg-blue-600 border-blue-600 text-white"
                    : i === step
                    ? "bg-white border-blue-600 text-blue-600"
                    : "bg-white border-gray-300 text-gray-400"
                }`}
              >
                {i < step ? "✓" : i + 1}
              </div>
              <span
                className={`text-xs font-medium whitespace-nowrap ${
                  i === step ? "text-gray-800" : "text-gray-400"
                }`}
              >
                {label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={`h-px w-6 mx-2 ${i < step ? "bg-blue-600" : "bg-gray-200"}`} />
            )}
          </div>
        ))}
      </div>

      {/* Step content */}
      <div className="flex flex-col gap-6">
        {step === 0 && (
          <>
            <ReportMetaForm meta={meta} onChange={handleMetaChange} />
            <div className="flex justify-end">
              <button
                onClick={next}
                disabled={!canProceedStep0}
                className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-medium px-5 py-2.5 rounded-lg text-sm transition-colors"
              >
                Next: Select Sections →
              </button>
            </div>
            {!canProceedStep0 && (
              <p className="text-xs text-gray-400 text-right -mt-4">
                Enter a report title to continue.
              </p>
            )}
          </>
        )}

        {step === 1 && (
          <>
            <SectionSelector
              sections={SECTION_DEFINITIONS}
              selected={selectedSections}
              onToggle={toggleSection}
            />
            <div className="flex justify-between">
              <button
                onClick={back}
                className="border border-gray-300 hover:border-gray-400 text-gray-600 font-medium px-5 py-2.5 rounded-lg text-sm transition-colors"
              >
                ← Back
              </button>
              <button
                onClick={next}
                disabled={!canProceedStep1}
                className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-medium px-5 py-2.5 rounded-lg text-sm transition-colors"
              >
                Next: Fill Sections →
              </button>
            </div>
          </>
        )}

        {step === 2 && (
          <>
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
            <div className="flex justify-between">
              <button
                onClick={back}
                className="border border-gray-300 hover:border-gray-400 text-gray-600 font-medium px-5 py-2.5 rounded-lg text-sm transition-colors"
              >
                ← Back
              </button>
              <button
                onClick={next}
                className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-5 py-2.5 rounded-lg text-sm transition-colors"
              >
                Next: Summary & Export →
              </button>
            </div>
          </>
        )}

        {step === 3 && (
          <>
            {/* Report metadata recap */}
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <h2 className="text-base font-semibold text-gray-800 mb-3">Report</h2>
              <dl className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
                <div>
                  <dt className="text-xs text-gray-400">Title</dt>
                  <dd className="font-medium text-gray-800">{meta.title || "-"}</dd>
                </div>
                <div>
                  <dt className="text-xs text-gray-400">Date</dt>
                  <dd className="font-medium text-gray-800">{meta.reportDate || "-"}</dd>
                </div>
                <div>
                  <dt className="text-xs text-gray-400">Project</dt>
                  <dd className="font-medium text-gray-800">{meta.projectName || "-"}</dd>
                </div>
                <div>
                  <dt className="text-xs text-gray-400">Client</dt>
                  <dd className="font-medium text-gray-800">{meta.clientName || "-"}</dd>
                </div>
              </dl>
            </div>

            <SummaryTable state={state} sectionDefs={SECTION_DEFINITIONS} />

            <div className="flex justify-between items-center">
              <button
                onClick={back}
                className="border border-gray-300 hover:border-gray-400 text-gray-600 font-medium px-5 py-2.5 rounded-lg text-sm transition-colors"
              >
                ← Back
              </button>
              <ExportButton state={state} sectionDefs={SECTION_DEFINITIONS} disabled={!canExport} />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
