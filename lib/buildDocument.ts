import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  Table,
  TableRow,
  TableCell,
  HeadingLevel,
  AlignmentType,
  WidthType,
  BorderStyle,
} from "docx";
import type { ReportState, SectionDefinition } from "@/lib/types";
import { EQUIPMENT_LIST } from "@/data/equipment";

function cell(text: string, header = false): TableCell {
  return new TableCell({
    width: { size: 25, type: WidthType.PERCENTAGE },
    shading: header ? { fill: "E8EFF8" } : undefined,
    borders: {
      top: { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" },
      bottom: { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" },
      left: { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" },
      right: { style: BorderStyle.SINGLE, size: 1, color: "CCCCCC" },
    },
    children: [
      new Paragraph({
        children: [
          new TextRun({
            text,
            bold: header,
            size: 20,
          }),
        ],
        spacing: { before: 80, after: 80 },
      }),
    ],
  });
}

function heading(text: string, level: (typeof HeadingLevel)[keyof typeof HeadingLevel]) {
  return new Paragraph({
    text,
    heading: level,
    spacing: { before: 240, after: 80 },
  });
}

function para(text: string, opts?: { bold?: boolean; italics?: boolean }) {
  return new Paragraph({
    children: [
      new TextRun({ text, bold: opts?.bold, italics: opts?.italics, size: 22 }),
    ],
    spacing: { before: 40, after: 40 },
  });
}

function labelValue(label: string, value: string) {
  return new Paragraph({
    children: [
      new TextRun({ text: `${label}: `, bold: true, size: 22 }),
      new TextRun({ text: value || "—", size: 22 }),
    ],
    spacing: { before: 40, after: 40 },
  });
}

function getResult(fields: Record<string, string | boolean>): string {
  const r = fields["result"] ?? fields["seal_condition"];
  if (r && typeof r === "string") return r;
  return "—";
}

function getConclusion(result: string): string {
  if (result === "Pass" || result === "Intact") return "No action required";
  if (result === "Needs Review" || result === "Degraded") return "Review recommended";
  if (result === "Fail" || result === "Damaged" || result === "Missing") return "Corrective action required";
  return "—";
}

export async function buildDocument(
  state: ReportState,
  sectionDefs: SectionDefinition[]
): Promise<Blob> {
  const { meta, selectedSections, sectionData } = state;
  const children: (Paragraph | Table)[] = [];

  // Title
  children.push(
    new Paragraph({
      text: meta.title || "Untitled Report",
      heading: HeadingLevel.TITLE,
      alignment: AlignmentType.CENTER,
      spacing: { before: 0, after: 200 },
    })
  );

  // Metadata block
  children.push(heading("Report Information", HeadingLevel.HEADING_1));
  children.push(labelValue("Project", meta.projectName));
  children.push(labelValue("Client", meta.clientName));
  children.push(labelValue("Date", meta.reportDate));

  // Section content
  for (const sectionId of selectedSections) {
    const def = sectionDefs.find((s) => s.id === sectionId);
    if (!def) continue;
    const data = sectionData[sectionId];
    const fields = data?.fields ?? {};

    children.push(heading(def.label, HeadingLevel.HEADING_1));

    // Equipment
    const eq = EQUIPMENT_LIST.find((e) => e.id === data?.equipmentId);
    if (eq) {
      children.push(heading("Equipment Used", HeadingLevel.HEADING_2));
      children.push(labelValue("Name", eq.name));
      children.push(labelValue("Manufacturer", eq.manufacturer));
      children.push(labelValue("Model", eq.model));
      children.push(labelValue("Serial No.", eq.serialNumber));
      children.push(labelValue("Calibration Date", eq.calibrationDate));
    }

    children.push(heading("Field Data", HeadingLevel.HEADING_2));

    for (const field of def.fields) {
      if (field.type === "readonly") {
        children.push(
          new Paragraph({
            children: [
              new TextRun({
                text: `${field.label}: `,
                bold: true,
                size: 22,
              }),
              new TextRun({
                text: field.boilerplate ?? "",
                italics: true,
                size: 22,
              }),
            ],
            spacing: { before: 60, after: 60 },
          })
        );
        continue;
      }

      const val = fields[field.id];
      if (val === undefined || val === "") continue;

      if (field.type === "checkbox") {
        children.push(labelValue(field.label, val ? "Yes" : "No"));
      } else {
        children.push(labelValue(field.label, String(val)));
      }
    }
  }

  // Summary table
  children.push(heading("Summary", HeadingLevel.HEADING_1));

  const headerRow = new TableRow({
    children: [
      cell("Section", true),
      cell("Result", true),
      cell("Conclusion", true),
      cell("Equipment", true),
    ],
  });

  const dataRows = selectedSections.map((id) => {
    const def = sectionDefs.find((s) => s.id === id);
    const data = sectionData[id];
    const fields = data?.fields ?? {};
    const result = getResult(fields);
    const eq = EQUIPMENT_LIST.find((e) => e.id === data?.equipmentId);
    return new TableRow({
      children: [
        cell(def?.label ?? id),
        cell(result),
        cell(getConclusion(result)),
        cell(eq ? `${eq.name} (${eq.model})` : "—"),
      ],
    });
  });

  children.push(
    new Table({
      width: { size: 100, type: WidthType.PERCENTAGE },
      rows: [headerRow, ...dataRows],
    })
  );

  const doc = new Document({
    sections: [{ children }],
  });

  return Packer.toBlob(doc);
}
