interface PricingTier {
  name: string;
  price: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
}

interface PricingTableProps {
  tiers: PricingTier[];
}

export default function PricingTable({ tiers }: PricingTableProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {tiers.map((tier, idx) => (
        <div
          key={idx}
          className={`rounded-xl border p-8 transition relative overflow-hidden ${
            tier.highlighted
              ? 'border-zinc-800 bg-zinc-900 text-white shadow-lg scale-105'
              : 'border-zinc-300 bg-white/60 hover:bg-zinc-50'
          }`}
        >
          {tier.highlighted && (
            <div className="absolute top-4 right-4 bg-white text-black text-xs px-3 py-1 rounded-full font-medium">
              Popular
            </div>
          )}
          <h3 className={`text-2xl font-bold mb-2 ${tier.highlighted ? 'text-white' : 'text-[#6B6B6B]'}`}>
            {tier.name}
          </h3>
          <div className="mb-6">
            <span className={`text-4xl font-bold ${tier.highlighted ? 'text-white' : 'text-black'}`}>
              {tier.price}
            </span>
            <span className={tier.highlighted ? 'text-zinc-300' : 'text-zinc-600'}>/month</span>
          </div>
          <ul className="space-y-3 mb-8">
            {tier.features.map((feature, i) => (
              <li key={i} className="flex items-start gap-2">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  className="flex-shrink-0"
                >
                  <path d="M20 6L9 17l-5-5" />
                </svg>
                <span className={tier.highlighted ? 'text-zinc-200' : 'text-zinc-600'}>{feature}</span>
              </li>
            ))}
          </ul>
          <button
            className={`w-full py-3 rounded-lg font-medium transition ${
              tier.highlighted
                ? 'bg-white text-black hover:bg-zinc-100'
                : 'bg-black text-white hover:bg-zinc-800'
            }`}
          >
            {tier.cta}
          </button>
        </div>
      ))}
    </div>
  );
}
