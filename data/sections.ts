import type { SectionDefinition } from "@/lib/types";

export const SECTION_DEFINITIONS: SectionDefinition[] = [
  {
    id: "visual-inspection",
    label: "Visual Inspection",
    fields: [
      {
        id: "inspector",
        label: "Inspector Name",
        type: "text",
      },
      {
        id: "location",
        label: "Inspection Location",
        type: "text",
      },
      {
        id: "result",
        label: "Inspection Result",
        type: "select",
        options: ["Pass", "Needs Review", "Fail"],
      },
      {
        id: "defects_found",
        label: "Defects Found",
        type: "checkbox",
      },
      {
        id: "defect_description",
        label: "Defect Description",
        type: "textarea",
        conditionalOn: { field: "defects_found", value: true },
      },
      {
        id: "review_notes",
        label: "Review Notes",
        type: "textarea",
        conditionalOn: { field: "result", value: "Needs Review" },
      },
      {
        id: "observations",
        label: "General Observations",
        type: "textarea",
      },
      {
        id: "boilerplate",
        label: "Standard Reference",
        type: "readonly",
        boilerplate:
          "Visual inspection was conducted in accordance with standard operating procedures. All findings have been recorded and are subject to review by the responsible engineer.",
      },
    ],
  },
  {
    id: "distribution-test",
    label: "Distribution Test",
    fields: [
      {
        id: "test_point",
        label: "Test Point Reference",
        type: "text",
      },
      {
        id: "measured_value",
        label: "Measured Value",
        type: "number",
      },
      {
        id: "unit",
        label: "Unit of Measurement",
        type: "select",
        options: ["kPa", "psi", "bar", "mbar"],
      },
      {
        id: "within_tolerance",
        label: "Within Tolerance",
        type: "checkbox",
      },
      {
        id: "tolerance_notes",
        label: "Tolerance Deviation Notes",
        type: "textarea",
        conditionalOn: { field: "within_tolerance", value: false },
      },
      {
        id: "result",
        label: "Test Result",
        type: "select",
        options: ["Pass", "Needs Review", "Fail"],
      },
      {
        id: "review_notes",
        label: "Review Notes",
        type: "textarea",
        conditionalOn: { field: "result", value: "Needs Review" },
      },
      {
        id: "boilerplate",
        label: "Standard Reference",
        type: "readonly",
        boilerplate:
          "Distribution testing was performed using calibrated instrumentation. Results are recorded at the point of measurement and reflect conditions at the time of testing.",
      },
    ],
  },
  {
    id: "seal-check",
    label: "Seal Check",
    fields: [
      {
        id: "seal_location",
        label: "Seal Location / ID",
        type: "text",
      },
      {
        id: "seal_condition",
        label: "Seal Condition",
        type: "select",
        options: ["Intact", "Degraded", "Damaged", "Missing"],
      },
      {
        id: "replacement_required",
        label: "Replacement Required",
        type: "checkbox",
      },
      {
        id: "replacement_notes",
        label: "Replacement Details",
        type: "textarea",
        conditionalOn: { field: "replacement_required", value: true },
      },
      {
        id: "result",
        label: "Check Result",
        type: "select",
        options: ["Pass", "Needs Review", "Fail"],
      },
      {
        id: "review_notes",
        label: "Review Notes",
        type: "textarea",
        conditionalOn: { field: "result", value: "Needs Review" },
      },
      {
        id: "notes",
        label: "Additional Notes",
        type: "textarea",
      },
      {
        id: "boilerplate",
        label: "Standard Reference",
        type: "readonly",
        boilerplate:
          "Seal integrity checks were carried out as part of the scheduled inspection cycle. Any identified degradation or damage has been logged for corrective action.",
      },
    ],
  },
];
