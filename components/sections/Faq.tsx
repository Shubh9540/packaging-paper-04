'use client';

import { useState } from 'react';
import { FiMinus, FiPlus } from 'react-icons/fi';
import { PackagingPaperFaqData } from '@/types/templates.types';

interface FaqProps {
  data: PackagingPaperFaqData;
}

export function Faq({ data }: FaqProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faqs"
      className="w-full overflow-hidden bg-[var(--color-bg-main)] py-8 lg:py-14"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-8 lg:mb-10">
          <div className="inline-flex items-center justify-center gap-3 mb-3">
            <span
              aria-hidden="true"
              className="w-10 h-px bg-[var(--color-accent)]"
            />
            <span className="inline-flex items-center rounded-full bg-[var(--color-accent)] px-4 py-1 text-xs sm:text-sm font-semibold text-white shadow-sm">
              {data.eyebrow}
            </span>
            <span
              aria-hidden="true"
              className="w-10 h-px bg-[var(--color-accent)]"
            />
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-extrabold leading-tight tracking-tight">
            <span className="text-[var(--color-primary-deep)]">
              {data.titlePart1}{' '}
            </span>
            <span className="text-[var(--color-accent)]">
              {data.titlePart2}
            </span>
          </h2>

          <p className="text-sm sm:text-base text-[var(--color-text)] max-w-2xl mx-auto mt-2.5 leading-relaxed">
            {data.description}
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-[820px] mx-auto space-y-3">
          {data.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={`${item.id}-${idx}`}
                className={`overflow-hidden rounded-lg transition-shadow ${
                  isOpen
                    ? 'shadow-sm border border-[var(--color-border)]/70'
                    : 'border border-[var(--color-border)]/80 bg-white'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className={`w-full px-5 sm:px-6 py-4 flex items-center justify-between gap-4 text-left transition-colors ${
                    isOpen
                      ? 'bg-[var(--color-primary-deep)] text-white'
                      : 'bg-white text-[var(--color-heading)] hover:bg-[var(--color-bg-soft)]/50'
                  }`}
                >
                  <span className="text-sm sm:text-base font-semibold leading-snug">
                    {item.question}
                  </span>

                  <span
                    className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? 'bg-white text-[var(--color-primary-deep)]'
                        : 'bg-[var(--color-accent)] text-white'
                    }`}
                  >
                    {isOpen ? <FiMinus size={16} /> : <FiPlus size={16} />}
                  </span>
                </button>

                {isOpen && (
                  <div className="bg-[var(--color-bg-soft)] px-5 sm:px-6 py-4 text-sm sm:text-[15px] text-[var(--color-text)] leading-relaxed border-t border-[var(--color-border)]/40">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

