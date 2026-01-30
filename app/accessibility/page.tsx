import PageHeader from '../components/PageHeader';
import Button from '../components/Button';
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Accessibility | Zero Fat Apps",
  description: "Accessibility statement for Zero Fat Apps.",
  alternates: {
    canonical: "/accessibility",
  },
  openGraph: {
    title: "Accessibility | Zero Fat Apps",
    description: "Accessibility statement for Zero Fat Apps.",
    url: "/accessibility",
    type: "website",
  },
};

export default function AccessibilityPage() {
  return (
    <div className="w-full">
      <PageHeader 
        title="Accessibility Statement" 
        accent="#6B6B6B"
      />
      
      <div className="max-w-3xl mx-auto">
        <p className="text-sm mb-12 text-center text-[#6B6B6B]">
          Last updated: {new Date().toLocaleDateString()}
        </p>
        
        <div className="prose prose-zinc max-w-none">
          <h2 className="text-2xl font-semibold mt-8 mb-4 text-[#6B6B6B]">Our Commitment</h2>
          <p className="text-zinc-600 leading-relaxed">
            Zero Fat Apps is committed to ensuring digital accessibility for people with disabilities.
            We are continually improving the user experience for everyone.
          </p>
          
          <h2 className="text-2xl font-semibold mt-8 mb-4 text-[#6B6B6B]">Conformance Status</h2>
          <p className="text-zinc-600 leading-relaxed">
            We strive to conform to WCAG 2.1 Level AA standards. Our applications are designed
            to be accessible to all users.
          </p>
          
          <h2 className="text-2xl font-semibold mt-8 mb-4 text-[#6B6B6B]">Feedback</h2>
          <p className="text-zinc-600 leading-relaxed">
            We welcome your feedback on the accessibility of our services. Please contact us
            if you encounter accessibility barriers.
          </p>
          
          <h2 className="text-2xl font-semibold mt-8 mb-4 text-[#6B6B6B]">Technical Specifications</h2>
          <p className="text-zinc-600 leading-relaxed">
            Our applications rely on standard web technologies including HTML, CSS, and JavaScript.
            They are designed to work with assistive technologies.
          </p>
        </div>

        <div className="mt-16 text-center pb-20">
          <Button variant="secondary" href="/">
            ← Back to Home
          </Button>
        </div>
      </div>
    </div>
  );
}
