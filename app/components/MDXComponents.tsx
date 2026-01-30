import * as React from 'react';

type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

const headingElements = {
  1: 'h1',
  2: 'h2',
  3: 'h3',
  4: 'h4',
  5: 'h5',
  6: 'h6',
} as const;

export function MDXHeading({ level, children, ...props }: { level: HeadingLevel; children: React.ReactNode } & React.HTMLAttributes<HTMLHeadingElement>) {
  const sizes = {
    1: 'text-4xl font-bold mt-8 mb-4',
    2: 'text-3xl font-semibold mt-8 mb-4',
    3: 'text-2xl font-semibold mt-6 mb-3',
    4: 'text-xl font-semibold mt-4 mb-2',
    5: 'text-lg font-semibold mt-4 mb-2',
    6: 'text-base font-semibold mt-4 mb-2',
  };

  const Tag = headingElements[level] as React.ElementType;

  return React.createElement(Tag, { className: `${sizes[level]} text-[#6B6B6B]`, ...props }, children);
}

export function MDXParagraph({ children, ...props }: { children: React.ReactNode } & React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className="text-zinc-600 leading-relaxed mb-4" {...props}>
      {children}
    </p>
  );
}

export function MDXCode({ children, className }: { children: React.ReactNode; className?: string }) {
  const isBlock = className?.includes('language-');
  
  if (isBlock) {
    return (
      <pre className="bg-zinc-900 text-zinc-100 p-4 rounded-lg overflow-x-auto my-6">
        <code className={className}>{children}</code>
      </pre>
    );
  }
  
  return (
    <code className="bg-zinc-100 text-zinc-800 px-2 py-1 rounded text-sm">
      {children}
    </code>
  );
}

export function MDXCallout({ type = 'info', children }: { type?: 'info' | 'warning' | 'success'; children: React.ReactNode }) {
  const styles = {
    info: 'bg-blue-50 border-blue-200 text-blue-900',
    warning: 'bg-yellow-50 border-yellow-200 text-yellow-900',
    success: 'bg-green-50 border-green-200 text-green-900',
  };

  return (
    <div className={`border-l-4 p-4 my-6 ${styles[type]}`}>
      {children}
    </div>
  );
}

export function MDXList({ ordered, children, ...props }: { ordered?: boolean; children: React.ReactNode } & React.HTMLAttributes<HTMLOListElement | HTMLUListElement>) {
  const Tag = ordered ? 'ol' : 'ul';
  const listStyle = ordered ? 'list-decimal' : 'list-disc';
  
  return (
    <Tag className={`${listStyle} ml-6 mb-4 space-y-2 text-zinc-600`} {...props}>
      {children}
    </Tag>
  );
}

export function MDXListItem({ children, ...props }: { children: React.ReactNode } & React.LiHTMLAttributes<HTMLLIElement>) {
  return (
    <li className="leading-relaxed" {...props}>
      {children}
    </li>
  );
}
