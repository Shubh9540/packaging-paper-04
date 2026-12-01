'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { FaQuoteLeft, FaStar } from 'react-icons/fa6';
import { PackagingPaperTestimonialsData } from '@/types/templates.types';

interface TestimonialsProps {
  data: PackagingPaperTestimonialsData;
}

const ORBITAL_POSITIONS = [
  'top-0 left-4 xl:left-8 w-24 h-24',
  'bottom-0 left-6 xl:left-10 w-20 h-20',
  'top-0 right-4 xl:right-8 w-24 h-24',
  'top-1/2 -translate-y-1/2 right-0 xl:right-2 w-14 h-14',
  'bottom-0 right-6 xl:right-10 w-20 h-20',
];

export function Testimonials({ data }: TestimonialsProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = data.items.length;

  useEffect(() => {
    if (total <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 3500);
    return () => clearInterval(timer);
  }, [total]);

  const activeItem = data.items[activeIndex] ?? data.items[0];
  const nextItem = data.items[(activeIndex + 1) % total] ?? activeItem;

  if (!activeItem) return null;

  return (
    <section
      id="testimonials"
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
        </div>

        {/* Orbital Avatars + Stacked Auto-Sliding Quote Cards */}
        <div className="relative max-w-[1060px] mx-auto py-2">
          {/* Left Decorative Dashed Arc */}
          <svg
            aria-hidden="true"
            viewBox="0 0 120 340"
            fill="none"
            className="hidden lg:block absolute left-8 xl:left-12 top-6 w-28 h-[320px] text-[var(--color-primary-deep)]/60 pointer-events-none"
          >
            <path
              d="M65 20C10 95 10 235 65 315"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeDasharray="6 6"
              strokeLinecap="round"
            />
          </svg>

          {/* Right Decorative Dashed Loop */}
          <svg
            aria-hidden="true"
            viewBox="0 0 140 340"
            fill="none"
            className="hidden lg:block absolute right-4 xl:right-8 top-6 w-32 h-[320px] text-[var(--color-primary-deep)]/60 pointer-events-none"
          >
            <path
              d="M70 20C110 80 120 135 105 175C90 215 15 245 30 215C45 185 115 235 80 315"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeDasharray="6 6"
              strokeLinecap="round"
            />
          </svg>

          {/* Desktop Orbital Avatars (Decorative, No Buttons) */}
          {data.items.slice(0, 5).map((item, idx) => {
            const isActive = idx === activeIndex;
            const posClass = ORBITAL_POSITIONS[idx] ?? ORBITAL_POSITIONS[0];
            return (
              <div
                key={`${item.id}-orb-${idx}`}
                className={`hidden lg:block absolute ${posClass} rounded-full overflow-hidden border-4 border-white shadow-lg transition-all duration-500 z-10 ${
                  isActive ? 'ring-4 ring-[var(--color-accent)] scale-105' : ''
                }`}
              >
                <Image
                  src={item.avatar}
                  alt={item.avatarAlt}
                  width={240}
                  height={240}
                  unoptimized
                  className="w-full h-full object-cover"
                />
              </div>
            );
          })}

          {/* Center Stacked Down-to-Up Auto-Slider */}
          <div className="relative max-w-[660px] mx-auto pb-5">
            {/* Background Next Card (Peeking from Behind & Below) */}
            <div
              aria-hidden="true"
              className="absolute inset-x-4 sm:inset-x-6 top-4 bottom-0 rounded-3xl bg-white border border-[var(--color-border)]/50 shadow-sm scale-[0.97] opacity-90 flex flex-col justify-end p-6 text-center pointer-events-none"
            >
              <p className="text-xs text-[var(--color-text-muted)] truncate">
                {nextItem.name} — {nextItem.role}
              </p>
            </div>

            {/* Active Front Card (Animates Down-to-Up) */}
            <div className="relative overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeItem.id}-${activeIndex}`}
                  initial={{ y: 28, opacity: 0, scale: 0.97 }}
                  animate={{ y: 0, opacity: 1, scale: 1 }}
                  exit={{ y: -24, opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.45, ease: 'easeInOut' }}
                  className="relative bg-white rounded-3xl shadow-[0_12px_40px_rgba(17,75,39,0.08)] border border-[var(--color-border)]/60 px-6 sm:px-12 py-8 sm:py-10 text-center"
                >
                  <div className="flex justify-center mb-5 text-[var(--color-accent)]">
                    <FaQuoteLeft size={36} />
                  </div>

                  <p className="text-sm sm:text-base lg:text-[17px] text-[var(--color-heading)] leading-relaxed mb-6">
                    {activeItem.quote}
                  </p>

                  <span
                    aria-hidden="true"
                    className="block w-14 h-[2px] rounded-full bg-[var(--color-accent)] mx-auto mb-4"
                  />

                  <h3 className="text-lg sm:text-xl font-bold text-[var(--color-primary-deep)]">
                    {activeItem.name}
                  </h3>

                  <p className="text-xs sm:text-sm text-[var(--color-text-muted)] mb-3">
                    {activeItem.role}
                  </p>

                  <div className="flex items-center justify-center gap-1 text-[#f59e0b]">
                    {Array.from({ length: activeItem.rating }).map((_, sIdx) => (
                      <FaStar key={`${activeItem.id}-star-${sIdx}`} size={16} />
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
