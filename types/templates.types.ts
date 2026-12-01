export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
}

export interface SocialLinkItem {
  id: string;
  platform: 'facebook' | 'instagram' | 'linkedin' | 'youtube' | 'tiktok' | 'whatsapp';
  label: string;
  href: string;
}

export interface FooterData {
  logo: string;
  logoAlt: string;
  description: string;
  quickLinksTitle: string;
  quickLinks: NavLinkItem[];
  moreLinksTitle: string;
  moreLinks: NavLinkItem[];
  contactInfoTitle: string;
  phone: string;
  phoneHref: string;
  email: string;
  emailHref: string;
  address: string;
  socialLinks: SocialLinkItem[];
  followLabel: string;
  copyright: string;
  poweredByPrefix: string;
  poweredByLabel: string;
  poweredByHref: string;
}

export interface PackagingPaperHeaderData {
  logo: string;
  logoAlt: string;
  phone: string;
  phoneHref: string;
  socialLinks: SocialLinkItem[];
  navLinks: NavLinkItem[];
  ctaLabel: string;
  ctaHref: string;
  mobileMenuLabel: string;
  closeMenuLabel: string;
}

export interface HeroFeatureItem {
  id: string;
  icon: 'leaf' | 'shield' | 'layers' | 'truck';
  label: string;
}

export interface HeroSlideItem {
  id: string;
  eyebrow: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  features: HeroFeatureItem[];
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
}

export interface PackagingPaperHeroData {
  prevLabel: string;
  nextLabel: string;
  slides: HeroSlideItem[];
}

export interface PackagingPaperAboutUsData {
  eyebrow: string;
  titleLine1: string;
  titleLine2: string;
  description: string;
  image: string;
  imageAlt: string;
  productsImage: string;
  productsImageAlt: string;
}

export interface MissionVisionItem {
  id: string;
  icon: 'eye' | 'target';
  variant: 'vision' | 'mission';
  title: string;
  description: string;
}

export interface PackagingPaperMissionVisionData {
  items: MissionVisionItem[];
}

export interface ProductItem {
  id: string;
  title: string;
  image: string;
  imageAlt: string;
}

export interface ProductHighlightItem {
  id: string;
  icon: 'shield' | 'recycle' | 'layers' | 'ruler' | 'truck';
  label: string;
}

export interface PackagingPaperProductsData {
  eyebrow: string;
  title: string;
  items: ProductItem[];
  highlights: ProductHighlightItem[];
}

export interface WhyChooseUsItem {
  id: string;
  icon: 'shield' | 'leaf' | 'settings' | 'coins';
  title: string;
  description: string;
  featured?: boolean;
}

export interface PackagingPaperWhyChooseUsData {
  eyebrow: string;
  titlePart1: string;
  titlePart2: string;
  description: string;
  items: WhyChooseUsItem[];
  bannerImage: string;
  bannerImageAlt: string;
}

export interface IndustryServiceItem {
  id: string;
  icon: 'utensils' | 'cart' | 'laptop' | 'pharma' | 'factory' | 'package';
  title: string;
  image: string;
  imageAlt: string;
}

export interface PackagingPaperServicesData {
  eyebrow: string;
  titleLine1: string;
  titleLine2: string;
  titleAccent: string;
  description: string;
  prevLabel: string;
  nextLabel: string;
  items: IndustryServiceItem[];
}

export interface PackagingPaperContactData {
  eyebrow: string;
  titlePart1: string;
  titlePart2: string;
  description: string;
  image: string;
  imageAlt: string;
  namePlaceholder: string;
  emailPlaceholder: string;
  phonePlaceholder: string;
  companyPlaceholder: string;
  messagePlaceholder: string;
  submitLabel: string;
  successTitle: string;
  successMessage: string;
  resetLabel: string;
}

export interface ProcessStepItem {
  id: string;
  stepNumber: string;
  icon: 'clipboard' | 'monitor' | 'settings' | 'truck';
  title: string;
  description: string;
}

export interface PackagingPaperProcessData {
  eyebrow: string;
  titlePart1: string;
  titlePart2: string;
  steps: ProcessStepItem[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  quote: string;
  rating: number;
  avatar: string;
  avatarAlt: string;
}

export interface PackagingPaperTestimonialsData {
  eyebrow: string;
  titlePart1: string;
  titlePart2: string;
  items: TestimonialItem[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface PackagingPaperFaqData {
  eyebrow: string;
  titlePart1: string;
  titlePart2: string;
  description: string;
  items: FaqItem[];
}

export interface HomeComponentEntry {
  key: 'Hero' | 'AboutUs' | 'Products' | 'WhyChooseUs' | 'Services' | 'Process' | 'Testimonials' | 'Faq' | 'Contact';
  component: string;
}

export interface PackagingPaperTemplateData {
  common: {
    theme: {
      fontFamily: string;
      displayFontFamily: string;
    };
    Footer: FooterData;
  };
  categories: {
    PackagingPaper: {
      sections: {
        Header: {
          variants: {
            PackagingPaperHeader2: PackagingPaperHeaderData;
          };
        };
        Hero: {
          variants: {
            PackagingPaperHero2: PackagingPaperHeroData;
          };
        };
        AboutUs: {
          variants: {
            PackagingPaperAboutUs2: PackagingPaperAboutUsData;
          };
        };
        MissionVision: {
          variants: {
            PackagingPaperMissionVision2: PackagingPaperMissionVisionData;
          };
        };
        Products: {
          variants: {
            PackagingPaperProducts2: PackagingPaperProductsData;
          };
        };
        WhyChooseUs: {
          variants: {
            PackagingPaperWhyChooseUs2: PackagingPaperWhyChooseUsData;
          };
        };
        Services: {
          variants: {
            PackagingPaperServices2: PackagingPaperServicesData;
          };
        };
        Process: {
          variants: {
            PackagingPaperProcess2: PackagingPaperProcessData;
          };
        };
        Testimonials: {
          variants: {
            PackagingPaperTestimonials2: PackagingPaperTestimonialsData;
          };
        };
        Faq: {
          variants: {
            PackagingPaperFaq2: PackagingPaperFaqData;
          };
        };
        Contact: {
          variants: {
            PackagingPaperContact2: PackagingPaperContactData;
          };
        };
      };
    };
  };
  pages: {
    home: {
      components: HomeComponentEntry[];
    };
  };
}
