import PageHeader from '../../components/PageHeader';
import Button from '../../components/Button';
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Snap Extract | Zero Fat Apps",
  description: "Extract text and data from images instantly with AI-powered OCR technology.",
  alternates: {
    canonical: "/apps/snap-extract",
  },
  openGraph: {
    title: "Snap Extract | Zero Fat Apps",
    description: "Extract text and data from images instantly with AI-powered OCR technology.",
    url: "/apps/snap-extract",
    type: "website",
  },
};

export default function SnapExtractPage() {
  return (
    <div className="w-full">
      <PageHeader 
        title="Snap Extract" 
        subtitle="Extract text and data from images instantly"
        accent="#6B6B6B"
      />

      {/* Hero Image */}
      <div className="mt-16 mb-12 flex justify-center">
        <img
          src="/images/hero-main.png"
          alt="Snap Extract"
          className="w-full max-w-3xl opacity-95"
        />
      </div>

      <div className="max-w-3xl mx-auto">
        <div className="prose prose-zinc max-w-none mb-16">
          <h2 className="text-2xl font-semibold text-[#6B6B6B]">Features</h2>
          <ul>
            <li>Powerful OCR technology for accurate text extraction</li>
            <li>Support for multiple languages</li>
            <li>Extract structured data from receipts, documents, and more</li>
            <li>Export to various formats (text, JSON, CSV)</li>
          </ul>

          <h2 className="text-2xl font-semibold text-[#6B6B6B]">How It Works</h2>
          <p>
            Capture an image of any document, receipt, business card, or text, and
            Snap Extract will intelligently extract the text and structured data,
            making it easy to copy, edit, or export.
          </p>

          <h2 className="text-2xl font-semibold text-[#6B6B6B]">Use Cases</h2>
          <p>
            Ideal for digitizing receipts, scanning documents, extracting contact
            information from business cards, and converting printed text to digital format.
          </p>
        </div>

        <div className="text-center pb-20">
          <Button variant="secondary" href="/apps">
            ← Back to Apps
          </Button>
        </div>
      </div>
    </div>
  );
}
