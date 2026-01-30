import PageHeader from '../components/PageHeader';
import FeatureGrid from '../components/FeatureGrid';
import PricingTable from '../components/PricingTable';
import Accordion from '../components/Accordion';
import Button from '../components/Button';
import SectionDivider from '../components/SectionDivider';

interface AppLandingProps {
  title: string;
  subtitle: string;
  heroImage?: string;
  features: Array<{ title: string; description: string }>;
  pricing?: Array<{
    name: string;
    price: string;
    features: string[];
    cta: string;
    highlighted?: boolean;
  }>;
  faq?: Array<{ question: string; answer: string }>;
  ctaText?: string;
  ctaLink?: string;
}

export default function AppLanding({
  title,
  subtitle,
  heroImage,
  features,
  pricing,
  faq,
  ctaText = 'Get Started',
  ctaLink = '/contact',
}: AppLandingProps) {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <PageHeader title={title} subtitle={subtitle} accent="#6B6B6B" />

      {heroImage && (
        <div className="flex justify-center mb-16 fade-in">
          <img
            src={heroImage}
            alt={title}
            className="w-full max-w-3xl opacity-95 rounded-xl"
          />
        </div>
      )}

      <SectionDivider />

      {/* Features Section */}
      <section className="mb-32 fade-in-up">
        <h2 className="text-3xl font-semibold text-center mb-12 text-[#6B6B6B]">
          Features
        </h2>
        <FeatureGrid features={features} />
      </section>

      {/* Pricing Section */}
      {pricing && (
        <>
          <SectionDivider />
          <section className="mb-32 fade-in-up">
            <h2 className="text-3xl font-semibold text-center mb-12 text-[#6B6B6B]">
              Pricing
            </h2>
            <PricingTable tiers={pricing} />
          </section>
        </>
      )}

      {/* FAQ Section */}
      {faq && faq.length > 0 && (
        <>
          <SectionDivider />
          <section className="mb-32 fade-in-up">
            <h2 className="text-3xl font-semibold text-center mb-12 text-[#6B6B6B]\">
              Frequently Asked Questions
            </h2>
            <div className="max-w-3xl mx-auto">
              <Accordion items={faq} />
            </div>
          </section>
        </>
      )}

      {/* CTA Section */}
      <SectionDivider />
      <section className="text-center pb-32 fade-in">
        <h2 className="text-3xl font-semibold mb-6 text-[#6B6B6B]">
          Ready to Get Started?
        </h2>
        <p className="text-lg text-zinc-600 mb-8 max-w-2xl mx-auto">
          Join thousands of users who trust {title} for their needs.
        </p>
        <Button variant="primary" href={ctaLink}>
          {ctaText}
        </Button>
      </section>
    </div>
  );
}
