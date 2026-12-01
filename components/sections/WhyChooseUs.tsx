import type { ReactNode } from 'react';
import Image from 'next/image';
import {
  LuCoins,
  LuLeaf,
  LuSettings,
  LuShieldCheck,
} from 'react-icons/lu';
import {
  PackagingPaperWhyChooseUsData,
  WhyChooseUsItem,
} from '@/types/templates.types';

interface WhyChooseUsProps {
  data: PackagingPaperWhyChooseUsData;
}

const ICON_MAP: Record<WhyChooseUsItem['icon'], ReactNode> = {
  shield: <LuShieldCheck size={44} className="text-[var(--color-primary)]" />,
  leaf: <LuLeaf size={44} className="text-[var(--color-primary)]" />,
  settings: <LuSettings size={44} className="text-[var(--color-primary)]" />,
  coins: <LuCoins size={44} className="text-[var(--color-primary)]" />,
};

export function WhyChooseUs({ data }: WhyChooseUsProps) {
  return (
    <section
      id="why-choose-us"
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

        {/* 4 Strength Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {data.items.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className={`${
                item.featured
                  ? 'bg-[var(--color-bg-soft)]'
                  : 'bg-[var(--color-card)]'
              } border border-[var(--color-border)]/70 rounded-2xl p-6 text-center shadow-sm hover:shadow-md transition-shadow`}
            >
              <div
                className={`w-20 h-20 rounded-full mx-auto mb-4 flex items-center justify-center ${
                  item.featured
                    ? 'bg-[#f5ebd9]'
                    : 'bg-[var(--color-primary-soft)]'
                }`}
              >
                {ICON_MAP[item.icon]}
              </div>

              <h3 className="text-lg font-bold text-[var(--color-primary-deep)] mb-2">
                {item.title}
              </h3>

              <span
                aria-hidden="true"
                className="block w-8 h-[2.5px] rounded-full bg-[var(--color-accent)] mx-auto mb-3"
              />

              <p className="text-sm text-[var(--color-text)] leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Transparent PNG Banner */}
        <div className="mt-8 flex justify-center">
          <Image
            src={data.bannerImage}
            alt={data.bannerImageAlt}
            width={1024}
            height={192}
            unoptimized
            className="w-full max-w-[960px] h-auto object-contain"
          />
        </div>
      </div>
    </section>
  );
}

