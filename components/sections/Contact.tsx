'use client';

import { useState, type FormEvent } from 'react';
import Image from 'next/image';
import { FiCheckCircle, FiSend } from 'react-icons/fi';
import {
  LuBuilding2,
  LuMail,
  LuMessageSquare,
  LuPhone,
  LuUser,
} from 'react-icons/lu';
import { PackagingPaperContactData } from '@/types/templates.types';

interface ContactProps {
  data: PackagingPaperContactData;
}

export function Contact({ data }: ContactProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setPhone('');
    setCompany('');
    setMessage('');
    setSubmitted(false);
  };

  return (
    <section
      id="contact"
      className="w-full overflow-hidden bg-[var(--color-bg-main)] py-8 lg:py-14"
    >
      <div className="max-w-[1280px] mx-auto px-4 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Packaging Photo with Layered Tilted Accent Shapes */}
          <div className="lg:col-span-5 min-w-0 flex justify-center">
            <div className="relative w-full max-w-[460px] p-3 sm:p-4">
              {/* Warm Kraft / Burnt Orange Tilted Shape Behind */}
              <div
                aria-hidden="true"
                className="absolute inset-2 sm:inset-3 rounded-2xl bg-[var(--color-accent)] -rotate-3"
              />
              {/* Deep Forest Green Tilted Shape Behind */}
              <div
                aria-hidden="true"
                className="absolute inset-2 sm:inset-3 rounded-2xl bg-[var(--color-primary-deep)] rotate-2 -translate-x-1.5 translate-y-1.5"
              />

              {/* Foreground Crisp Photo */}
              <div className="relative z-10 overflow-hidden rounded-2xl shadow-lg bg-white">
                <Image
                  src={data.image}
                  alt={data.imageAlt}
                  width={1000}
                  height={850}
                  unoptimized
                  className="w-full h-[280px] sm:h-[340px] lg:h-[380px] object-cover object-center"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Header + Contact Form */}
          <div className="lg:col-span-7 min-w-0">
            <div className="text-center mb-6 lg:mb-8">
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

              <p className="text-sm sm:text-base text-[var(--color-text)] max-w-xl mx-auto mt-2.5 leading-relaxed">
                {data.description}
              </p>
            </div>

            {submitted ? (
              <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-soft)] p-8 text-center shadow-sm">
                <div className="w-14 h-14 rounded-full bg-[var(--color-primary-soft)] text-[var(--color-primary-deep)] flex items-center justify-center mx-auto mb-4">
                  <FiCheckCircle size={28} />
                </div>
                <h3 className="text-xl font-bold text-[var(--color-primary-deep)] mb-2">
                  {data.successTitle}
                </h3>
                <p className="text-sm sm:text-base text-[var(--color-text)] max-w-md mx-auto mb-6">
                  {data.successMessage}
                </p>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center justify-center rounded-xl bg-[var(--color-primary-deep)] px-7 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[var(--color-primary-hover)] transition-colors"
                >
                  {data.resetLabel}
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="grid grid-cols-1 sm:grid-cols-2 gap-4"
              >
                <div className="relative">
                  <LuUser
                    size={18}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--color-heading)]/70 pointer-events-none"
                  />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={data.namePlaceholder}
                    className="w-full rounded-lg border border-[var(--color-border)] bg-white pl-10 pr-4 py-3 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/30 focus:border-[var(--color-primary)]"
                  />
                </div>

                <div className="relative">
                  <LuMail
                    size={18}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--color-heading)]/70 pointer-events-none"
                  />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={data.emailPlaceholder}
                    className="w-full rounded-lg border border-[var(--color-border)] bg-white pl-10 pr-4 py-3 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/30 focus:border-[var(--color-primary)]"
                  />
                </div>

                <div className="relative">
                  <LuPhone
                    size={18}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--color-heading)]/70 pointer-events-none"
                  />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={data.phonePlaceholder}
                    className="w-full rounded-lg border border-[var(--color-border)] bg-white pl-10 pr-4 py-3 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/30 focus:border-[var(--color-primary)]"
                  />
                </div>

                <div className="relative">
                  <LuBuilding2
                    size={18}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--color-heading)]/70 pointer-events-none"
                  />
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder={data.companyPlaceholder}
                    className="w-full rounded-lg border border-[var(--color-border)] bg-white pl-10 pr-4 py-3 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/30 focus:border-[var(--color-primary)]"
                  />
                </div>

                <div className="relative sm:col-span-2">
                  <LuMessageSquare
                    size={18}
                    className="absolute left-3.5 top-4 text-[var(--color-heading)]/70 pointer-events-none"
                  />
                  <textarea
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={data.messagePlaceholder}
                    className="w-full rounded-lg border border-[var(--color-border)] bg-white pl-10 pr-4 py-3 text-sm text-[var(--color-heading)] placeholder:text-[var(--color-text-muted)] focus:outline-none focus:ring-2 focus:ring-[var(--color-primary)]/30 focus:border-[var(--color-primary)] resize-y"
                  />
                </div>

                <div className="sm:col-span-2 flex justify-center mt-2">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[var(--color-primary-deep)] px-8 py-3.5 text-sm sm:text-base font-semibold text-white shadow-md hover:bg-[var(--color-primary-hover)] transition-colors"
                  >
                    <FiSend size={17} className="shrink-0" />
                    <span>{data.submitLabel}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
