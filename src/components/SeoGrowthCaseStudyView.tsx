import React from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  Compass,
  ExternalLink,
  Info,
  Maximize2,
  Search,
  ShieldCheck,
  Target,
  TrendingUp,
} from 'lucide-react';
import type { CaseStudy, GscSnapshotData, SeoTimelinePhase } from '../types/portfolio';
import type { LightboxItem } from './LightboxModal';

interface SeoGrowthCaseStudyViewProps {
  caseStudy: CaseStudy;
  onBack: () => void;
  onNavigateContact: () => void;
  onOpenCaseStudy: (slug: string) => void;
  onOpenLightbox: (items: LightboxItem[], startIndex: number) => void;
}

export const SeoGrowthCaseStudyView: React.FC<SeoGrowthCaseStudyViewProps> = ({
  caseStudy,
  onBack,
  onNavigateContact,
  onOpenCaseStudy,
  onOpenLightbox,
}) => {
  const details = caseStudy.seoGrowthDetails;
  if (!details) return null;

  const { latestSnapshot, earlierSnapshot } = details;
  const snapshots: GscSnapshotData[] = [latestSnapshot, earlierSnapshot];

  const handleOpenGscLightbox = (index: number) => {
    const items: LightboxItem[] = snapshots.map((snap) => ({
      id: snap.id,
      title: snap.title,
      subtitle: `${snap.propertyUrl} · ${snap.reportingPeriod}`,
      description: `${snap.dataSource} — Clicks: ${snap.metrics.clicks} · Impressions: ${snap.metrics.impressionsExact} · Avg CTR: ${snap.metrics.ctr} · Avg Position: ${snap.metrics.avgPosition}. ${snap.disclaimer}`,
      imageUrl: snap.screenshotUrl,
      url: caseStudy.websiteUrl || undefined,
      modeLabel: snap.badge,
    }));
    onOpenLightbox(items, index);
  };

  const getPhaseBadgeClasses = (accent: SeoTimelinePhase['accent']) => {
    if (accent === 'violet') {
      return 'border-[#8B5CF6]/40 bg-[#8B5CF6]/10 text-[#8B5CF6]';
    }
    if (accent === 'cyan') {
      return 'border-[#39C6D8]/40 bg-[#39C6D8]/10 text-[#39C6D8]';
    }
    return 'border-[#4D7CFE]/40 bg-[#4D7CFE]/10 text-[#4D7CFE]';
  };

  const kpiCards = [
    {
      label: 'Total Organic Clicks',
      value: latestSnapshot.metrics.clicks,
      sublabel: 'Web Search Clicks',
      accent: 'text-[#4D7CFE]',
      border: 'border-[#4D7CFE]/30',
    },
    {
      label: 'Total Search Impressions',
      value: latestSnapshot.metrics.impressions,
      sublabel: `${latestSnapshot.metrics.impressionsExact} exact impressions`,
      accent: 'text-[#8B5CF6]',
      border: 'border-[#8B5CF6]/30',
    },
    {
      label: 'Average CTR',
      value: latestSnapshot.metrics.ctr,
      sublabel: 'High-impression CTR opportunity',
      accent: 'text-[#39C6D8]',
      border: 'border-[#39C6D8]/30',
    },
    {
      label: 'Average Search Position',
      value: latestSnapshot.metrics.avgPosition,
      sublabel: 'Page 2 striking-distance range',
      accent: 'text-slate-950 dark:text-[#F8FAFC]',
      border: 'border-slate-200 dark:border-slate-800',
    },
  ];

  return (
    <main className="py-12 sm:py-16 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Navigation Bar */}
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
                className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#4D7CFE]/10 border border-[#4D7CFE]/30 text-xs font-semibold text-[#4D7CFE] hover:bg-[#4D7CFE]/15 transition-colors cursor-pointer"
              >
                <span>{caseStudy.relatedCaseStudyLabel ?? 'Explore Companion Case Study'}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Hero Header */}
        <header className="space-y-5 pb-10 border-b border-slate-200 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-semibold uppercase tracking-wider text-[#8B5CF6]">
            <span>Case Study 02 · SEO &amp; Organic Search Growth</span>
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
        </header>

        {/* Project Background Story */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2 text-[#4D7CFE]">
              <Compass className="w-4 h-4" />
              <p className="text-xs font-semibold uppercase tracking-wider">
                Project Background
              </p>
            </div>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-slate-950 dark:text-[#F8FAFC]">
              Progressive Search Visibility Journey
            </h2>
            <div className="space-y-3">
              {details.backgroundStory.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-[#A4AEC0]"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-[#0D1326] p-6 sm:p-8 space-y-4">
            <div className="flex items-center gap-2 text-[#39C6D8]">
              <ShieldCheck className="w-5 h-5" />
              <h3 className="font-display text-base font-bold text-slate-950 dark:text-[#F8FAFC]">
                Data Reporting Integrity
              </h3>
            </div>
            <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-[#A4AEC0]">
              {details.methodologyDisclaimer}
            </p>
            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-1.5 text-xs text-slate-500 dark:text-[#A4AEC0]">
              <p>
                <strong className="text-slate-900 dark:text-[#F8FAFC]">Property:</strong>{' '}
                <span className="font-mono-tabular">{latestSnapshot.propertyUrl}</span>
              </p>
              <p>
                <strong className="text-slate-900 dark:text-[#F8FAFC]">Primary Window:</strong>{' '}
                {latestSnapshot.reportingPeriod}
              </p>
              <p>
                <strong className="text-slate-900 dark:text-[#F8FAFC]">Tracking Start:</strong>{' '}
                Established around Month 3 of engagement
              </p>
            </div>
          </aside>
        </section>

        {/* Primary SEO Performance KPI Dashboard (Latest GSC Screenshot Only) */}
        <section className="rounded-2xl border border-[#4D7CFE]/30 bg-gradient-to-br from-white via-white to-[#4D7CFE]/[0.04] dark:from-[#11182B] dark:via-[#11182B] dark:to-[#4D7CFE]/[0.08] p-6 sm:p-8 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-[#4D7CFE]">
                <BarChart3 className="w-5 h-5" />
                <p className="text-xs font-semibold uppercase tracking-wider">
                  SEO Performance Dashboard · Primary Snapshot
                </p>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 dark:text-[#F8FAFC]">
                Verified Google Search Console Metrics
              </h2>
            </div>

            <div className="text-xs text-slate-600 dark:text-[#A4AEC0] rounded-lg border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-[#0B1020]/80 px-3.5 py-2.5 space-y-0.5">
              <p className="font-semibold text-slate-900 dark:text-[#F8FAFC]">
                {latestSnapshot.reportingPeriod}
              </p>
              <p>
                {latestSnapshot.dataSource} · {latestSnapshot.searchType}
              </p>
            </div>
          </div>

          {/* 4 KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {kpiCards.map((card) => (
              <div
                key={card.label}
                className={`rounded-xl border ${card.border} bg-white dark:bg-[#0B1020] p-5 space-y-2`}
              >
                <p className="text-xs font-medium text-slate-500 dark:text-[#A4AEC0]">
                  {card.label}
                </p>
                <p className={`font-display font-mono-tabular text-3xl sm:text-4xl font-bold tracking-tight ${card.accent}`}>
                  {card.value}
                </p>
                <p className="text-xs text-slate-500 dark:text-[#A4AEC0]">
                  {card.sublabel}
                </p>
              </div>
            ))}
          </div>

          {/* Primary Genuine GSC Chart Visual + Search Insights */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start pt-2">
            <div className="lg:col-span-8 space-y-3">
              <button
                type="button"
                onClick={() => handleOpenGscLightbox(0)}
                aria-label="Open primary Google Search Console screenshot in lightbox"
                className="group relative w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1020] overflow-hidden block text-left cursor-pointer"
              >
                <img
                  src={latestSnapshot.screenshotUrl}
                  alt={latestSnapshot.screenshotAlt}
                  width={latestSnapshot.screenshotWidth}
                  height={latestSnapshot.screenshotHeight}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto object-contain transition-transform duration-500 group-hover:scale-[1.01]"
                />
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-950/80 backdrop-blur-md border border-white/15 text-xs font-medium text-white">
                  <Maximize2 className="w-3.5 h-3.5 text-[#39C6D8]" />
                  <span>Inspect Full Chart</span>
                </span>
              </button>
              <p className="text-[11px] text-slate-500 dark:text-[#A4AEC0]">
                Original unedited Google Search Console report ({latestSnapshot.reportingPeriod}). Click to zoom.
              </p>
            </div>

            <div className="lg:col-span-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1020] p-5 space-y-4">
              <h3 className="font-display text-base font-bold text-slate-950 dark:text-[#F8FAFC]">
                Search Performance Insights
              </h3>
              <ul className="space-y-3">
                {latestSnapshot.insights.map((insight) => (
                  <li
                    key={insight}
                    className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-[#A4AEC0] flex items-start gap-2"
                  >
                    <TrendingUp className="w-4 h-4 text-[#4D7CFE] shrink-0 mt-0.5" />
                    <span>{insight}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* 3-Phase SEO Journey Visualization */}
        <section className="space-y-6">
          <div className="space-y-2 max-w-3xl">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#4D7CFE]">
              Organic Visibility Timeline
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 dark:text-[#F8FAFC]">
              Three-Phase Progression Observed in Search Console
            </h2>
            <p className="text-sm text-slate-600 dark:text-[#A4AEC0]">
              Aligned directly with the Google Search Console timeline from March 2026 baseline setup through the stronger upward impression trend in recent months.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {details.timelinePhases.map((phase) => (
              <article
                key={phase.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] p-6 space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="space-y-2">
                    <span
                      className={`inline-block font-mono-tabular text-[11px] font-semibold px-2.5 py-1 rounded-md border ${getPhaseBadgeClasses(
                        phase.accent
                      )}`}
                    >
                      {phase.phaseLabel}
                    </span>
                    <h3 className="font-display text-lg font-bold text-slate-950 dark:text-[#F8FAFC]">
                      {phase.title}
                    </h3>
                    <p className="text-xs text-slate-500 dark:text-[#A4AEC0]">
                      {phase.timeframeHint}
                    </p>
                  </div>

                  <ul className="space-y-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                    {phase.points.map((pt) => (
                      <li
                        key={pt}
                        className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-[#A4AEC0] flex items-start gap-2"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#39C6D8] shrink-0 mt-0.5" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Genuine GSC Evidence Gallery (Primary vs Supplementary Reporting Snapshot) */}
        <section className="space-y-6">
          <div className="space-y-2 max-w-3xl">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#8B5CF6]">
              SEO Evidence Gallery
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 dark:text-[#F8FAFC]">
              Genuine Google Search Console Snapshots
            </h2>
            <p className="text-sm text-slate-600 dark:text-[#A4AEC0]">
              Both original Google Search Console captures are displayed separately below. The 3-month view serves strictly as supplementary evidence and is never combined with the primary custom-range totals.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {snapshots.map((snap, idx) => (
              <article
                key={snap.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] overflow-hidden flex flex-col justify-between"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => handleOpenGscLightbox(idx)}
                    aria-label={`Open ${snap.title} in lightbox`}
                    className="group relative w-full border-b border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-[#0B1020] overflow-hidden block text-left cursor-pointer"
                  >
                    <img
                      src={snap.screenshotUrl}
                      alt={snap.screenshotAlt}
                      width={snap.screenshotWidth}
                      height={snap.screenshotHeight}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto object-contain transition-transform duration-500 group-hover:scale-[1.015]"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-slate-950/80 backdrop-blur-md border border-white/15 text-[11px] font-semibold text-white">
                      {snap.badge}
                    </span>
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-950/80 backdrop-blur-md border border-white/15 text-[11px] font-medium text-white">
                      <Maximize2 className="w-3 h-3 text-[#39C6D8]" />
                      <span>Zoom</span>
                    </span>
                  </button>

                  <div className="p-6 space-y-4">
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-[#4D7CFE]">
                        {snap.reportingPeriod}
                      </p>
                      <h3 className="font-display text-lg font-bold text-slate-950 dark:text-[#F8FAFC]">
                        {snap.title}
                      </h3>
                    </div>

                    <div className="grid grid-cols-4 gap-2 text-center rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0B1020] p-3">
                      <div>
                        <p className="text-[10px] uppercase text-slate-500 dark:text-[#A4AEC0]">Clicks</p>
                        <p className="font-mono-tabular text-sm font-bold text-slate-950 dark:text-[#F8FAFC]">
                          {snap.metrics.clicks}
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase text-slate-500 dark:text-[#A4AEC0]">Impr.</p>
                        <p className="font-mono-tabular text-sm font-bold text-slate-950 dark:text-[#F8FAFC]">
                          {snap.metrics.impressions}
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase text-slate-500 dark:text-[#A4AEC0]">CTR</p>
                        <p className="font-mono-tabular text-sm font-bold text-slate-950 dark:text-[#F8FAFC]">
                          {snap.metrics.ctr}
                        </p>
                      </div>
                      <div>
                        <p className="text-[10px] uppercase text-slate-500 dark:text-[#A4AEC0]">Pos.</p>
                        <p className="font-mono-tabular text-sm font-bold text-slate-950 dark:text-[#F8FAFC]">
                          {snap.metrics.avgPosition}
                        </p>
                      </div>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-[#A4AEC0] leading-relaxed flex items-start gap-2">
                      <Info className="w-4 h-4 text-[#4D7CFE] shrink-0 mt-0.5" />
                      <span>{snap.disclaimer}</span>
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SEO Work & Strategy Breakdown (5 Pillars) */}
        <section className="space-y-6">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center gap-2 text-[#4D7CFE]">
              <Search className="w-4 h-4" />
              <p className="text-xs font-semibold tracking-wider uppercase">
                SEO Work &amp; Strategy
              </p>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 dark:text-[#F8FAFC]">
              Five-Pillar Execution Scope
            </h2>
            <p className="text-sm text-slate-600 dark:text-[#A4AEC0]">
              Foundational activities executed and monitored across technical SEO, keyword research, on-page refinement, site structure, and Search Console / SEMrush reporting.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {details.workPillars.map((pillar) => (
              <article
                key={pillar.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] p-6 space-y-4"
              >
                <div className="space-y-1.5">
                  <span className="font-mono-tabular text-xs font-semibold text-[#4D7CFE]">
                    {pillar.index}
                  </span>
                  <h3 className="font-display text-lg font-bold text-slate-950 dark:text-[#F8FAFC]">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-[#A4AEC0] leading-relaxed">
                    {pillar.summary}
                  </p>
                </div>

                <ul className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                  {pillar.activities.map((act) => (
                    <li
                      key={act}
                      className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 flex items-start gap-2"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#39C6D8] shrink-0 mt-0.5" />
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Strategic SEO Opportunities (Not Completed Achievements) */}
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] p-6 sm:p-8 space-y-6">
          <div className="space-y-2 max-w-3xl">
            <div className="flex items-center gap-2 text-[#8B5CF6]">
              <Target className="w-5 h-5" />
              <p className="text-xs font-semibold tracking-wider uppercase">
                Next-Phase Roadmap · Strategic Opportunities
              </p>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 dark:text-[#F8FAFC]">
              9 Optimization Opportunities Identified from GSC Data
            </h2>
            <p className="text-sm text-slate-600 dark:text-[#A4AEC0]">
              {details.opportunitiesDisclaimer}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {details.opportunities.map((opp) => (
              <div
                key={opp.id}
                className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-[#0B1020] p-5 space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="font-mono-tabular font-semibold text-[#8B5CF6]">
                    Opportunity {opp.index}
                  </span>
                  <span className="text-slate-500 dark:text-[#A4AEC0]">{opp.priorityFocus}</span>
                </div>
                <h3 className="font-display text-sm font-bold text-slate-950 dark:text-[#F8FAFC]">
                  {opp.title}
                </h3>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-[#A4AEC0]">
                  {opp.rationale}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Key Learnings */}
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-100/70 dark:bg-[#0D1326] p-6 sm:p-8 space-y-4">
          <h2 className="font-display text-lg font-bold text-slate-950 dark:text-[#F8FAFC]">
            Key SEO Takeaways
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
              Want to inspect how the website itself was structured for these services?
            </p>
            <p className="text-xs text-slate-500 dark:text-[#A4AEC0]">
              Explore Case Study 01 for the website architecture, service pages, and UX details.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {caseStudy.relatedCaseStudySlug && (
              <button
                type="button"
                onClick={() => onOpenCaseStudy(caseStudy.relatedCaseStudySlug!)}
                className="min-h-[44px] inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#4D7CFE]/40 bg-[#4D7CFE]/10 text-[#4D7CFE] text-sm font-semibold hover:bg-[#4D7CFE]/15 transition-colors cursor-pointer"
              >
                <span>{caseStudy.relatedCaseStudyLabel ?? 'Explore Development Case Study'}</span>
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
