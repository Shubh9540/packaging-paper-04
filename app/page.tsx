import type { ReactNode } from 'react';
import rawData from '@/data/templates.json';
import { PackagingPaperTemplateData } from '@/types/templates.types';
import { Hero } from '@/components/sections/Hero';
import { AboutUs } from '@/components/sections/AboutUs';
import { Products } from '@/components/sections/Products';
import { WhyChooseUs } from '@/components/sections/WhyChooseUs';
import { Services } from '@/components/sections/Services';
import { Process } from '@/components/sections/Process';
import { Testimonials } from '@/components/sections/Testimonials';
import { Faq } from '@/components/sections/Faq';
import { Contact } from '@/components/sections/Contact';

export default function Home() {
  const data = rawData as PackagingPaperTemplateData;
  const sections = data.categories.PackagingPaper.sections;
  const order = data.pages.home.components;

  const sectionMap: Record<string, ReactNode> = {
    Hero: <Hero data={sections.Hero.variants.PackagingPaperHero2} />,
    AboutUs: (
      <AboutUs
        data={sections.AboutUs.variants.PackagingPaperAboutUs2}
        missionVision={
          sections.MissionVision.variants.PackagingPaperMissionVision2
        }
      />
    ),
    Products: (
      <Products data={sections.Products.variants.PackagingPaperProducts2} />
    ),
    WhyChooseUs: (
      <WhyChooseUs data={sections.WhyChooseUs.variants.PackagingPaperWhyChooseUs2} />
    ),
    Services: <Services data={sections.Services.variants.PackagingPaperServices2} />,
    Process: <Process data={sections.Process.variants.PackagingPaperProcess2} />,
    Testimonials: (
      <Testimonials
        data={sections.Testimonials.variants.PackagingPaperTestimonials2}
      />
    ),
    Faq: <Faq data={sections.Faq.variants.PackagingPaperFaq2} />,
    Contact: <Contact data={sections.Contact.variants.PackagingPaperContact2} />,
  };

  return (
    <main className="flex min-h-screen w-full min-w-0 flex-col overflow-x-clip bg-[var(--color-bg-main)]">
      {order.map((item, idx) => (
        <div key={`${item.key}-${idx}`}>{sectionMap[item.key]}</div>
      ))}
    </main>
  );
}
