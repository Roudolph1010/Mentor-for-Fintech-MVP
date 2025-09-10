import Link from "next/link";

export default function Home() {
  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <div className="mb-10">
        <span className="inline-block text-xs font-medium uppercase tracking-widest text-blue-600 bg-blue-50 px-3 py-1 rounded-full mb-4">
          Proof of Concept
        </span>
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          DocFlow Report Builder
        </h1>
        <p className="text-gray-500 text-lg leading-relaxed">
          A generic demo showing end-to-end structured report generation —
          section selection, form entry, reusable equipment data, live summary,
          and .docx export.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
        {[
          {
            icon: "01",
            title: "Report Setup",
            desc: "Enter report title, project, client, and date.",
          },
          {
            icon: "02",
            title: "Section Selection",
            desc: "Choose which inspection sections to include.",
          },
          {
            icon: "03",
            title: "Structured Forms",
            desc: "Fill in typed fields with conditional logic.",
          },
          {
            icon: "04",
            title: "Equipment Autofill",
            desc: "Select equipment to auto-populate instrument details.",
          },
          {
            icon: "05",
            title: "Live Summary",
            desc: "See a running summary table update in real time.",
          },
          {
            icon: "06",
            title: ".docx Export",
            desc: "Download a fully populated Word document.",
          },
        ].map((item) => (
          <div
            key={item.icon}
            className="flex gap-4 items-start bg-white border border-gray-200 rounded-lg p-4"
          >
            <span className="text-xs font-mono text-blue-500 font-semibold mt-0.5 shrink-0">
              {item.icon}
            </span>
            <div>
              <p className="font-medium text-gray-800 text-sm">{item.title}</p>
              <p className="text-xs text-gray-500 mt-0.5">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>

      <Link
        href="/builder"
        className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-3 rounded-lg transition-colors"
      >
        Start Demo
        <span aria-hidden>→</span>
      </Link>

      <p className="mt-6 text-xs text-gray-400">
        This is a generic proposal demo. All data is local and in-memory only.
      </p>
    </div>
  );
}
