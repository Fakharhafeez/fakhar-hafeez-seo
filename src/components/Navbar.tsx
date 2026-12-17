import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../data/portfolioData';

interface NavbarProps {
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  currentPath: string;
  onNavigate: (path: string, sectionId?: string) => void;
}

const NAV_ITEMS = [
  { label: 'Overview', path: '/', sectionId: 'home' },
  { label: 'SEO Expertise', path: '/', sectionId: 'seo-expertise' },
  { label: 'SEO Work', path: '/', sectionId: 'seo-projects' },
  { label: 'Web Dev', path: '/', sectionId: 'web-development' },
  { label: 'Social Media', path: '/', sectionId: 'social-media' },
  { label: 'Experience', path: '/', sectionId: 'experience' },
  { label: 'Skills', path: '/', sectionId: 'education-skills' },
  { label: 'Contact', path: '/', sectionId: 'contact' },
];

export const Navbar: React.FC<NavbarProps> = ({
  theme,
  onToggleTheme,
  currentPath,
  onNavigate,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (path: string, sectionId?: string) => {
    setMobileOpen(false);
    onNavigate(path, sectionId);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-white/90 dark:bg-[#0B1020]/90 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80'
          : 'bg-slate-50/75 dark:bg-[#0B1020]/75 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 lg:gap-8">
        {/* Wordmark */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('/', 'home');
          }}
          className="font-display text-base sm:text-lg font-bold tracking-tight text-slate-900 dark:text-[#F8FAFC] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7CFE] rounded-sm"
        >
          {siteConfig.brandName}
        </a>

        {/* Primary Links (SEO-First Section Order) */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-5 xl:gap-6">
          {NAV_ITEMS.map((item) => {
            const isSubRouteActive =
              (item.sectionId === 'seo-expertise' && currentPath === '/seo-expertise') ||
              (item.sectionId === 'seo-projects' &&
                (currentPath.startsWith('/projects') ||
                  currentPath === '/case-studies' ||
                  (currentPath.startsWith('/case-studies/') &&
                    currentPath !== '/case-studies/usa-rcm-solutions-web-development'))) ||
              (item.sectionId === 'web-development' &&
                (currentPath === '/web-development' ||
                  currentPath === '/case-studies/usa-rcm-solutions-web-development')) ||
              (item.sectionId === 'social-media' && currentPath === '/social-media');

            return (
              <a
                key={item.label}
                href={item.sectionId === 'home' ? '/' : `/#${item.sectionId}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.path, item.sectionId);
                }}
                className={`text-xs xl:text-sm font-medium whitespace-nowrap shrink-0 transition-colors relative py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4D7CFE] rounded-sm ${
                  isSubRouteActive
                    ? 'text-[#4D7CFE]'
                    : 'text-slate-600 dark:text-[#A4AEC0] hover:text-slate-950 dark:hover:text-[#F8FAFC]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Theme Switcher + CTA */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="h-10 w-10 inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] text-slate-700 dark:text-[#A4AEC0] hover:text-slate-950 dark:hover:text-[#F8FAFC] hover:border-slate-300 dark:hover:border-slate-700 transition-colors cursor-pointer"
          >
            {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <a
            href="/#contact"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('/', 'contact');
            }}
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-xs xl:text-sm font-semibold rounded-lg bg-[#4D7CFE] hover:bg-[#3B66F5] text-white transition-colors whitespace-nowrap shrink-0 shadow-sm shadow-[#4D7CFE]/20"
          >
            <span>Let&apos;s Connect</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden h-10 w-10 inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#11182B] text-slate-800 dark:text-[#F8FAFC] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0B1020] px-4 py-5">
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.label}
                href={item.sectionId === 'home' ? '/' : `/#${item.sectionId}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(item.path, item.sectionId);
                }}
                className="min-h-[44px] flex items-center px-3 rounded-lg text-sm font-medium text-slate-700 dark:text-[#A4AEC0] hover:bg-slate-100 dark:hover:bg-[#11182B] hover:text-slate-950 dark:hover:text-[#F8FAFC] transition-colors"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-3 border-t border-slate-200 dark:border-slate-800 mt-2">
              <a
                href="/#contact"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick('/', 'contact');
                }}
                className="min-h-[44px] w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#4D7CFE] hover:bg-[#3B66F5] text-white text-sm font-semibold transition-colors"
              >
                <span>Let&apos;s Connect</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
};
