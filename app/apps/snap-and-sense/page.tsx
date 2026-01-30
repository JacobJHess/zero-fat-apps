import PageHeader from '../../components/PageHeader';
import Button from '../../components/Button';
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Snap and Sense | Zero Fat Apps",
  description: "AI-powered image recognition and analysis tool. Snap a photo and get instant insights.",
  alternates: {
    canonical: "/apps/snap-and-sense",
  },
  openGraph: {
    title: "Snap and Sense | Zero Fat Apps",
    description: "AI-powered image recognition and analysis tool. Snap a photo and get instant insights.",
    url: "/apps/snap-and-sense",
    type: "website",
  },
};

export default function SnapAndSensePage() {
  return (
    <div className="w-full">
      <PageHeader 
        title="Snap and Sense" 
        subtitle="AI-powered image recognition and analysis"
        accent="#6B6B6B"
      />

      {/* Hero Image */}
      <div className="mt-16 mb-12 flex justify-center">
        <img
          src="/images/hero-main.png"
          alt="Snap and Sense"
          className="w-full max-w-3xl opacity-95"
        />
      </div>

      <div className="max-w-3xl mx-auto">
        <div className="prose prose-zinc max-w-none mb-16">
          <h2 className="text-2xl font-semibold text-[#6B6B6B]">Features</h2>
          <ul>
            <li>Instant image recognition using advanced AI</li>
            <li>Detailed object detection and classification</li>
            <li>Scene understanding and context analysis</li>
            <li>Fast processing with accurate results</li>
          </ul>

          <h2 className="text-2xl font-semibold text-[#6B6B6B]">How It Works</h2>
          <p>
            Simply snap a photo or upload an image, and Snap and Sense will analyze
            it using state-of-the-art computer vision technology to provide you with
            detailed insights about what's in the image.
          </p>

          <h2 className="text-2xl font-semibold text-[#6B6B6B]">Use Cases</h2>
          <p>
            Perfect for identifying objects, understanding scenes, cataloging items,
            and getting quick information about your visual world.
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
