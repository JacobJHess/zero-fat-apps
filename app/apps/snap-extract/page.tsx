import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Snap Extract | Zero Fat Apps",
  description: "Extract text and data from images instantly with AI-powered OCR technology.",
};

export default function SnapExtractPage() {
  return (
    <main className="min-h-screen bg-white selection:bg-black selection:text-white px-6 py-20">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6">
            Snap Extract
          </h1>
          <p className="text-zinc-600 text-lg">
            Extract text and data from images instantly
          </p>
        </div>

        <div className="prose prose-zinc max-w-none mb-16">
          <h2>Features</h2>
          <ul>
            <li>Powerful OCR technology for accurate text extraction</li>
            <li>Support for multiple languages</li>
            <li>Extract structured data from receipts, documents, and more</li>
            <li>Export to various formats (text, JSON, CSV)</li>
          </ul>

          <h2>How It Works</h2>
          <p>
            Capture an image of any document, receipt, business card, or text, and
            Snap Extract will intelligently extract the text and structured data,
            making it easy to copy, edit, or export.
          </p>

          <h2>Use Cases</h2>
          <p>
            Ideal for digitizing receipts, scanning documents, extracting contact
            information from business cards, and converting printed text to digital format.
          </p>
        </div>

        <div className="flex gap-4 justify-center mb-16">
          <a
            href="#"
            className="inline-block px-8 py-4 bg-black text-white rounded-md text-sm font-medium hover:bg-zinc-800 transition"
          >
            Coming Soon
          </a>
        </div>

        <div className="text-center">
          <a
            href="/"
            className="inline-block px-6 py-3 border border-black rounded-md text-sm font-medium hover:bg-black hover:text-white transition"
          >
            ← Back to Home
          </a>
        </div>
      </div>
    </main>
  );
}
