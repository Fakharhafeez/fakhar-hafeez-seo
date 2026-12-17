import React, { useState } from 'react';
import {
  ArrowUpRight,
  Code2,
  ExternalLink,
  ImagePlus,
  Maximize2,
  Monitor,
  Smartphone,
} from 'lucide-react';
import { webDevProjectsData } from '../data/portfolioData';
import type { LightboxItem } from './LightboxModal';

interface WebDevelopmentSectionProps {
  onOpenCaseStudy: (slug: string) => void;
  onOpenLightbox: (items: LightboxItem[], startIndex: number) => void;
}

export const WebDevelopmentSection: React.FC<WebDevelopmentSectionProps> = ({
  onOpenCaseStudy,
  onOpenLightbox,
}) => {
  const [deviceView, setDeviceView] = useState<'desktop' | 'mobile'>('desktop');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const handleOpenPreview = (idx: number) => {
    const items: LightboxItem[] = webDevProjectsData.map((site) => ({
      id: site.id,
      title: site.name,
      subtitle: `${site.developmentRole} · ${deviceView === 'desktop' ? 'Desktop View' : 'Mobile View'}`,
      description: site.shortDescription,
      imageUrl:
        (deviceView === 'desktop'
          ? site.desktopScreenshotUrl
          : site.mobileScreenshotUrl) || undefined,
      url: site.websiteUrl || undefined,
      modeLabel: deviceView === 'desktop' ? 'Desktop Preview' : 'Mobile Preview',
    }));
    onOpenLightbox(items, idx);
  };

  return (
    <section
      id="web-development"
      className="py-16 sm:py-24 border-b border-slate-200/80 dark:border-slate-800/80 bg-slate-100/40 dark:bg-[#0D1326]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header + Desktop/Mobile Toggle */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2.5 max-w-3xl">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#39C6D8]">
              Secondary Capability · Web Development
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-[#F8FAFC] text-balance">
              Websites Built &amp; Structured for Clarity and Search
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-[#A4AEC0]">
              Grounded in a BS in Software Engineering, I build and structure conversion-focused websites with clean architecture, responsive layouts, and SEO-ready foundations.
            </p>
          </div>

          <div
            role="group"
            aria-label="Website viewport preview mode"
            className="inline-flex p-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] shrink-0 self-start lg:self-auto"
          >
            <button
              type="button"
              onClick={() => setDeviceView('desktop')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                deviceView === 'desktop'
                  ? 'bg-[#4D7CFE] text-white'
                  : 'text-slate-600 dark:text-[#A4AEC0] hover:text-slate-950 dark:hover:text-white'
              }`}
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>Desktop View</span>
            </button>
            <button
              type="button"
              onClick={() => setDeviceView('mobile')}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                deviceView === 'mobile'
                  ? 'bg-[#4D7CFE] text-white'
                  : 'text-slate-600 dark:text-[#A4AEC0] hover:text-slate-950 dark:hover:text-white'
              }`}
            >
              <Smartphone className="w-3.5 h-3.5" />
              <span>Mobile View</span>
            </button>
          </div>
        </div>

        {/* Visual-First Browser Framed Website Showcase */}
        <div className="space-y-8">
          {webDevProjectsData.map((site, idx) => {
            const activeSrc =
              deviceView === 'desktop'
                ? site.desktopScreenshotUrl
                : site.mobileScreenshotUrl;
            const imgKey = `${site.id}-${deviceView}`;
            const hasScreenshot = Boolean(activeSrc) && !failedImages[imgKey];
            const isLead = idx === 0;

            return (
              <article
                key={site.id}
                className={`rounded-2xl border ${
                  isLead
                    ? 'border-[#39C6D8]/35'
                    : 'border-slate-200 dark:border-slate-800'
                } bg-white dark:bg-[#11182B] overflow-hidden`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Large Browser-Framed Website Preview */}
                  <div className="lg:col-span-7 bg-slate-100/80 dark:bg-[#0B1020] p-4 sm:p-6 border-b lg:border-b-0 lg:border-r border-slate-200 dark:border-slate-800 flex items-center justify-center">
                    <div
                      className={`${
                        deviceView === 'mobile' ? 'w-64 sm:w-72' : 'w-full'
                      } rounded-xl border border-slate-300/90 dark:border-slate-700/80 bg-white dark:bg-[#11182B] overflow-hidden shadow-lg shadow-slate-950/5 dark:shadow-black/40 transition-all`}
                    >
                      {/* Clean Browser Top Bar */}
                      <div className="px-3.5 py-2.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#0E1528] flex items-center justify-between gap-3">
                        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
                          <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-600" />
                          <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-600" />
                          <span className="w-2.5 h-2.5 rounded-full bg-slate-300 dark:bg-slate-600" />
                        </div>
                        <div className="flex-1 min-w-0 px-2.5 py-1 rounded bg-white dark:bg-[#0B1020] border border-slate-200 dark:border-slate-800 text-[11px] font-mono-tabular text-slate-500 dark:text-[#A4AEC0] truncate text-center">
                          {site.websiteUrl || `${site.slug}.com`}
                        </div>
                        <button
                          type="button"
                          onClick={() => handleOpenPreview(idx)}
                          aria-label={`Inspect ${site.name} preview`}
                          className="text-slate-400 hover:text-[#4D7CFE] transition-colors cursor-pointer shrink-0"
                        >
                          <Maximize2 className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Large Screenshot or Clean Honest Placeholder */}
                      <button
                        type="button"
                        onClick={() => handleOpenPreview(idx)}
                        className={`group relative w-full ${
                          deviceView === 'mobile' ? 'aspect-[9/16]' : 'aspect-[16/10]'
                        } bg-slate-50 dark:bg-[#0B1020] overflow-hidden block text-left cursor-pointer`}
                      >
                        {hasScreenshot ? (
                          <img
                            src={activeSrc}
                            alt={`${site.name} actual ${deviceView} website screenshot`}
                            loading="lazy"
                            decoding="async"
                            onError={() =>
                              setFailedImages((prev) => ({ ...prev, [imgKey]: true }))
                            }
                            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.015]"
                          />
                        ) : (
                          <div className="w-full h-full p-6 flex flex-col items-center justify-center text-center space-y-3 bg-gradient-to-br from-slate-50 via-white to-[#39C6D8]/[0.05] dark:from-[#0B1020] dark:via-[#11182B] dark:to-[#39C6D8]/[0.08]">
                            <div className="w-11 h-11 rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B1020] flex items-center justify-center text-[#39C6D8]">
                              <ImagePlus className="w-5 h-5" />
                            </div>
                            <div className="space-y-1 max-w-sm">
                              <p className="font-display text-sm sm:text-base font-bold text-slate-900 dark:text-[#F8FAFC]">
                                {site.name} — Actual {deviceView === 'desktop' ? 'Desktop' : 'Mobile'} Screenshot Placeholder
                              </p>
                              <p className="text-xs text-slate-500 dark:text-[#A4AEC0] leading-relaxed">
                                {site.screenshotStatusNote}
                              </p>
                            </div>
                          </div>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Right: Details, Technologies & Links */}
                  <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6">
                    <div className="space-y-4">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#39C6D8]">
                        <Code2 className="w-4 h-4" />
                        <span>{site.developmentRole}</span>
                      </div>

                      <div className="space-y-1">
                        <h3 className="font-display text-2xl font-bold text-slate-950 dark:text-[#F8FAFC]">
                          {site.name}
                        </h3>
                        {site.websiteUrl && (
                          <p className="font-mono-tabular text-xs text-slate-500 dark:text-[#A4AEC0]">
                            {site.websiteUrl}
                          </p>
                        )}
                      </div>

                      <p className="text-sm leading-relaxed text-slate-600 dark:text-[#A4AEC0]">
                        {site.shortDescription}
                      </p>

                      <div className="space-y-2 pt-2">
                        <p className="text-xs font-semibold uppercase tracking-wider text-slate-900 dark:text-[#F8FAFC]">
                          Technologies Used
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {site.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0B1020] text-xs font-medium text-slate-700 dark:text-slate-300"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-3">
                      {site.caseStudySlug && (
                        <button
                          type="button"
                          onClick={() => onOpenCaseStudy(site.caseStudySlug!)}
                          className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#4D7CFE] hover:bg-[#3B66F5] text-white text-xs font-semibold transition-colors cursor-pointer"
                        >
                          <span>Explore Development Case Study</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      )}

                      {site.websiteUrl && (
                        <a
                          href={site.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 dark:border-slate-700 hover:border-[#39C6D8] text-slate-900 dark:text-[#F8FAFC] text-xs font-semibold transition-colors"
                        >
                          <span>View Website</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
