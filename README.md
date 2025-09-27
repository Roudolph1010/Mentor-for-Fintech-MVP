# DocFlow Report Builder

> This repository is a generic proof-of-concept built to demonstrate structured form entry, reusable reference data, summary generation, and .docx export for internal reporting workflows.

This is a generic proposal demo, not a production application.

---

## What This Is

DocFlow Report Builder is a small web app POC that demonstrates the core workflow of a form-driven report builder with .docx export. It is intentionally scoped to show capability, not to serve as a finished product.

Use it as a starting point when proposing internal reporting tools to clients or stakeholders.

---

## Stack

| Technology | Version |
|---|---|
| Next.js | 16 (App Router) |
| React | 19 |
| TypeScript | 5 |
| Tailwind CSS | 4 |
| docx | 9 |

No database. No authentication. All data is in-memory.

---

## Features

- **Report setup** — Enter title, project name, client name, and date
- **Section selection** — Choose which inspection sections to include (Visual Inspection, Distribution Test, Seal Check)
- **Structured forms** — Text, number, select, checkbox, textarea, and read-only boilerplate fields per section
- **Conditional fields** — Extra fields appear based on selected values (e.g. review notes when result is "Needs Review")
- **Equipment autofill** — Select from a mock equipment list to auto-populate instrument details
- **Live summary table** — Updates in real time as you fill in the form
- **.docx export** — Downloads a fully structured Word document with all entered data, equipment info, boilerplate, and a summary table

---

## Run Locally

```bash
# Clone the repo
git clone <repo-url>
cd docflow-report-builder

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Deploy to Vercel

This project is ready to deploy on Vercel with no configuration required.

1. Push to a GitHub repository
2. Import the repo at [vercel.com/new](https://vercel.com/new)
3. Click **Deploy** — no environment variables needed

---

## Project Structure

```
app/
  layout.tsx          # Root layout with header and footer
  page.tsx            # Home page with feature overview
  builder/
    page.tsx          # Report builder — main orchestrator

components/
  ReportMetaForm.tsx  # Title, project, client, date fields
  SectionSelector.tsx # Toggle which sections to include
  SectionForm.tsx     # Dynamic form per section with conditional fields
  EquipmentSelect.tsx # Equipment dropdown with autofill
  SummaryTable.tsx    # Live summary of all section results
  ExportButton.tsx    # Triggers .docx generation and download

lib/
  types.ts            # Shared TypeScript interfaces
  buildDocument.ts    # docx assembly logic

data/
  sections.ts         # Mock section definitions with field schemas
  equipment.ts        # Mock equipment list
```

---

## Out of Scope

The following are intentionally excluded to keep this a focused POC:

- Authentication and user management
- Database or persistent storage
- Multiple report dashboard
- PDF export
- Approval workflows
- Audit history
- Advanced template management
- Cloud infrastructure beyond Vercel deployment

---

## Notes

- All sample data is generic and placeholder — no real client names, standards, or regulated content
- Equipment and section data are defined in `data/` and easy to replace
- The .docx export runs entirely client-side using the `docx` npm package
- This codebase is reusable as a starting point for future proposal demos
