interface Feature {
  title: string;
  description: string;
}

interface FeatureGridProps {
  features: Feature[];
  columns?: 2 | 3;
}

export default function FeatureGrid({ features, columns = 3 }: FeatureGridProps) {
  const gridCols = columns === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-2';
  
  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 ${gridCols} gap-8`}>
      {features.map((feature, idx) => (
        <div
          key={idx}
          className="rounded-xl border border-zinc-300 bg-white/60 p-6 hover:bg-zinc-50 transition relative overflow-hidden hover-lift"
        >
          <div className="absolute top-0 right-0 h-16 w-16 border-t border-r border-zinc-300 opacity-30" />
          <h3 className="text-xl font-semibold text-[#6B6B6B] relative z-10">{feature.title}</h3>
          <p className="mt-3 text-zinc-600 relative z-10">{feature.description}</p>
        </div>
      ))}
    </div>
  );
}
