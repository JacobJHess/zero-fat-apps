interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
}

export default function Textarea({ label, className = '', ...props }: TextareaProps) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-zinc-700 mb-2">
          {label}
        </label>
      )}
      <textarea
        className={`w-full px-4 py-3 border border-zinc-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#6B6B6B] focus:border-transparent transition min-h-[120px] ${className}`}
        {...props}
      />
    </div>
  );
}
