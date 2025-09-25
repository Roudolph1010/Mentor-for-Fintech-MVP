"use client";

import { useState } from "react";
import { buildDocument } from "@/lib/buildDocument";
import type { ReportState, SectionDefinition } from "@/lib/types";

interface Props {
  state: ReportState;
  sectionDefs: SectionDefinition[];
  disabled?: boolean;
}

export default function ExportButton({ state, sectionDefs, disabled }: Props) {
  const [loading, setLoading] = useState(false);

  async function handleExport() {
    setLoading(true);
    try {
      const blob = await buildDocument(state, sectionDefs);
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      const title = state.meta.title || "report";
      a.href = url;
      a.download = `${title.toLowerCase().replace(/\s+/g, "-")}.docx`;
      a.click();
      URL.revokeObjectURL(url);
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={handleExport}
      disabled={disabled || loading}
      className="inline-flex items-center gap-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-medium px-5 py-2.5 rounded-lg transition-colors text-sm"
    >
      {loading ? (
        <>
          <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
          </svg>
          Generating...
        </>
      ) : (
        <>
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M7 10l5 5m0 0l5-5m-5 5V4" />
          </svg>
          Export .docx
        </>
      )}
    </button>
  );
}
