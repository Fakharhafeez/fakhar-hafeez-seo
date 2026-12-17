import React from 'react';
import {
  Check,
  Compass,
  Cpu,
  FileText,
  Globe2,
  Link2,
  MapPin,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import { seoExpertiseCategoriesData } from '../data/portfolioData';
import type { SeoExpertiseCategory } from '../types/portfolio';

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  'seo-cat-onpage': <FileText className="w-5 h-5 text-[#4D7CFE]" />,
  'seo-cat-offpage': <Link2 className="w-5 h-5 text-[#8B5CF6]" />,
  'seo-cat-technical': <Cpu className="w-5 h-5 text-[#39C6D8]" />,
  'seo-cat-local': <MapPin className="w-5 h-5 text-[#4D7CFE]" />,
  'seo-cat-international': <Globe2 className="w-5 h-5 text-[#39C6D8]" />,
  'seo-cat-ecommerce': <ShoppingBag className="w-5 h-5 text-[#8B5CF6]" />,
  'seo-cat-keyword-content': <Compass className="w-5 h-5 text-[#4D7CFE]" />,
  'seo-cat-aeo-geo': <Sparkles className="w-5 h-5 text-[#8B5CF6]" />,
};

function getAccentStyles(accent: SeoExpertiseCategory['accent']) {
  if (accent === 'violet') {
    return {
      border: 'border-slate-200 dark:border-slate-800 hover:border-[#8B5CF6]/50',
      indexText: 'text-[#8B5CF6]',
      checkIcon: 'text-[#8B5CF6]',
      topRule: 'bg-[#8B5CF6]',
    };
  }
  if (accent === 'cyan') {
    return {
      border: 'border-slate-200 dark:border-slate-800 hover:border-[#39C6D8]/50',
      indexText: 'text-[#39C6D8]',
      checkIcon: 'text-[#39C6D8]',
      topRule: 'bg-[#39C6D8]',
    };
  }
  return {
    border: 'border-slate-200 dark:border-slate-800 hover:border-[#4D7CFE]/50',
    indexText: 'text-[#4D7CFE]',
    checkIcon: 'text-[#4D7CFE]',
    topRule: 'bg-[#4D7CFE]',
  };
}

export const SeoExpertiseSection: React.FC = () => {
  const byId = (id: string) =>
    seoExpertiseCategoriesData.find((cat) => cat.id === id);

  const onPage = byId('seo-cat-onpage');
  const offPage = byId('seo-cat-offpage');
  const technical = byId('seo-cat-technical');
  const local = byId('seo-cat-local');
  const international = byId('seo-cat-international');
  const ecommerce = byId('seo-cat-ecommerce');
  const keywordContent = byId('seo-cat-keyword-content');
  const aeoGeo = byId('seo-cat-aeo-geo');

  const renderCategoryCard = (
    category: SeoExpertiseCategory | undefined,
    spanClass: string,
    twoColItems: boolean,
    surfaceVariant: 'default' | 'elevated' = 'default'
  ) => {
    if (!category) return null;
    const accent = getAccentStyles(category.accent);

    return (
      <article
        key={category.id}
        className={`${spanClass} group relative rounded-2xl border ${accent.border} ${
          surfaceVariant === 'elevated'
            ? 'bg-gradient-to-br from-white via-white to-[#4D7CFE]/[0.03] dark:from-[#11182B] dark:via-[#11182B] dark:to-[#4D7CFE]/[0.07]'
            : 'bg-white dark:bg-[#11182B]'
        } p-6 sm:p-7 flex flex-col justify-between gap-6 transition-colors duration-200`}
      >
        <div className="space-y-4">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <span className={`font-mono-tabular text-xs font-semibold ${accent.indexText}`}>
                  {category.index}
                </span>
                <span className={`h-px w-6 ${accent.topRule} opacity-60`} aria-hidden="true" />
              </div>
              <h3 className="font-display text-xl font-bold tracking-tight text-slate-950 dark:text-[#F8FAFC]">
                {category.title}
              </h3>
            </div>

            <div className="w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0B1020] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-200">
              {CATEGORY_ICONS[category.id]}
            </div>
          </div>

          <p className="text-sm leading-relaxed text-slate-600 dark:text-[#A4AEC0]">
            {category.description}
          </p>
        </div>

        <ul
          className={`pt-4 border-t border-slate-100 dark:border-slate-800/90 grid gap-x-5 gap-y-2.5 ${
            twoColItems ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'
          }`}
        >
          {category.items.map((item) => (
            <li
              key={item}
              className="flex items-start gap-2 text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200"
            >
              <Check className={`w-4 h-4 ${accent.checkIcon} shrink-0 mt-0.5`} />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </article>
    );
  };

  return (
    <section
      id="seo-expertise"
      className="py-16 sm:py-24 border-b border-slate-200/80 dark:border-slate-800/80 bg-slate-100/40 dark:bg-[#0D1326]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Editorial Header */}
        <div className="max-w-3xl space-y-3">
          <p className="text-xs font-semibold tracking-wider uppercase text-[#4D7CFE]">
            Primary Expertise · Search Engine Optimization
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight text-slate-950 dark:text-[#F8FAFC]">
            SEO Expertise
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-[#A4AEC0]">
            From technical foundations to search visibility, I approach SEO as a connected growth strategy — combining research, optimization, content and performance analysis.
          </p>
        </div>

        {/* Asymmetric 8-Category Editorial Composition */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 lg:gap-6">
          {/* Row 1: 01 On-Page SEO (7 cols) + 02 Off-Page SEO (5 cols) */}
          {renderCategoryCard(onPage, 'md:col-span-2 lg:col-span-7', true, 'elevated')}
          {renderCategoryCard(offPage, 'md:col-span-2 lg:col-span-5', false)}

          {/* Row 2: 03 Technical SEO (6 cols) + 07 Keyword Research & Content Strategy (6 cols) */}
          {renderCategoryCard(technical, 'md:col-span-1 lg:col-span-6', true)}
          {renderCategoryCard(keywordContent, 'md:col-span-1 lg:col-span-6', true, 'elevated')}

          {/* Row 3: 04 Local SEO + 05 International SEO + 06 E-Commerce SEO (4 cols each) */}
          {renderCategoryCard(local, 'md:col-span-1 lg:col-span-4', false)}
          {renderCategoryCard(international, 'md:col-span-1 lg:col-span-4', false)}
          {renderCategoryCard(ecommerce, 'md:col-span-2 lg:col-span-4', false)}

          {/* Row 4: 08 AEO, GEO & AI Search Optimization (Full-width horizontal split) */}
          {aeoGeo && (
            <article className="md:col-span-2 lg:col-span-12 group rounded-2xl border border-[#8B5CF6]/30 hover:border-[#8B5CF6]/60 bg-gradient-to-r from-white via-white to-[#8B5CF6]/[0.04] dark:from-[#11182B] dark:via-[#11182B] dark:to-[#8B5CF6]/[0.09] p-6 sm:p-8 transition-colors duration-200">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
                <div className="lg:col-span-5 space-y-3">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2">
                      <span className="font-mono-tabular text-xs font-semibold text-[#8B5CF6]">
                        {aeoGeo.index}
                      </span>
                      <span className="h-px w-6 bg-[#8B5CF6]/60" aria-hidden="true" />
                    </div>
                    <div className="w-10 h-10 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0B1020] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-200">
                      {CATEGORY_ICONS[aeoGeo.id]}
                    </div>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-slate-950 dark:text-[#F8FAFC]">
                    {aeoGeo.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600 dark:text-[#A4AEC0]">
                    {aeoGeo.description}
                  </p>
                </div>

                <ul className="lg:col-span-7 pt-5 lg:pt-0 lg:pl-8 border-t lg:border-t-0 lg:border-l border-slate-200/80 dark:border-slate-800 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-5 gap-y-3">
                  {aeoGeo.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs sm:text-sm font-medium text-slate-800 dark:text-slate-200"
                    >
                      <Check className="w-4 h-4 text-[#8B5CF6] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
};
