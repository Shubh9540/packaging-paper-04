import type { ReactNode } from 'react';
import { LuEye, LuTarget } from 'react-icons/lu';
import {
  MissionVisionItem,
  PackagingPaperMissionVisionData,
} from '@/types/templates.types';

interface MissionVisionProps {
  data: PackagingPaperMissionVisionData;
}

const ICON_MAP: Record<MissionVisionItem['icon'], ReactNode> = {
  eye: <LuEye size={28} />,
  target: <LuTarget size={28} />,
};

const VARIANT_STYLES: Record<
  MissionVisionItem['variant'],
  {
    cardBg: string;
    badgeBg: string;
    dividerBg: string;
    titleColor: string;
  }
> = {
  vision: {
    cardBg: 'bg-[var(--color-primary-soft)]',
    badgeBg: 'bg-[var(--color-primary-deep)] text-white',
    dividerBg: 'bg-[var(--color-primary)]/25',
    titleColor: 'text-[var(--color-primary-deep)]',
  },
  mission: {
    cardBg: 'bg-[var(--color-bg-soft)]',
    badgeBg: 'bg-[var(--color-accent)] text-white',
    dividerBg: 'bg-[var(--color-accent)]/25',
    titleColor: 'text-[var(--color-accent)]',
  },
};

export function MissionVision({ data }: MissionVisionProps) {
  return (
    <div id="mission-vision" className="flex flex-col gap-5">
      {data.items.map((item, idx) => {
        const style = VARIANT_STYLES[item.variant];
        return (
          <div
            key={`${item.id}-${idx}`}
            className={`${style.cardBg} border border-[var(--color-border)] rounded-2xl p-5 sm:p-6 flex items-center gap-4 sm:gap-5 shadow-sm`}
          >
            <div
              className={`w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center shrink-0 ${style.badgeBg}`}
            >
              {ICON_MAP[item.icon]}
            </div>

            <span
              aria-hidden="true"
              className={`w-px self-stretch shrink-0 ${style.dividerBg}`}
            />

            <div className="min-w-0">
              <h3
                className={`text-lg sm:text-xl font-bold mb-1 ${style.titleColor}`}
              >
                {item.title}
              </h3>
              <p className="text-sm sm:text-[15px] text-[var(--color-text)] leading-relaxed">
                {item.description}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
