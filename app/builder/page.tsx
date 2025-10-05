"use client";

import { useState } from "react";
import Link from "next/link";
import { SECTION_DEFINITIONS } from "@/data/sections";
import { EQUIPMENT_LIST } from "@/data/equipment";
import type { ReportMeta, ReportState, SectionFormData, Equipment } from "@/lib/types";
import SummaryTable from "@/components/SummaryTable";
import ExportButton from "@/components/ExportButton";

const STEPS = ["Report Details", "Select Sections", "Fill Sections", "Summary & Export"];

function emptyMeta(): ReportMeta {
  return { title: "", projectName: "", clientName: "", reportDate: "" };
}

function emptySection(id: string): SectionFormData {
  return { sectionId: id, fields: {}, equipmentId: "" };
}

export default function BuilderPage() {
  const [step, setStep] = useState(0);
  const [meta, setMeta] = useState<ReportMeta>(emptyMeta);
  const [selectedSections, setSelectedSections] = useState<string[]>([]);
  const [sectionData, setSectionData] = useState<Record<string, SectionFormData>>({});

  const state: ReportState = { meta, selectedSections, sectionData };

  function setMetaField(key: keyof ReportMeta, value: string) {
    setMeta((prev) => ({ ...prev, [key]: value }));
  }

  function toggleSection(id: string) {
    if (selectedSections.includes(id)) {
      setSelectedSections((prev) => prev.filter((s) => s !== id));
    } else {
      setSectionData((prev) => ({ ...prev, [id]: prev[id] ?? emptySection(id) }));
      setSelectedSections((prev) => [...prev, id]);
    }
  }

  function setSectionField(sectionId: string, fieldId: string, value: string | boolean) {
    setSectionData((prev) => ({
      ...prev,
      [sectionId]: {
        ...prev[sectionId],
        fields: { ...prev[sectionId]?.fields, [fieldId]: value },
      },
    }));
  }

  function setSectionEquipment(sectionId: string, equipmentId: string, eq: Equipment | null) {
    setSectionData((prev) => ({
      ...prev,
      [sectionId]: {
        ...prev[sectionId],
        equipmentId,
        fields: {
          ...prev[sectionId]?.fields,
          equipment_manufacturer: eq?.manufacturer ?? "",
          equipment_model: eq?.model ?? "",
          equipment_serial: eq?.serialNumber ?? "",
          equipment_calibration: eq?.calibrationDate ?? "",
        },
      },
    }));
  }

  function isVisible(sectionId: string, conditionalOn?: { field: string; value: string | boolean }) {
    if (!conditionalOn) return true;
    const actual = sectionData[sectionId]?.fields[conditionalOn.field];
    if (typeof conditionalOn.value === "boolean") return Boolean(actual) === conditionalOn.value;
    return actual === conditionalOn.value;
  }

  const canNext0 = meta.title.trim() !== "";
  const canNext1 = selectedSections.length > 0;

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <div className="flex items-center gap-2 text-xs text-gray-400 mb-6">
        <Link href="/" className="hover:text-gray-600">Home</Link>
        <span>/</span>
        <span className="text-gray-600">Report Builder</span>
      </div>

      <h1 className="text-xl font-bold text-gray-900 mb-6">Build Report</h1>

      {/* Step indicator */}
      <div className="flex items-center mb-8 overflow-x-auto">
        {STEPS.map((label, i) => (
          <div key={i} className="flex items-center shrink-0">
            <div className="flex items-center gap-2">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold border-2 ${
                i < step ? "bg-blue-600 border-blue-600 text-white"
                : i === step ? "bg-white border-blue-600 text-blue-600"
                : "bg-white border-gray-300 text-gray-400"
              }`}>
                {i < step ? "✓" : i + 1}
              </div>
              <span className={`text-xs font-medium whitespace-nowrap ${i === step ? "text-gray-800" : "text-gray-400"}`}>
                {label}
              </span>
            </div>
            {i < STEPS.length - 1 && (
              <div className={`h-px w-6 mx-2 ${i < step ? "bg-blue-600" : "bg-gray-200"}`} />
            )}
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-6">

        {/* Step 0 */}
        {step === 0 && (
          <>
            <section className="bg-white border border-gray-200 rounded-lg p-6">
              <h2 className="text-base font-semibold text-gray-800 mb-4">Report Details</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Report Title <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={meta.title}
                    onChange={(e) => setMetaField("title", e.target.value)}
                    placeholder="e.g. Site Inspection Report Q4 2025"
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Project Name</label>
                  <input
                    type="text"
                    value={meta.projectName}
                    onChange={(e) => setMetaField("projectName", e.target.value)}
                    placeholder="e.g. Project Alpha"
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Client Name</label>
                  <input
                    type="text"
                    value={meta.clientName}
                    onChange={(e) => setMetaField("clientName", e.target.value)}
                    placeholder="e.g. Acme Corporation"
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Report Date</label>
                  <input
                    type="date"
                    value={meta.reportDate}
                    onChange={(e) => setMetaField("reportDate", e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            </section>
            <div className="flex items-center justify-between">
              <p className="text-xs text-gray-400">{!canNext0 ? "Enter a report title to continue." : ""}</p>
              <button
                onClick={() => setStep(1)}
                disabled={!canNext0}
                className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-medium px-5 py-2.5 rounded-lg text-sm"
              >
                Next: Select Sections →
              </button>
            </div>
          </>
        )}

        {/* Step 1 */}
        {step === 1 && (
          <>
            <section className="bg-white border border-gray-200 rounded-lg p-6">
              <h2 className="text-base font-semibold text-gray-800 mb-1">Select Sections</h2>
              <p className="text-xs text-gray-500 mb-4">Choose which sections to include.</p>
              <div className="flex flex-col gap-3">
                {SECTION_DEFINITIONS.map((sec) => {
                  const checked = selectedSections.includes(sec.id);
                  return (
                    <label key={sec.id} className={`flex items-center gap-3 border rounded-lg px-4 py-3 cursor-pointer ${checked ? "border-blue-400 bg-blue-50" : "border-gray-200"}`}>
                      <input type="checkbox" checked={checked} onChange={() => toggleSection(sec.id)} className="accent-blue-600" />
                      <span className="text-sm font-medium text-gray-800">{sec.label}</span>
                    </label>
                  );
                })}
              </div>
              {!canNext1 && <p className="mt-3 text-xs text-amber-600">Select at least one section to continue.</p>}
            </section>
            <div className="flex justify-between">
              <button onClick={() => setStep(0)} className="border border-gray-300 text-gray-600 font-medium px-5 py-2.5 rounded-lg text-sm">← Back</button>
              <button onClick={() => setStep(2)} disabled={!canNext1} className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-medium px-5 py-2.5 rounded-lg text-sm">Next: Fill Sections →</button>
            </div>
          </>
        )}

        {/* Step 2 */}
        {step === 2 && (
          <>
            {selectedSections.map((id) => {
              const def = SECTION_DEFINITIONS.find((s) => s.id === id);
              if (!def) return null;
              const data = sectionData[id] ?? emptySection(id);
              const fields = data.fields;
              const selectedEq = EQUIPMENT_LIST.find((e) => e.id === data.equipmentId);

              return (
                <section key={id} className="bg-white border border-gray-200 rounded-lg p-6">
                  <h2 className="text-base font-semibold text-gray-800 mb-4">{def.label}</h2>

                  <div className="border border-gray-200 rounded-lg p-4 bg-gray-50 mb-5">
                    <label className="block text-sm font-medium text-gray-700 mb-1">Select Equipment</label>
                    <select
                      value={data.equipmentId ?? ""}
                      onChange={(e) => {
                        const eq = EQUIPMENT_LIST.find((x) => x.id === e.target.value) ?? null;
                        setSectionEquipment(id, e.target.value, eq);
                      }}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="">- None selected -</option>
                      {EQUIPMENT_LIST.map((eq) => (
                        <option key={eq.id} value={eq.id}>{eq.name} ({eq.model})</option>
                      ))}
                    </select>
                    {selectedEq && (
                      <div className="mt-3 grid grid-cols-2 gap-x-6 gap-y-1 text-xs">
                        <div><p className="text-gray-400">Manufacturer</p><p className="font-medium text-gray-800">{selectedEq.manufacturer}</p></div>
                        <div><p className="text-gray-400">Model</p><p className="font-medium text-gray-800">{selectedEq.model}</p></div>
                        <div><p className="text-gray-400">Serial No.</p><p className="font-medium text-gray-800">{selectedEq.serialNumber}</p></div>
                        <div><p className="text-gray-400">Calibration Date</p><p className="font-medium text-gray-800">{selectedEq.calibrationDate}</p></div>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-col gap-4">
                    {def.fields.map((field) => {
                      if (!isVisible(id, field.conditionalOn)) return null;

                      if (field.type === "readonly") return (
                        <div key={field.id} className="bg-gray-50 border border-dashed border-gray-300 rounded-md p-3">
                          <p className="text-xs font-medium text-gray-500 mb-1">{field.label}</p>
                          <p className="text-xs text-gray-600 leading-relaxed">{field.boilerplate}</p>
                        </div>
                      );

                      if (field.type === "checkbox") return (
                        <label key={field.id} className="flex items-center gap-2 cursor-pointer">
                          <input type="checkbox" checked={Boolean(fields[field.id])} onChange={(e) => setSectionField(id, field.id, e.target.checked)} className="accent-blue-600" />
                          <span className="text-sm text-gray-700">{field.label}</span>
                        </label>
                      );

                      if (field.type === "textarea") return (
                        <div key={field.id}>
                          <label className="block text-sm font-medium text-gray-700 mb-1">{field.label}</label>
                          <textarea value={String(fields[field.id] ?? "")} onChange={(e) => setSectionField(id, field.id, e.target.value)} rows={3} className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-y" />
                        </div>
                      );

                      if (field.type === "select") return (
                        <div key={field.id}>
                          <label className="block text-sm font-medium text-gray-700 mb-1">{field.label}</label>
                          <select value={String(fields[field.id] ?? "")} onChange={(e) => setSectionField(id, field.id, e.target.value)} className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-blue-500">
                            <option value="">- Select -</option>
                            {field.options?.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
                          </select>
                        </div>
                      );

                      if (field.type === "number") return (
                        <div key={field.id}>
                          <label className="block text-sm font-medium text-gray-700 mb-1">{field.label}</label>
                          <input type="number" value={String(fields[field.id] ?? "")} onChange={(e) => setSectionField(id, field.id, e.target.value)} className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                        </div>
                      );

                      return (
                        <div key={field.id}>
                          <label className="block text-sm font-medium text-gray-700 mb-1">{field.label}</label>
                          <input type="text" value={String(fields[field.id] ?? "")} onChange={(e) => setSectionField(id, field.id, e.target.value)} className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                        </div>
                      );
                    })}
                  </div>
                </section>
              );
            })}
            <div className="flex justify-between">
              <button onClick={() => setStep(1)} className="border border-gray-300 text-gray-600 font-medium px-5 py-2.5 rounded-lg text-sm">← Back</button>
              <button onClick={() => setStep(3)} className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-5 py-2.5 rounded-lg text-sm">Next: Summary & Export →</button>
            </div>
          </>
        )}

        {/* Step 3 */}
        {step === 3 && (
          <>
            <div className="bg-white border border-gray-200 rounded-lg p-5">
              <h2 className="text-base font-semibold text-gray-800 mb-3">Report</h2>
              <dl className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
                <div><dt className="text-xs text-gray-400">Title</dt><dd className="font-medium text-gray-800">{meta.title || "-"}</dd></div>
                <div><dt className="text-xs text-gray-400">Date</dt><dd className="font-medium text-gray-800">{meta.reportDate || "-"}</dd></div>
                <div><dt className="text-xs text-gray-400">Project</dt><dd className="font-medium text-gray-800">{meta.projectName || "-"}</dd></div>
                <div><dt className="text-xs text-gray-400">Client</dt><dd className="font-medium text-gray-800">{meta.clientName || "-"}</dd></div>
              </dl>
            </div>
            <SummaryTable state={state} sectionDefs={SECTION_DEFINITIONS} />
            <div className="flex justify-between items-center">
              <button onClick={() => setStep(2)} className="border border-gray-300 text-gray-600 font-medium px-5 py-2.5 rounded-lg text-sm">← Back</button>
              <ExportButton state={state} sectionDefs={SECTION_DEFINITIONS} />
            </div>
          </>
        )}

      </div>
    </div>
  );
}
