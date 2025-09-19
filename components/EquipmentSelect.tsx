"use client";

import { EQUIPMENT_LIST } from "@/data/equipment";
import type { Equipment } from "@/lib/types";

interface Props {
  value: string;
  onChange: (equipmentId: string, equipment: Equipment | null) => void;
}

export default function EquipmentSelect({ value, onChange }: Props) {
  function handleChange(id: string) {
    const eq = EQUIPMENT_LIST.find((e) => e.id === id) ?? null;
    onChange(id, eq);
  }

  const selected = EQUIPMENT_LIST.find((e) => e.id === value);

  return (
    <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
      <label className="block text-sm font-medium text-gray-700 mb-1">
        Select Equipment
      </label>
      <select
        value={value}
        onChange={(e) => handleChange(e.target.value)}
        className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-white"
      >
        <option value="">— None selected —</option>
        {EQUIPMENT_LIST.map((eq) => (
          <option key={eq.id} value={eq.id}>
            {eq.name} ({eq.model})
          </option>
        ))}
      </select>

      {selected && (
        <div className="mt-3 grid grid-cols-2 gap-x-6 gap-y-1 text-xs text-gray-600">
          <div>
            <span className="text-gray-400">Manufacturer</span>
            <p className="font-medium text-gray-800">{selected.manufacturer}</p>
          </div>
          <div>
            <span className="text-gray-400">Model</span>
            <p className="font-medium text-gray-800">{selected.model}</p>
          </div>
          <div>
            <span className="text-gray-400">Serial No.</span>
            <p className="font-medium text-gray-800">{selected.serialNumber}</p>
          </div>
          <div>
            <span className="text-gray-400">Calibration Date</span>
            <p className="font-medium text-gray-800">
              {selected.calibrationDate}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
