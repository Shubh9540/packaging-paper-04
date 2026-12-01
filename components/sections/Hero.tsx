'use client';

import { useCallback, useEffect, useState, type ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import useEmblaCarousel from 'embla-carousel-react';
import { FiArrowLeft, FiArrowRight } from 'react-icons/fi';
import { LuLayers, LuLeaf, LuShieldCheck, LuTruck } from 'react-icons/lu';
import {
  HeroFeatureItem,
  PackagingPaperHeroData,
} from '@/types/templates.types';

interface HeroProps {
  data: PackagingPaperHeroData;
}

const FEATURE_ICON_MAP: Record<HeroFeatureItem['icon'], ReactNode> = {
  leaf: <LuLeaf size={36} className="text-[var(--color-primary)]" />,
  shield: <LuShieldCheck size={36} className="text-[var(--color-primary)]" />,
  layers: <LuLayers size={36} className="text-[var(--color-primary)]" />,
  truck: <LuTruck size={36} className="text-[var(--color-primary)]" />,
};

export function Hero({ data }: HeroProps) {
  const isSlider = data.slides.length > 1;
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
      id="hero"
      className="hero-surface relative w-full overflow-hidden py-8 lg:py-14"
    >
      <div className="relative max-w-[1280px] mx-auto px-4 lg:px-8">
        <div ref={emblaRef} className="overflow-hidden">
          <div className="flex">
            {data.slides.map((slide, idx) => (
              <div
                key={`${slide.id}-${idx}`}
                className="min-w-0 flex-[0_0_100%]"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center px-1 sm:px-6 lg:px-8">
                  {/* Left Column: Copy, Feature Icons & CTA */}
                  <div className="lg:col-span-6 min-w-0">
                    <div className="flex items-center gap-3 mb-3.5">
                      <span
                        aria-hidden="true"
                        className="w-10 h-[3.5px] rounded-full bg-[var(--color-accent)] shrink-0"
                      />
                      <p className="text-base sm:text-lg lg:text-xl font-bold text-[var(--color-heading)]">
                        {slide.eyebrow}
                      </p>
                    </div>

                    <h1 className="text-4xl sm:text-5xl lg:text-[58px] xl:text-[62px] font-extrabold leading-[1.1] tracking-tight mb-5">
                      <span className="block text-[var(--color-primary-deep)]">
                        {slide.titleLine1}
                      </span>
                      <span className="block text-[var(--color-accent)]">
                        {slide.titleLine2}
                      </span>
                    </h1>

                    <p className="text-base sm:text-lg lg:text-[19px] text-[var(--color-text)] leading-relaxed max-w-xl mb-7">
                      {slide.description}
                    </p>

                    {/* 4 Feature Highlights with Dividers */}
                    <div className="grid grid-cols-2 sm:inline-grid sm:grid-cols-4 gap-y-5 sm:gap-y-0 sm:divide-x divide-[var(--color-border)] mb-8">
                      {slide.features.map((feat, fIdx) => (
                        <div
                          key={`${feat.id}-${fIdx}`}
                          className="flex flex-col items-center text-center px-3 sm:px-5 first:sm:pl-0 last:sm:pr-0"
                        >
                          <div className="mb-2.5 flex items-center justify-center">
                            {FEATURE_ICON_MAP[feat.icon]}
                          </div>
                          <span className="text-sm sm:text-[15px] font-semibold leading-snug text-[var(--color-heading)] max-w-[100px]">
                            {feat.label}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div>
                      <Link
                        href={slide.ctaHref}
                        className="inline-flex items-center gap-2.5 rounded-full bg-[var(--color-accent)] px-8 py-3.5 text-base font-semibold text-white shadow-sm transition-opacity hover:opacity-90"
                      >
                        <span>{slide.ctaLabel}</span>
                        <FiArrowRight size={18} className="shrink-0" />
                      </Link>
                    </div>
                  </div>

                  {/* Right Column: Full-Color Crisp Product Image */}
                  <div className="lg:col-span-6 min-w-0">
                    <div className="relative w-full overflow-hidden rounded-2xl bg-[var(--color-bg-soft)] shadow-md">
                      <Image
                        src={slide.image}
                        alt={slide.imageAlt}
                        width={1400}
                        height={933}
                        unoptimized
                        priority={idx === 0}
                        className="w-full h-[240px] sm:h-[320px] lg:h-[380px] object-cover object-center"
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Slider Navigation Arrows (only when > 1 slide) */}
        {isSlider && (
          <>
            <button
              type="button"
              aria-label={data.prevLabel}
              onClick={() => emblaApi?.scrollPrev()}
              className="hidden sm:flex items-center justify-center w-9 h-9 rounded-full bg-[var(--color-bg-soft)] border border-[var(--color-border)] text-[var(--color-heading)] shadow-sm hover:bg-[var(--color-primary)] hover:text-white transition-colors absolute left-2 lg:left-3 top-1/2 -translate-y-1/2 z-10"
            >
              <FiArrowLeft size={16} />
            </button>
            <button
              type="button"
              aria-label={data.nextLabel}
              onClick={() => emblaApi?.scrollNext()}
              className="hidden sm:flex items-center justify-center w-9 h-9 rounded-full bg-[var(--color-bg-soft)] border border-[var(--color-border)] text-[var(--color-heading)] shadow-sm hover:bg-[var(--color-primary)] hover:text-white transition-colors absolute right-2 lg:right-3 top-1/2 -translate-y-1/2 z-10"
            >
              <FiArrowRight size={16} />
            </button>

            {/* Pagination Dots */}
            <div className="mt-6 flex items-center justify-center gap-2">
              {data.slides.map((slide, idx) => {
                const isActive = idx === selectedIndex;
                return (
                  <button
                    key={`${slide.id}-dot-${idx}`}
                    type="button"
                    aria-label={`${slide.titleLine1} ${slide.titleLine2}`}
                    onClick={() => emblaApi?.scrollTo(idx)}
                    className={`h-2.5 rounded-full transition-all ${
                      isActive
                        ? 'w-6 bg-[var(--color-accent)]'
                        : 'w-2.5 bg-[var(--color-border)] hover:bg-[var(--color-text-muted)]'
                    }`}
                  />
                );
              })}
            </div>
          </>
        )}
      </div>
    </section>
  );
}
