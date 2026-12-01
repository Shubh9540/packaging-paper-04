import type { ReactNode } from 'react';
import {
  LuClipboardCheck,
  LuMonitor,
  LuSettings,
  LuTruck,
} from 'react-icons/lu';
import {
  PackagingPaperProcessData,
  ProcessStepItem,
} from '@/types/templates.types';

interface ProcessProps {
  data: PackagingPaperProcessData;
}

const ICON_MAP: Record<ProcessStepItem['icon'], ReactNode> = {
  clipboard: (
    <LuClipboardCheck size={68} className="text-[var(--color-primary-deep)]" />
  ),
  monitor: <LuMonitor size={68} className="text-[var(--color-primary-deep)]" />,
  settings: (
    <LuSettings size={68} className="text-[var(--color-primary-deep)]" />
  ),
  truck: <LuTruck size={68} className="text-[var(--color-primary-deep)]" />,
};

export function Process({ data }: ProcessProps) {
  return (
    <section
      id="process"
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

        {/* 4-Step Process Flow */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
          {data.steps.map((step, idx) => (
            <div
              key={`${step.id}-${idx}`}
              className="relative flex flex-col items-center text-center px-2"
            >
              {/* Dashed Icon Box + Step Number Badge */}
              <div className="relative w-32 h-32 sm:w-36 sm:h-36 border-2 border-dashed border-[var(--color-accent)] rounded-none flex items-center justify-center bg-[var(--color-card)]">
                <span className="absolute -top-4 -right-4 w-9 h-9 rounded-full bg-[var(--color-accent)] text-white text-base font-bold flex items-center justify-center shadow-sm">
                  {step.stepNumber}
                </span>
                {ICON_MAP[step.icon]}
              </div>

              {/* Curved Dotted Arrow Connector (Desktop, downward smile arc) */}
              {idx < data.steps.length - 1 && (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 80 32"
                  fill="none"
                  className="hidden lg:block absolute top-14 -right-10 w-20 h-8 text-[var(--color-primary-deep)] pointer-events-none"
                >
                  <path
                    d="M4 12C24 28 52 28 74 10"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeDasharray="4 4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M66 9L75 9L72 18"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}

              <h3 className="text-base sm:text-lg font-bold text-[var(--color-primary-deep)] mt-5 mb-2">
                {step.title}
              </h3>

              <p className="text-xs sm:text-sm text-[var(--color-text)] leading-relaxed max-w-[230px]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

