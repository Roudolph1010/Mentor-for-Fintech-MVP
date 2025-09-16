"use client";

import type { SectionDefinition, SectionFormData, Equipment } from "@/lib/types";
import EquipmentSelect from "./EquipmentSelect";
import { EQUIPMENT_LIST } from "@/data/equipment";

interface Props {
  section: SectionDefinition;
  data: SectionFormData;
  onChange: (data: SectionFormData) => void;
}

export default function SectionForm({ section, data, onChange }: Props) {
  function setField(fieldId: string, value: string | boolean) {
    onChange({
      ...data,
      fields: { ...data.fields, [fieldId]: value },
    });
  }

  function handleEquipmentChange(equipmentId: string, eq: Equipment | null) {
    onChange({
      ...data,
      equipmentId,
      fields: {
        ...data.fields,
        equipment_id: eq?.id ?? "",
        equipment_manufacturer: eq?.manufacturer ?? "",
        equipment_model: eq?.model ?? "",
        equipment_serial: eq?.serialNumber ?? "",
        equipment_calibration: eq?.calibrationDate ?? "",
      },
    });
  }

  function isVisible(field: { conditionalOn?: { field: string; value: string | boolean } }) {
    if (!field.conditionalOn) return true;
    const { field: dep, value: expected } = field.conditionalOn;
    const actual = data.fields[dep];
    if (typeof expected === "boolean") {
      return Boolean(actual) === expected;
    }
    return actual === expected;
  }

  const selectedEquipment = EQUIPMENT_LIST.find((e) => e.id === data.equipmentId);

  return (
    <section className="bg-white border border-gray-200 rounded-lg p-6">
      <h2 className="text-base font-semibold text-gray-800 mb-4">
        {section.label}
      </h2>

      {/* Equipment selector shown for all sections */}
      <div className="mb-5">
        <EquipmentSelect
          value={data.equipmentId ?? ""}
          onChange={handleEquipmentChange}
        />
        {selectedEquipment && (
          <p className="text-xs text-gray-400 mt-1">
            Equipment ID: {selectedEquipment.id}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-4">
        {section.fields.map((field) => {
          if (!isVisible(field)) return null;

          if (field.type === "readonly") {
            return (
              <div key={field.id} className="bg-gray-50 border border-dashed border-gray-300 rounded-md p-3">
                <p className="text-xs font-medium text-gray-500 mb-1">{field.label}</p>
                <p className="text-xs text-gray-600 leading-relaxed">{field.boilerplate}</p>
              </div>
            );
          }

          if (field.type === "checkbox") {
            return (
              <label key={field.id} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(data.fields[field.id])}
                  onChange={(e) => setField(field.id, e.target.checked)}
                  className="accent-blue-600"
                />
                <span className="text-sm text-gray-700">{field.label}</span>
              </label>
            );
          }

          if (field.type === "textarea") {
            return (
              <div key={field.id}>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {field.label}
                </label>
                <textarea
                  value={String(data.fields[field.id] ?? "")}
                  onChange={(e) => setField(field.id, e.target.value)}
                  rows={3}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-y"
                />
              </div>
            );
          }

          if (field.type === "select") {
            return (
              <div key={field.id}>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {field.label}
                </label>
                <select
                  value={String(data.fields[field.id] ?? "")}
                  onChange={(e) => setField(field.id, e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
                >
                  <option value="">— Select —</option>
                  {field.options?.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            );
          }

          if (field.type === "number") {
            return (
              <div key={field.id}>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {field.label}
                </label>
                <input
                  type="number"
                  value={String(data.fields[field.id] ?? "")}
                  onChange={(e) => setField(field.id, e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            );
          }

          // text (default)
          return (
            <div key={field.id}>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {field.label}
              </label>
              <input
                type="text"
                value={String(data.fields[field.id] ?? "")}
                onChange={(e) => setField(field.id, e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          );
        })}
      </div>
    </section>
  );
}
