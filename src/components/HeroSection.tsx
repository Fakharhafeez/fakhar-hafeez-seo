import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  ArrowRight,
  Download,
  ExternalLink,
  Mail,
  User,
} from 'lucide-react';
import {
  heroData,
  highlightsData,
  siteConfig,
  socialLinksData,
} from '../data/portfolioData';

interface HeroSectionProps {
  onNavigate: (path: string, sectionId?: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  const [portraitFailed, setPortraitFailed] = useState(false);

  const linkedInConfig = socialLinksData.find((item) => item.id === 'social-linkedin');
  const gitHubConfig = socialLinksData.find((item) => item.id === 'social-github');
  const hasPortrait = Boolean(siteConfig.portraitImageUrl) && !portraitFailed;

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-200/80 dark:border-slate-800/80"
    >
      {/* Subtle top architectural ambient accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-44 left-1/2 -translate-x-1/2 w-[780px] h-[380px] rounded-full opacity-20 dark:opacity-25 blur-3xl"
        style={{
          background:
            'radial-gradient(circle at 42% 45%, rgba(77,124,254,0.26), rgba(139,92,246,0.12) 55%, transparent 100%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24 space-y-14">
        {/* Editorial Hero Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Positioning, Headline, Copy, CTAs & Social Profiles */}
          <div className="lg:col-span-7 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="space-y-2.5"
            >
              <div className="inline-flex items-center gap-2.5 text-xs sm:text-sm font-semibold tracking-wide text-[#4D7CFE]">
                <span className="w-2 h-2 rounded-full bg-[#4D7CFE] shrink-0" aria-hidden="true" />
                <span>{heroData.primaryTitle}</span>
              </div>

              <p className="font-mono-tabular text-xs sm:text-[13px] tracking-wide text-slate-600 dark:text-[#A4AEC0]">
                {heroData.positioningLine}
              </p>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="font-display text-3xl sm:text-5xl lg:text-[3.45rem] font-bold tracking-tight leading-[1.07] text-slate-950 dark:text-[#F8FAFC] text-balance"
            >
              {heroData.headlineLine1}{' '}
              <span className="bg-gradient-to-r from-[#4D7CFE] to-[#8B5CF6] bg-clip-text text-transparent">
                {heroData.headlineLine2}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
              className="text-base sm:text-lg leading-relaxed text-slate-600 dark:text-[#A4AEC0] max-w-2xl"
            >
              {heroData.supportingDescription}
            </motion.p>

            {/* Primary & Secondary Action Controls */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="flex flex-wrap items-center gap-3 pt-1"
            >
              <a
                href="/#seo-projects"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/', 'seo-projects');
                }}
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#4D7CFE] hover:bg-[#3B66F5] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 shadow-sm shadow-[#4D7CFE]/25"
              >
                <span>Explore My SEO Work</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="/#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/', 'contact');
                }}
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#11182B] hover:border-[#4D7CFE] text-slate-900 dark:text-[#F8FAFC] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <Mail className="w-4 h-4 text-[#4D7CFE]" />
                <span>Let&apos;s Connect</span>
              </a>

              <a
                href={siteConfig.cvPdfPath}
                download={siteConfig.cvFileName}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-[#11182B] text-slate-700 dark:text-[#A4AEC0] hover:text-slate-950 dark:hover:text-[#F8FAFC] text-sm font-medium transition-colors whitespace-nowrap shrink-0"
              >
                <Download className="w-4 h-4" />
                <span>Download CV</span>
              </a>
            </motion.div>

            {/* Social Links & Secondary Positioning Line */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
              className="pt-5 border-t border-slate-200/80 dark:border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm">
                {linkedInConfig?.url && (
                  <a
                    href={linkedInConfig.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-slate-800 dark:text-slate-200 hover:text-[#4D7CFE] dark:hover:text-[#39C6D8] transition-colors"
                  >
                    <span>LinkedIn</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#4D7CFE]" />
                  </a>
                )}

                {gitHubConfig?.url && (
                  <a
                    href={gitHubConfig.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-semibold text-slate-800 dark:text-slate-200 hover:text-[#4D7CFE] dark:hover:text-[#39C6D8] transition-colors"
                  >
                    <span>GitHub</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[#4D7CFE]" />
                  </a>
                )}
              </div>

              <p className="text-xs text-slate-500 dark:text-[#A4AEC0]">
                Also active in{' '}
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  Web Development
                </span>{' '}
                &amp;{' '}
                <span className="font-medium text-slate-700 dark:text-slate-300">
                  Social Media Management
                </span>
              </p>
            </motion.div>
          </div>

          {/* Right Column: Official Portrait Frame with Subtle Depth & Lighting */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="lg:col-span-5"
          >
            <div className="relative w-full max-w-sm sm:max-w-md mx-auto lg:max-w-none">
              {/* Subtle rim-light backdrop */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-3 rounded-3xl bg-gradient-to-tr from-[#4D7CFE]/15 via-transparent to-[#8B5CF6]/15 blur-xl opacity-70 dark:opacity-90"
              />

              <figure className="relative rounded-2xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#11182B] overflow-hidden shadow-2xl shadow-slate-950/10 dark:shadow-[#030612]/70">
                <div className="aspect-[4/4.3] sm:aspect-square w-full overflow-hidden bg-slate-100 dark:bg-[#0B1020]">
                  {hasPortrait ? (
                    <img
                      src={siteConfig.portraitImageUrl}
                      alt={`${siteConfig.fullName} — ${heroData.primaryTitle}`}
                      width={1254}
                      height={1254}
                      loading="eager"
                      decoding="async"
                      fetchPriority="high"
                      referrerPolicy="no-referrer"
                      onError={() => setPortraitFailed(true)}
                      className="w-full h-full object-cover object-[center_12%]"
                    />
                  ) : (
                    <div className="w-full h-full p-8 flex flex-col items-center justify-center text-center space-y-4">
                      <div className="w-24 h-24 rounded-2xl border border-slate-200 dark:border-slate-700 flex items-center justify-center">
                        <User className="w-10 h-10 text-[#4D7CFE]" strokeWidth={1.5} />
                      </div>
                      <p className="font-display text-lg font-bold text-slate-900 dark:text-[#F8FAFC]">
                        {siteConfig.fullName}
                      </p>
                    </div>
                  )}
                </div>

                {/* Subtle bottom gradient & architectural nameplate */}
                <figcaption className="px-5 py-4 border-t border-slate-200/80 dark:border-slate-800 bg-white/95 dark:bg-[#0E1426]/95 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="font-display font-bold text-sm sm:text-base tracking-tight text-slate-950 dark:text-[#F8FAFC] truncate">
                      {siteConfig.fullName}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-[#A4AEC0] truncate mt-0.5">
                      {siteConfig.location}
                    </p>
                  </div>
                  <span className="font-mono-tabular text-[11px] font-semibold px-2.5 py-1 rounded-md border border-[#4D7CFE]/30 bg-[#4D7CFE]/10 text-[#4D7CFE] dark:text-[#39C6D8] shrink-0">
                    BS SE (MUST)
                  </span>
                </figcaption>
              </figure>
            </div>
          </motion.div>
        </div>

        {/* Verified Experience Highlights Strip */}
        <div
          id="highlights"
          className="pt-10 border-t border-slate-200/80 dark:border-slate-800/80 space-y-5"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <h2 className="font-display text-lg sm:text-xl font-semibold text-slate-900 dark:text-[#F8FAFC]">
                Verified SEO &amp; Career Highlights
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-[#A4AEC0] mt-0.5">
                Metrics documented directly from verified employment records and Google Search Console work.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {highlightsData.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#11182B] p-5 flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-[#A4AEC0]">
                    <span>{item.source}</span>
                    {item.needsVerification && (
                      <AlertCircle
                        className="w-3.5 h-3.5 text-amber-500 shrink-0"
                        aria-label="Requires confirmation"
                      />
                    )}
                  </div>
                  <p className="font-display font-mono-tabular text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-[#F8FAFC]">
                    {item.value}
                  </p>
                  <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {item.label}
                  </p>
                </div>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-[#A4AEC0]">
                  {item.context}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
