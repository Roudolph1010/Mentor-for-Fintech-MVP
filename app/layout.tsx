import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DocFlow Report Builder",
  description:
    "A generic proof-of-concept demonstrating structured form entry, reusable reference data, summary generation, and .docx export.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col bg-gray-50 text-gray-900 antialiased">
        <header className="border-b border-gray-200 bg-white">
          <div className="max-w-5xl mx-auto px-6 py-4 flex items-center gap-3">
            <span className="text-lg font-semibold tracking-tight text-gray-800">
              DocFlow Report Builder
            </span>
            <span className="text-xs text-gray-400 font-medium uppercase tracking-widest">
              POC
            </span>
          </div>
        </header>
        <main className="flex-1">{children}</main>
        <footer className="border-t border-gray-200 bg-white mt-auto">
          <div className="max-w-5xl mx-auto px-6 py-3 text-xs text-gray-400">
            DocFlow Report Builder — Generic proof-of-concept demo. Not for
            production use.
          </div>
        </footer>
      </body>
    </html>
  );
}
