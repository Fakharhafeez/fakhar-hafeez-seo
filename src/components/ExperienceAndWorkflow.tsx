import React, { useState } from 'react';
import {
  Briefcase,
  AlertTriangle,
  GraduationCap,
  Users,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import {
  educationData,
  experienceData,
  workflowData,
} from '../data/portfolioData';

export const ExperienceAndWorkflow: React.FC = () => {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({
    'exp-star-billing': true,
    'exp-genmeditech': true,
    'exp-prospect': true,
    'exp-247': true,
    'exp-fast-interior': true,
  });

  const toggleItem = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <>
      {/* SECTION 07 — PROFESSIONAL EXPERIENCE TIMELINE */}
      <section
        id="experience"
        className="py-16 sm:py-24 border-b border-slate-200/80 dark:border-slate-800/80"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#4D7CFE]">
                04. Professional Experience
              </p>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-950 dark:text-[#F8FAFC]">
                Career Timeline &amp; SEO Leadership
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-[#A4AEC0]">
                Hands-on progression from Senior SEO Executive to SEO Team Lead and Digital Marketing Lead across healthcare, RCM, and international service brands.
              </p>
            </div>

            {/* Honest CV Date Verification Notice */}
            <div className="max-w-md rounded-xl border border-amber-500/30 bg-amber-500/[0.06] dark:bg-amber-500/[0.08] p-4 flex items-start gap-3">
              <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
              <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                <strong className="font-semibold text-slate-900 dark:text-[#F8FAFC]">
                  Date Verification Note:
                </strong>{' '}
                Overlapping dates from the supplied CV are preserved verbatim below and flagged for confirmation in{' '}
                <code className="font-mono-tabular text-[11px]">portfolioData.ts</code> prior to public launch.
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {experienceData.map((exp, index) => {
              const isOpen = Boolean(expandedIds[exp.id]);
              return (
                <article
                  key={exp.id}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => toggleItem(exp.id)}
                    aria-expanded={isOpen}
                    className="w-full text-left p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/70 dark:hover:bg-[#161F36]/60 transition-colors cursor-pointer"
                  >
                    <div className="space-y-1.5">
                      <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500 dark:text-[#A4AEC0]">
                        <span className="font-mono-tabular font-semibold text-[#4D7CFE]">
                          0{index + 1}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-tabular">{exp.period}</span>
                        <span aria-hidden="true">·</span>
                        <span>{exp.industry}</span>
                      </div>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-slate-950 dark:text-[#F8FAFC]">
                        {exp.company}{' '}
                        <span className="font-normal text-slate-500 dark:text-[#A4AEC0]">
                          — {exp.role}
                        </span>
                      </h3>
                    </div>

                    <div className="flex items-center gap-3 self-start sm:self-center shrink-0">
                      {exp.dateConflictFlag && (
                        <span className="text-xs font-medium text-amber-600 dark:text-amber-400">
                          Verify dates
                        </span>
                      )}
                      <span className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-500 dark:text-[#A4AEC0]">
                        {isOpen ? (
                          <ChevronUp className="w-4 h-4" />
                        ) : (
                          <ChevronDown className="w-4 h-4" />
                        )}
                      </span>
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-6 sm:px-7 pb-6 sm:pb-7 pt-2 border-t border-slate-100 dark:border-slate-800/80 space-y-4">
                      {exp.dateConflictFlag && (
                        <div className="text-xs text-amber-700 dark:text-amber-300 flex items-start gap-2 pt-2">
                          <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                          <span>{exp.dateConflictFlag}</span>
                        </div>
                      )}

                      <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-2.5 pt-1">
                        {exp.responsibilities.map((resp) => (
                          <li
                            key={resp}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-[#A4AEC0]"
                          >
                            <Briefcase className="w-3.5 h-3.5 text-[#4D7CFE] shrink-0 mt-1" />
                            <span>{resp}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 12 & 13 — LEADERSHIP & WORKFLOW + EDUCATION */}
      <section
        id="workflow-education"
        className="py-16 sm:py-24 border-b border-slate-200/80 dark:border-slate-800/80 bg-slate-100/50 dark:bg-[#0D1326]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Leadership & Workflow */}
          <div>
            <div className="max-w-2xl space-y-2 mb-10">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#4D7CFE]">
                05. Leadership &amp; Workflow
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-[#F8FAFC]">
                Cross-Functional Team Coordination
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-[#A4AEC0]">
                Leading SEO teams, content writers, graphic designers, developers, off-page SEO specialists, and marketing operations through structured sprints.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {workflowData.map((item, idx) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] p-6 flex flex-col justify-between gap-5"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between text-xs text-slate-500 dark:text-[#A4AEC0]">
                      <span className="font-mono-tabular font-semibold text-[#4D7CFE]">
                        0{idx + 1}
                      </span>
                      <Users className="w-4 h-4 text-slate-400" />
                    </div>
                    <h3 className="font-display text-base sm:text-lg font-semibold text-slate-950 dark:text-[#F8FAFC]">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-[#A4AEC0]">
                      {item.description}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-500 dark:text-[#A4AEC0] flex flex-wrap items-center gap-x-2">
                    <span className="font-medium text-slate-700 dark:text-slate-300">
                      With:
                    </span>
                    {item.collaborators.map((c, i) => (
                      <React.Fragment key={c}>
                        <span>{c}</span>
                        {i < item.collaborators.length - 1 && (
                          <span aria-hidden="true">·</span>
                        )}
                      </React.Fragment>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div id="education" className="pt-8 border-t border-slate-200 dark:border-slate-800">
            <div className="space-y-2 mb-8">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#4D7CFE]">
                06. Education
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-[#F8FAFC]">
                Academic Foundation
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {educationData.map((edu) => (
                <div
                  key={edu.id}
                  className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] p-6 space-y-3"
                >
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono-tabular text-xs font-medium text-[#4D7CFE]">
                      {edu.period}
                    </span>
                    <GraduationCap className="w-4 h-4 text-slate-400" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-slate-950 dark:text-[#F8FAFC]">
                      {edu.degree}
                    </h3>
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mt-0.5">
                      {edu.institution}
                    </p>
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-[#A4AEC0]">
                    {edu.notes}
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
