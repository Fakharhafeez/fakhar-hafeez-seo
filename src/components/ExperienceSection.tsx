import React, { useState } from 'react';
import {
  AlertTriangle,
  Briefcase,
  ChevronDown,
  ChevronUp,
  Users,
} from 'lucide-react';
import { experienceData, workflowData } from '../data/portfolioData';

export const ExperienceSection: React.FC = () => {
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
    <section
      id="experience"
      className="py-16 sm:py-24 border-b border-slate-200/80 dark:border-slate-800/80 bg-slate-100/40 dark:bg-[#0D1326]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
        {/* Career Timeline Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#4D7CFE]">
              Career Timeline &amp; Leadership
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-[#F8FAFC]">
              Professional Experience
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-[#A4AEC0]">
              Progression from Senior SEO Executive to SEO Team Lead across medical billing, healthcare RCM, and multi-region service markets.
            </p>
          </div>

          <div className="max-w-md rounded-xl border border-amber-500/30 bg-amber-500/[0.06] dark:bg-amber-500/[0.08] p-4 flex items-start gap-3">
            <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
            <p className="text-xs leading-relaxed text-slate-700 dark:text-slate-300">
              <strong className="font-semibold text-slate-900 dark:text-[#F8FAFC]">
                Transparent Date Record:
              </strong>{' '}
              Overlapping employment dates from the supplied CV are preserved verbatim and flagged for verification rather than altered silently.
            </p>
          </div>
        </div>

        {/* Career Roles */}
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
                  className="w-full text-left p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/70 dark:hover:bg-[#161F36]/50 transition-colors cursor-pointer"
                >
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500 dark:text-[#A4AEC0]">
                      <span className="font-mono-tabular font-semibold text-[#4D7CFE]">
                        0{index + 1}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-tabular font-medium text-slate-700 dark:text-slate-300">
                        {exp.period}
                      </span>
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
                        Dates to verify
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

        {/* Cross-Functional SEO Leadership Workflow */}
        <div className="pt-8 border-t border-slate-200 dark:border-slate-800 space-y-6">
          <div className="max-w-2xl space-y-1.5">
            <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-950 dark:text-[#F8FAFC]">
              How I Lead Cross-Functional SEO Execution
            </h3>
            <p className="text-sm text-slate-600 dark:text-[#A4AEC0]">
              Coordinating writers, designers, developers, and off-page specialists around measurable search sprints.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {workflowData.map((item, idx) => (
              <div
                key={item.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono-tabular font-semibold text-[#4D7CFE]">
                      0{idx + 1}
                    </span>
                    <Users className="w-3.5 h-3.5 text-slate-400" />
                  </div>
                  <h4 className="font-display text-sm font-bold text-slate-950 dark:text-[#F8FAFC]">
                    {item.title}
                  </h4>
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-[#A4AEC0]">
                    {item.description}
                  </p>
                </div>
                <p className="text-[11px] text-slate-500 dark:text-[#A4AEC0] pt-2 border-t border-slate-100 dark:border-slate-800">
                  {item.collaborators.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
