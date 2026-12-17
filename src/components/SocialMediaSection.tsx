import React, { useState } from 'react';
import {
  Building2,
  Calendar,
  ExternalLink,
  Image as ImageIcon,
  Maximize2,
} from 'lucide-react';
import { socialBrandsData, socialPostsData } from '../data/portfolioData';
import type { LightboxItem } from './LightboxModal';

interface SocialMediaSectionProps {
  onOpenLightbox: (items: LightboxItem[], startIndex: number) => void;
}

const PLATFORMS = ['All Platforms', 'LinkedIn', 'Instagram', 'Facebook'] as const;

export const SocialMediaSection: React.FC<SocialMediaSectionProps> = ({
  onOpenLightbox,
}) => {
  const [selectedBrandId, setSelectedBrandId] = useState<string>('all');
  const [selectedPlatform, setSelectedPlatform] = useState<string>('All Platforms');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredPosts = socialPostsData.filter((post) => {
    const matchesBrand = selectedBrandId === 'all' || post.brandId === selectedBrandId;
    const matchesPlatform =
      selectedPlatform === 'All Platforms' || post.platform === selectedPlatform;
    return matchesBrand && matchesPlatform;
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

  return (
    <section
      id="social-media"
      className="py-16 sm:py-24 border-b border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Section Header */}
        <div className="max-w-3xl space-y-2.5">
          <p className="text-xs font-semibold tracking-wider uppercase text-[#8B5CF6]">
            Third Capability · Social Media Management
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 dark:text-[#F8FAFC] text-balance">
            Multi-Brand Social Strategy, Content Calendars &amp; Creative Direction
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-[#A4AEC0]">
            Brand communications, LinkedIn B2B positioning, editorial content calendars, and campaign coordination across managed accounts—without fabricated follower counts or synthetic metrics.
          </p>
        </div>

        {/* Managed Brand Accounts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {socialBrandsData.map((brand) => {
            const hasLogo = Boolean(brand.logoUrl) && !failedImages[brand.id];
            return (
              <article
                key={brand.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] p-6 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-3.5">
                    <div className="w-12 h-12 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-[#0B1020] flex items-center justify-center overflow-hidden shrink-0">
                      {hasLogo ? (
                        <img
                          src={brand.logoUrl}
                          alt={`${brand.brandName} logo`}
                          loading="lazy"
                          decoding="async"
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

                  <p className="text-xs text-slate-700 dark:text-slate-300">
                    <span className="font-semibold text-slate-950 dark:text-[#F8FAFC]">Role:</span>{' '}
                    {brand.myRole}
                  </p>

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
                      <span>Content Calendar &amp; Campaigns</span>
                    </div>
                    <p className="text-xs text-slate-500 dark:text-[#A4AEC0]">
                      {brand.contentCalendarSummary}
                    </p>
                  </div>
                </div>

                {/* Profile Links */}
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

        {/* Social Media Post Gallery (Filterable by Brand & Platform) */}
        <div className="space-y-6 pt-4">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="space-y-1">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-950 dark:text-[#F8FAFC]">
                Published Post &amp; Campaign Gallery
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 dark:text-[#A4AEC0]">
                Filter by brand or social platform. Original post designs render here once uploaded—no fabricated mockups.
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

          {/* Platform Filter */}
          <div className="flex flex-wrap gap-2">
            {PLATFORMS.map((platform) => (
              <button
                key={platform}
                type="button"
                onClick={() => setSelectedPlatform(platform)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                  selectedPlatform === platform
                    ? 'bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900'
                    : 'border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-[#A4AEC0] hover:text-slate-950 dark:hover:text-white'
                }`}
              >
                {platform}
              </button>
            ))}
          </div>

          {/* Post Grid */}
          {filteredPosts.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 p-8 text-center text-sm text-slate-500 dark:text-[#A4AEC0]">
              No posts match the selected brand and platform filter.
            </div>
          ) : (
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
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [post.id]: true }))
                          }
                          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-full h-full p-6 flex flex-col justify-between bg-gradient-to-br from-[#8B5CF6]/[0.06] via-transparent to-[#4D7CFE]/[0.06]">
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
                            <span>{post.category}</span>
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
                        <span>{post.platform}</span>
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
          )}
        </div>
      </div>
    </section>
  );
};
