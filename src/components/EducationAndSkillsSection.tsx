import React from 'react';
import { Check, Code2, GraduationCap, Share2 } from 'lucide-react';
import { educationData, toolsDashboardData } from '../data/portfolioData';

export const EducationAndSkillsSection: React.FC = () => {
  const devTools =
    toolsDashboardData.find((group) => group.id === 'tools-dev')?.tools ?? [];
  const marketingTools =
    toolsDashboardData.find((group) => group.id === 'tools-marketing')?.tools ?? [];

  return (
    <section
      id="education-skills"
      className="py-16 sm:py-24 border-b border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="max-w-3xl space-y-2.5">
          <p className="text-xs font-semibold tracking-wider uppercase text-[#4D7CFE]">
            Academic Background &amp; Technical Fluency
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-[#F8FAFC]">
            Education &amp; Supporting Skills
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-[#A4AEC0]">
            A Software Engineering degree paired with practical web architecture and multi-brand digital marketing capabilities—presented transparently without artificial skill percentages.
          </p>
        </div>

        {/* Education Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {educationData.map((edu, idx) => (
            <article
              key={edu.id}
              className={`rounded-2xl border ${
                idx === 0
                  ? 'border-[#4D7CFE]/35 bg-gradient-to-br from-white via-white to-[#4D7CFE]/[0.03] dark:from-[#11182B] dark:via-[#11182B] dark:to-[#4D7CFE]/[0.07]'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B]'
              } p-6 sm:p-7 space-y-3`}
            >
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono-tabular text-xs font-semibold text-[#4D7CFE]">
                  {edu.period}
                </span>
                <GraduationCap className="w-5 h-5 text-[#4D7CFE]" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-slate-950 dark:text-[#F8FAFC]">
                  {edu.degree}
                </h3>
                <p className="text-sm font-medium text-slate-700 dark:text-slate-300 mt-0.5">
                  {edu.institution}
                </p>
              </div>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-[#A4AEC0]">
                {edu.notes}
              </p>
            </article>
          ))}
        </div>

        {/* Supporting Technical & Marketing Skills */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] p-6 sm:p-7 space-y-5">
            <div className="flex items-center gap-2.5">
              <Code2 className="w-5 h-5 text-[#39C6D8]" />
              <div>
                <h3 className="font-display text-lg font-bold text-slate-950 dark:text-[#F8FAFC]">
                  Web Development &amp; Architecture Skills
                </h3>
                <p className="text-xs text-slate-500 dark:text-[#A4AEC0]">
                  Supporting capability enabling technical SEO execution
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {devTools.map((item) => (
                <div
                  key={item.name}
                  className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B1020] p-4 space-y-1"
                >
                  <div className="flex items-center gap-1.5 text-sm font-semibold text-slate-950 dark:text-[#F8FAFC]">
                    <Check className="w-3.5 h-3.5 text-[#39C6D8]" />
                    <span>{item.name}</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-[#A4AEC0]">
                    {item.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] p-6 sm:p-7 space-y-5">
            <div className="flex items-center gap-2.5">
              <Share2 className="w-5 h-5 text-[#8B5CF6]" />
              <div>
                <h3 className="font-display text-lg font-bold text-slate-950 dark:text-[#F8FAFC]">
                  Social Media &amp; Digital Marketing Skills
                </h3>
                <p className="text-xs text-slate-500 dark:text-[#A4AEC0]">
                  Multi-brand coordination and editorial workflow execution
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {marketingTools.map((item) => (
                <div
                  key={item.name}
                  className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B1020] p-4 space-y-1"
                >
                  <div className="flex items-center gap-1.5 text-sm font-semibold text-slate-950 dark:text-[#F8FAFC]">
                    <Check className="w-3.5 h-3.5 text-[#8B5CF6]" />
                    <span>{item.name}</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-[#A4AEC0]">
                    {item.focus}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
