import type { ReactNode } from 'react';
import Image from 'next/image';
import {
  LuLayers,
  LuRecycle,
  LuRuler,
  LuShieldCheck,
  LuTruck,
} from 'react-icons/lu';
import {
  PackagingPaperProductsData,
  ProductHighlightItem,
} from '@/types/templates.types';

interface ProductsProps {
  data: PackagingPaperProductsData;
}

const HIGHLIGHT_ICON_MAP: Record<ProductHighlightItem['icon'], ReactNode> = {
  shield: <LuShieldCheck size={26} className="text-white/95 shrink-0" />,
  recycle: <LuRecycle size={26} className="text-white/95 shrink-0" />,
  layers: <LuLayers size={26} className="text-white/95 shrink-0" />,
  ruler: <LuRuler size={26} className="text-white/95 shrink-0" />,
  truck: <LuTruck size={26} className="text-white/95 shrink-0" />,
};

export function Products({ data }: ProductsProps) {
  return (
    <section
      id="products"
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

          <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-extrabold text-[var(--color-primary-deep)] leading-tight tracking-tight">
            {data.title}
          </h2>
        </div>

        {/* 6-Card Product Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-5">
          {data.items.map((item, idx) => (
            <div
              key={`${item.id}-${idx}`}
              className="bg-[var(--color-bg-soft)] border border-[var(--color-border)]/80 rounded-2xl p-3 sm:p-4 flex flex-col items-center text-center shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="w-full aspect-square rounded-xl overflow-hidden bg-white mb-3">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  width={1000}
                  height={1000}
                  unoptimized
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <h3 className="text-sm sm:text-[15px] font-bold text-[var(--color-heading)] leading-snug">
                {item.title}
              </h3>
            </div>
          ))}
        </div>

        {/* Bottom Deep Green Feature Strip */}
        <div className="mt-8 bg-[var(--color-primary-deep)] text-white rounded-xl py-4 px-4 sm:px-6 shadow-sm">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-y-3 lg:gap-y-0 lg:divide-x lg:divide-white/20">
            {data.highlights.map((hl, idx) => (
              <div
                key={`${hl.id}-${idx}`}
                className="flex items-center justify-center gap-3 px-3 text-sm sm:text-[15px] font-semibold"
              >
                {HIGHLIGHT_ICON_MAP[hl.icon]}
                <span>{hl.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

