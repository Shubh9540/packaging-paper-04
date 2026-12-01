'use client';

import { useCallback, useEffect, useState, type ReactNode } from 'react';
import Image from 'next/image';
import useEmblaCarousel from 'embla-carousel-react';
import { FiChevronLeft, FiChevronRight, FiPlusCircle } from 'react-icons/fi';
import {
  LuFactory,
  LuLaptop,
  LuPackage,
  LuShoppingCart,
  LuUtensilsCrossed,
} from 'react-icons/lu';
import {
  IndustryServiceItem,
  PackagingPaperServicesData,
} from '@/types/templates.types';

interface ServicesProps {
  data: PackagingPaperServicesData;
}

const ICON_MAP: Record<IndustryServiceItem['icon'], ReactNode> = {
  utensils: <LuUtensilsCrossed size={20} className="shrink-0 text-white" />,
  cart: <LuShoppingCart size={20} className="shrink-0 text-white" />,
  laptop: <LuLaptop size={20} className="shrink-0 text-white" />,
  pharma: <FiPlusCircle size={20} className="shrink-0 text-white" />,
  factory: <LuFactory size={20} className="shrink-0 text-white" />,
  package: <LuPackage size={20} className="shrink-0 text-white" />,
};

export function Services({ data }: ServicesProps) {
  const isSlider = data.items.length > 5;
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: isSlider,
    align: 'start',
  });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on('select', onSelect);
    emblaApi.on('reInit', onSelect);
    return () => {
      emblaApi.off('select', onSelect);
      emblaApi.off('reInit', onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section
      id="industries"
      className="w-full overflow-hidden bg-[var(--color-bg-main)] py-8 lg:py-14"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          {/* Left Column: Section Heading & Description */}
          <div className="lg:col-span-4 min-w-0">
            <div className="inline-flex items-center gap-3 mb-3">
              <span className="inline-flex items-center rounded-full bg-[var(--color-accent)] px-4 py-1 text-xs sm:text-sm font-semibold text-white shadow-sm">
                {data.eyebrow}
              </span>
              <span
                aria-hidden="true"
                className="w-14 h-px bg-[var(--color-accent)]"
              />
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold leading-[1.15] tracking-tight mb-3">
              <span className="block text-[var(--color-primary-deep)]">
                {data.titleLine1}
              </span>
              <span className="block text-[var(--color-primary-deep)]">
                {data.titleLine2}
              </span>
              <span className="block text-[var(--color-accent)]">
                {data.titleAccent}
              </span>
            </h2>

            <p className="text-sm sm:text-base text-[var(--color-text)] leading-relaxed">
              {data.description}
            </p>
          </div>

          {/* Right Column: Industries Slider / Grid */}
          <div className="lg:col-span-8 min-w-0 relative px-2 sm:px-4">
            <div ref={emblaRef} className="overflow-hidden">
              <div className="flex -mx-1.5">
                {data.items.map((item, idx) => (
                  <div
                    key={`${item.id}-${idx}`}
                    className="min-w-0 flex-[0_0_50%] sm:flex-[0_0_33.333%] lg:flex-[0_0_20%] px-1.5"
                  >
                    <div className="rounded-2xl overflow-hidden shadow-md bg-white border border-[var(--color-border)]/60 flex flex-col h-full">
                      <div className="w-full h-[175px] sm:h-[190px] overflow-hidden bg-[var(--color-bg-soft)]">
                        <Image
                          src={item.image}
                          alt={item.imageAlt}
                          width={600}
                          height={750}
                          unoptimized
                          className="w-full h-full object-cover object-center"
                        />
                      </div>

                      <div className="bg-[var(--color-primary-deep)] text-white px-2.5 py-3 flex items-center justify-center gap-2 min-h-[56px]">
                        {ICON_MAP[item.icon]}
                        <span className="text-xs sm:text-[13px] font-semibold leading-tight text-center">
                          {item.title}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Slider Controls (only when items.length > 5) */}
            {isSlider && (
              <>
                <button
                  type="button"
                  aria-label={data.prevLabel}
                  onClick={() => emblaApi?.scrollPrev()}
                  className="flex items-center justify-center w-8 h-8 rounded-full bg-[var(--color-primary-deep)] text-white shadow-md hover:bg-[var(--color-primary-hover)] transition-colors absolute left-0 top-[42%] -translate-y-1/2 z-10"
                >
                  <FiChevronLeft size={18} />
                </button>
                <button
                  type="button"
                  aria-label={data.nextLabel}
                  onClick={() => emblaApi?.scrollNext()}
                  className="flex items-center justify-center w-8 h-8 rounded-full bg-[var(--color-primary-deep)] text-white shadow-md hover:bg-[var(--color-primary-hover)] transition-colors absolute right-0 top-[42%] -translate-y-1/2 z-10"
                >
                  <FiChevronRight size={18} />
                </button>

                {/* Pagination Dots */}
                <div className="mt-5 flex items-center justify-center gap-2">
                  {data.items.map((item, idx) => {
                    const isActive = idx === selectedIndex;
                    return (
                      <button
                        key={`${item.id}-dot-${idx}`}
                        type="button"
                        aria-label={item.title}
                        onClick={() => emblaApi?.scrollTo(idx)}
                        className={`w-2.5 h-2.5 rounded-full transition-colors ${
                          isActive
                            ? 'bg-[var(--color-accent)]'
                            : 'bg-[var(--color-border)] hover:bg-[var(--color-text-muted)]'
                        }`}
                      />
                    );
                  })}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

