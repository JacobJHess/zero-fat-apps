import PageHeader from '../../components/PageHeader';
import Button from '../../components/Button';
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Personal Fashion Assistant | Zero Fat Apps",
  description: "Your AI-powered personal stylist. Get outfit recommendations and fashion advice tailored to you.",
  alternates: {
    canonical: "/apps/personal-fashion-assistant",
  },
  openGraph: {
    title: "Personal Fashion Assistant | Zero Fat Apps",
    description: "Your AI-powered personal stylist. Get outfit recommendations and fashion advice tailored to you.",
    url: "/apps/personal-fashion-assistant",
    type: "website",
  },
};

export default function PersonalFashionAssistantPage() {
  return (
    <div className="w-full">
      <PageHeader 
        title="Personal Fashion Assistant" 
        subtitle="Your AI-powered personal stylist"
        accent="#6B6B6B"
      />

      {/* Hero Image */}
      <div className="mt-16 mb-12 flex justify-center">
        <img
          src="/images/hero-main.png"
          alt="Personal Fashion Assistant"
          className="w-full max-w-3xl opacity-95"
        />
      </div>

      <div className="max-w-3xl mx-auto">
        <div className="prose prose-zinc max-w-none mb-16">
          <h2 className="text-2xl font-semibold text-[#6B6B6B]">Features</h2>
          <ul>
            <li>Personalized outfit recommendations based on your style</li>
            <li>AI-powered fashion advice and styling tips</li>
            <li>Virtual wardrobe organization</li>
            <li>Occasion-based outfit suggestions</li>
            <li>Color coordination and pattern matching</li>
          </ul>

          <h2 className="text-2xl font-semibold text-[#6B6B6B]">How It Works</h2>
          <p>
            Upload photos of your clothing items, and your Personal Fashion Assistant
            will help you create perfect outfits, suggest new combinations, and provide
            expert fashion advice tailored to your personal style and preferences.
          </p>

          <h2 className="text-2xl font-semibold text-[#6B6B6B]">Use Cases</h2>
          <p>
            Perfect for planning daily outfits, special occasion styling, wardrobe
            organization, and discovering new ways to wear what you already own.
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
