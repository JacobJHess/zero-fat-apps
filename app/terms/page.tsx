import PageHeader from '../components/PageHeader';
import Button from '../components/Button';
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service | Zero Fat Apps",
  description: "Terms of service for Zero Fat Apps applications and services.",
  alternates: {
    canonical: "/terms",
  },
  openGraph: {
    title: "Terms of Service | Zero Fat Apps",
    description: "Terms of service for Zero Fat Apps applications and services.",
    url: "/terms",
    type: "website",
  },
};

export default function TermsPage() {
  return (
    <div className="w-full">
      <PageHeader 
        title="Terms of Service" 
        accent="#6B6B6B"
      />
      
      <div className="max-w-3xl mx-auto">
        <p className="text-sm mb-12 text-center text-[#6B6B6B]">
          Last updated: {new Date().toLocaleDateString()}
        </p>
        
        <div className="prose prose-zinc max-w-none">
          <h2 className="text-2xl font-semibold mt-8 mb-4 text-[#6B6B6B]">Agreement to Terms</h2>
          <p className="text-zinc-600 leading-relaxed">
            By accessing or using Zero Fat Apps services, you agree to be bound by
            these Terms of Service.
          </p>
          
          <h2 className="text-2xl font-semibold mt-8 mb-4 text-[#6B6B6B]">Use License</h2>
          <p className="text-zinc-600 leading-relaxed">
            We grant you a limited, non-exclusive, non-transferable license to use
            our applications for personal or commercial purposes, subject to these terms.
          </p>
          
          <h2 className="text-2xl font-semibold mt-8 mb-4 text-[#6B6B6B]">User Responsibilities</h2>
          <p className="text-zinc-600 leading-relaxed">
            You are responsible for maintaining the security of your account and for
            all activities that occur under your account.
          </p>
          
          <h2 className="text-2xl font-semibold mt-8 mb-4 text-[#6B6B6B]">Prohibited Uses</h2>
          <p className="text-zinc-600 leading-relaxed">
            You may not use our services for any illegal purpose or in violation of
            any applicable laws or regulations.
          </p>
          
          <h2 className="text-2xl font-semibold mt-8 mb-4 text-[#6B6B6B]">Limitation of Liability</h2>
          <p className="text-zinc-600 leading-relaxed">
            Zero Fat Apps shall not be liable for any indirect, incidental, special,
            consequential, or punitive damages resulting from your use of our services.
          </p>
          
          <h2 className="text-2xl font-semibold mt-8 mb-4 text-[#6B6B6B]">Changes to Terms</h2>
          <p className="text-zinc-600 leading-relaxed">
            We reserve the right to modify these terms at any time. Continued use of
            our services constitutes acceptance of updated terms.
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
