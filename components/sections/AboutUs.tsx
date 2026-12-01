import Image from 'next/image';
import {
  PackagingPaperAboutUsData,
  PackagingPaperMissionVisionData,
} from '@/types/templates.types';
import { MissionVision } from '@/components/sections/MissionVision';

interface AboutUsProps {
  data: PackagingPaperAboutUsData;
  missionVision: PackagingPaperMissionVisionData;
}

export function AboutUs({ data, missionVision }: AboutUsProps) {
  return (
    <section
      id="about"
      className="w-full overflow-hidden bg-[var(--color-bg-main)] py-8 lg:py-14"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column: About Us Copy + Packaging Products Image */}
          <div className="lg:col-span-6 min-w-0 flex flex-col gap-6">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <span
                  aria-hidden="true"
                  className="w-8 h-[3px] rounded-full bg-[var(--color-accent)] shrink-0"
                />
                <p className="text-sm sm:text-base font-semibold text-[var(--color-heading)]">
                  {data.eyebrow}
                </p>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-extrabold leading-[1.18] tracking-tight mb-4">
                <span className="block text-[var(--color-primary-deep)]">
                  {data.titleLine1}
                </span>
                <span className="block text-[var(--color-accent)]">
                  {data.titleLine2}
                </span>
              </h2>

              <p className="text-sm sm:text-base text-[var(--color-text)] leading-relaxed">
                {data.description}
              </p>
            </div>

            <div className="relative w-full overflow-hidden rounded-2xl bg-[var(--color-bg-soft)] shadow-sm lg:mt-6">
              <Image
                src={data.productsImage}
                alt={data.productsImageAlt}
                width={1200}
                height={750}
                unoptimized
                className="w-full h-[260px] sm:h-[320px] lg:h-[410px] object-cover object-center"
              />
            </div>
          </div>

          {/* Right Column: Paper Mill Image + Vision & Mission Cards */}
          <div className="lg:col-span-6 min-w-0 flex flex-col gap-6">
            <div className="relative w-full overflow-hidden rounded-2xl bg-[var(--color-bg-soft)] shadow-sm">
              <Image
                src={data.image}
                alt={data.imageAlt}
                width={1200}
                height={750}
                unoptimized
                className="w-full h-[240px] sm:h-[290px] lg:h-[310px] object-cover object-center"
              />
            </div>

            <MissionVision data={missionVision} />
          </div>
        </div>
      </div>
    </section>
  );
}
