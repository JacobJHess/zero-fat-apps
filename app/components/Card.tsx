interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({ children, className = '', hover = false }: CardProps) {
  const hoverStyles = hover ? 'hover:shadow-sm hover:bg-zinc-50 hover-lift' : '';
  
  return (
    <div className={`rounded-xl border border-zinc-300 bg-white/60 p-6 transition relative overflow-hidden ${hoverStyles} ${className}`}>
      <div className="absolute top-0 right-0 h-16 w-16 border-t border-r border-zinc-300 opacity-30" />
      {children}
    </div>
  );
}
