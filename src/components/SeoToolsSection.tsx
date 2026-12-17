import React, { useState } from 'react';
import { seoToolsStackData } from '../data/portfolioData';

export const SeoToolsSection: React.FC = () => {
  const [failedLogos, setFailedLogos] = useState<Record<string, boolean>>({});

  const visibleCategories = seoToolsStackData
    .map((category) => ({
      ...category,
      tools: category.tools.filter((tool) => tool.enabled),
    }))
    .filter((category) => category.tools.length > 0);

  return (
    <section
      id="seo-tools"
      className="py-16 sm:py-24 border-b border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Editorial Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#4D7CFE]">
              SEO Tools &amp; Technology Stack
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight text-slate-950 dark:text-[#F8FAFC]">
              Tools of My Trade
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-[#A4AEC0]">
              The platforms I use to research, audit, measure and optimize organic search performance.
            </p>
          </div>
        </div>

        {/* Categorized Horizontal Panels */}
        <div className="divide-y divide-slate-200/80 dark:divide-slate-800/80 border-t border-b border-slate-200/80 dark:border-slate-800/80">
          {visibleCategories.map((category) => (
            <div
              key={category.id}
              className="py-8 sm:py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
            >
              {/* Left Column: Category Title & Description */}
              <div className="lg:col-span-4 space-y-2">
                <div className="flex items-center gap-2 text-xs font-mono-tabular font-semibold text-[#4D7CFE]">
                  <span>{category.index}</span>
                  <span className="h-px w-5 bg-[#4D7CFE]/50" aria-hidden="true" />
                  <span className="uppercase tracking-wider text-slate-500 dark:text-[#A4AEC0] font-sans font-semibold">
                    Category
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold tracking-tight text-slate-950 dark:text-[#F8FAFC]">
                  {category.title}
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-[#A4AEC0]">
                  {category.description}
                </p>
              </div>

              {/* Right Column: Brand Logo Grid */}
              <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3.5">
                {category.tools.map((tool) => {
                  const showLogo = Boolean(tool.logoSrc) && !failedLogos[tool.id];
                  return (
                    <div
                      key={tool.id}
                      title={tool.description}
                      className="group rounded-xl border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-[#11182B] hover:border-[#4D7CFE]/50 px-4 py-3.5 flex items-center gap-3.5 transition-all duration-200 hover:-translate-y-0.5"
                    >
                      <div className="w-11 h-11 rounded-lg bg-white border border-slate-200/90 dark:border-white/10 p-2 flex items-center justify-center shrink-0 shadow-xs">
                        {showLogo ? (
                          <img
                            src={tool.logoSrc}
                            alt={`${tool.name} logo`}
                            width={28}
                            height={28}
                            loading="lazy"
                            decoding="async"
                            onError={() =>
                              setFailedLogos((prev) => ({ ...prev, [tool.id]: true }))
                            }
                            className="w-7 h-7 object-contain"
                          />
                        ) : (
                          <span className="font-mono-tabular text-xs font-bold text-[#4D7CFE]">
                            {tool.name.slice(0, 2).toUpperCase()}
                          </span>
                        )}
                      </div>

                      <div className="min-w-0 flex-1 space-y-0.5">
                        <p className="font-display text-sm font-semibold text-slate-950 dark:text-[#F8FAFC] leading-snug">
                          {tool.name}
                        </p>
                        <p className="text-[11px] leading-snug text-slate-500 dark:text-[#A4AEC0] line-clamp-2 opacity-90 group-hover:text-slate-700 dark:group-hover:text-slate-300 transition-colors">
                          {tool.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
