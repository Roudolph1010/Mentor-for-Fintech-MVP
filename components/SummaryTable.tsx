import type { ReportState, SectionDefinition } from "@/lib/types";
import { EQUIPMENT_LIST } from "@/data/equipment";

interface Props {
  state: ReportState;
  sectionDefs: SectionDefinition[];
}

function getResult(sectionId: string, fields: Record<string, string | boolean>): string {
  const result = fields["result"];
  if (result && typeof result === "string") return result;
  const condition = fields["seal_condition"];
  if (condition && typeof condition === "string") return condition;
  return "—";
}

function getConclusion(result: string): string {
  if (result === "Pass" || result === "Intact") return "No action required";
  if (result === "Needs Review" || result === "Degraded") return "Review recommended";
  if (result === "Fail" || result === "Damaged" || result === "Missing") return "Corrective action required";
  return "—";
}

export default function SummaryTable({ state, sectionDefs }: Props) {
  const rows = state.selectedSections.map((id) => {
    const def = sectionDefs.find((s) => s.id === id);
    const data = state.sectionData[id];
    const fields = data?.fields ?? {};
    const result = getResult(id, fields);
    const eq = EQUIPMENT_LIST.find((e) => e.id === data?.equipmentId);
    return {
      label: def?.label ?? id,
      result,
      conclusion: getConclusion(result),
      equipment: eq ? `${eq.name} (${eq.model})` : "—",
    };
  });

  if (rows.length === 0) {
    return (
      <section className="bg-white border border-gray-200 rounded-lg p-6">
        <h2 className="text-base font-semibold text-gray-800 mb-2">Summary</h2>
        <p className="text-sm text-gray-400">
          Select sections above to see a live summary.
        </p>
      </section>
    );
  }

  return (
    <section className="bg-white border border-gray-200 rounded-lg p-6">
      <h2 className="text-base font-semibold text-gray-800 mb-4">Summary</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr className="border-b border-gray-200 text-left text-xs text-gray-500 uppercase tracking-wide">
              <th className="pb-2 pr-4 font-medium">Section</th>
              <th className="pb-2 pr-4 font-medium">Result</th>
              <th className="pb-2 pr-4 font-medium">Conclusion</th>
              <th className="pb-2 font-medium">Equipment</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-b border-gray-100 last:border-0">
                <td className="py-2 pr-4 font-medium text-gray-800">{row.label}</td>
                <td className="py-2 pr-4">
                  <span
                    className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${
                      row.result === "Pass" || row.result === "Intact"
                        ? "bg-green-100 text-green-700"
                        : row.result === "Needs Review" || row.result === "Degraded"
                        ? "bg-amber-100 text-amber-700"
                        : row.result === "Fail" || row.result === "Damaged" || row.result === "Missing"
                        ? "bg-red-100 text-red-700"
                        : "bg-gray-100 text-gray-500"
                    }`}
                  >
                    {row.result}
                  </span>
                </td>
                <td className="py-2 pr-4 text-gray-600">{row.conclusion}</td>
                <td className="py-2 text-gray-500 text-xs">{row.equipment}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
