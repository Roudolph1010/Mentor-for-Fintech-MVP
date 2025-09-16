"use client";

import type { SectionDefinition } from "@/lib/types";

interface Props {
  sections: SectionDefinition[];
  selected: string[];
  onToggle: (id: string) => void;
}

export default function SectionSelector({
  sections,
  selected,
  onToggle,
}: Props) {
  return (
    <section className="bg-white border border-gray-200 rounded-lg p-6">
      <h2 className="text-base font-semibold text-gray-800 mb-1">
        Select Sections
      </h2>
      <p className="text-xs text-gray-500 mb-4">
        Choose which sections to include in this report.
      </p>
      <div className="flex flex-col gap-3">
        {sections.map((sec) => {
          const checked = selected.includes(sec.id);
          return (
            <label
              key={sec.id}
              className={`flex items-center gap-3 border rounded-lg px-4 py-3 cursor-pointer transition-colors ${
                checked
                  ? "border-blue-400 bg-blue-50"
                  : "border-gray-200 hover:border-gray-300"
              }`}
            >
              <input
                type="checkbox"
                checked={checked}
                onChange={() => onToggle(sec.id)}
                className="accent-blue-600"
              />
              <span className="text-sm font-medium text-gray-800">
                {sec.label}
              </span>
            </label>
          );
        })}
      </div>
      {selected.length === 0 && (
        <p className="mt-3 text-xs text-amber-600">
          Select at least one section to continue.
        </p>
      )}
    </section>
  );
}
