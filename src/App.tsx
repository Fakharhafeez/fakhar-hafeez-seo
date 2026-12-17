import { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { SeoExpertiseSection } from './components/SeoExpertiseSection';
import { SeoToolsSection } from './components/SeoToolsSection';
import { SeoProjectsSection } from './components/SeoProjectsSection';
import { WebDevelopmentSection } from './components/WebDevelopmentSection';
import { SocialMediaSection } from './components/SocialMediaSection';
import { ExperienceSection } from './components/ExperienceSection';
import { EducationAndSkillsSection } from './components/EducationAndSkillsSection';
import { ContactSection } from './components/ContactSection';
import { CaseStudyPage } from './components/CaseStudyPage';
import { LightboxModal, type LightboxItem } from './components/LightboxModal';
import { NotFoundPage } from './components/NotFoundPage';
import { caseStudiesData, siteConfig } from './data/portfolioData';
import type { PortfolioProject, ProjectCategory } from './types/portfolio';

const VALID_BASE_PATHS = new Set([
  '/',
  '/seo-expertise',
  '/projects',
  '/case-studies',
  '/web-development',
  '/social-media',
]);

function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  return pathname.replace(/\/+$/, '');
}

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window !== 'undefined') {
      const stored = window.localStorage.getItem('fh-portfolio-theme');
      if (stored === 'light' || stored === 'dark') return stored;
    }
    return 'dark';
  });

  const [currentPath, setCurrentPath] = useState<string>(() =>
    normalizePath(window.location.pathname)
  );
  const [activeProjectCategory, setActiveProjectCategory] =
    useState<ProjectCategory>('All Projects');
  const [selectedProjectModal, setSelectedProjectModal] =
    useState<PortfolioProject | null>(null);
  const [lightboxItems, setLightboxItems] = useState<LightboxItem[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Sync theme class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('fh-portfolio-theme', theme);
  }, [theme]);

  // Listen to browser Back / Forward
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Resolve case study route if matched
  const caseStudyMatch = currentPath.startsWith('/case-studies/')
    ? caseStudiesData.find(
        (cs) => cs.slug === currentPath.replace('/case-studies/', '')
      )
    : undefined;

  const isKnownRoute =
    VALID_BASE_PATHS.has(currentPath) || Boolean(caseStudyMatch);

  // Dynamic SEO title, meta description & canonical updates per route
  useEffect(() => {
    const canonicalEl = document.querySelector('link[rel="canonical"]');
    const metaDescEl = document.querySelector('meta[name="description"]');
    const defaultDescription =
      'Portfolio of Fakhar Hafeez — SEO Strategist & Organic Growth Specialist, with capabilities in Web Development and Social Media Management.';
    const origin = window.location.origin || siteConfig.canonicalBaseUrl;

    if (caseStudyMatch) {
      document.title = `${caseStudyMatch.clientOrCompany} — ${caseStudyMatch.title} | ${siteConfig.fullName}`;
      if (metaDescEl) {
        metaDescEl.setAttribute('content', caseStudyMatch.overview);
      }
      if (canonicalEl) {
        canonicalEl.setAttribute('href', `${origin}/case-studies/${caseStudyMatch.slug}`);
      }
    } else if (!isKnownRoute) {
      document.title = `Page Not Found (404) — ${siteConfig.fullName}`;
      if (metaDescEl) {
        metaDescEl.setAttribute('content', defaultDescription);
      }
      if (canonicalEl) {
        canonicalEl.setAttribute('href', `${origin}/404`);
      }
    } else {
      document.title = `${siteConfig.fullName} — SEO Strategist & Organic Growth Specialist`;
      if (metaDescEl) {
        metaDescEl.setAttribute('content', defaultDescription);
      }
      if (canonicalEl) {
        canonicalEl.setAttribute('href', `${origin}${currentPath === '/' ? '/' : currentPath}`);
      }
    }
  }, [currentPath, caseStudyMatch, isKnownRoute]);

  const scrollToSection = useCallback((sectionId: string) => {
    window.requestAnimationFrame(() => {
      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }, []);

  const handleNavigate = useCallback(
    (path: string, sectionId?: string) => {
      const normalized = normalizePath(path);
      if (normalized !== currentPath) {
        window.history.pushState({}, '', normalized);
        setCurrentPath(normalized);
      }
      if (sectionId) {
        setTimeout(() => scrollToSection(sectionId), 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [currentPath, scrollToSection]
  );

  const handleOpenCaseStudy = useCallback((slug: string) => {
    const targetPath = `/case-studies/${slug}`;
    window.history.pushState({}, '', targetPath);
    setCurrentPath(targetPath);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenLightbox = useCallback((items: LightboxItem[], startIndex: number) => {
    setLightboxItems(items);
    setLightboxIndex(startIndex);
  }, []);

  // Scroll to section if loaded directly on a section route
  useEffect(() => {
    if (currentPath === '/seo-expertise') scrollToSection('seo-expertise');
    if (currentPath === '/projects' || currentPath === '/case-studies') {
      scrollToSection('seo-projects');
    }
    if (currentPath === '/web-development') scrollToSection('web-development');
    if (currentPath === '/social-media') scrollToSection('social-media');
  }, [currentPath, scrollToSection]);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 dark:bg-[#0B1020] dark:text-[#F8FAFC] transition-colors duration-200">
      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        currentPath={currentPath}
        onNavigate={handleNavigate}
      />

      {caseStudyMatch ? (
        <CaseStudyPage
          caseStudy={caseStudyMatch}
          onBack={() =>
            handleNavigate(
              '/',
              caseStudyMatch.variant === 'development'
                ? 'web-development'
                : 'seo-projects'
            )
          }
          onNavigateContact={() => handleNavigate('/', 'contact')}
          onOpenCaseStudy={handleOpenCaseStudy}
          onOpenLightbox={handleOpenLightbox}
        />
      ) : !isKnownRoute ? (
        <NotFoundPage
          attemptedPath={currentPath}
          onGoHome={() => handleNavigate('/', 'home')}
        />
      ) : (
        <main>
          {/* 01. Hero / Introduction */}
          <HeroSection onNavigate={handleNavigate} />

          {/* 02. SEO Expertise (Primary Capability) */}
          <SeoExpertiseSection />

          {/* 03. SEO Tools & Technology Stack */}
          <SeoToolsSection />

          {/* 04. SEO Projects & Case Studies */}
          <SeoProjectsSection
            activeCategory={activeProjectCategory}
            onSelectCategory={setActiveProjectCategory}
            onOpenCaseStudy={handleOpenCaseStudy}
            selectedProjectModal={selectedProjectModal}
            onOpenProjectModal={setSelectedProjectModal}
            onOpenLightbox={handleOpenLightbox}
          />

          {/* 04. Web Development (Secondary Capability) */}
          <WebDevelopmentSection
            onOpenCaseStudy={handleOpenCaseStudy}
            onOpenLightbox={handleOpenLightbox}
          />

          {/* 05. Social Media Management (Third Capability) */}
          <SocialMediaSection onOpenLightbox={handleOpenLightbox} />

          {/* 06. Professional Experience */}
          <ExperienceSection />

          {/* 07. Education & Skills */}
          <EducationAndSkillsSection />

          {/* 08. Contact */}
          <ContactSection onNavigate={handleNavigate} />
        </main>
      )}

      <LightboxModal
        items={lightboxItems}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </div>
  );
}
