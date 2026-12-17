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
      className="relative overflow-hidden border-b border-slate-200/80 dark:border-slate-800/80 bg-editorial-grid"
    >
      {/* Subtle architectural radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-36 left-1/2 -translate-x-1/2 w-[900px] h-[480px] rounded-full opacity-25 dark:opacity-35 blur-3xl"
        style={{
          background:
            'radial-gradient(circle at 40% 45%, rgba(77,124,254,0.32), rgba(139,92,246,0.18) 45%, rgba(57,198,216,0.08) 75%, transparent 100%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
        {/* Hero Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Positioning & Headline */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
            <div className="space-y-6">
              {/* Unboxed positioning metadata line (Zero-pill discipline) */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs sm:text-sm font-medium text-[#4D7CFE] dark:text-[#39C6D8]"
              >
                <span>{siteConfig.roleTitle}</span>
                {siteConfig.availabilityStatus.showIndicator && (
                  <>
                    <span aria-hidden="true" className="text-slate-400 dark:text-slate-600">
                      ·
                    </span>
                    <span className="text-slate-700 dark:text-slate-300">
                      {siteConfig.availabilityStatus.label}
                    </span>
                  </>
                )}
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.05 }}
                className="font-display text-3xl sm:text-5xl lg:text-[3.35rem] font-bold tracking-tight leading-[1.08] text-slate-950 dark:text-[#F8FAFC] text-balance"
              >
                <span className="block">{heroData.headlineLine1}</span>
                <span className="block bg-gradient-to-r from-[#4D7CFE] via-[#8B5CF6] to-[#39C6D8] bg-clip-text text-transparent">
                  {heroData.headlineLine2}
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="text-base sm:text-lg leading-relaxed text-slate-600 dark:text-[#A4AEC0] max-w-2xl"
              >
                {heroData.supportingDescription}
              </motion.p>

              {/* Three Professional Specialties */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.14 }}
                className="pt-2 border-t border-slate-200/80 dark:border-slate-800/80 grid grid-cols-1 sm:grid-cols-3 gap-4"
              >
                {heroData.specialties.map((specialty, idx) => (
                  <div key={specialty} className="space-y-1">
                    <span className="font-mono-tabular text-xs text-slate-400 dark:text-slate-500">
                      0{idx + 1}
                    </span>
                    <p className="text-sm font-semibold text-slate-900 dark:text-[#F8FAFC]">
                      {specialty}
                    </p>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Action Controls */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.18 }}
              className="flex flex-wrap items-center gap-3 pt-2"
            >
              <a
                href="/#projects"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/', 'projects');
                }}
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#4D7CFE] hover:bg-[#3B66F5] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 shadow-sm shadow-[#4D7CFE]/25"
              >
                <span>View My Work</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="/#contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('/', 'contact');
                }}
                className="min-h-[44px] inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#11182B] hover:border-[#4D7CFE] dark:hover:border-[#4D7CFE] text-slate-900 dark:text-[#F8FAFC] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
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
                  href="/#social-links"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavigate('/', 'social-links');
                  }}
                  className="min-h-[44px] inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium text-slate-500 dark:text-[#A4AEC0] hover:text-[#4D7CFE] transition-colors whitespace-nowrap shrink-0"
                  title="Configure your LinkedIn URL in src/data/portfolioData.ts"
                >
                  <span>LinkedIn Profile</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </motion.div>
          </div>

          {/* Right Column: Portrait Container (Matching height) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="lg:col-span-5 flex"
          >
            <div className="relative w-full aspect-square sm:aspect-[4/3] lg:aspect-auto min-h-[340px] sm:min-h-[420px] lg:h-full rounded-2xl border border-slate-200 dark:border-slate-800/90 bg-white dark:bg-[#11182B] overflow-hidden flex flex-col justify-between p-5 sm:p-6 shadow-xl shadow-slate-900/10 dark:shadow-[#040712]/60 ring-1 ring-inset ring-slate-900/5 dark:ring-white/10">
              {hasPortrait ? (
                <>
                  <img
                    src={siteConfig.portraitImageUrl}
                    alt={`${siteConfig.fullName} — ${siteConfig.roleTitle}`}
                    width={1254}
                    height={1254}
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    referrerPolicy="no-referrer"
                    onError={() => setPortraitFailed(true)}
                    className="absolute inset-0 w-full h-full object-cover object-[center_12%] transition-transform duration-700 hover:scale-[1.02]"
                  />
                  {/* Subtle lighting and bottom contrast scrim */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1020]/90 via-[#0B1020]/20 to-transparent"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/15"
                  />
                  <div className="relative z-10 flex items-center justify-between text-[11px] font-medium text-white/85">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0B1020]/65 backdrop-blur-md border border-white/15">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#39C6D8]" aria-hidden="true" />
                      SEO Team Lead
                    </span>
                  </div>
                  <div className="relative z-10 mt-auto rounded-xl bg-[#0B1020]/80 backdrop-blur-md px-4 py-3.5 border border-white/15 text-white shadow-lg">
                    <p className="font-display font-semibold text-base tracking-tight">
                      {siteConfig.fullName}
                    </p>
                    <p className="text-xs text-slate-300 mt-0.5">{siteConfig.location}</p>
                  </div>
                </>
              ) : (
                <>
                  {/* Architectural Portrait Placeholder — zero fake stock imagery */}
                  <div className="flex items-center justify-between text-xs text-slate-500 dark:text-[#A4AEC0]">
                    <span className="font-medium">Portrait Slot</span>
                    <span className="font-mono-tabular">Rawalpindi, PK</span>
                  </div>

                  <div className="my-8 flex flex-col items-center justify-center text-center space-y-4">
                    <div className="w-28 h-28 rounded-2xl border border-slate-200 dark:border-slate-700/80 bg-gradient-to-br from-[#4D7CFE]/15 via-[#8B5CF6]/10 to-[#39C6D8]/15 flex items-center justify-center">
                      <User className="w-11 h-11 text-[#4D7CFE]" strokeWidth={1.5} />
                    </div>
                    <div className="space-y-1.5 max-w-xs">
                      <p className="font-display text-xl font-bold text-slate-900 dark:text-[#F8FAFC]">
                        {siteConfig.fullName}
                      </p>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-[#A4AEC0]">
                        BS Software Engineering (MUST) · SEO Team Lead · Digital Marketing
                      </p>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between gap-4 text-xs text-slate-500 dark:text-[#A4AEC0]">
                    <span>Add portrait path in portfolioData.ts</span>
                    <span className="font-mono-tabular text-[#4D7CFE] shrink-0">1:1 / 3:4</span>
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </div>

        {/* Section 04 — Full-Width Professional Highlights Bento Strip */}
        <div
          id="highlights"
          className="mt-12 sm:mt-16 pt-10 border-t border-slate-200/80 dark:border-slate-800/80"
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-6">
            <div>
              <h2 className="font-display text-lg sm:text-xl font-semibold text-slate-900 dark:text-[#F8FAFC]">
                Verified Career Highlights
              </h2>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-[#A4AEC0] mt-0.5">
                Metrics grounded strictly in verified experience records and editable in portfolioData.ts.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {highlightsData.map((item) => (
              <div
                key={item.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-[#A4AEC0]">
                    <span>{item.source}</span>
                    {item.needsVerification && (
                      <AlertCircle
                        className="w-3.5 h-3.5 text-amber-500 shrink-0"
                        aria-label="Requires confirmation before public launch"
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
