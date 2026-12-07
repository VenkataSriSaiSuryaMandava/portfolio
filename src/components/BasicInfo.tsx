"use client";

import SectionHeading from '@/components/SectionHeading';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { FaEnvelope, FaMapMarkerAlt, FaPhoneAlt } from 'react-icons/fa';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { SiGmail } from 'react-icons/si';
import SectionReveal from '@/components/ui/SectionReveal';

const CONTACT = {
  email: 'mandavavenkatasrisaisurya@gmail.com',
  phone: '7169085504',
  locationCity: 'Fremont, California',
  locationCountry: 'United States',
  github: 'https://github.com/VenkataSriSaiSuryaMandava',
  linkedin: 'https://www.linkedin.com/in/venkatasrisaisuryamandava/',
  instagram: 'https://www.instagram.com/surya._.mandava/',
};

export default function BasicInfo() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {
      // no-op (clipboard might be blocked)
    }
  }

  return (
    <section
      id="basic"
      className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      {/* Top fade overlay to blend this section into the Hero background */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-10 h-40 bg-gradient-to-b from-transparent via-white/80 to-transparent dark:via-black/40 blur-2xl opacity-80"
      />
      <SectionReveal>
        <SectionHeading title="Basic Information" subtitle="Professional profile and contact information" />
      </SectionReveal>

      <div className="mx-auto mt-10 max-w-6xl">

        {/* Physical monitor frame */}

        <div className="rounded-[2rem] border border-gray-300/80
                        bg-gradient-to-b from-gray-200 to-gray-300
                        p-2.5 shadow-2xl
                        dark:border-gray-700 dark:from-gray-800
                        dark:to-gray-950 sm:p-3">

          {/* Display */}

          <div className="overflow-hidden rounded-[1.4rem]
                          border border-black/10 bg-white/90
                          dark:border-white/10 dark:bg-gray-950">

            {/* Display title bar */}

            <div className="flex flex-wrap items-center
                            justify-between gap-3 border-b
                            border-gray-200/80 px-4 py-3
                            dark:border-gray-800 sm:px-6">

              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              </div>

              <span className="text-sm font-semibold
                               text-gray-700 dark:text-gray-200">
                Professional Profile
              </span>

              <span className="inline-flex items-center gap-2
                               rounded-full bg-emerald-500/10
                               px-3 py-1 text-xs font-medium
                               text-emerald-700 dark:text-emerald-400">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                Available
              </span>

            </div>

            {/* Existing interactive contact information */}

            <div className="grid grid-cols-1 items-stretch
                            gap-5 p-4 lg:grid-cols-2 sm:p-6">
        {/* Left column: Email / Phone / Location */}
        <SectionReveal delay={0.05} className="h-full min-w-0">
          <motion.div
            data-accent="1"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5 }}
            className="card-surface p-4 sm:p-6 h-full"
          >
            <div className="space-y-4">
              <div className="rounded-2xl border border-gray-200/60 dark:border-gray-800/60 bg-white/50 dark:bg-black/25 p-4">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-3 min-w-0">
                    <span className="mt-0.5 text-primary">
                      <FaEnvelope />
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-gray-500 dark:text-gray-400">Email</div>
                      <a
                        href={`mailto:${CONTACT.email}`}
                        className="mt-1 block font-semibold text-gray-900 dark:text-gray-100 break-all lg:break-words"
                        title={CONTACT.email}
                      >
                        {CONTACT.email}
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={copyEmail}
                    className="shrink-0 rounded-full border border-gray-200/70 dark:border-gray-800/70 bg-white/70 dark:bg-black/30 px-3 py-2 text-xs font-semibold text-gray-700 dark:text-gray-200 hover:border-primary/40 hover:bg-primary/5 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
                    aria-label="Copy email"
                  >
                    {copied ? 'Copied' : 'Copy'}
                  </button>
                </div>
              </div>

              <InfoRow
                icon={<FaPhoneAlt />}
                label="Phone"
                value={formatPhone(CONTACT.phone)}
                valueClassName="whitespace-nowrap"
                href={`tel:${CONTACT.phone}`}
              />

              <InfoRow
                icon={<FaMapMarkerAlt />}
                label="Location"
                value={`${CONTACT.locationCity}, ${CONTACT.locationCountry}`}
              />
            </div>
          </motion.div>
        </SectionReveal>

        {/* Right column: Quick links (stacked) */}
        <SectionReveal delay={0.1} className="h-full min-w-0">
          <motion.div
            data-accent="2"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.5 }}
            className="card-surface p-4 sm:p-6 h-full"
          >
            <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">Quick Links</h3>
            <p className="mt-1 text-sm text-gray-600 dark:text-gray-400">GitHub, LinkedIn, Email</p>

            <div className="mt-5 grid gap-3">
              <QuickLink href={CONTACT.github} label="GitHub" icon={<FaGithub className="text-xl" />} />
              <QuickLink href={CONTACT.linkedin} label="LinkedIn" icon={<FaLinkedin className="text-xl" />} />
              <QuickLink href={`mailto:${CONTACT.email}`} label="Email" icon={<SiGmail className="text-xl" />} newTab={false} />
            </div>


          </motion.div>
        </SectionReveal>
            </div>
          </div>

          {/* Monitor bottom bezel */}

          <div className="flex h-7 items-center justify-center">
            <span className="h-1.5 w-1.5 rounded-full
                             bg-emerald-500 shadow-sm
                             shadow-emerald-400/50" />
          </div>
        </div>

        {/* Monitor stand */}

        <div aria-hidden="true" className="flex flex-col items-center">

          <div className="h-10 w-24 bg-gradient-to-b
                          from-gray-400 to-gray-300
                          dark:from-gray-800 dark:to-gray-700
                          sm:h-14 sm:w-28" />

          <div className="h-3 w-44 rounded-t-xl rounded-b-md
                          bg-gradient-to-b from-gray-300 to-gray-400
                          shadow-lg dark:from-gray-700
                          dark:to-gray-800 sm:w-56" />

        </div>

      </div>
    </section>
  );
}

function formatPhone(raw: string) {
  const digits = (raw || '').replace(/\D/g, '');
  if (digits.length === 10) {
    return `+1 (${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  }
  return raw;
}

function InfoRow({
  icon,
  label,
  value,
  href,
  valueClassName,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  href?: string;
  valueClassName?: string;
}) {
  const content = (
    <div className="flex items-start gap-3 rounded-2xl border border-gray-200/60 dark:border-gray-800/60 bg-white/50 dark:bg-black/25 p-4">
      <span className="mt-0.5 text-primary">{icon}</span>
      <div className="min-w-0">
        <div className="text-xs font-medium text-gray-500 dark:text-gray-400">{label}</div>
        <div className={`mt-1 font-semibold text-gray-900 dark:text-gray-100 min-w-0 ${valueClassName ?? "text-base"}`}>{value}</div>
      </div>
    </div>
  );

  if (!href) return content;

  return (
    <a
      href={href}
      className="block focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 rounded-2xl"
    >
      {content}
    </a>
  );
}

function QuickLink({
  href,
  label,
  icon,
  newTab = true,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
  newTab?: boolean;
}) {
  return (
    <a
      href={href}
      target={newTab ? '_blank' : undefined}
      rel={newTab ? 'noopener noreferrer' : undefined}
      className="group flex items-center justify-between gap-3 rounded-2xl border border-gray-200/60 dark:border-gray-800/60 bg-white/55 dark:bg-black/20 px-4 py-3 hover:border-primary/40 hover:bg-primary/5 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40"
      aria-label={label}
    >
      <span className="flex items-center gap-2">
        <span className="text-gray-700 dark:text-gray-200 group-hover:text-primary transition-colors">{icon}</span>
        <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">{label}</span>
      </span>
      <span className="text-gray-400" aria-hidden>
        ↗
      </span>
    </a>
  );
}
