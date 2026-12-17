import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  Maximize2,
  Monitor,
  Navigation,
  Smartphone,
  LayoutGrid,
  Code2,
} from 'lucide-react';
import type { CaseStudy, ShowcaseVisualSlot } from '../types/portfolio';
import type { LightboxItem } from './LightboxModal';

interface DevelopmentCaseStudyViewProps {
  caseStudy: CaseStudy;
  onBack: () => void;
  onNavigateContact: () => void;
  onOpenCaseStudy: (slug: string) => void;
  onOpenLightbox: (items: LightboxItem[], startIndex: number) => void;
}

export const DevelopmentCaseStudyView: React.FC<DevelopmentCaseStudyViewProps> = ({
  caseStudy,
  onBack,
  onNavigateContact,
  onOpenCaseStudy,
  onOpenLightbox,
}) => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const details = caseStudy.developmentDetails;

  if (!details) return null;

  const getViewportIcon = (viewport: ShowcaseVisualSlot['viewport']) => {
    if (viewport === 'Mobile') return <Smartphone className="w-4 h-4 text-[#39C6D8]" />;
    if (viewport === 'Navigation') return <Navigation className="w-4 h-4 text-[#8B5CF6]" />;
    if (viewport === 'Page Structure') return <LayoutGrid className="w-4 h-4 text-[#4D7CFE]" />;
    return <Monitor className="w-4 h-4 text-[#4D7CFE]" />;
  };

  const handleOpenVisual = (index: number) => {
    const items: LightboxItem[] = details.visualSlots.map((slot) => ({
      id: slot.id,
      title: slot.title,
      subtitle: `${caseStudy.clientOrCompany} · ${slot.category}`,
      description: slot.description,
      imageUrl: slot.imageUrl || undefined,
      url: slot.targetUrl || undefined,
      modeLabel: slot.viewport,
    }));
    onOpenLightbox(items, index);
  };

  return (
    <main className="py-12 sm:py-16 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Navigation Breadcrumb */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[40px] inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-[#A4AEC0] hover:text-[#4D7CFE] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Case Studies</span>
          </button>

          <div className="flex flex-wrap items-center gap-3">
            {caseStudy.websiteUrl && (
              <a
                href={caseStudy.websiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-[#4D7CFE] transition-colors"
              >
                <span>Visit Live Website</span>
                <ExternalLink className="w-3.5 h-3.5 text-[#4D7CFE]" />
              </a>
            )}
            {caseStudy.relatedCaseStudySlug && (
              <button
                type="button"
                onClick={() => onOpenCaseStudy(caseStudy.relatedCaseStudySlug!)}
                className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#8B5CF6]/10 border border-[#8B5CF6]/30 text-xs font-semibold text-[#8B5CF6] hover:bg-[#8B5CF6]/15 transition-colors cursor-pointer"
              >
                <span>{caseStudy.relatedCaseStudyLabel ?? 'Explore Companion Case Study'}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Hero Header */}
        <header className="space-y-5 pb-10 border-b border-slate-200 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold uppercase tracking-wider text-[#4D7CFE]">
            <span>Case Study 01 · Website Development</span>
            <span aria-hidden="true" className="text-slate-400">
              ·
            </span>
            <span className="text-slate-600 dark:text-[#A4AEC0] normal-case tracking-normal font-medium">
              {caseStudy.clientOrCompany}
            </span>
            <span aria-hidden="true" className="text-slate-400">
              ·
            </span>
            <span className="text-slate-600 dark:text-[#A4AEC0] normal-case tracking-normal font-medium">
              {caseStudy.industry}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.85rem] font-bold tracking-tight leading-[1.1] text-slate-950 dark:text-[#F8FAFC] text-balance max-w-4xl">
            {caseStudy.title}
          </h1>

          {caseStudy.subtitle && (
            <p className="text-base sm:text-lg font-medium text-[#4D7CFE] dark:text-[#39C6D8]">
              {caseStudy.subtitle}
            </p>
          )}

          <p className="text-base sm:text-lg leading-relaxed text-slate-600 dark:text-[#A4AEC0] max-w-4xl">
            {caseStudy.overview}
          </p>

          {/* Engagement Metadata Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] p-4">
              <p className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-[#A4AEC0]">
                Client &amp; Sector
              </p>
              <p className="font-display text-sm font-bold text-slate-950 dark:text-[#F8FAFC] mt-1">
                {caseStudy.clientOrCompany}
              </p>
              <p className="text-xs text-slate-500 dark:text-[#A4AEC0] mt-0.5">
                Healthcare / RCM
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] p-4">
              <p className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-[#A4AEC0]">
                Confirmed Role
              </p>
              <p className="font-display text-sm font-bold text-slate-950 dark:text-[#F8FAFC] mt-1">
                {caseStudy.role}
              </p>
              <p className="text-xs text-slate-500 dark:text-[#A4AEC0] mt-0.5">
                {caseStudy.timeframe}
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] p-4">
              <p className="text-[11px] uppercase tracking-wider text-slate-500 dark:text-[#A4AEC0]">
                Live Website
              </p>
              {caseStudy.websiteUrl ? (
                <a
                  href={caseStudy.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono-tabular text-xs font-semibold text-[#4D7CFE] hover:underline mt-1 inline-flex items-center gap-1 break-all"
                >
                  <span>{caseStudy.websiteUrl}</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
              ) : (
                <p className="text-xs text-slate-500 mt-1">Configurable URL</p>
              )}
              <p className="text-xs text-slate-500 dark:text-[#A4AEC0] mt-0.5">
                Multi-page Healthcare RCM Platform
              </p>
            </div>
          </div>
        </header>

        {/* 12-Section Editorial Bento Breakdown */}
        <section className="space-y-6">
          <div className="space-y-2 max-w-3xl">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#4D7CFE]">
              Development Breakdown (Sections 01–12)
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 dark:text-[#F8FAFC]">
              Architecture, Page Systems &amp; Provider Experience
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {details.sections.map((section) => (
              <article
                key={section.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] p-6 sm:p-7 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono-tabular text-xs font-semibold px-2 py-0.5 rounded bg-[#4D7CFE]/10 text-[#4D7CFE]">
                      {section.index}
                    </span>
                    <h3 className="font-display text-lg font-bold text-slate-950 dark:text-[#F8FAFC]">
                      {section.title}
                    </h3>
                  </div>

                  <p className="text-sm leading-relaxed text-slate-600 dark:text-[#A4AEC0]">
                    {section.summary}
                  </p>

                  <ul className="space-y-2 pt-1">
                    {section.highlights.map((item) => (
                      <li
                        key={item}
                        className="text-xs sm:text-sm leading-relaxed text-slate-700 dark:text-slate-300 flex items-start gap-2"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#39C6D8] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {section.note && (
                  <p className="text-[11px] text-slate-500 dark:text-[#A4AEC0] pt-3 border-t border-slate-100 dark:border-slate-800">
                    {section.note}
                  </p>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* Confirmed Platform & Technology Scope */}
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] p-6 sm:p-8 space-y-6">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center gap-2 text-[#39C6D8]">
              <Code2 className="w-5 h-5" />
              <p className="text-xs font-semibold tracking-wider uppercase">
                Platform &amp; Confirmed Stack
              </p>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-950 dark:text-[#F8FAFC]">
              Website Technologies &amp; Implementation Scope
            </h2>
            <p className="text-sm text-slate-600 dark:text-[#A4AEC0]">
              {details.technologiesNote}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {details.confirmedStack.map((item) => (
              <div
                key={item.name}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B1020] p-4 space-y-2"
              >
                <p className="font-display text-sm font-bold text-slate-950 dark:text-[#F8FAFC]">
                  {item.name}
                </p>
                <p className="text-xs font-medium text-[#4D7CFE]">{item.role}</p>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-[#A4AEC0]">
                  {item.confirmedScope}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 8-Slot Visual Website Showcase */}
        <section className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2 max-w-3xl">
              <div className="flex items-center gap-2 text-[#4D7CFE]">
                <Layers className="w-4 h-4" />
                <p className="text-xs font-semibold tracking-wider uppercase">
                  Visual Website Showcase
                </p>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 dark:text-[#F8FAFC]">
                Page-by-Page &amp; Responsive Evidence Gallery
              </h2>
              <p className="text-sm text-slate-600 dark:text-[#A4AEC0]">
                Dedicated visual showcase slots mapped directly to live pages on usarcmsolutions.com. Click any card to inspect in the lightbox or visit the live URL.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {details.visualSlots.map((slot, index) => {
              const hasImage = Boolean(slot.imageUrl) && !failedImages[slot.id];
              return (
                <article
                  key={slot.id}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => handleOpenVisual(index)}
                      aria-label={`Inspect ${slot.title} in lightbox`}
                      className="group relative aspect-[16/10] w-full border-b border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-[#0B1020] overflow-hidden text-left cursor-pointer block"
                    >
                      {hasImage ? (
                        <img
                          src={slot.imageUrl}
                          alt={slot.altText}
                          loading="lazy"
                          decoding="async"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [slot.id]: true }))
                          }
                          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                      ) : (
                        <div className="w-full h-full p-5 sm:p-6 flex flex-col justify-between bg-gradient-to-br from-slate-100 via-white to-[#4D7CFE]/[0.06] dark:from-[#0B1020] dark:via-[#11182B] dark:to-[#4D7CFE]/[0.12]">
                          <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-[#A4AEC0]">
                            <span className="inline-flex items-center gap-1.5 font-medium text-[#4D7CFE]">
                              {getViewportIcon(slot.viewport)}
                              <span>{slot.category}</span>
                            </span>
                            <span className="font-mono-tabular px-2 py-0.5 rounded border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-[#0B1020]/80">
                              {slot.viewport}
                            </span>
                          </div>

                          <div className="my-auto text-center space-y-2 max-w-sm mx-auto">
                            <p className="font-display text-base sm:text-lg font-bold text-slate-900 dark:text-[#F8FAFC]">
                              {slot.title}
                            </p>
                            <p className="text-xs text-slate-600 dark:text-[#A4AEC0] leading-relaxed">
                              Screenshot slot ready — add verified capture path in{' '}
                              <code className="font-mono-tabular text-[#4D7CFE]">
                                portfolioData.ts
                              </code>
                            </p>
                          </div>

                          <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-[#A4AEC0] font-mono-tabular">
                            <span className="truncate max-w-[75%]">{slot.targetUrl}</span>
                            <span className="inline-flex items-center gap-1 text-[#4D7CFE] shrink-0">
                              <Maximize2 className="w-3 h-3" />
                              Preview
                            </span>
                          </div>
                        </div>
                      )}
                    </button>

                    <div className="p-5 sm:p-6 space-y-2">
                      <div className="flex items-center justify-between gap-2 text-xs text-slate-500 dark:text-[#A4AEC0]">
                        <span className="font-semibold text-[#4D7CFE]">{slot.category}</span>
                        <span className="font-mono-tabular">{slot.viewport}</span>
                      </div>
                      <h3 className="font-display text-lg font-bold text-slate-950 dark:text-[#F8FAFC]">
                        {slot.title}
                      </h3>
                      <p className="text-sm text-slate-600 dark:text-[#A4AEC0] leading-relaxed">
                        {slot.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-5 sm:px-6 pb-5 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => handleOpenVisual(index)}
                      className="text-xs font-semibold text-[#4D7CFE] hover:underline inline-flex items-center gap-1 cursor-pointer"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>Open Lightbox</span>
                    </button>

                    <a
                      href={slot.targetUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-slate-600 dark:text-[#A4AEC0] hover:text-[#4D7CFE] inline-flex items-center gap-1"
                    >
                      <span>Open Live Page</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </article>
              );
            })}
          </div>

          <p className="text-xs text-slate-500 dark:text-[#A4AEC0]">
            {caseStudy.supportingEvidenceNote}
          </p>
        </section>

        {/* Key Learnings */}
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-[#0D1326] p-6 sm:p-8 space-y-4">
          <h2 className="font-display text-lg font-bold text-slate-950 dark:text-[#F8FAFC]">
            Key Development &amp; Architecture Takeaways
          </h2>
          <ul className="space-y-2.5">
            {caseStudy.keyLearnings.map((learning) => (
              <li
                key={learning}
                className="text-sm leading-relaxed text-slate-700 dark:text-slate-300 flex items-start gap-2.5"
              >
                <span className="font-mono-tabular text-xs text-[#4D7CFE] mt-1">—</span>
                <span>{learning}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* Footer Actions */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-6 border-t border-slate-200 dark:border-slate-800">
          <div className="space-y-1">
            <p className="text-sm font-medium text-slate-900 dark:text-[#F8FAFC]">
              Want to see the SEO &amp; Google Search Console performance side of this project?
            </p>
            <p className="text-xs text-slate-500 dark:text-[#A4AEC0]">
              Explore Case Study 02 for the progressive visibility timeline and verified GSC data.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {caseStudy.relatedCaseStudySlug && (
              <button
                type="button"
                onClick={() => onOpenCaseStudy(caseStudy.relatedCaseStudySlug!)}
                className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#8B5CF6]/40 bg-[#8B5CF6]/10 text-[#8B5CF6] text-sm font-semibold hover:bg-[#8B5CF6]/15 transition-colors cursor-pointer"
              >
                <span>{caseStudy.relatedCaseStudyLabel ?? 'Explore SEO Case Study'}</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={onNavigateContact}
              className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[#4D7CFE] hover:bg-[#3B66F5] text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              Start a Conversation
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};
