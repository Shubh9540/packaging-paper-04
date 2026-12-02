'use client';

import { useEffect, useState, type ReactNode } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FiArrowRight, FiMenu, FiX } from 'react-icons/fi';
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaPhone,
  FaTiktok,
  FaWhatsapp,
  FaYoutube,
} from 'react-icons/fa6';
import {
  PackagingPaperHeaderData,
  SocialLinkItem,
} from '@/types/templates.types';

interface HeaderProps {
  data: PackagingPaperHeaderData;
}

const SOCIAL_ICON_MAP: Record<SocialLinkItem['platform'], ReactNode> = {
  facebook: <FaFacebookF size={13} />,
  instagram: <FaInstagram size={14} />,
  linkedin: <FaLinkedinIn size={14} />,
  youtube: <FaYoutube size={15} />,
  tiktok: <FaTiktok size={13} />,
  whatsapp: <FaWhatsapp size={14} />,
};

export function Header({ data }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>(
    data.navLinks[0]?.href ?? '/'
  );

  useEffect(() => {
    const sectionHrefs = [
      ...data.navLinks.filter((l) => l.href.includes('#')).map((l) => l.href),
      ...(data.ctaHref.includes('#') ? [data.ctaHref] : []),
    ];

    const updateActiveSection = () => {
      if (window.scrollY < 120) {
        setActiveHref(data.navLinks[0]?.href ?? '/');
        return;
      }

      const offset = 150;
      let currentHref = data.navLinks[0]?.href ?? '/';

      for (const href of sectionHrefs) {
        const id = href.split('#')[1];
        if (!id) continue;
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset && rect.bottom > offset) {
          currentHref = href;
        }
      }

      setActiveHref(currentHref);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    return () => window.removeEventListener('scroll', updateActiveSection);
  }, [data.navLinks, data.ctaHref]);

  return (
    <header className="sticky top-0 z-50 w-full bg-[var(--color-bg-main)] shadow-sm">
      {/* Top Utility Bar */}
      <div className="w-full bg-[var(--color-primary-deep)] text-white">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-8 h-9 flex items-center justify-between gap-4 text-xs sm:text-[13px]">
          <a
            href={data.phoneHref}
            className="inline-flex items-center gap-2 font-medium text-white/95 hover:text-white transition-colors"
          >
            <FaPhone size={12} className="shrink-0" />
            <span>{data.phone}</span>
          </a>

          <div className="flex items-center">
            {data.socialLinks.map((item, idx) => (
              <div
                key={`${item.id}-${idx}`}
                className="flex items-center"
              >
                {idx > 0 && (
                  <span
                    aria-hidden="true"
                    className="h-3.5 w-px bg-white/25 mx-2.5 sm:mx-3"
                  />
                )}
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="text-white/90 hover:text-white transition-colors p-0.5"
                >
                  {SOCIAL_ICON_MAP[item.platform]}
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <div className="w-full border-b border-[var(--color-border)] bg-[var(--color-bg-main)]">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-8 py-2.5 flex items-center justify-between gap-4">
          {/* Left: Brand Logo */}
          <Link
            href="/"
            onClick={() => setActiveHref(data.navLinks[0]?.href ?? '/')}
            className="flex items-center shrink-0"
          >
            <Image
              src={data.logo}
              alt={data.logoAlt}
              width={420}
              height={120}
              unoptimized
              priority
              className="h-12 sm:h-14 lg:h-[60px] w-auto object-contain"
            />
          </Link>

          {/* Center: Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-5 xl:gap-7 text-[15px] font-medium text-[var(--color-heading)]"
          >
            {data.navLinks.map((link, idx) => {
              const isActive = activeHref === link.href;
              return (
                <Link
                  key={`${link.id}-${idx}`}
                  href={link.href}
                  onClick={() => setActiveHref(link.href)}
                  className={`relative whitespace-nowrap py-1.5 transition-colors ${
                    isActive
                      ? 'text-[var(--color-primary)] font-semibold'
                      : 'text-[var(--color-heading)] hover:text-[var(--color-primary)]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 bottom-0 h-[2.5px] rounded-full bg-[var(--color-accent)]"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right: Contact Us CTA Button */}
          <div className="hidden lg:flex items-center shrink-0">
            <Link
              href={data.ctaHref}
              onClick={() => setActiveHref(data.ctaHref)}
              className={`inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-[14px] font-semibold text-white shadow-sm transition-all shrink-0 whitespace-nowrap ${
                activeHref === data.ctaHref
                  ? 'bg-[var(--color-primary-deep)] ring-2 ring-[var(--color-accent)] ring-offset-2'
                  : 'bg-[var(--color-accent)] hover:opacity-90'
              }`}
            >
              <span>{data.ctaLabel}</span>
              <FiArrowRight size={15} className="shrink-0" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label={mobileOpen ? data.closeMenuLabel : data.mobileMenuLabel}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden p-2 text-[var(--color-heading)] hover:text-[var(--color-primary)] transition-colors"
          >
            {mobileOpen ? <FiX size={26} /> : <FiMenu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 z-50 bg-[var(--color-bg-main)] border-t border-[var(--color-border)] shadow-lg px-4 py-5 space-y-4">
          <nav className="flex flex-col gap-1.5">
            {data.navLinks.map((link, idx) => {
              const isActive = activeHref === link.href;
              return (
                <Link
                  key={`${link.id}-${idx}`}
                  href={link.href}
                  onClick={() => {
                    setActiveHref(link.href);
                    setMobileOpen(false);
                  }}
                  className={`rounded-lg px-4 py-2.5 text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[var(--color-primary-soft)] text-[var(--color-primary)] font-semibold border-l-4 border-[var(--color-accent)]'
                      : 'text-[var(--color-heading)] hover:bg-[var(--color-primary-soft)] hover:text-[var(--color-primary)]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="pt-3 border-t border-[var(--color-border)]">
            <Link
              href={data.ctaHref}
              onClick={() => {
                setActiveHref(data.ctaHref);
                setMobileOpen(false);
              }}
              className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-base font-semibold text-white shadow-sm transition-all ${
                activeHref === data.ctaHref
                  ? 'bg-[var(--color-primary-deep)] ring-2 ring-[var(--color-accent)] ring-offset-2'
                  : 'bg-[var(--color-accent)] hover:opacity-90'
              }`}
            >
              <span>{data.ctaLabel}</span>
              <FiArrowRight size={16} className="shrink-0" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
