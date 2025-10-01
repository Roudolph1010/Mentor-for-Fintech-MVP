"use client";

import { useState } from "react";
import type { ReportMeta } from "@/lib/types";

interface Props {
  meta: ReportMeta;
  onChange: (meta: ReportMeta) => void;
}

export default function ReportMetaForm({ meta, onChange }: Props) {
  const [local, setLocal] = useState<ReportMeta>(meta);

  function set(key: keyof ReportMeta, value: string) {
    const updated = { ...local, [key]: value };
    setLocal(updated);
    onChange(updated);
  }

  return (
    <section className="bg-white border border-gray-200 rounded-lg p-6">
      <h2 className="text-base font-semibold text-gray-800 mb-4">
        Report Details
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="sm:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Report Title <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={local.title}
            onChange={(e) => set("title", e.target.value)}
            placeholder="e.g. Site Inspection Report Q4 2025"
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Project Name
          </label>
          <input
            type="text"
            value={local.projectName}
            onChange={(e) => set("projectName", e.target.value)}
            placeholder="e.g. Project Alpha"
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Client Name
          </label>
          <input
            type="text"
            value={local.clientName}
            onChange={(e) => set("clientName", e.target.value)}
            placeholder="e.g. Acme Corporation"
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Report Date
          </label>
          <input
            type="date"
            value={local.reportDate}
            onChange={(e) => set("reportDate", e.target.value)}
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>
    </section>
  );
}
