export interface ReportMeta {
  title: string;
  projectName: string;
  clientName: string;
  reportDate: string;
}

export interface FieldDefinition {
  id: string;
  label: string;
  type: "text" | "number" | "select" | "checkbox" | "textarea" | "readonly";
  options?: string[];
  boilerplate?: string;
  conditionalOn?: { field: string; value: string | boolean };
}

export interface SectionDefinition {
  id: string;
  label: string;
  fields: FieldDefinition[];
}

export interface Equipment {
  id: string;
  name: string;
  manufacturer: string;
  model: string;
  serialNumber: string;
  calibrationDate: string;
}

export interface SectionFormData {
  sectionId: string;
  fields: Record<string, string | boolean>;
  equipmentId?: string;
}

export interface ReportState {
  meta: ReportMeta;
  selectedSections: string[];
  sectionData: Record<string, SectionFormData>;
}
