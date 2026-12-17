import { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutAndExpertise } from './components/AboutAndExpertise';
import { ExperienceAndWorkflow } from './components/ExperienceAndWorkflow';
import { ProjectsAndCaseStudies } from './components/ProjectsAndCaseStudies';
import { CaseStudyPage } from './components/CaseStudyPage';
import { SocialAndScreenshots } from './components/SocialAndScreenshots';
import { TestimonialsAndContact } from './components/TestimonialsAndContact';
import { LightboxModal, type LightboxItem } from './components/LightboxModal';
import { NotFoundPage } from './components/NotFoundPage';
import { caseStudiesData, siteConfig } from './data/portfolioData';
import type { PortfolioProject, ProjectCategory } from './types/portfolio';

const VALID_BASE_PATHS = new Set([
  '/',
  '/projects',
  '/case-studies',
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
      'Portfolio of Fakhar Hafeez — SEO Team Lead, Web Development Professional, and Digital Marketing Specialist focused on organic growth, technical SEO, and AEO/GEO.';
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
      document.title = `${siteConfig.fullName} — SEO Strategist, Web Developer & Digital Marketer`;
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

  const handleSelectPillarWork = useCallback(
    (category: ProjectCategory) => {
      setActiveProjectCategory(category);
      handleNavigate('/', 'projects');
    },
    [handleNavigate]
  );

  const handleOpenCaseStudy = useCallback(
    (slug: string) => {
      const targetPath = `/case-studies/${slug}`;
      window.history.pushState({}, '', targetPath);
      setCurrentPath(targetPath);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  const handleOpenLightbox = useCallback((items: LightboxItem[], startIndex: number) => {
    setLightboxItems(items);
    setLightboxIndex(startIndex);
  }, []);

  // Scroll to section if loaded directly on /projects, /case-studies, /social-media
  useEffect(() => {
    if (currentPath === '/projects') scrollToSection('projects');
    if (currentPath === '/case-studies') scrollToSection('case-studies');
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
          onBack={() => handleNavigate('/', 'case-studies')}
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
          <HeroSection onNavigate={handleNavigate} />
          <AboutAndExpertise onSelectProjectFilter={handleSelectPillarWork} />
          <ExperienceAndWorkflow />
          <ProjectsAndCaseStudies
            activeCategory={activeProjectCategory}
            onSelectCategory={setActiveProjectCategory}
            onOpenCaseStudy={handleOpenCaseStudy}
            selectedProjectModal={selectedProjectModal}
            onOpenProjectModal={setSelectedProjectModal}
          />
          <SocialAndScreenshots onOpenLightbox={handleOpenLightbox} />
          <TestimonialsAndContact onNavigate={handleNavigate} />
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
