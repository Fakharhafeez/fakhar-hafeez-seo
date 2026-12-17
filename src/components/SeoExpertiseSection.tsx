import React from 'react';
import {
  Activity,
  Bot,
  Compass,
  FileText,
  Layers,
  Wrench,
  Check,
} from 'lucide-react';
import { seoExpertiseGroupsData, toolsDashboardData } from '../data/portfolioData';
import type { SeoExpertiseGroup } from '../types/portfolio';

export const SeoExpertiseSection: React.FC = () => {
  const seoTools =
    toolsDashboardData.find((group) => group.id === 'tools-seo')?.tools ?? [];

  const getGroupIcon = (id: string) => {
    if (id === 'seo-group-technical') return <Layers className="w-5 h-5 text-[#4D7CFE]" />;
    if (id === 'seo-group-strategy') return <Compass className="w-5 h-5 text-[#39C6D8]" />;
    if (id === 'seo-group-authority') return <FileText className="w-5 h-5 text-[#8B5CF6]" />;
    if (id === 'seo-group-verticals') return <Activity className="w-5 h-5 text-[#4D7CFE]" />;
    return <Bot className="w-5 h-5 text-[#8B5CF6]" />;
  };

  const getAccentBorder = (accent: SeoExpertiseGroup['accent']) => {
    if (accent === 'violet') return 'border-[#8B5CF6]/25';
    if (accent === 'cyan') return 'border-[#39C6D8]/25';
    return 'border-[#4D7CFE]/25';
  };

  return (
    <section
      id="seo-expertise"
      className="py-16 sm:py-24 border-b border-slate-200/80 dark:border-slate-800/80 bg-slate-100/40 dark:bg-[#0D1326]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Editorial Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#4D7CFE]">
              Primary Expertise · Search Engine Optimization
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-[#F8FAFC] text-balance">
              Full-Spectrum SEO Strategy, Technical Execution &amp; AI Search Readiness
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-[#A4AEC0]">
              Structured into five operational disciplines—combining technical crawl clarity, commercial keyword intelligence, authority building, and modern AEO/GEO optimization without fabricated skill metrics.
            </p>
          </div>
        </div>

        {/* Five Curated Capability Groupings */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-6">
          {seoExpertiseGroupsData.map((group, idx) => {
            // Top 2 cards span 3 cols each (2-up row), bottom 3 cards span 2 cols each (3-up row)
            const spanClass = idx < 2 ? 'lg:col-span-3' : 'lg:col-span-2';
            return (
              <article
                key={group.id}
                className={`${spanClass} rounded-2xl border ${getAccentBorder(
                  group.accent
                )} bg-white dark:bg-[#11182B] p-6 sm:p-7 flex flex-col justify-between gap-6`}
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <span className="font-mono-tabular text-xs font-semibold text-[#4D7CFE]">
                        {group.index}
                      </span>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-slate-950 dark:text-[#F8FAFC]">
                        {group.title}
                      </h3>
                    </div>
                    <div className="w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0B1020] flex items-center justify-center shrink-0">
                      {getGroupIcon(group.id)}
                    </div>
                  </div>

                  <p className="text-sm leading-relaxed text-slate-600 dark:text-[#A4AEC0]">
                    {group.description}
                  </p>
                </div>

                <ul className="pt-4 border-t border-slate-100 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5">
                  {group.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className="flex items-start gap-2 text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200"
                    >
                      <Check className="w-4 h-4 text-[#4D7CFE] shrink-0 mt-0.5" />
                      <span>{cap}</span>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        {/* Actual SEO Tools */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-2.5">
              <Wrench className="w-4 h-4 text-[#4D7CFE]" />
              <h3 className="font-display text-lg font-bold text-slate-950 dark:text-[#F8FAFC]">
                Daily SEO &amp; Diagnostic Platforms
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-[#A4AEC0]">
              Core search diagnostics, keyword intelligence, and CMS optimization stack
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {seoTools.map((tool) => (
              <div
                key={tool.name}
                className="rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B1020] p-4 space-y-1"
              >
                <p className="font-display text-sm font-bold text-slate-950 dark:text-[#F8FAFC]">
                  {tool.name}
                </p>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-[#A4AEC0]">
                  {tool.focus}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
