interface PageHeaderProps {
  title: string;
  subtitle?: string;
  accent?: string;
}

export default function PageHeader({ title, subtitle, accent }: PageHeaderProps) {
  return (
    <div className="text-center py-20 fade-in">
      <h1 className={`text-5xl md:text-6xl font-extrabold tracking-tight mb-6 leading-tight ${accent ? `text-[${accent}]` : 'text-[#6B6B6B]'}`}>
        {title}
      </h1>
      {subtitle && (
        <p className="text-lg md:text-xl text-zinc-600 max-w-2xl mx-auto leading-snug">
          {subtitle}
        </p>
      )}
    </div>
  );
}
