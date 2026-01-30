import PageHeader from '../components/PageHeader';
import Button from '../components/Button';
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy | Zero Fat Apps",
  description: "Privacy policy for Zero Fat Apps - how we handle your data.",
  alternates: {
    canonical: "/privacy",
  },
  openGraph: {
    title: "Privacy Policy | Zero Fat Apps",
    description: "Privacy policy for Zero Fat Apps - how we handle your data.",
    url: "/privacy",
    type: "website",
  },
};

export default function PrivacyPage() {
  return (
    <div className="w-full">
      <PageHeader 
        title="Privacy Policy" 
        accent="#6B6B6B"
      />
      
      <div className="max-w-3xl mx-auto">
        <p className="text-sm mb-12 text-center text-[#6B6B6B]">
          Last updated: {new Date().toLocaleDateString()}
        </p>
        
        <div className="prose prose-zinc max-w-none">
          <h2 className="text-2xl font-semibold mt-8 mb-4 text-[#6B6B6B]">Introduction</h2>
          <p className="text-zinc-600 leading-relaxed">
            Zero Fat Apps ("we", "our", or "us") respects your privacy and is committed
            to protecting your personal data.
          </p>
          
          <h2 className="text-2xl font-semibold mt-8 mb-4 text-[#6B6B6B]">Data Collection</h2>
          <p className="text-zinc-600 leading-relaxed">
            We collect minimal data necessary to provide our services. This may include
            usage data, device information, and content you provide to our applications.
          </p>
          
          <h2 className="text-2xl font-semibold mt-8 mb-4 text-[#6B6B6B]">Data Usage</h2>
          <p className="text-zinc-600 leading-relaxed">
            We use collected data to improve our services, provide support, and enhance
            user experience. We do not sell your personal data to third parties.
          </p>
          
          <h2 className="text-2xl font-semibold mt-8 mb-4 text-[#6B6B6B]">Data Security</h2>
          <p className="text-zinc-600 leading-relaxed">
            We implement appropriate security measures to protect your data from
            unauthorized access, alteration, or destruction.
          </p>
          
          <h2 className="text-2xl font-semibold mt-8 mb-4 text-[#6B6B6B]">Contact</h2>
          <p className="text-zinc-600 leading-relaxed">
            If you have questions about this privacy policy, please contact us through
            our website.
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
