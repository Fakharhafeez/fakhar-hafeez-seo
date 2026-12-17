import React, { useState } from 'react';
import {
  Calendar,
  ExternalLink,
  Maximize2,
  Monitor,
  Smartphone,
  Building2,
  Layers,
  Image as ImageIcon,
} from 'lucide-react';
import {
  socialBrandsData,
  socialPostsData,
  websiteScreenshotsData,
} from '../data/portfolioData';
import type { LightboxItem } from './LightboxModal';

interface SocialAndScreenshotsProps {
  onOpenLightbox: (items: LightboxItem[], startIndex: number) => void;
}

const POST_CATEGORIES = [
  'All Formats',
  'Educational / Carousel',
  'Service Highlight',
  'Campaign',
  'Content Calendar',
  'Brand Awareness',
] as const;

export const SocialAndScreenshots: React.FC<SocialAndScreenshotsProps> = ({
  onOpenLightbox,
}) => {
  const [selectedBrandId, setSelectedBrandId] = useState<string>('all');
  const [selectedPostCategory, setSelectedPostCategory] = useState<string>('All Formats');
  const [deviceView, setDeviceView] = useState<'desktop' | 'mobile'>('desktop');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredPosts = socialPostsData.filter((post) => {
    const matchesBrand = selectedBrandId === 'all' || post.brandId === selectedBrandId;
    const matchesCat =
      selectedPostCategory === 'All Formats' || post.category === selectedPostCategory;
    return matchesBrand && matchesCat;
  });

  const handleOpenPostLightbox = (postIndex: number) => {
    const items: LightboxItem[] = filteredPosts.map((post) => {
      const brand = socialBrandsData.find((b) => b.id === post.brandId);
      return {
        id: post.id,
        title: post.title,
        subtitle: `${brand?.brandName ?? 'Brand'} · ${post.platform} · ${post.format}`,
        description: post.captionPreview,
        imageUrl: post.imageUrl || undefined,
        url: post.postUrl || undefined,
      };
    });
    onOpenLightbox(items, postIndex);
  };

  const handleOpenScreenshotLightbox = (shotIndex: number) => {
    const items: LightboxItem[] = websiteScreenshotsData.map((shot) => ({
      id: shot.id,
      title: shot.projectName,
      subtitle: shot.category,
      description: shot.description,
      imageUrl:
        deviceView === 'desktop'
          ? shot.desktopImageUrl || undefined
          : shot.mobileImageUrl || undefined,
      url: shot.websiteUrl || undefined,
      modeLabel: deviceView === 'desktop' ? 'Desktop View' : 'Mobile View',
    }));
    onOpenLightbox(items, shotIndex);
  };

  return (
    <>
      {/* SECTION 10 — SOCIAL MEDIA & BRAND MANAGEMENT PORTFOLIO */}
      <section
        id="social-media"
        className="py-16 sm:py-24 border-b border-slate-200/80 dark:border-slate-800/80"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-semibold tracking-wider uppercase text-[#8B5CF6]">
              09. Social Media &amp; Brand Management
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-950 dark:text-[#F8FAFC]">
              Multi-Brand Social Strategy &amp; Creative Portfolio
            </h2>
            <p className="text-sm sm:text-base text-slate-600 dark:text-[#A4AEC0]">
              Dedicated workspace showcasing managed brand accounts, LinkedIn &amp; Instagram creative direction, content calendars, and 1080×1080 post previews—ready for your live profile URLs, logos, and published screenshots.
            </p>
          </div>

          {/* Managed Brand Profiles */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {socialBrandsData.map((brand) => {
              const hasLogo = Boolean(brand.logoUrl) && !failedImages[brand.id];
              return (
                <article
                  key={brand.id}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] p-6 flex flex-col justify-between gap-6"
                >
                  <div className="space-y-4">
                    {/* Brand Header */}
                    <div className="flex items-center gap-3.5">
                      <div className="w-12 h-12 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0B1020] flex items-center justify-center overflow-hidden shrink-0">
                        {hasLogo ? (
                          <img
                            src={brand.logoUrl}
                            alt={`${brand.brandName} logo`}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setFailedImages((prev) => ({ ...prev, [brand.id]: true }))
                            }
                            className="w-full h-full object-contain p-1.5"
                          />
                        ) : (
                          <Building2 className="w-5 h-5 text-[#8B5CF6]" />
                        )}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-display text-lg font-bold text-slate-950 dark:text-[#F8FAFC] truncate">
                          {brand.brandName}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-[#A4AEC0] truncate">
                          {brand.industry}
                        </p>
                      </div>
                    </div>

                    <div className="text-xs text-slate-700 dark:text-slate-300">
                      <span className="font-semibold">Role:</span> {brand.myRole}
                    </div>

                    <ul className="space-y-1.5">
                      {brand.workPerformed.map((work) => (
                        <li
                          key={work}
                          className="text-xs leading-relaxed text-slate-600 dark:text-[#A4AEC0] flex items-start gap-2"
                        >
                          <span className="text-[#8B5CF6] mt-0.5">·</span>
                          <span>{work}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-1.5">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-800 dark:text-slate-200">
                        <Calendar className="w-3.5 h-3.5 text-[#4D7CFE]" />
                        <span>Content Calendar Cadence</span>
                      </div>
                      <p className="text-xs text-slate-500 dark:text-[#A4AEC0]">
                        {brand.contentCalendarSummary}
                      </p>
                    </div>
                  </div>

                  {/* Social Platform Links */}
                  <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center gap-3 text-xs">
                    {brand.platforms.map((p) =>
                      p.profileUrl ? (
                        <a
                          key={p.platform}
                          href={p.profileUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-[#4D7CFE] hover:underline"
                        >
                          <span>{p.platform}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ) : (
                        <span
                          key={p.platform}
                          className="text-slate-400 dark:text-slate-500"
                          title="Add profile URL in src/data/portfolioData.ts"
                        >
                          {p.platform} (URL pending)
                        </span>
                      )
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Instagram / LinkedIn Creative Post Gallery */}
          <div className="space-y-6 pt-4">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-xl font-bold text-slate-950 dark:text-[#F8FAFC]">
                  Published Post &amp; Campaign Gallery
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-[#A4AEC0]">
                  Filter by brand or format and click any 1080×1080 frame to inspect in fullscreen.
                </p>
              </div>

              {/* Brand Filter */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedBrandId('all')}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    selectedBrandId === 'all'
                      ? 'bg-[#8B5CF6] text-white'
                      : 'border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] text-slate-600 dark:text-[#A4AEC0]'
                  }`}
                >
                  All Brands
                </button>
                {socialBrandsData.map((b) => (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setSelectedBrandId(b.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                      selectedBrandId === b.id
                        ? 'bg-[#8B5CF6] text-white'
                        : 'border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] text-slate-600 dark:text-[#A4AEC0]'
                    }`}
                  >
                    {b.brandName}
                  </button>
                ))}
              </div>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {POST_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedPostCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                    selectedPostCategory === cat
                      ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900'
                      : 'text-slate-600 dark:text-[#A4AEC0] hover:text-slate-950 dark:hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Square 1080x1080 Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPosts.map((post, idx) => {
                const brand = socialBrandsData.find((b) => b.id === post.brandId);
                const hasImg = Boolean(post.imageUrl) && !failedImages[post.id];

                return (
                  <article
                    key={post.id}
                    className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] overflow-hidden flex flex-col justify-between"
                  >
                    <button
                      type="button"
                      onClick={() => handleOpenPostLightbox(idx)}
                      className="group relative aspect-square w-full bg-slate-100 dark:bg-[#0B1020] border-b border-slate-200 dark:border-slate-800 overflow-hidden text-left cursor-pointer"
                    >
                      {hasImg ? (
                        <img
                          src={post.imageUrl}
                          alt={post.title}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [post.id]: true }))
                          }
                          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-200"
                        />
                      ) : (
                        <div className="w-full h-full p-6 flex flex-col justify-between bg-gradient-to-br from-[#8B5CF6]/[0.08] via-transparent to-[#4D7CFE]/[0.08]">
                          <div className="flex items-center justify-between text-[11px] text-slate-500 dark:text-[#A4AEC0]">
                            <span className="font-medium text-[#8B5CF6]">
                              {post.platform} · {post.format}
                            </span>
                            <Maximize2 className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 transition-opacity" />
                          </div>

                          <div className="my-auto space-y-2 text-center px-2">
                            <ImageIcon className="w-8 h-8 mx-auto text-[#8B5CF6]/70" strokeWidth={1.5} />
                            <p className="font-display text-base font-bold text-slate-900 dark:text-[#F8FAFC]">
                              {post.title}
                            </p>
                            <p className="text-xs text-slate-500 dark:text-[#A4AEC0]">
                              {post.statusNote}
                            </p>
                          </div>

                          <div className="text-[11px] font-mono-tabular text-slate-400 dark:text-slate-500 flex items-center justify-between">
                            <span>{brand?.brandName}</span>
                            <span>1080 × 1080</span>
                          </div>
                        </div>
                      )}
                    </button>

                    <div className="p-5 space-y-2">
                      <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-[#A4AEC0]">
                        <span className="font-medium text-slate-800 dark:text-slate-200">
                          {brand?.brandName}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{post.category}</span>
                      </div>
                      <h4 className="font-display text-base font-bold text-slate-950 dark:text-[#F8FAFC]">
                        {post.title}
                      </h4>
                      <p className="text-xs leading-relaxed text-slate-600 dark:text-[#A4AEC0]">
                        {post.captionPreview}
                      </p>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11 — WEBSITE SCREENSHOT GALLERY */}
      <section
        id="screenshots"
        className="py-16 sm:py-24 border-b border-slate-200/80 dark:border-slate-800/80 bg-slate-100/50 dark:bg-[#0D1326]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold tracking-wider uppercase text-[#39C6D8]">
                10. Website Screenshot Gallery
              </p>
              <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-slate-950 dark:text-[#F8FAFC]">
                Desktop &amp; Mobile Website Showcase
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-[#A4AEC0]">
                Switch between desktop and mobile viewports and open any preview in the fullscreen lightbox. Replace placeholder slots with actual screenshots anytime.
              </p>
            </div>

            {/* Viewport Mode Switch */}
            <div
              role="group"
              aria-label="Screenshot device preview mode"
              className="inline-flex p-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] shrink-0 self-start sm:self-auto"
            >
              <button
                type="button"
                onClick={() => setDeviceView('desktop')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  deviceView === 'desktop'
                    ? 'bg-[#4D7CFE] text-white'
                    : 'text-slate-600 dark:text-[#A4AEC0]'
                }`}
              >
                <Monitor className="w-3.5 h-3.5" />
                <span>Desktop</span>
              </button>
              <button
                type="button"
                onClick={() => setDeviceView('mobile')}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                  deviceView === 'mobile'
                    ? 'bg-[#4D7CFE] text-white'
                    : 'text-slate-600 dark:text-[#A4AEC0]'
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" />
                <span>Mobile</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {websiteScreenshotsData.map((shot, idx) => {
              const activeImg =
                deviceView === 'desktop' ? shot.desktopImageUrl : shot.mobileImageUrl;
              const imgKey = `${shot.id}-${deviceView}`;
              const showImg = Boolean(activeImg) && !failedImages[imgKey];

              return (
                <article
                  key={shot.id}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] overflow-hidden flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => handleOpenScreenshotLightbox(idx)}
                    className="group relative w-full aspect-[16/10] bg-slate-100 dark:bg-[#0B1020] border-b border-slate-200 dark:border-slate-800 overflow-hidden flex items-center justify-center p-4 cursor-pointer"
                  >
                    {showImg ? (
                      <img
                        src={activeImg}
                        alt={`${shot.projectName} ${deviceView} screenshot`}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [imgKey]: true }))
                        }
                        className={
                          deviceView === 'mobile'
                            ? 'h-full w-auto rounded-xl border border-slate-700/50 object-contain'
                            : 'w-full h-full object-cover object-top rounded-lg'
                        }
                      />
                    ) : (
                      <div
                        className={`${
                          deviceView === 'mobile' ? 'w-44 h-full' : 'w-full h-full'
                        } rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-white/60 dark:bg-[#11182B]/80 p-5 flex flex-col justify-between text-left transition-all`}
                      >
                        <div className="flex items-center justify-between text-[11px] text-slate-400">
                          <span className="font-mono-tabular">
                            {deviceView === 'desktop' ? '1440 × 900' : '390 × 844'}
                          </span>
                          <Maximize2 className="w-3.5 h-3.5 text-[#4D7CFE]" />
                        </div>

                        <div className="my-auto text-center space-y-1.5">
                          <Layers className="w-6 h-6 mx-auto text-[#4D7CFE]/75" />
                          <p className="font-display text-sm font-bold text-slate-900 dark:text-[#F8FAFC]">
                            {shot.projectName}
                          </p>
                          <p className="text-[11px] text-slate-500 dark:text-[#A4AEC0]">
                            Click to inspect · Upload {deviceView} screenshot
                          </p>
                        </div>

                        <div className="text-[11px] text-slate-400 truncate text-center">
                          {shot.websiteUrl || 'URL configurable in portfolioData.ts'}
                        </div>
                      </div>
                    )}
                  </button>

                  <div className="p-6 flex items-start justify-between gap-4">
                    <div className="space-y-1">
                      <p className="text-xs font-medium text-[#39C6D8]">
                        {shot.category}
                      </p>
                      <h3 className="font-display text-lg font-bold text-slate-950 dark:text-[#F8FAFC]">
                        {shot.projectName}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-[#A4AEC0]">
                        {shot.description}
                      </p>
                    </div>

                    {shot.websiteUrl && (
                      <a
                        href={shot.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${shot.projectName}`}
                        className="w-9 h-9 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center text-slate-600 dark:text-[#A4AEC0] hover:text-[#4D7CFE] shrink-0"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
};
