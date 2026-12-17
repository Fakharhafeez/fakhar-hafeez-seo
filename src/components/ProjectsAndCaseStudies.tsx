import React, { useState } from 'react';
import {
  ArrowUpRight,
  BarChart2,
  ExternalLink,
  FileText,
  Globe,
  X,
  Check,
} from 'lucide-react';
import { caseStudiesData, projectsData } from '../data/portfolioData';
import type { PortfolioProject, ProjectCategory } from '../types/portfolio';

const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All Projects',
  'SEO Projects',
  'Website Development',
  'Healthcare / RCM',
  'Local SEO',
  'International SEO',
  'Digital Marketing',
];

interface ProjectsAndCaseStudiesProps {
  activeCategory: ProjectCategory;
  onSelectCategory: (category: ProjectCategory) => void;
  onOpenCaseStudy: (slug: string) => void;
  selectedProjectModal: PortfolioProject | null;
  onOpenProjectModal: (project: PortfolioProject | null) => void;
}

export const ProjectsAndCaseStudies: React.FC<ProjectsAndCaseStudiesProps> = ({
  activeCategory,
  onSelectCategory,
  onOpenCaseStudy,
  selectedProjectModal,
  onOpenProjectModal,
}) => {
  const [failedThumbIds, setFailedThumbIds] = useState<Record<string, boolean>>({});

  const filteredProjects =
    activeCategory === 'All Projects'
      ? projectsData
      : projectsData.filter((proj) => proj.categories.includes(activeCategory));

  return (
    <>
      {/* SECTION 08 — FEATURED PROJECTS / MY WORK */}
      <section
        id="projects"
        className="py-16 sm:py-24 border-b border-slate-200/80 dark:border-slate-800/80"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#4D7CFE]">
                07. Featured Projects
              </p>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-950 dark:text-[#F8FAFC]">
                Websites &amp; Growth Engagements
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-[#A4AEC0]">
                Filter by discipline or sector. Every role, contribution, and URL is configurable from a single data file without touching component code.
              </p>
            </div>
          </div>

          {/* Interactive Category Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2 pb-8 mb-8 border-b border-slate-200 dark:border-slate-800"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => onSelectCategory(category)}
                  className={`min-h-[40px] px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#4D7CFE] text-white'
                      : 'border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] text-slate-600 dark:text-[#A4AEC0] hover:text-slate-950 dark:hover:text-[#F8FAFC]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Project Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => {
              const showScreenshot =
                Boolean(project.screenshotUrl) && !failedThumbIds[project.id];

              return (
                <article
                  key={project.id}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] overflow-hidden flex flex-col justify-between"
                >
                  <div>
                    {/* Screenshot / Architectural Preview Frame */}
                    <div className="aspect-[16/10] w-full border-b border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-[#0B1020] relative overflow-hidden">
                      {showScreenshot ? (
                        <img
                          src={project.screenshotUrl}
                          alt={`${project.companyName} website screenshot`}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedThumbIds((prev) => ({
                              ...prev,
                              [project.id]: true,
                            }))
                          }
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <div className="w-full h-full p-5 flex flex-col justify-between bg-gradient-to-br from-slate-100 via-slate-50 to-slate-200/70 dark:from-[#0B1020] dark:via-[#11182B] dark:to-[#17213B]">
                          <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-[#A4AEC0]">
                            <span className="font-mono-tabular truncate max-w-[75%]">
                              {project.websiteUrl || 'website-url-configurable.com'}
                            </span>
                            <Globe className="w-3.5 h-3.5 text-[#4D7CFE] shrink-0" />
                          </div>
                          <div className="my-auto text-center space-y-1">
                            <p className="font-display text-base font-bold text-slate-900 dark:text-[#F8FAFC]">
                              {project.companyName}
                            </p>
                            <p className="text-[11px] text-slate-500 dark:text-[#A4AEC0]">
                              Screenshot slot · Upload desktop capture in portfolioData.ts
                            </p>
                          </div>
                          <div className="flex items-center justify-between text-[11px] text-slate-400 dark:text-slate-500 font-mono-tabular">
                            <span>Desktop 16:10</span>
                            <span>{project.period}</span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Card Content */}
                    <div className="p-6 space-y-4">
                      {/* Unboxed Metadata Line */}
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500 dark:text-[#A4AEC0]">
                        <span className="font-medium text-[#4D7CFE]">
                          {project.categoryLabel ?? project.industry}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{project.role}</span>
                      </div>

                      <h3 className="font-display text-xl font-bold text-slate-950 dark:text-[#F8FAFC]">
                        {project.companyName}
                      </h3>

                      <p className="text-sm leading-relaxed text-slate-600 dark:text-[#A4AEC0]">
                        {project.summary}
                      </p>

                      {project.verifiedResults && (
                        <p className="text-xs font-medium text-slate-800 dark:text-slate-200 pt-2 border-t border-slate-100 dark:border-slate-800">
                          Verified Result: {project.verifiedResults}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Card Actions */}
                  <div className="px-6 pb-6 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center gap-2">
                    {project.caseStudies && project.caseStudies.length > 0 ? (
                      <>
                        {project.caseStudies.map((csLink) => (
                          <button
                            key={csLink.slug}
                            type="button"
                            onClick={() => onOpenCaseStudy(csLink.slug)}
                            className={`min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                              csLink.tone === 'violet'
                                ? 'border border-[#8B5CF6]/40 bg-[#8B5CF6]/10 hover:bg-[#8B5CF6]/20 text-[#8B5CF6] dark:text-[#C4B5FD]'
                                : 'bg-[#4D7CFE] hover:bg-[#3B66F5] text-white'
                            }`}
                          >
                            <FileText className="w-3.5 h-3.5 shrink-0" />
                            <span>{csLink.label}</span>
                          </button>
                        ))}
                        <button
                          type="button"
                          onClick={() => onOpenProjectModal(project)}
                          className="min-h-[40px] inline-flex items-center gap-1 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-[#4D7CFE] text-slate-700 dark:text-slate-200 text-xs font-medium transition-colors cursor-pointer ml-auto"
                        >
                          <span>Overview</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </>
                    ) : (
                      <div className="w-full flex flex-wrap items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => onOpenProjectModal(project)}
                          className="min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#4D7CFE] hover:bg-[#3B66F5] text-white text-xs font-semibold transition-colors cursor-pointer"
                        >
                          <span>View Project</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>

                        {project.caseStudySlug && (
                          <button
                            type="button"
                            onClick={() => onOpenCaseStudy(project.caseStudySlug!)}
                            className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 hover:border-[#4D7CFE] text-slate-700 dark:text-slate-200 text-xs font-medium transition-colors cursor-pointer"
                          >
                            <FileText className="w-3.5 h-3.5 text-[#4D7CFE]" />
                            <span>View Case Study</span>
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 09 — SEO CASE STUDIES */}
      <section
        id="case-studies"
        className="py-16 sm:py-24 border-b border-slate-200/80 dark:border-slate-800/80 bg-slate-100/50 dark:bg-[#0D1326]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-2 mb-10">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#4D7CFE]">
              08. SEO Case Studies
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-950 dark:text-[#F8FAFC]">
              Structured Audits, Strategy &amp; Analytics Frameworks
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-[#A4AEC0]">
              Each case study documents business challenges, technical remediation, keyword/content strategy, and analytics evidence slots—never synthetic charts.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {caseStudiesData.map((cs, idx) => (
              <article
                key={cs.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] p-6 sm:p-7 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-[#A4AEC0]">
                    <div className="flex items-center gap-2">
                      <span className="font-mono-tabular font-semibold text-[#4D7CFE]">
                        0{idx + 1}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{cs.clientOrCompany}</span>
                      <span aria-hidden="true">·</span>
                      <span>{cs.industry}</span>
                    </div>
                    <span className="font-mono-tabular">{cs.timeframe}</span>
                  </div>

                  <h3 className="font-display text-xl font-bold text-slate-950 dark:text-[#F8FAFC]">
                    {cs.title}
                  </h3>

                  <p className="text-sm leading-relaxed text-slate-600 dark:text-[#A4AEC0]">
                    {cs.overview}
                  </p>

                  {/* Preview of analytics slots */}
                  <div className="grid grid-cols-2 gap-3 pt-2">
                    {cs.measurableResults.analyticsPlaceholders.slice(0, 2).map((slot) => (
                      <div
                        key={slot.id}
                        className="p-3 rounded-lg border border-dashed border-slate-300 dark:border-slate-700 bg-slate-50/70 dark:bg-[#0B1020]/70"
                      >
                        <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500 dark:text-[#A4AEC0]">
                          <BarChart2 className="w-3.5 h-3.5 text-[#4D7CFE]" />
                          <span className="truncate">{slot.label}</span>
                        </div>
                        <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 mt-1 truncate">
                          {slot.metricKey}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between gap-4">
                  <span className="text-xs text-slate-500 dark:text-[#A4AEC0]">
                    Role: {cs.role}
                  </span>

                  <button
                    type="button"
                    onClick={() => onOpenCaseStudy(cs.slug)}
                    className="min-h-[40px] inline-flex items-center gap-1.5 text-sm font-semibold text-[#4D7CFE] hover:text-[#3B66F5] transition-colors cursor-pointer"
                  >
                    <span>Read Full Case Study</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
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
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-200">
              {selectedProjectModal.summary}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              <div className="space-y-2">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#4D7CFE]">
                  SEO Contributions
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
                  Development Contributions
                </h4>
                <ul className="space-y-1.5">
                  {selectedProjectModal.developmentContributions.map((item) => (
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

              <div className="space-y-2">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-[#8B5CF6]">
                  Marketing Contributions
                </h4>
                <ul className="space-y-1.5">
                  {selectedProjectModal.marketingContributions.map((item) => (
                    <li
                      key={item}
                      className="text-xs leading-relaxed text-slate-600 dark:text-[#A4AEC0] flex items-start gap-1.5"
                    >
                      <Check className="w-3.5 h-3.5 text-[#8B5CF6] shrink-0 mt-0.5" />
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
                  Add official websiteUrl in src/data/portfolioData.ts
                </span>
              )}

              {selectedProjectModal.caseStudies && selectedProjectModal.caseStudies.length > 0 ? (
                <div className="flex flex-wrap items-center gap-2">
                  {selectedProjectModal.caseStudies.map((csLink) => (
                    <button
                      key={csLink.slug}
                      type="button"
                      onClick={() => {
                        onOpenProjectModal(null);
                        onOpenCaseStudy(csLink.slug);
                      }}
                      className={`min-h-[40px] inline-flex items-center gap-2 px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer ${
                        csLink.tone === 'violet'
                          ? 'border border-[#8B5CF6]/40 bg-[#8B5CF6]/10 hover:bg-[#8B5CF6]/20 text-[#8B5CF6] dark:text-[#C4B5FD]'
                          : 'bg-[#4D7CFE] hover:bg-[#3B66F5] text-white'
                      }`}
                    >
                      <span>{csLink.label}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  ))}
                </div>
              ) : (
                selectedProjectModal.caseStudySlug && (
                  <button
                    type="button"
                    onClick={() => {
                      const slug = selectedProjectModal.caseStudySlug!;
                      onOpenProjectModal(null);
                      onOpenCaseStudy(slug);
                    }}
                    className="min-h-[40px] inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#4D7CFE] hover:bg-[#3B66F5] text-white text-xs font-semibold cursor-pointer"
                  >
                    <span>Open Full Case Study</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                )
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
