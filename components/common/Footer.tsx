import type { ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaPhone,
  FaTiktok,
  FaWhatsapp,
  FaYoutube,
} from 'react-icons/fa6';
import { FiChevronRight, FiMail, FiMapPin } from 'react-icons/fi';
import { FooterData, SocialLinkItem } from '@/types/templates.types';

interface FooterProps {
  data: FooterData;
}

const SOCIAL_ICON_MAP: Record<SocialLinkItem['platform'], ReactNode> = {
  facebook: <FaFacebookF size={18} />,
  instagram: <FaInstagram size={19} />,
  linkedin: <FaLinkedinIn size={18} />,
  youtube: <FaYoutube size={20} />,
  whatsapp: <FaWhatsapp size={19} />,
  tiktok: <FaTiktok size={18} />,
};

export function Footer({ data }: FooterProps) {
  return (
    <footer className="relative w-full mt-12 bg-[var(--color-primary-deep)] text-white">
      {/* Main Footer Content */}
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8 pt-12 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Column 1: Logo & Description */}
          <div className="md:col-span-5 min-w-0">
            <Link href="/" className="inline-block mb-4">
              <Image
                src={data.logo}
                alt={data.logoAlt}
                width={460}
                height={140}
                unoptimized
                className="h-20 sm:h-24 w-auto object-contain"
              />
            </Link>

            <p className="text-base sm:text-[17px] text-white/90 leading-relaxed max-w-sm">
              {data.description}
            </p>
          </div>

          {/* Column 2: Quick Navigation Links */}
          <div className="md:col-span-3 min-w-0">
            <ul className="space-y-2.5">
              {data.quickLinks.map((link, idx) => (
                <li key={`${link.id}-${idx}`}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-2.5 text-base sm:text-[17px] font-medium text-white/95 hover:text-white transition-colors"
                  >
                    <FiChevronRight
                      size={16}
                      className="text-[var(--color-accent)] shrink-0"
                    />
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Floating Social Pill (Above) + Get In Touch (Aligned at Top) */}
          <div className="relative md:col-span-4 min-w-0">
            <div className="mb-6 md:mb-0 md:absolute md:-top-[76px] md:left-0">
              <div className="inline-flex items-center gap-3.5 rounded-xl bg-[var(--color-primary-deep)] border-2 border-white px-4 py-2.5 shadow-md">
                {data.socialLinks.map((soc, idx) => (
                  <a
                    key={`${soc.id}-${idx}`}
                    href={soc.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={soc.label}
                    className="w-11 h-11 rounded-full border-2 border-white flex items-center justify-center text-white hover:bg-white hover:text-[var(--color-primary-deep)] transition-colors"
                  >
                    {SOCIAL_ICON_MAP[soc.platform]}
                  </a>
                ))}
              </div>
            </div>

            <h3 className="text-2xl sm:text-[26px] font-bold text-white leading-tight">
              {data.contactInfoTitle}
            </h3>
            <span
              aria-hidden="true"
              className="block w-16 h-[3px] rounded-full bg-[var(--color-accent)] mt-2.5 mb-6"
            />

            <div className="space-y-4">
              <a
                href={data.phoneHref}
                className="flex items-center gap-3.5 text-base text-white/95 hover:text-white transition-colors"
              >
                <span className="w-9 h-9 rounded-md bg-[var(--color-accent)] text-white flex items-center justify-center shrink-0">
                  <FaPhone size={15} />
                </span>
                <span>{data.phone}</span>
              </a>

              <a
                href={data.emailHref}
                className="flex items-center gap-3.5 text-base text-white/95 hover:text-white transition-colors"
              >
                <span className="w-9 h-9 rounded-md bg-[var(--color-accent)] text-white flex items-center justify-center shrink-0">
                  <FiMail size={18} />
                </span>
                <span className="break-all">{data.email}</span>
              </a>

              <div className="flex items-center gap-3.5 text-base text-white/95">
                <span className="w-9 h-9 rounded-md bg-[var(--color-accent)] text-white flex items-center justify-center shrink-0">
                  <FiMapPin size={18} />
                </span>
                <span>{data.address}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Powered By Bar */}
        <div className="border-t border-white/50 mt-10 pt-5">
          <div className="flex flex-wrap items-center justify-center gap-3 text-sm sm:text-base text-white/95 text-center">
            <span
              aria-hidden="true"
              className="hidden sm:inline-block w-12 h-[2px] rounded-full bg-[var(--color-accent)]"
            />
            <span>
              {data.copyright} | {data.poweredByPrefix}{' '}
              <a
                href={data.poweredByHref}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-white underline-offset-4 hover:underline"
              >
                {data.poweredByLabel}
              </a>
            </span>
            <span
              aria-hidden="true"
              className="hidden sm:inline-block w-12 h-[2px] rounded-full bg-[var(--color-accent)]"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
