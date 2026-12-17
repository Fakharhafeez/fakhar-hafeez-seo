import React, { useState } from 'react';
import {
  Search,
  Code2,
  Share2,
  ArrowRight,
  Check,
  Sparkles,
  Wrench,
} from 'lucide-react';
import {
  aboutData,
  expertisePillarsData,
  siteConfig,
  toolsDashboardData,
} from '../data/portfolioData';
import type { ProjectCategory } from '../types/portfolio';

interface AboutAndExpertiseProps {
  onSelectProjectFilter: (category: ProjectCategory) => void;
}

export const AboutAndExpertise: React.FC<AboutAndExpertiseProps> = ({
  onSelectProjectFilter,
}) => {
  const [activeToolCategory, setActiveToolCategory] = useState<string>(
    toolsDashboardData[0].id
  );
  const [aboutPortraitFailed, setAboutPortraitFailed] = useState(false);

  const selectedToolGroup =
    toolsDashboardData.find((g) => g.id === activeToolCategory) ?? toolsDashboardData[0];

  const getPillarIcon = (id: string) => {
    if (id === 'pillar-seo') return <Search className="w-5 h-5 text-[#4D7CFE]" />;
    if (id === 'pillar-webdev') return <Code2 className="w-5 h-5 text-[#39C6D8]" />;
    return <Share2 className="w-5 h-5 text-[#8B5CF6]" />;
  };

  return (
    <>
      {/* SECTION 03 — PROFESSIONAL OVERVIEW / ABOUT ME */}
      <section
        id="about"
        className="py-16 sm:py-24 border-b border-slate-200/80 dark:border-slate-800/80"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-4">
                <p className="text-xs font-semibold tracking-wider uppercase text-[#4D7CFE]">
                  01. About Fakhar Hafeez
                </p>
                <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-950 dark:text-[#F8FAFC] text-balance">
                  {aboutData.heading}
                </h2>
              </div>

              {siteConfig.portraitImageUrl && !aboutPortraitFailed && (
                <figure className="relative w-full max-w-[340px] sm:max-w-[360px] lg:max-w-[380px] rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] p-2.5 shadow-lg shadow-slate-900/5 dark:shadow-[#040712]/50">
                  <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-[#0B1020]">
                    <img
                      src={siteConfig.portraitImageUrl}
                      alt={`${siteConfig.fullName}, BS Software Engineering graduate and SEO Team Lead`}
                      width={1254}
                      height={1254}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      onError={() => setAboutPortraitFailed(true)}
                      className="w-full h-full object-cover object-[center_12%]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1020]/70 via-transparent to-transparent"
                    />
                  </div>
                  <figcaption className="mt-2.5 px-1.5 pb-1 flex items-center justify-between gap-3 text-xs">
                    <span className="font-display font-semibold text-slate-900 dark:text-[#F8FAFC]">
                      {siteConfig.fullName}
                    </span>
                    <span className="font-mono-tabular text-[11px] text-[#4D7CFE] dark:text-[#39C6D8]">
                      BS SE (MUST) · SEO Lead
                    </span>
                  </figcaption>
                </figure>
              )}
            </div>

            <div className="lg:col-span-7 space-y-5">
              <p className="text-base sm:text-lg leading-relaxed font-medium text-slate-800 dark:text-slate-200">
                {aboutData.leadParagraph}
              </p>
              {aboutData.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-[#A4AEC0]"
                >
                  {paragraph}
                </p>
              ))}

              <div className="pt-6 mt-6 border-t border-slate-200 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-3 gap-6">
                {aboutData.pillarsSummary.map((item) => (
                  <div key={item.label} className="space-y-1.5">
                    <h3 className="text-sm font-semibold text-slate-900 dark:text-[#F8FAFC]">
                      {item.label}
                    </h3>
                    <p className="text-xs leading-relaxed text-slate-600 dark:text-[#A4AEC0]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 05 — THREE CORE EXPERTISE AREAS */}
      <section
        id="expertise"
        className="py-16 sm:py-24 border-b border-slate-200/80 dark:border-slate-800/80"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3 mb-12">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#4D7CFE]">
              02. Core Expertise
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-950 dark:text-[#F8FAFC] text-balance">
              Three Disciplines Working as One Growth Engine
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-[#A4AEC0]">
              SEO &amp; Organic Growth serves as my primary specialization—strengthened directly by software engineering fundamentals and multi-brand digital marketing execution.
            </p>
          </div>

          {/* Bento-inspired asymmetric layout: Primary SEO Pillar takes dominant full-width top span */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {expertisePillarsData.map((pillar) => {
              const isPrimary = pillar.isPrimary;
              return (
                <article
                  key={pillar.id}
                  className={`${
                    isPrimary ? 'lg:col-span-12' : 'lg:col-span-6'
                  } rounded-2xl border ${
                    isPrimary
                      ? 'border-[#4D7CFE]/40 bg-gradient-to-br from-white via-white to-[#4D7CFE]/[0.04] dark:from-[#11182B] dark:via-[#11182B] dark:to-[#4D7CFE]/[0.08]'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B]'
                  } p-6 sm:p-8 flex flex-col justify-between gap-8`}
                >
                  <div className="space-y-6">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2.5 text-xs text-slate-500 dark:text-[#A4AEC0]">
                          <span className="font-mono-tabular font-semibold text-[#4D7CFE]">
                            {pillar.index}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{pillar.subtitle}</span>
                        </div>
                        <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-950 dark:text-[#F8FAFC]">
                          {pillar.title}
                        </h3>
                      </div>

                      <div className="w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-slate-50 dark:bg-[#0B1020] flex items-center justify-center shrink-0">
                        {getPillarIcon(pillar.id)}
                      </div>
                    </div>

                    <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-[#A4AEC0] max-w-3xl">
                      {pillar.description}
                    </p>

                    {/* Capabilities Grid */}
                    <div
                      className={`grid gap-x-6 gap-y-2.5 pt-2 ${
                        isPrimary
                          ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'
                          : 'grid-cols-1 sm:grid-cols-2'
                      }`}
                    >
                      {pillar.capabilities.map((cap) => (
                        <div
                          key={cap}
                          className="flex items-start gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-200"
                        >
                          <Check className="w-4 h-4 text-[#4D7CFE] shrink-0 mt-0.5" />
                          <span>{cap}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom Bar: Stack summary + View Related Work action */}
                  <div className="pt-5 border-t border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="text-xs text-slate-500 dark:text-[#A4AEC0] flex flex-wrap items-center gap-x-2 gap-y-1">
                      <span className="font-semibold text-slate-700 dark:text-slate-300">
                        Core Stack:
                      </span>
                      {pillar.toolsUsed.map((tool, i) => (
                        <React.Fragment key={tool}>
                          <span>{tool}</span>
                          {i < pillar.toolsUsed.length - 1 && (
                            <span aria-hidden="true">·</span>
                          )}
                        </React.Fragment>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => onSelectProjectFilter(pillar.filterTarget)}
                      className="min-h-[40px] inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#4D7CFE] hover:text-[#3B66F5] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>View Related Work</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 06 — TOOLS & TECHNOLOGIES DASHBOARD */}
      <section
        id="tools"
        className="py-16 sm:py-20 border-b border-slate-200/80 dark:border-slate-800/80 bg-slate-100/50 dark:bg-[#0D1326]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#4D7CFE]">
                03. Tools &amp; Technologies
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-[#F8FAFC]">
                Verified Operational Toolkit
              </h2>
              <p className="text-sm text-slate-600 dark:text-[#A4AEC0]">
                Every platform and skill listed reflects verified experience—presented without fabricated percentage bars.
              </p>
            </div>

            {/* Interactive Category Tabs */}
            <div
              role="tablist"
              aria-label="Tool categories"
              className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B]"
            >
              {toolsDashboardData.map((group) => {
                const active = group.id === selectedToolGroup.id;
                return (
                  <button
                    key={group.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveToolCategory(group.id)}
                    className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#4D7CFE] text-white'
                        : 'text-slate-600 dark:text-[#A4AEC0] hover:text-slate-950 dark:hover:text-[#F8FAFC]'
                    }`}
                  >
                    {group.category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Category Panel */}
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] p-6 sm:p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-6 mb-6 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center gap-2.5">
                {selectedToolGroup.id === 'tools-seo' ? (
                  <Sparkles className="w-4 h-4 text-[#4D7CFE]" />
                ) : (
                  <Wrench className="w-4 h-4 text-[#39C6D8]" />
                )}
                <h3 className="font-display text-lg font-semibold text-slate-950 dark:text-[#F8FAFC]">
                  {selectedToolGroup.category}
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-[#A4AEC0]">
                {selectedToolGroup.summary}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {selectedToolGroup.tools.map((tool) => (
                <div
                  key={tool.name}
                  className="p-4 rounded-xl border border-slate-200/90 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B1020]/70 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display text-sm font-semibold text-slate-950 dark:text-[#F8FAFC]">
                      {tool.name}
                    </span>
                    <span className="text-[11px] font-medium text-[#39C6D8]">
                      Verified
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-[#A4AEC0]">
                    {tool.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
