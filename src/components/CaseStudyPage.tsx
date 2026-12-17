import React from 'react';
import {
  ArrowLeft,
  BarChart3,
  CheckCircle2,
  FileSearch,
  Layers,
  Target,
  TrendingUp,
} from 'lucide-react';
import type { CaseStudy } from '../types/portfolio';
import type { LightboxItem } from './LightboxModal';
import { DevelopmentCaseStudyView } from './DevelopmentCaseStudyView';
import { SeoGrowthCaseStudyView } from './SeoGrowthCaseStudyView';

interface CaseStudyPageProps {
  caseStudy: CaseStudy;
  onBack: () => void;
  onNavigateContact: () => void;
  onOpenCaseStudy?: (slug: string) => void;
  onOpenLightbox?: (items: LightboxItem[], startIndex: number) => void;
}

export const CaseStudyPage: React.FC<CaseStudyPageProps> = ({
  caseStudy,
  onBack,
  onNavigateContact,
  onOpenCaseStudy,
  onOpenLightbox,
}) => {
  if (caseStudy.variant === 'development' && caseStudy.developmentDetails) {
    return (
      <DevelopmentCaseStudyView
        caseStudy={caseStudy}
        onBack={onBack}
        onNavigateContact={onNavigateContact}
        onOpenCaseStudy={onOpenCaseStudy ?? (() => {})}
        onOpenLightbox={onOpenLightbox ?? (() => {})}
      />
    );
  }

  if (caseStudy.variant === 'seo-growth' && caseStudy.seoGrowthDetails) {
    return (
      <SeoGrowthCaseStudyView
        caseStudy={caseStudy}
        onBack={onBack}
        onNavigateContact={onNavigateContact}
        onOpenCaseStudy={onOpenCaseStudy ?? (() => {})}
        onOpenLightbox={onOpenLightbox ?? (() => {})}
      />
    );
  }

  return (
    <main className="py-12 sm:py-16 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Back Breadcrumb */}
        <div className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="min-h-[40px] inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-[#A4AEC0] hover:text-[#4D7CFE] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Case Studies</span>
          </button>

          <span className="font-mono-tabular text-xs text-slate-500 dark:text-[#A4AEC0]">
            {caseStudy.timeframe}
          </span>
        </div>

        {/* Case Study Header */}
        <header className="space-y-4 pb-8 border-b border-slate-200 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[#4D7CFE]">
            <span>{caseStudy.clientOrCompany}</span>
            <span aria-hidden="true" className="text-slate-400">
              ·
            </span>
            <span className="text-slate-600 dark:text-[#A4AEC0]">{caseStudy.industry}</span>
            <span aria-hidden="true" className="text-slate-400">
              ·
            </span>
            <span className="text-slate-600 dark:text-[#A4AEC0]">{caseStudy.role}</span>
          </div>

          <h1 className="font-display text-2xl sm:text-4xl lg:text-[2.65rem] font-bold tracking-tight leading-tight text-slate-950 dark:text-[#F8FAFC] text-balance">
            {caseStudy.title}
          </h1>

          <p className="text-base sm:text-lg leading-relaxed text-slate-600 dark:text-[#A4AEC0]">
            {caseStudy.overview}
          </p>
        </header>

        {/* Challenge, Initial Condition, Research, Strategy */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] p-6 space-y-2.5">
            <h2 className="font-display text-base font-bold text-slate-950 dark:text-[#F8FAFC]">
              01. Business Challenge
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-[#A4AEC0]">
              {caseStudy.businessChallenge}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] p-6 space-y-2.5">
            <h2 className="font-display text-base font-bold text-slate-950 dark:text-[#F8FAFC]">
              02. Initial Website Condition
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-[#A4AEC0]">
              {caseStudy.initialWebsiteCondition}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] p-6 space-y-2.5">
            <h2 className="font-display text-base font-bold text-slate-950 dark:text-[#F8FAFC]">
              03. Research &amp; Analysis
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-[#A4AEC0]">
              {caseStudy.researchAndAnalysis}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] p-6 space-y-2.5">
            <h2 className="font-display text-base font-bold text-slate-950 dark:text-[#F8FAFC]">
              04. SEO Strategy
            </h2>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-[#A4AEC0]">
              {caseStudy.seoStrategy}
            </p>
          </div>
        </section>

        {/* Technical, Content, Keyword, Implementation */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] p-6 space-y-3">
            <div className="flex items-center gap-2 text-slate-950 dark:text-[#F8FAFC]">
              <Layers className="w-4 h-4 text-[#4D7CFE]" />
              <h2 className="font-display text-base font-bold">05. Technical Improvements</h2>
            </div>
            <ul className="space-y-2">
              {caseStudy.technicalImprovements.map((item) => (
                <li
                  key={item}
                  className="text-sm text-slate-600 dark:text-[#A4AEC0] flex items-start gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#39C6D8] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] p-6 space-y-3">
            <div className="flex items-center gap-2 text-slate-950 dark:text-[#F8FAFC]">
              <FileSearch className="w-4 h-4 text-[#4D7CFE]" />
              <h2 className="font-display text-base font-bold">06. Content Strategy</h2>
            </div>
            <ul className="space-y-2">
              {caseStudy.contentStrategy.map((item) => (
                <li
                  key={item}
                  className="text-sm text-slate-600 dark:text-[#A4AEC0] flex items-start gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#39C6D8] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] p-6 space-y-3">
            <div className="flex items-center gap-2 text-slate-950 dark:text-[#F8FAFC]">
              <Target className="w-4 h-4 text-[#8B5CF6]" />
              <h2 className="font-display text-base font-bold">07. Keyword Strategy</h2>
            </div>
            <ul className="space-y-2">
              {caseStudy.keywordStrategy.map((item) => (
                <li
                  key={item}
                  className="text-sm text-slate-600 dark:text-[#A4AEC0] flex items-start gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#8B5CF6] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] p-6 space-y-3">
            <div className="flex items-center gap-2 text-slate-950 dark:text-[#F8FAFC]">
              <TrendingUp className="w-4 h-4 text-[#4D7CFE]" />
              <h2 className="font-display text-base font-bold">08. Implementation</h2>
            </div>
            <ul className="space-y-2">
              {caseStudy.implementation.map((item) => (
                <li
                  key={item}
                  className="text-sm text-slate-600 dark:text-[#A4AEC0] flex items-start gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#4D7CFE] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Measurable Results & Analytics Placeholders (Never fabricated charts) */}
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-[#4D7CFE]">
              <BarChart3 className="w-5 h-5" />
              <h2 className="font-display text-xl font-bold text-slate-950 dark:text-[#F8FAFC]">
                09. Measurable Results &amp; Evidence Placeholders
              </h2>
            </div>

            {caseStudy.measurableResults.verifiedSummary ? (
              <p className="text-sm sm:text-base font-medium text-slate-900 dark:text-slate-100">
                {caseStudy.measurableResults.verifiedSummary}
              </p>
            ) : (
              <p className="text-sm text-slate-600 dark:text-[#A4AEC0]">
                Verified public performance figures have not been finalized for this engagement. Placeholder panels below mark exact slots for real Google Search Console and GA4 exports.
              </p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {caseStudy.measurableResults.analyticsPlaceholders.map((panel) => (
              <div
                key={panel.id}
                className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-[#0B1020]/70 p-5 space-y-2"
              >
                <p className="text-xs font-semibold text-[#4D7CFE]">{panel.label}</p>
                <p className="font-display font-mono-tabular text-sm font-semibold text-slate-900 dark:text-[#F8FAFC]">
                  {panel.metricKey}
                </p>
                <p className="text-xs text-slate-500 dark:text-[#A4AEC0]">
                  {panel.statusNote}
                </p>
              </div>
            ))}
          </div>

          <p className="text-xs text-slate-500 dark:text-[#A4AEC0] pt-2 border-t border-slate-100 dark:border-slate-800">
            {caseStudy.supportingEvidenceNote}
          </p>
        </section>

        {/* Key Learnings */}
        <section className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0D1326] p-6 sm:p-8 space-y-4">
          <h2 className="font-display text-lg font-bold text-slate-950 dark:text-[#F8FAFC]">
            10. Key Learnings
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

        {/* Footer CTA */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-4 border-t border-slate-200 dark:border-slate-800">
          <p className="text-sm text-slate-600 dark:text-[#A4AEC0]">
            Interested in discussing organic growth strategy for your website?
          </p>
          <button
            type="button"
            onClick={onNavigateContact}
            className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[#4D7CFE] hover:bg-[#3B66F5] text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            Start a Conversation
          </button>
        </div>
      </div>
    </main>
  );
};
