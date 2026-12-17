import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  BarChart3,
  Check,
  ExternalLink,
  FileText,
  Globe,
  Info,
  Maximize2,
} from 'lucide-react';
import { caseStudiesData, projectsData } from '../data/portfolioData';
import type { PortfolioProject, ProjectCategory } from '../types/portfolio';
import type { LightboxItem } from './LightboxModal';

const SEO_FILTER_CATEGORIES: ProjectCategory[] = [
  'All Projects',
  'Healthcare / RCM',
  'Local SEO',
  'International SEO',
];

interface SeoProjectsSectionProps {
  activeCategory: ProjectCategory;
  onSelectCategory: (category: ProjectCategory) => void;
  onOpenCaseStudy: (slug: string) => void;
  selectedProjectModal: PortfolioProject | null;
  onOpenProjectModal: (project: PortfolioProject | null) => void;
  onOpenLightbox: (items: LightboxItem[], startIndex: number) => void;
}

export const SeoProjectsSection: React.FC<SeoProjectsSectionProps> = ({
  activeCategory,
  onSelectCategory,
  onOpenCaseStudy,
  selectedProjectModal,
  onOpenProjectModal,
  onOpenLightbox,
}) => {
  const [failedThumbIds, setFailedThumbIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!selectedProjectModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onOpenProjectModal(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProjectModal, onOpenProjectModal]);

  const usaRcmProject = projectsData.find((p) => p.id === 'proj-usa-rcm');
  const usaRcmSeoCaseStudy = caseStudiesData.find(
    (cs) => cs.slug === 'usa-rcm-solutions-seo-growth'
  );
  const gscDetails = usaRcmSeoCaseStudy?.seoGrowthDetails;

  // All non-placeholder SEO projects (excluding USA RCM which has its flagship showcase above)
  const seoProjects = projectsData.filter(
    (proj) =>
      !proj.isPlaceholderSlot &&
      proj.id !== 'proj-usa-rcm' &&
      proj.categories.includes('SEO Projects') &&
      (activeCategory === 'All Projects' || proj.categories.includes(activeCategory))
  );

  const openGscEvidence = (startIndex: number) => {
    if (!gscDetails) return;
    const snapshots = [gscDetails.latestSnapshot, gscDetails.earlierSnapshot];
    const items: LightboxItem[] = snapshots.map((snap) => ({
      id: snap.id,
      title: snap.title,
      subtitle: `${snap.propertyUrl} · ${snap.reportingPeriod}`,
      description: `${snap.dataSource} — Clicks: ${snap.metrics.clicks} · Impressions: ${snap.metrics.impressionsExact} · Avg CTR: ${snap.metrics.ctr} · Avg Position: ${snap.metrics.avgPosition}. ${snap.disclaimer}`,
      imageUrl: snap.screenshotUrl,
      url: usaRcmProject?.websiteUrl || undefined,
      modeLabel: snap.badge,
    }));
    onOpenLightbox(items, startIndex);
  };

  return (
    <>
      <section
        id="seo-projects"
        className="py-16 sm:py-24 border-b border-slate-200/80 dark:border-slate-800/80"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Section Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2.5 max-w-3xl">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#4D7CFE]">
                SEO Portfolio &amp; Search Performance
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-[#F8FAFC] text-balance">
                SEO Projects &amp; Organic Visibility Case Studies
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-[#A4AEC0]">
                Verified SEO engagements grounded in technical diagnostics, search-intent architecture, and genuine Google Search Console reporting—never fabricated traffic claims.
              </p>
            </div>
          </div>

          {/* Flagship SEO Project: USA RCM Solutions + Genuine GSC Evidence */}
          {usaRcmProject && gscDetails && (
            <article className="rounded-2xl border border-[#4D7CFE]/30 bg-white dark:bg-[#11182B] overflow-hidden">
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Left: Genuine GSC Evidence Gallery */}
                <div className="lg:col-span-7 bg-slate-50 dark:bg-[#0B1020] p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800 space-y-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#4D7CFE]">
                      <BarChart3 className="w-4 h-4" />
                      <span>Genuine Google Search Console Evidence</span>
                    </div>
                    <span className="font-mono-tabular text-[11px] text-slate-500 dark:text-[#A4AEC0]">
                      {gscDetails.latestSnapshot.reportingPeriod}
                    </span>
                  </div>

                  {/* Primary GSC Screenshot */}
                  <button
                    type="button"
                    onClick={() => openGscEvidence(0)}
                    aria-label="Zoom primary Google Search Console screenshot for USA RCM Solutions"
                    className="group relative w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] overflow-hidden block text-left cursor-pointer"
                  >
                    <img
                      src={gscDetails.latestSnapshot.screenshotUrl}
                      alt={gscDetails.latestSnapshot.screenshotAlt}
                      width={gscDetails.latestSnapshot.screenshotWidth}
                      height={gscDetails.latestSnapshot.screenshotHeight}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-auto object-contain transition-transform duration-500 group-hover:scale-[1.01]"
                    />
                    <span className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-950/80 backdrop-blur-md border border-white/15 text-[11px] font-medium text-white">
                      <Maximize2 className="w-3 h-3 text-[#39C6D8]" />
                      <span>Inspect GSC Chart</span>
                    </span>
                  </button>

                  {/* Primary Latest Snapshot Metrics + Separate Supplementary Snapshot */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] p-3.5">
                      <p className="text-[11px] text-slate-500 dark:text-[#A4AEC0]">Total Clicks</p>
                      <p className="font-display font-mono-tabular text-xl font-bold text-[#4D7CFE] mt-0.5">
                        {gscDetails.latestSnapshot.metrics.clicks}
                      </p>
                    </div>
                    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] p-3.5">
                      <p className="text-[11px] text-slate-500 dark:text-[#A4AEC0]">Impressions</p>
                      <p className="font-display font-mono-tabular text-xl font-bold text-[#8B5CF6] mt-0.5">
                        {gscDetails.latestSnapshot.metrics.impressions}
                      </p>
                    </div>
                    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] p-3.5">
                      <p className="text-[11px] text-slate-500 dark:text-[#A4AEC0]">Avg CTR</p>
                      <p className="font-display font-mono-tabular text-xl font-bold text-[#39C6D8] mt-0.5">
                        {gscDetails.latestSnapshot.metrics.ctr}
                      </p>
                    </div>
                    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] p-3.5">
                      <p className="text-[11px] text-slate-500 dark:text-[#A4AEC0]">Avg Position</p>
                      <p className="font-display font-mono-tabular text-xl font-bold text-slate-950 dark:text-[#F8FAFC] mt-0.5">
                        {gscDetails.latestSnapshot.metrics.avgPosition}
                      </p>
                    </div>
                  </div>

                  {/* Supplementary Earlier Snapshot Bar */}
                  <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white/80 dark:bg-[#11182B]/80 p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="space-y-0.5 text-xs">
                      <p className="font-semibold text-slate-900 dark:text-[#F8FAFC]">
                        Supplementary 3-Month GSC Snapshot (Separate Window)
                      </p>
                      <p className="font-mono-tabular text-[11px] text-slate-500 dark:text-[#A4AEC0]">
                        {gscDetails.earlierSnapshot.metrics.clicks} clicks ·{' '}
                        {gscDetails.earlierSnapshot.metrics.impressions} impressions ·{' '}
                        {gscDetails.earlierSnapshot.metrics.ctr} CTR ·{' '}
                        {gscDetails.earlierSnapshot.metrics.avgPosition} avg pos
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => openGscEvidence(1)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4D7CFE] hover:underline shrink-0 cursor-pointer"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span>View 3-Month Screenshot</span>
                    </button>
                  </div>
                </div>

                {/* Right: SEO Story, Strategy & Dual Case Study CTAs */}
                <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div className="space-y-5">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-[#4D7CFE]">
                        <span>Healthcare / RCM</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#8B5CF6]">SEO &amp; Development</span>
                      </div>
                      <h3 className="font-display text-2xl sm:text-3xl font-bold text-slate-950 dark:text-[#F8FAFC]">
                        {usaRcmProject.companyName}
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-[#A4AEC0]">
                        {usaRcmProject.period} · Freelance Website Development &amp; Foundational SEO
                      </p>
                    </div>

                    <p className="text-sm leading-relaxed text-slate-600 dark:text-[#A4AEC0]">
                      {usaRcmProject.summary} Google Search Console tracking was established around month three, followed by gradual foundational SEO and noticeably stronger impression momentum in recent months.
                    </p>

                    <div className="space-y-2">
                      <p className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-[#F8FAFC]">
                        SEO Responsibilities &amp; Strategy
                      </p>
                      <ul className="space-y-1.5">
                        {usaRcmProject.seoContributions.map((item) => (
                          <li
                            key={item}
                            className="text-xs sm:text-sm text-slate-600 dark:text-[#A4AEC0] flex items-start gap-2"
                          >
                            <Check className="w-4 h-4 text-[#4D7CFE] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <p className="text-[11px] leading-relaxed text-slate-500 dark:text-[#A4AEC0] flex items-start gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                      <Info className="w-3.5 h-3.5 text-[#4D7CFE] shrink-0 mt-0.5" />
                      <span>
                        Custom and 3-month GSC snapshots are separate reporting windows and are never added together or converted into unverified growth rates.
                      </span>
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="space-y-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                    <div className="flex flex-wrap gap-2.5">
                      <button
                        type="button"
                        onClick={() => onOpenCaseStudy('usa-rcm-solutions-seo-growth')}
                        className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#4D7CFE] hover:bg-[#3B66F5] text-white text-xs font-semibold transition-colors cursor-pointer"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>Explore SEO Case Study</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onOpenCaseStudy('usa-rcm-solutions-web-development')}
                        className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#8B5CF6]/40 bg-[#8B5CF6]/10 hover:bg-[#8B5CF6]/20 text-[#8B5CF6] dark:text-[#C4B5FD] text-xs font-semibold transition-colors cursor-pointer"
                      >
                        <span>Explore Development Case Study</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {usaRcmProject.websiteUrl && (
                      <a
                        href={usaRcmProject.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-[#A4AEC0] hover:text-[#4D7CFE]"
                      >
                        <Globe className="w-3.5 h-3.5" />
                        <span>{usaRcmProject.websiteUrl}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          )}

          {/* Filterable SEO Projects Gallery */}
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-950 dark:text-[#F8FAFC]">
                Additional SEO Engagements &amp; Case Studies
              </h3>

              <div
                role="tablist"
                aria-label="Filter SEO projects by sector"
                className="flex flex-wrap gap-2"
              >
                {SEO_FILTER_CATEGORIES.map((category) => {
                  const isActive = activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => onSelectCategory(category)}
                      className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-[#4D7CFE] text-white'
                          : 'border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] text-slate-600 dark:text-[#A4AEC0] hover:text-slate-950 dark:hover:text-[#F8FAFC]'
                      }`}
                    >
                      {category === 'All Projects' ? 'All SEO Work' : category}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {seoProjects.map((project) => {
                const showScreenshot =
                  Boolean(project.screenshotUrl) && !failedThumbIds[project.id];

                return (
                  <article
                    key={project.id}
                    className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <div className="aspect-[16/10] w-full border-b border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-[#0B1020] overflow-hidden">
                        {showScreenshot ? (
                          <img
                            src={project.screenshotUrl}
                            alt={`${project.companyName} SEO evidence`}
                            loading="lazy"
                            decoding="async"
                            onError={() =>
                              setFailedThumbIds((prev) => ({
                                ...prev,
                                [project.id]: true,
                              }))
                            }
                            className="w-full h-full object-cover object-top"
                          />
                        ) : (
                          <div className="w-full h-full p-5 flex flex-col justify-between bg-gradient-to-br from-slate-100 via-white to-[#4D7CFE]/[0.05] dark:from-[#0B1020] dark:via-[#11182B] dark:to-[#4D7CFE]/[0.08]">
                            <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-[#A4AEC0]">
                              <span className="font-medium text-[#4D7CFE] truncate">
                                {project.industry}
                              </span>
                              <span className="font-mono-tabular shrink-0">{project.period}</span>
                            </div>
                            <div className="my-auto text-center space-y-1">
                              <p className="font-display text-base font-bold text-slate-900 dark:text-[#F8FAFC]">
                                {project.companyName}
                              </p>
                              <p className="text-[11px] text-slate-500 dark:text-[#A4AEC0]">
                                Evidence slot · Add genuine GSC or site screenshot
                              </p>
                            </div>
                            <div className="text-[11px] font-mono-tabular text-slate-400 dark:text-slate-500 truncate">
                              {project.websiteUrl || 'SEO Engagement'}
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="p-6 space-y-3.5">
                        <div className="text-xs font-medium text-[#4D7CFE]">
                          {project.role}
                        </div>

                        <h4 className="font-display text-xl font-bold text-slate-950 dark:text-[#F8FAFC]">
                          {project.companyName}
                        </h4>

                        <p className="text-sm leading-relaxed text-slate-600 dark:text-[#A4AEC0]">
                          {project.summary}
                        </p>

                        <ul className="space-y-1.5 pt-1">
                          {project.seoContributions.slice(0, 3).map((item) => (
                            <li
                              key={item}
                              className="text-xs text-slate-600 dark:text-[#A4AEC0] flex items-start gap-2"
                            >
                              <Check className="w-3.5 h-3.5 text-[#39C6D8] shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        {project.verifiedResults && (
                          <p className="text-xs font-medium text-slate-900 dark:text-slate-100 pt-3 border-t border-slate-100 dark:border-slate-800">
                            {project.verifiedResults}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-2">
                      {project.caseStudySlug ? (
                        <button
                          type="button"
                          onClick={() => onOpenCaseStudy(project.caseStudySlug!)}
                          className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#4D7CFE] hover:bg-[#3B66F5] text-white text-xs font-semibold transition-colors cursor-pointer"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <span>View Case Study</span>
                        </button>
                      ) : null}

                      <button
                        type="button"
                        onClick={() => onOpenProjectModal(project)}
                        className="min-h-[40px] inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-[#4D7CFE] text-slate-700 dark:text-slate-200 text-xs font-medium transition-colors cursor-pointer ml-auto"
                      >
                        <span>Details</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Project Detail Modal */}
      {selectedProjectModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm"
          onClick={() => onOpenProjectModal(null)}
        >
          <div
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] p-6 sm:p-8 space-y-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200 dark:border-slate-800">
              <div className="space-y-1">
                <p className="text-xs font-medium text-[#4D7CFE]">
                  {selectedProjectModal.industry} · {selectedProjectModal.period}
                </p>
                <h3
                  id="project-modal-title"
                  className="font-display text-2xl font-bold text-slate-950 dark:text-[#F8FAFC]"
                >
                  {selectedProjectModal.companyName}
                </h3>
                <p className="text-sm text-slate-600 dark:text-[#A4AEC0]">
                  Role: {selectedProjectModal.role}
                </p>
              </div>

              <button
                type="button"
                onClick={() => onOpenProjectModal(null)}
                aria-label="Close project details"
                className="w-10 h-10 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-[#A4AEC0] hover:text-slate-950 dark:hover:text-white cursor-pointer"
              >
                ×
              </button>
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-200">
              {selectedProjectModal.summary}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="space-y-2">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#4D7CFE]">
                  SEO Strategy &amp; Work
                </h4>
                <ul className="space-y-1.5">
                  {selectedProjectModal.seoContributions.map((item) => (
                    <li
                      key={item}
                      className="text-xs leading-relaxed text-slate-600 dark:text-[#A4AEC0] flex items-start gap-1.5"
                    >
                      <Check className="w-3.5 h-3.5 text-[#4D7CFE] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#39C6D8]">
                  Responsibilities &amp; Scope
                </h4>
                <ul className="space-y-1.5">
                  {selectedProjectModal.workPerformed.map((item) => (
                    <li
                      key={item}
                      className="text-xs leading-relaxed text-slate-600 dark:text-[#A4AEC0] flex items-start gap-1.5"
                    >
                      <Check className="w-3.5 h-3.5 text-[#39C6D8] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {selectedProjectModal.verifiedResults && (
              <div className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0B1020]">
                <p className="text-xs font-semibold text-slate-900 dark:text-[#F8FAFC]">
                  Verified Results
                </p>
                <p className="text-sm text-slate-700 dark:text-slate-300 mt-1">
                  {selectedProjectModal.verifiedResults}
                </p>
              </div>
            )}

            <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
              {selectedProjectModal.websiteUrl ? (
                <a
                  href={selectedProjectModal.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold text-slate-900 dark:text-[#F8FAFC] hover:border-[#4D7CFE]"
                >
                  <span>Visit Website</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ) : (
                <span className="text-xs text-slate-500 dark:text-[#A4AEC0]">
                  Website URL pending public confirmation
                </span>
              )}

              {selectedProjectModal.caseStudySlug && (
                <button
                  type="button"
                  onClick={() => {
                    const slug = selectedProjectModal.caseStudySlug!;
                    onOpenProjectModal(null);
                    onOpenCaseStudy(slug);
                  }}
                  className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#4D7CFE] hover:bg-[#3B66F5] text-white text-xs font-semibold cursor-pointer"
                >
                  <span>View Full Case Study</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
