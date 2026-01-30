'use client';

import { useState } from 'react';

interface AccordionItem {
  question: string;
  answer: string;
}

interface AccordionProps {
  items: AccordionItem[];
}

export default function Accordion({ items }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="space-y-4">
      {items.map((item, idx) => (
        <div
          key={idx}
          className="border border-zinc-300 rounded-lg overflow-hidden bg-white/60"
        >
          <button
            onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
            className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-zinc-50 transition"
          >
            <span className="font-semibold text-[#6B6B6B]">{item.question}</span>
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className={`transition-transform ${openIndex === idx ? 'rotate-180' : ''}`}
            >
              <path d="M19 9l-7 7-7-7" />
            </svg>
          </button>
          {openIndex === idx && (
            <div className="px-6 pb-4 text-zinc-600">
              {item.answer}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
