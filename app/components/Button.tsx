interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  children: React.ReactNode;
  href?: string;
}

export default function Button({ variant = 'primary', children, className = '', href, ...props }: ButtonProps) {
  const baseStyles = 'px-6 py-3 rounded-lg font-medium transition hover-lift';
  
  const variants = {
    primary: 'bg-[#6B6B6B] text-white hover:bg-zinc-700',
    secondary: 'border border-[#6B6B6B] text-[#6B6B6B] hover:bg-zinc-100',
    ghost: 'text-[#6B6B6B] hover:text-black hover:bg-zinc-50',
  };

  if (href) {
    return (
      <a href={href} className={`${baseStyles} ${variants[variant]} ${className}`}>
        {children}
      </a>
    );
  }

  return (
    <button className={`${baseStyles} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
