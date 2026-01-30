import PageHeader from '../components/PageHeader';
import Button from '../components/Button';
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cookie Policy | Zero Fat Apps",
  description: "Cookie policy for Zero Fat Apps.",
  alternates: {
    canonical: "/cookies",
  },
  openGraph: {
    title: "Cookie Policy | Zero Fat Apps",
    description: "Cookie policy for Zero Fat Apps.",
    url: "/cookies",
    type: "website",
  },
};

export default function CookiesPage() {
  return (
    <div className="w-full">
      <PageHeader 
        title="Cookie Policy" 
        accent="#6B6B6B"
      />
      
      <div className="max-w-3xl mx-auto">
        <p className="text-sm mb-12 text-center text-[#6B6B6B]">
          Last updated: {new Date().toLocaleDateString()}
        </p>
        
        <div className="prose prose-zinc max-w-none">
          <h2 className="text-2xl font-semibold mt-8 mb-4 text-[#6B6B6B]">What Are Cookies</h2>
          <p className="text-zinc-600 leading-relaxed">
            Cookies are small text files that are stored on your device when you visit our website.
            They help us provide you with a better experience.
          </p>
          
          <h2 className="text-2xl font-semibold mt-8 mb-4 text-[#6B6B6B]">How We Use Cookies</h2>
          <p className="text-zinc-600 leading-relaxed">
            We use cookies to understand how you use our services, remember your preferences,
            and improve your experience.
          </p>
          
          <h2 className="text-2xl font-semibold mt-8 mb-4 text-[#6B6B6B]">Types of Cookies</h2>
          <p className="text-zinc-600 leading-relaxed">
            We use essential cookies for site functionality, analytics cookies to understand usage,
            and preference cookies to remember your settings.
          </p>
          
          <h2 className="text-2xl font-semibold mt-8 mb-4 text-[#6B6B6B]">Managing Cookies</h2>
          <p className="text-zinc-600 leading-relaxed">
            You can control and delete cookies through your browser settings. Please note that
            removing cookies may affect your experience on our site.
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
