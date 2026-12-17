import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Download,
  ExternalLink,
  Mail,
  User,
  AlertCircle,
} from 'lucide-react';
import {
  aboutData,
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
  const hasPortrait = Boolean(siteConfig.portraitImageUrl) && !portraitFailed;

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-slate-200/80 dark:border-slate-800/80"
    >
      {/* Subtle top ambient radial accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[820px] h-[420px] rounded-full opacity-20 dark:opacity-25 blur-3xl"
        style={{
          background:
            'radial-gradient(circle at 45% 45%, rgba(77,124,254,0.28), rgba(139,92,246,0.14) 55%, transparent 100%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24 space-y-14">
        {/* Hero Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: SEO-First Positioning & Headline */}
          <div className="lg:col-span-7 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="space-y-2.5"
            >
              <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-wide text-[#4D7CFE]">
                <span className="w-2 h-2 rounded-full bg-[#4D7CFE]" aria-hidden="true" />
                <span>{heroData.primaryTitle}</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-[#A4AEC0]">
                Also working in{' '}
                <span className="text-slate-700 dark:text-slate-200 font-medium">
                  {heroData.supportingTitles[0]}
                </span>{' '}
                &amp;{' '}
                <span className="text-slate-700 dark:text-slate-200 font-medium">
                  {heroData.supportingTitles[1]}
                </span>
              </p>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.05 }}
              className="font-display text-3xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight leading-[1.08] text-slate-950 dark:text-[#F8FAFC] text-balance"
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

              {linkedInConfig?.url ? (
                <a
                  href={linkedInConfig.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[44px] inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-slate-600 dark:text-[#A4AEC0] hover:text-[#4D7CFE] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ) : (
                <a
                  href="/#contact"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/', 'contact');
                  }}
                  className="min-h-[44px] inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-slate-500 dark:text-[#A4AEC0] hover:text-[#4D7CFE] transition-colors whitespace-nowrap shrink-0"
                  title="LinkedIn profile URL configurable in src/data/portfolioData.ts"
                >
                  <span>LinkedIn</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </motion.div>

            {/* Concise Introduction Summary */}
            <div className="pt-5 border-t border-slate-200/80 dark:border-slate-800/80 grid grid-cols-1 sm:grid-cols-3 gap-5">
              {aboutData.pillarsSummary.map((item, idx) => (
                <div key={item.label} className="space-y-1">
                  <span className="font-mono-tabular text-[11px] font-semibold text-[#4D7CFE]">
                    0{idx + 1}
                  </span>
                  <h2 className="text-sm font-semibold text-slate-900 dark:text-[#F8FAFC]">
                    {item.label}
                  </h2>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-[#A4AEC0]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Official Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="relative w-full max-w-md mx-auto lg:max-w-none aspect-square rounded-2xl border border-slate-200/80 dark:border-slate-800/90 bg-white dark:bg-[#11182B] overflow-hidden shadow-xl shadow-slate-900/10 dark:shadow-[#040712]/60">
              {hasPortrait ? (
                <>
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
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1020]/90 via-[#0B1020]/15 to-transparent"
                  />
                  <div className="absolute inset-x-4 bottom-4 sm:inset-x-5 sm:bottom-5 rounded-xl bg-[#0B1020]/80 backdrop-blur-md px-4 py-3.5 border border-white/10 text-white flex items-center justify-between gap-3">
                    <div>
                      <p className="font-display font-semibold text-base tracking-tight">
                        {siteConfig.fullName}
                      </p>
                      <p className="text-xs text-slate-300 mt-0.5">
                        SEO Strategist · {siteConfig.location}
                      </p>
                    </div>
                    <span className="font-mono-tabular text-[11px] font-semibold text-[#39C6D8] shrink-0">
                      BS SE (MUST)
                    </span>
                  </div>
                </>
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
                {aboutData.leadParagraph}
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
