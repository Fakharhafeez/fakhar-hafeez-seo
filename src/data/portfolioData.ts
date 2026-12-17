import type {
  CaseStudy,
  EducationItem,
  ExperienceItem,
  ExpertisePillar,
  HighlightMetric,
  PortfolioProject,
  SiteConfig,
  SocialBrandAccount,
  SocialLinkConfig,
  SocialPostItem,
  TestimonialItem,
  ToolCategory,
  WebsiteScreenshotItem,
  WorkflowItem,
} from '../types/portfolio';

/**
 * ============================================================================
 * CENTRAL PORTFOLIO CONFIGURATION — FAKHAR HAFEEZ
 * ============================================================================
 * Update this single file to customize biography, experience, projects,
 * case studies, screenshots, social media brands, skills, testimonials,
 * CV PDF path, and contact URLs without editing UI components.
 * ============================================================================
 */

export const siteConfig: SiteConfig = {
  brandName: 'FAKHAR HAFEEZ',
  fullName: 'Fakhar Hafeez',
  roleTitle: 'SEO Strategist | Web Developer | Digital Marketing Professional',
  canonicalBaseUrl: 'https://fakharhafeez.com',
  email: 'fakharhafeez98@gmail.com',
  location: 'Sadiqabad, Rawalpindi, Pakistan',
  // Linked directly to the uploaded CV asset in public/assets/aistudio/
  cvPdfPath: '/assets/aistudio/fakhar_hafeez__SEO_Team_Lead__4835840d.pdf',
  cvFileName: 'Fakhar_Hafeez_SEO_Team_Lead_CV.pdf',
  // Official professional portrait stored in public/assets/images/
  portraitImageUrl: '/assets/images/fakhar-profile.jpg',
  availabilityStatus: {
    showIndicator: false, // Set to true once availability for new roles/projects is confirmed
    label: 'Availability pending confirmation',
    note: 'Edit availabilityStatus in src/data/portfolioData.ts when ready to publish live availability.',
  },
  // Confirm your preferred public WhatsApp number before enabling direct WhatsApp CTA
  whatsappPublicNumber: '',
};

export const heroData = {
  headlineLine1: 'Building Digital Experiences.',
  headlineLine2: 'Growing Organic Visibility.',
  supportingDescription:
    "I'm Fakhar Hafeez — an SEO strategist, web development professional, and digital marketing specialist passionate about building better websites, improving search visibility, and creating measurable digital growth.",
  specialties: [
    'SEO & Organic Growth',
    'Web Development',
    'Social Media & Digital Marketing',
  ],
};

export const aboutData = {
  heading: 'Where Software Engineering Meets Organic Search & Brand Growth',
  leadParagraph:
    'With a Bachelor of Science in Software Engineering from Mirpur University of Science & Technology (MUST) and hands-on leadership across competitive healthcare, RCM, and local/international service markets, I approach digital growth as an interconnected system rather than isolated tasks.',
  paragraphs: [
    'Effective SEO does not happen in a vacuum. When technical website architecture, clean front-end structure, search-intent content, and brand communication work in alignment, websites earn sustainable rankings, stronger user trust, and qualified business leads.',
    'Across my roles as SEO Team Lead and Digital Marketing Lead, I bridge technical diagnostics with real-world marketing execution—collaborating closely with web developers, content writers, graphic designers, and off-page specialists so every page is engineered for both search engines and modern AI answer systems (AEO & GEO).',
  ],
  pillarsSummary: [
    {
      label: 'Engineering Foundation',
      detail: 'BS Software Engineering (MUST) guiding crawlable site architecture and technical clarity.',
    },
    {
      label: 'Search & AI Visibility',
      detail: 'Technical SEO, on-page/off-page execution, Schema, E-E-A-T, AEO, and GEO strategy.',
    },
    {
      label: 'Cross-Team Execution',
      detail: 'Coordinating writers, designers, developers, and social media workflows toward leads.',
    },
  ],
};

/**
 * Editable verified highlights.
 * Note: "6+ Years SEO Experience" from prompt instructions requires verification before publishing
 * (CV records span 2023–Present), so it is flagged as editable and unverified here.
 */
export const highlightsData: HighlightMetric[] = [
  {
    id: 'highlight-traffic',
    value: '25%',
    label: 'Organic Traffic Growth',
    context: 'Achieved within 6 months via SEO & content optimization at Fast Interior Removal Ltd.',
    source: 'Verified from CV',
    needsVerification: false,
  },
  {
    id: 'highlight-sales',
    value: 'Up to 2x',
    label: 'Sales Growth Supported',
    context: 'Supported through improved search visibility and commercial keyword targeting.',
    source: 'Verified from CV',
    needsVerification: false,
  },
  {
    id: 'highlight-healthcare',
    value: '10+',
    label: 'Healthcare Provider Websites',
    context: 'Managed multi-specialty SEO execution at Twenty Four Seven Consultancy.',
    source: 'Verified from CV',
    needsVerification: false,
  },
  {
    id: 'highlight-tenure',
    value: 'Verify Duration',
    label: 'SEO Experience Timeline',
    context: 'Editable slot: confirm exact total years before publishing (CV dates span 2023–Present).',
    source: 'Pending Confirmation',
    needsVerification: true,
    verificationNote: 'Confirm whether to display exact start year or verified years count prior to launch.',
  },
];

export const expertisePillarsData: ExpertisePillar[] = [
  {
    id: 'pillar-seo',
    index: '01',
    title: 'SEO & Organic Growth',
    subtitle: 'Primary Expertise · Search, AEO & GEO Leadership',
    isPrimary: true,
    description:
      'Comprehensive organic growth architecture spanning technical audits, keyword and competitor intelligence, conversion-focused landing pages, internal linking systems, E-E-A-T alignment, and forward-looking AEO/GEO optimization for AI-driven search engines.',
    capabilities: [
      'SEO Strategy & Planning',
      'Technical SEO & Audits',
      'On-Page & Off-Page SEO',
      'Local & International SEO',
      'E-commerce SEO',
      'Keyword Research & Competitor Analysis',
      'Content Strategy & Optimization',
      'Internal Linking Architecture',
      'Link Building & Off-Page Coordination',
      'Lead Generation & Conversion-Focused SEO',
      'Schema Markup & E-E-A-T',
      'AEO (Answer Engine Optimization)',
      'GEO (Generative Engine Optimization)',
      'AI Search Optimization',
      'SEO Reporting & Team Leadership',
    ],
    toolsUsed: [
      'Google Search Console',
      'Google Analytics',
      'SEMrush',
      'Ahrefs',
      'Screaming Frog',
      'Yoast SEO',
      'Rank Math',
      'Schema Markup',
    ],
    relatedProjectSlugs: [
      'star-billing-solutions',
      'genmeditech',
      'prospect-healthcare-solutions',
      'twenty-four-seven-consultancy',
      'fast-interior-removal',
    ],
    filterTarget: 'SEO Projects',
  },
  {
    id: 'pillar-webdev',
    index: '02',
    title: 'Web Development & Technology',
    subtitle: 'BS Software Engineering · Architecture & Implementation',
    isPrimary: false,
    description:
      'Grounded in a BS in Software Engineering, I build and optimize SEO-friendly websites with clean structural hierarchy, logical navigation, conversion-oriented landing pages, and close developer/UI collaboration.',
    capabilities: [
      'WordPress Development',
      'Website Development',
      'Website Structure & Architecture',
      'SEO-Friendly Website Architecture',
      'Website Optimization & Technical Improvements',
      'Landing Page Development',
      'Website Redesign & Content Structure',
      'UI/UX Collaboration',
      'Frontend Fundamentals (HTML, CSS, JavaScript)',
    ],
    toolsUsed: ['WordPress', 'HTML', 'CSS', 'JavaScript', 'Technical Site Architecture'],
    relatedProjectSlugs: ['genmeditech', 'prospect-healthcare-solutions'],
    filterTarget: 'Website Development',
  },
  {
    id: 'pillar-social',
    index: '03',
    title: 'Social Media & Digital Marketing',
    subtitle: 'Multi-Brand Coordination & Campaign Planning',
    isPrimary: false,
    description:
      'End-to-end social media operations and brand communication across multiple websites and client brands—aligning content calendars, LinkedIn growth, creative direction, and campaign execution.',
    capabilities: [
      'Social Media Strategy & Management',
      'Social Media Content Planning & Calendars',
      'LinkedIn Marketing',
      'Brand Communication',
      'Graphic Post Planning & Creative Direction',
      'Digital Campaign Coordination',
      'Multi-Brand Social Media Management',
      'Content Coordination',
      'Social Media Performance Monitoring',
    ],
    toolsUsed: ['LinkedIn', 'Multi-Platform Social Calendars', 'Creative Briefs & Analytics'],
    relatedProjectSlugs: ['genmeditech', 'prospect-healthcare-solutions'],
    filterTarget: 'Digital Marketing',
  },
];

export const toolsDashboardData: ToolCategory[] = [
  {
    id: 'tools-seo',
    category: 'SEO, Analytics & AI Search',
    summary: 'Core diagnostic, crawl, research, and measurement stack used in daily SEO leadership.',
    tools: [
      { name: 'Google Search Console', focus: 'Indexing, clicks, impressions, query diagnostics', verified: true },
      { name: 'Google Analytics', focus: 'Traffic attribution, user behavior, lead tracking', verified: true },
      { name: 'SEMrush', focus: 'Keyword research, competitor gap & domain audits', verified: true },
      { name: 'Ahrefs', focus: 'Backlink profile analysis & content gap research', verified: true },
      { name: 'Screaming Frog', focus: 'Technical site crawls, redirects, metadata & structure', verified: true },
      { name: 'Schema Markup', focus: 'Structured data for rich results, AEO & entities', verified: true },
      { name: 'Yoast SEO', focus: 'WordPress on-page & XML sitemap governance', verified: true },
      { name: 'Rank Math', focus: 'WordPress technical SEO, schema & redirects', verified: true },
    ],
  },
  {
    id: 'tools-dev',
    category: 'Web Development & Structure',
    summary: 'Verified web implementation and technical collaboration capabilities.',
    tools: [
      { name: 'WordPress', focus: 'CMS page building, landing pages & site structure', verified: true },
      { name: 'HTML', focus: 'Semantic markup, heading hierarchy & metadata', verified: true },
      { name: 'CSS', focus: 'Layout styling, responsive structure & UI collaboration', verified: true },
      { name: 'JavaScript', focus: 'Frontend behavior understanding & technical SEO review', verified: true },
    ],
  },
  {
    id: 'tools-marketing',
    category: 'Social Media & Digital Marketing',
    summary: 'Channels and operational workflows for multi-brand digital visibility.',
    tools: [
      { name: 'LinkedIn', focus: 'B2B brand presence, executive & service positioning', verified: true },
      { name: 'Social Media Platforms', focus: 'Multi-brand publishing & audience communication', verified: true },
      { name: 'Content Calendars', focus: 'Editorial scheduling & campaign coordination', verified: true },
      { name: 'Creative Direction', focus: 'Graphic post planning & designer brief alignment', verified: true },
      { name: 'Performance Monitoring', focus: 'Reporting on reach, engagement & campaign continuity', verified: true },
    ],
  },
];

/**
 * Experience Timeline:
 * Star Billing Solutions is October 2026 – Present as explicitly instructed.
 * Original CV dates are preserved verbatim for the remaining employers with
 * overlap flags surfaced cleanly for verification before public launch.
 */
export const experienceData: ExperienceItem[] = [
  {
    id: 'exp-star-billing',
    company: 'Star Billing Solutions',
    role: 'SEO Team Lead',
    period: 'October 2026 – Present',
    industry: 'Medical Billing & Healthcare RCM',
    responsibilities: [
      'Leading SEO strategy and organic growth planning tailored to medical billing and healthcare RCM.',
      'Conducting deep keyword research and competitor analysis across high-intent healthcare revenue cycle terms.',
      'Optimizing core service pages and location pages for commercial visibility and lead capture.',
      'Architecting content strategy and internal linking frameworks across service silos.',
      'Driving technical SEO improvements and structured SEO performance reporting.',
      'Coordinating daily execution with writers, developers, designers, and the broader marketing team.',
      'Developing AEO and GEO strategies to strengthen brand visibility across AI search and answer engines.',
    ],
  },
  {
    id: 'exp-genmeditech',
    company: 'GenMediTech',
    role: 'SEO Team Lead / Digital Marketing Lead',
    period: 'March 2025 – Present (CV Date)',
    industry: 'Healthcare Technology & Services',
    dateConflictFlag:
      'CV lists March 2025 – Present while Star Billing Solutions begins October 2026 – Present. Confirm exact transition or concurrent arrangement prior to public launch.',
    responsibilities: [
      'Managed company websites with a primary focus on organic growth, lead generation, and brand visibility.',
      'Built SEO strategies for service pages, location pages, blogs, and conversion-focused landing pages.',
      'Led keyword research, competitor analysis, content planning, and technical SEO improvements.',
      'Managed SEO, content, graphics, marketing, and link-building team activities.',
      'Worked on AEO and GEO strategies to improve visibility in AI search and answer engines.',
      'Prepared comprehensive SEO reports covering rankings, traffic, leads, gaps, and next action plans.',
      'Reverse-engineered competitor strategies to strengthen content depth, backlinks, and search performance.',
    ],
  },
  {
    id: 'exp-prospect',
    company: 'Prospect Healthcare Solutions',
    role: 'SEO Team Lead',
    period: 'January 2024 – February 2025 (CV Date)',
    industry: 'Medical Billing & Healthcare Services',
    dateConflictFlag:
      'CV dates overlap with Twenty Four Seven Consultancy (Jan–Dec 2024) and Fast Interior Removal (2023–2024). Verify exact engagement overlap before publishing.',
    responsibilities: [
      'Led SEO strategy for the company website with focus on business growth and lead generation.',
      'Managed SEO campaigns centered on the medical billing and healthcare services market.',
      'Conducted competitor research for RCM, medical billing, and healthcare service keywords.',
      'Managed cross-functional teams including SEO, graphics, marketing, and link building.',
      'Improved website structure, content quality, internal linking, and conversion flow.',
      'Planned AEO/GEO-focused content for AI search, question-based queries, and featured answers.',
      'Tracked rankings, traffic, leads, and campaign performance through structured SEO reports.',
    ],
  },
  {
    id: 'exp-247',
    company: 'Twenty Four Seven Consultancy',
    role: 'Senior SEO Executive',
    period: 'January 2024 – December 2024 (CV Date)',
    industry: 'Healthcare Provider Consultancy',
    dateConflictFlag:
      'CV dates overlap with Prospect Healthcare Solutions (Jan 2024 – Feb 2025). Confirm full-time vs. consultancy overlap prior to launch.',
    responsibilities: [
      'Managed SEO execution for 10+ healthcare provider websites across diverse medical specialties.',
      'Executed on-page SEO, technical SEO, off-page SEO, and local SEO strategies.',
      'Performed keyword research targeting specialty-based services, locations, and patient search intent.',
      'Optimized service pages, blogs, meta tags, headings, and internal linking structures.',
      'Conducted competitor analysis to uncover ranking gaps and content growth opportunities.',
    ],
  },
  {
    id: 'exp-fast-interior',
    company: 'Fast Interior Removal Ltd — UK & Pakistan',
    role: 'Senior SEO Executive',
    period: '2023 – 2024 (CV Date)',
    industry: 'Commercial & Residential Services (UK & Pakistan)',
    dateConflictFlag:
      'Year-only CV range (2023–2024) overlaps with 2024 roles. Confirm exact start/end months before publishing.',
    responsibilities: [
      'Implemented SEO strategies for both local and international service-based markets.',
      'Increased organic traffic by 25% within 6 months through targeted SEO and content optimization.',
      'Supported up to 2x sales growth through improved search visibility and commercial keyword targeting.',
      'Managed on-page SEO, technical SEO, off-page SEO, and local SEO improvements.',
    ],
  },
];

export const projectsData: PortfolioProject[] = [
  {
    id: 'proj-star-billing',
    slug: 'star-billing-solutions',
    companyName: 'Star Billing Solutions',
    websiteUrl: '', // Add official URL once confirmed
    screenshotUrl: '', // Add actual desktop screenshot path
    mobileScreenshotUrl: '',
    industry: 'Medical Billing & Healthcare RCM',
    role: 'SEO Team Lead',
    period: 'October 2026 – Present',
    categories: ['SEO Projects', 'Healthcare / RCM', 'Local SEO'],
    summary:
      'Leading organic search strategy, RCM service & location page optimization, internal linking architecture, and AEO/GEO initiatives for medical billing growth.',
    workPerformed: [
      'Full-funnel medical billing & RCM SEO roadmap',
      'Service and regional location page structuring',
      'Cross-functional coordination with writers, developers & designers',
    ],
    seoContributions: [
      'RCM & medical billing keyword and competitor intelligence',
      'Technical SEO audit & remediation roadmap',
      'AEO/GEO content planning and internal link topology',
    ],
    developmentContributions: [
      'Collaborated with web developers on SEO-friendly page structure and technical fixes (editable)',
    ],
    marketingContributions: [
      'Aligned organic search messaging with marketing team campaigns (editable)',
    ],
    verifiedResults: null, // Editable once verified post-launch metrics are available
    caseStudySlug: 'star-billing-solutions-rcm-seo',
  },
  {
    id: 'proj-genmeditech',
    slug: 'genmeditech',
    companyName: 'GenMediTech',
    websiteUrl: '',
    screenshotUrl: '',
    mobileScreenshotUrl: '',
    industry: 'Healthcare Technology & Digital Services',
    role: 'SEO Team Lead / Digital Marketing Lead',
    period: 'March 2025 – Present (CV Date)',
    categories: ['SEO Projects', 'Website Development', 'Digital Marketing', 'Healthcare / RCM'],
    summary:
      'Directed website organic growth, conversion-focused landing pages, AEO/GEO strategies, competitor reverse-engineering, and multidisciplinary SEO/content/graphics teams.',
    workPerformed: [
      'Managed company websites for organic lead generation and brand visibility',
      'Designed conversion-oriented landing page and service/location SEO plans',
      'Coordinated SEO, content, graphics, marketing, and link-building teams',
    ],
    seoContributions: [
      'Competitor backlink & content reverse-engineering',
      'AEO and GEO readiness for AI search visibility',
      'Rankings, traffic, and lead-gap executive reporting',
    ],
    developmentContributions: [
      'Guided landing page layout structure and technical website improvements (editable)',
    ],
    marketingContributions: [
      'Led digital marketing alignment across content, graphic design, and outreach',
    ],
    verifiedResults: null,
    caseStudySlug: 'genmeditech-organic-growth',
  },
  {
    id: 'proj-prospect',
    slug: 'prospect-healthcare-solutions',
    companyName: 'Prospect Healthcare Solutions',
    websiteUrl: '',
    screenshotUrl: '',
    mobileScreenshotUrl: '',
    industry: 'Medical Billing & Healthcare Services',
    role: 'SEO Team Lead',
    period: 'January 2024 – February 2025 (CV Date)',
    categories: ['SEO Projects', 'Healthcare / RCM', 'Digital Marketing'],
    summary:
      'Spearheaded RCM and healthcare billing SEO strategy, improved site structure and conversion flow, and introduced AEO/GEO question-based content workflows.',
    workPerformed: [
      'Owned company website SEO strategy and healthcare service campaigns',
      'Improved site hierarchy, content quality, and internal linking paths',
      'Managed cross-functional SEO, graphics, marketing, and link-building delivery',
    ],
    seoContributions: [
      'RCM competitor keyword gap analysis',
      'AEO/GEO content briefs for featured answers & AI search',
      'Weekly and monthly rankings, traffic, and lead reporting',
    ],
    developmentContributions: [
      'Restructured website navigation and conversion pathways with developers (editable)',
    ],
    marketingContributions: [
      'Coordinated marketing and graphic deliverables to support campaign consistency',
    ],
    verifiedResults: null,
    caseStudySlug: 'prospect-healthcare-rcm-visibility',
  },
  {
    id: 'proj-247',
    slug: 'twenty-four-seven-consultancy',
    companyName: 'Twenty Four Seven Consultancy',
    websiteUrl: '',
    screenshotUrl: '',
    mobileScreenshotUrl: '',
    industry: 'Multi-Specialty Healthcare Providers',
    role: 'Senior SEO Executive',
    period: 'January 2024 – December 2024 (CV Date)',
    categories: ['SEO Projects', 'Healthcare / RCM', 'Local SEO'],
    summary:
      'Executed technical, on-page, off-page, and local SEO across 10+ healthcare provider websites spanning distinct medical specialties and patient search intents.',
    workPerformed: [
      'Scaled repeatable SEO execution across 10+ medical provider domains',
      'Mapped specialty-specific and geo-targeted patient keywords',
      'Optimized service pages, blogs, headings, metadata, and internal links',
    ],
    seoContributions: [
      'Multi-site technical & on-page optimization',
      'Local SEO targeting for clinics and medical practices',
      'Competitor ranking gap discovery',
    ],
    developmentContributions: [
      'Editable: add CMS / WordPress technical updates performed for specific provider sites',
    ],
    marketingContributions: [
      'Editable: add local citation or content coordination details if applicable',
    ],
    verifiedResults: 'Managed SEO across 10+ healthcare provider websites (CV verified)',
    caseStudySlug: 'multi-provider-healthcare-local-seo',
  },
  {
    id: 'proj-fast-interior',
    slug: 'fast-interior-removal',
    companyName: 'Fast Interior Removal Ltd',
    websiteUrl: '',
    screenshotUrl: '',
    mobileScreenshotUrl: '',
    industry: 'Interior Removal & Commercial Services (UK & Pakistan)',
    role: 'Senior SEO Executive',
    period: '2023 – 2024 (CV Date)',
    categories: ['SEO Projects', 'Local SEO', 'International SEO'],
    summary:
      'Delivered local and international service-market SEO across UK and Pakistan operations, driving measurable organic traffic and supporting commercial sales growth.',
    workPerformed: [
      'Built dual-market local & international service SEO strategy',
      'Executed technical, on-page, and off-page optimization sprints',
      'Refined commercial service targeting to capture high-intent leads',
    ],
    seoContributions: [
      'International & local service-area keyword architecture',
      'Content optimization and metadata overhaul',
      'Authority link acquisition & technical cleanup',
    ],
    developmentContributions: [
      'Editable: specify page-level structural or WordPress improvements made',
    ],
    marketingContributions: [
      'Editable: specify campaign or local visibility coordination',
    ],
    verifiedResults: '25% organic traffic growth in 6 months; supported up to 2x sales growth (CV verified)',
    caseStudySlug: 'fast-interior-removal-uk-pk-growth',
  },
  {
    id: 'proj-additional-slot',
    slug: 'additional-website-slot',
    companyName: 'Additional Client Website (Editable Slot)',
    websiteUrl: '',
    screenshotUrl: '',
    mobileScreenshotUrl: '',
    industry: 'Configure Industry in portfolioData.ts',
    role: 'SEO / Web Development / Digital Marketing (Editable)',
    period: 'Add Dates',
    categories: ['Website Development', 'SEO Projects', 'Digital Marketing'],
    summary:
      'Pre-configured project slot ready for additional WordPress builds, freelance websites, or client campaigns you wish to showcase.',
    workPerformed: [
      'Update projectsData in src/data/portfolioData.ts to populate this card or duplicate for more websites',
    ],
    seoContributions: ['Add verified SEO deliverables here'],
    developmentContributions: ['Add WordPress / frontend build details here'],
    marketingContributions: ['Add marketing or social campaign contributions here'],
    verifiedResults: null,
    isPlaceholderSlot: true,
  },
];

export const caseStudiesData: CaseStudy[] = [
  {
    id: 'cs-fast-interior',
    slug: 'fast-interior-removal-uk-pk-growth',
    title: 'Scaling Local & International Organic Visibility for Service Markets',
    clientOrCompany: 'Fast Interior Removal Ltd (UK & Pakistan)',
    industry: 'Commercial & Residential Interior Removal',
    role: 'Senior SEO Executive',
    timeframe: '2023 – 2024 (6-month initial growth benchmark)',
    overview:
      'Executed a structured local and international SEO program to improve organic search discovery for service-based inquiries across UK and Pakistan service regions.',
    businessChallenge:
      'Service-based removal businesses compete heavily on regional intent queries. The website required clearer service targeting, stronger on-page relevance, and technical cleanup to capture commercial traffic.',
    initialWebsiteCondition:
      'Detailed baseline crawl metrics and initial GSC benchmarks are reserved for verified screenshot/data insertion in portfolioData.ts.',
    researchAndAnalysis:
      'Mapped local and international service search intent, evaluated regional competitor SERPs, and prioritized commercial keywords with direct quote-request potential.',
    seoStrategy:
      'Combined technical SEO stabilization, service-page content optimization, local SEO signals, and targeted off-page authority building across priority UK and Pakistan service terms.',
    technicalImprovements: [
      'Technical SEO audit and crawlability enhancements',
      'Metadata, heading hierarchy, and URL structure refinement',
      'Local SEO entity and regional targeting alignment',
    ],
    contentStrategy: [
      'Rebuilt commercial service copy around buyer intent and removal use cases',
      'Strengthened internal linking between primary service hubs and supporting pages',
    ],
    keywordStrategy: [
      'High-intent commercial service keywords across UK and Pakistan locations',
      'Long-tail local service modifiers targeting immediate service inquiries',
    ],
    implementation: [
      'Rolled out prioritized on-page updates across core service pages',
      'Executed ongoing technical checks and off-page link acquisition',
      'Monitored ranking movement and organic entry pages',
    ],
    measurableResults: {
      verifiedSummary:
        'Verified CV outcomes: +25% organic traffic growth within 6 months and supported up to 2x sales growth through improved search visibility and keyword targeting.',
      analyticsPlaceholders: [
        {
          id: 'gsc-clicks',
          label: 'Google Search Console Clicks',
          metricKey: 'Pending GSC screenshot upload',
          statusNote: 'Upload verified GSC performance graph screenshot to display exact click progression.',
        },
        {
          id: 'impressions',
          label: 'Search Impressions Trend',
          metricKey: 'Pending GSC impressions export',
          statusNote: 'Add verified impression growth screenshot when ready.',
        },
        {
          id: 'rankings',
          label: 'Keyword Ranking Improvements',
          metricKey: 'Pending SEMrush / Ahrefs snapshot',
          statusNote: 'Attach verified keyword position tracking export.',
        },
        {
          id: 'conversions',
          label: 'Leads & Conversion Impact',
          metricKey: 'Up to 2x Sales Growth Supported (CV)',
          statusNote: 'Optional: attach GA4 conversion goal screenshot if shareable.',
        },
      ],
    },
    supportingEvidenceNote:
      'Analytics chart slots remain cleanly marked as placeholders until verified GSC/GA4 screenshots are provided—zero synthetic charts are rendered.',
    keyLearnings: [
      'Commercial keyword prioritization paired with technical hygiene accelerates service-sector ROI.',
      'Aligning regional service terminology separately for UK and Pakistan intent prevents keyword cannibalization.',
    ],
  },
  {
    id: 'cs-genmeditech',
    slug: 'genmeditech-organic-growth',
    title: 'Full-Funnel Healthcare Tech SEO, Conversion Pages & AEO/GEO Architecture',
    clientOrCompany: 'GenMediTech',
    industry: 'Healthcare Technology & Services',
    role: 'SEO Team Lead / Digital Marketing Lead',
    timeframe: 'March 2025 – Present (CV Date)',
    overview:
      'Led website organic growth, conversion-focused landing page planning, competitor reverse-engineering, and cross-functional team execution spanning SEO, content, graphics, and link building.',
    businessChallenge:
      'Competing in healthcare technology and medical services requires strong E-E-A-T credibility, clear service differentiation, and early positioning in AI-generated answers.',
    initialWebsiteCondition:
      'Baseline audit details and pre-campaign benchmarks ready for verified audit attachment.',
    researchAndAnalysis:
      'Reverse-engineered competitor ranking drivers across content depth, topical authority, backlink velocity, and conversion landing page structure.',
    seoStrategy:
      'Unified service pages, location pages, editorial blogs, and conversion landing pages under a cohesive keyword and AEO/GEO roadmap.',
    technicalImprovements: [
      'Technical SEO remediation and site architecture alignment',
      'Schema markup and structured heading optimization for answer engines',
    ],
    contentStrategy: [
      'Built editorial calendars bridging top-of-funnel informational blogs with commercial service pages',
      'Structured concise, authoritative answers to capture AI search and featured snippet placements',
    ],
    keywordStrategy: [
      'Service-line and location-based commercial keyword clusters',
      'Question-led AEO/GEO queries reflecting buyer evaluation stages',
    ],
    implementation: [
      'Coordinated writers, graphic designers, marketing, and link-building contributors',
      'Delivered recurring executive reports covering rankings, traffic, leads, gaps, and next actions',
    ],
    measurableResults: {
      verifiedSummary: null,
      analyticsPlaceholders: [
        {
          id: 'gm-traffic',
          label: 'Organic Traffic Growth',
          metricKey: 'Awaiting verified GA4 export',
          statusNote: 'Insert approved non-confidential GA4 organic trend screenshot.',
        },
        {
          id: 'gm-gsc',
          label: 'Google Search Console Clicks & Impressions',
          metricKey: 'Awaiting verified GSC export',
          statusNote: 'Insert approved GSC 6-month or 12-month comparison.',
        },
        {
          id: 'gm-aeo',
          label: 'AEO / GEO & Ranking Visibility',
          metricKey: 'Awaiting verified SERP / AI visibility evidence',
          statusNote: 'Insert verified featured snippet or AI citation screenshots.',
        },
        {
          id: 'gm-leads',
          label: 'Lead & Conversion Improvements',
          metricKey: 'Awaiting approved lead metrics',
          statusNote: 'Add only client-approved conversion figures.',
        },
      ],
    },
    supportingEvidenceNote:
      'All analytics panels are structured placeholders awaiting verified non-confidential screenshots.',
    keyLearnings: [
      'Coordinating content, design, and link building under one unified SEO calendar eliminates execution bottlenecks.',
      'Reverse-engineering competitor gaps uncovers high-leverage landing page opportunities faster than broad keyword lists.',
    ],
  },
  {
    id: 'cs-star-billing',
    slug: 'star-billing-solutions-rcm-seo',
    title: 'Healthcare RCM & Medical Billing SEO + AEO/GEO Roadmap',
    clientOrCompany: 'Star Billing Solutions',
    industry: 'Medical Billing & Revenue Cycle Management (RCM)',
    role: 'SEO Team Lead',
    timeframe: 'October 2026 – Present',
    overview:
      'Leading organic search strategy, service and location page optimization, internal linking systems, and AEO/GEO planning for medical billing and healthcare RCM growth.',
    businessChallenge:
      'Medical billing and RCM are high-competition B2B healthcare verticals where decision-makers evaluate credibility, specialty expertise, and regulatory clarity.',
    initialWebsiteCondition:
      'Initial technical audit, baseline crawl state, and benchmark snapshots configurable as evidence is cleared for publication.',
    researchAndAnalysis:
      'Conducted RCM competitor benchmarking, specialty billing keyword segmentation, and search-intent mapping across service and location queries.',
    seoStrategy:
      'Structured dual-track SEO combining core commercial service/location optimization with E-E-A-T and AEO/GEO question-answering architecture.',
    technicalImprovements: [
      'Technical SEO enhancements, crawl budget clarity, and internal link equity distribution',
      'Schema implementation and on-page semantic structure',
    ],
    contentStrategy: [
      'Specialty-aligned RCM content planning with writer and designer collaboration',
      'Internal linking bridges connecting educational billing guides to conversion pages',
    ],
    keywordStrategy: [
      'Medical billing, credentialing, coding, and RCM specialty keywords',
      'State and regional service-location modifiers',
    ],
    implementation: [
      'Coordinating content writers, web developers, graphic designers, and marketing teams',
      'Establishing recurring SEO performance reporting and roadmap reviews',
    ],
    measurableResults: {
      verifiedSummary: null,
      analyticsPlaceholders: [
        {
          id: 'sb-traffic',
          label: 'Organic Traffic & Clicks',
          metricKey: 'Ongoing campaign — awaiting verified reporting',
          statusNote: 'Populate once approved campaign milestones are ready for public showcase.',
        },
        {
          id: 'sb-keywords',
          label: 'RCM Keyword Rankings',
          metricKey: 'Awaiting verified ranking report',
          statusNote: 'Add non-confidential ranking progress snapshots.',
        },
      ],
    },
    supportingEvidenceNote:
      'Confidentiality-safe case study template; add public screenshots only after stakeholder approval.',
    keyLearnings: [
      'B2B healthcare buyers demand concise proof, clear specialty coverage, and fast-loading technical foundations.',
    ],
  },
  {
    id: 'cs-multi-provider',
    slug: 'multi-provider-healthcare-local-seo',
    title: 'Multi-Site Technical & Local SEO Framework for 10+ Healthcare Providers',
    clientOrCompany: 'Twenty Four Seven Consultancy',
    industry: 'Multi-Specialty Healthcare',
    role: 'Senior SEO Executive',
    timeframe: 'January 2024 – December 2024 (CV Date)',
    overview:
      'Managed end-to-end SEO execution across 10+ individual healthcare provider websites spanning multiple medical specialties and local patient markets.',
    businessChallenge:
      'Managing 10+ distinct medical provider domains simultaneously required repeatable prioritization, specialty-accurate keyword targeting, and disciplined local SEO execution.',
    initialWebsiteCondition:
      'Varying technical health, metadata gaps, and inconsistent internal linking across provider domains.',
    researchAndAnalysis:
      'Performed specialty-by-specialty patient search intent research, local market evaluation, and competitor gap analysis for each practice.',
    seoStrategy:
      'Standardized technical, on-page, local, and off-page workflows while tailoring content and service pages to each medical specialty.',
    technicalImprovements: [
      'Resolved indexing, metadata, heading structure, and internal linking issues across 10+ sites',
      'Aligned local SEO signals for clinic discoverability',
    ],
    contentStrategy: [
      'Optimized core treatment/service pages and patient-education blog posts',
      'Targeted question-based patient queries aligned with medical intent',
    ],
    keywordStrategy: [
      'Specialty + city/region patient intent keywords',
      'Condition and procedure informational queries feeding service pages',
    ],
    implementation: [
      'Executed rolling optimization sprints across all 10+ provider properties',
      'Identified ranking gaps against competing regional clinics',
    ],
    measurableResults: {
      verifiedSummary: 'Successfully managed ongoing SEO operations across 10+ healthcare provider websites (CV verified).',
      analyticsPlaceholders: [
        {
          id: 'mp-impressions',
          label: 'Aggregate Provider Impressions & Clicks',
          metricKey: 'Awaiting anonymized client screenshots',
          statusNote: 'Upload redacted/approved GSC snapshots per provider specialty.',
        },
      ],
    },
    supportingEvidenceNote:
      'Individual clinic analytics remain private unless anonymized client screenshots are supplied.',
    keyLearnings: [
      'Standardized technical checklists paired with specialty-specific patient language allow multi-site SEO to scale without losing quality.',
    ],
  },
];

export const socialBrandsData: SocialBrandAccount[] = [
  {
    id: 'brand-genmeditech',
    brandName: 'GenMediTech',
    logoUrl: '', // Add actual brand logo path
    industry: 'Healthcare Technology & Digital Services',
    platforms: [
      { platform: 'LinkedIn', profileUrl: '' },
      { platform: 'Instagram', profileUrl: '' },
      { platform: 'Facebook', profileUrl: '' },
    ],
    myRole: 'Digital Marketing Lead / Social Media & Content Coordinator',
    workPerformed: [
      'Social media strategy & monthly content calendar planning',
      'Graphic post planning and creative direction briefs for designers',
      'LinkedIn B2B positioning and brand communication alignment',
      'Cross-channel campaign coordination with SEO landing pages',
    ],
    campaignExamples: [
      'Healthcare RCM & Tech Thought-Leadership Series (Placeholder — attach live campaign links)',
      'Service Highlight & Conversion Awareness Posts',
    ],
    contentCalendarSummary:
      'Structured weekly cadence balancing educational carousels, service authority posts, and industry updates.',
  },
  {
    id: 'brand-prospect',
    brandName: 'Prospect Healthcare Solutions',
    logoUrl: '',
    industry: 'Medical Billing & RCM',
    platforms: [
      { platform: 'LinkedIn', profileUrl: '' },
      { platform: 'Facebook', profileUrl: '' },
    ],
    myRole: 'SEO Team Lead & Cross-Team Marketing Coordinator',
    workPerformed: [
      'Coordinated graphics and marketing team deliverables with SEO campaigns',
      'Aligned social media messaging with medical billing service pages',
      'Content direction for healthcare practice decision-makers',
    ],
    campaignExamples: [
      'Medical Billing Efficiency & Claim Accuracy Post Series (Placeholder)',
    ],
    contentCalendarSummary:
      'B2B healthcare editorial calendar synchronized with blog and service-page launches.',
  },
  {
    id: 'brand-additional',
    brandName: 'Additional Managed Brand (Editable Slot)',
    logoUrl: '',
    industry: 'Configure Brand & Industry in portfolioData.ts',
    platforms: [
      { platform: 'LinkedIn', profileUrl: '' },
      { platform: 'Instagram', profileUrl: '' },
    ],
    myRole: 'Social Media Strategist / Content Coordinator',
    workPerformed: [
      'Add verified social media activities, profile URLs, and campaign responsibilities here',
    ],
    campaignExamples: ['Add real campaign titles and links once ready'],
    contentCalendarSummary: 'Configure weekly/monthly publishing cadence and metrics.',
  },
];

export const socialPostsData: SocialPostItem[] = [
  {
    id: 'post-1',
    brandId: 'brand-genmeditech',
    platform: 'LinkedIn',
    category: 'Educational / Carousel',
    title: 'RCM & Healthcare Organic Visibility Framework',
    captionPreview:
      'Placeholder post preview — replace captionPreview and imageUrl in src/data/portfolioData.ts with your published LinkedIn post screenshot.',
    format: '1080x1080 Square',
    imageUrl: '',
    postUrl: '',
    statusNote: 'Awaiting actual 1080x1080 published post screenshot',
  },
  {
    id: 'post-2',
    brandId: 'brand-genmeditech',
    platform: 'Instagram',
    category: 'Service Highlight',
    title: 'Healthcare Practice Digital Growth Series',
    captionPreview:
      'Placeholder creative direction sample — upload your real graphic post screenshot to showcase typography, layout, and brand communication.',
    format: '1080x1080 Square',
    imageUrl: '',
    postUrl: '',
    statusNote: 'Awaiting actual Instagram post graphic',
  },
  {
    id: 'post-3',
    brandId: 'brand-prospect',
    platform: 'LinkedIn',
    category: 'Campaign',
    title: 'Medical Billing Conversion & Trust Campaign',
    captionPreview:
      'Placeholder campaign preview — connect your live LinkedIn post URL and screenshot once cleared for display.',
    format: 'Editorial Card',
    imageUrl: '',
    postUrl: '',
    statusNote: 'Awaiting actual campaign screenshot',
  },
  {
    id: 'post-4',
    brandId: 'brand-genmeditech',
    platform: 'Facebook',
    category: 'Content Calendar',
    title: 'Monthly Multi-Channel Content Calendar Sample',
    captionPreview:
      'Structured content planning preview showing topic pillars, creative briefs, and publishing synchronization across SEO and social teams.',
    format: 'Calendar Plan',
    imageUrl: '',
    postUrl: '',
    statusNote: 'Awaiting calendar screenshot or PDF preview',
  },
  {
    id: 'post-5',
    brandId: 'brand-additional',
    platform: 'Instagram',
    category: 'Brand Awareness',
    title: 'Multi-Brand Creative Post Slot',
    captionPreview:
      'Duplicate or edit entries in socialPostsData inside src/data/portfolioData.ts to add unlimited real post previews.',
    format: '1080x1080 Square',
    imageUrl: '',
    postUrl: '',
    statusNote: 'Editable gallery slot',
  },
  {
    id: 'post-6',
    brandId: 'brand-prospect',
    platform: 'LinkedIn',
    category: 'Educational / Carousel',
    title: 'AEO & AI Search Readiness for Healthcare Brands',
    captionPreview:
      'Educational thought-leadership slot ready for real post screenshot and engagement link.',
    format: '1080x1080 Square',
    imageUrl: '',
    postUrl: '',
    statusNote: 'Awaiting actual post screenshot',
  },
];

export const websiteScreenshotsData: WebsiteScreenshotItem[] = [
  {
    id: 'shot-star-billing',
    projectName: 'Star Billing Solutions',
    websiteUrl: '',
    category: 'Healthcare / RCM SEO',
    description:
      'Desktop and mobile screenshot slots ready for actual captured pages from Star Billing Solutions.',
    desktopImageUrl: '',
    mobileImageUrl: '',
  },
  {
    id: 'shot-genmeditech',
    projectName: 'GenMediTech',
    websiteUrl: '',
    category: 'Healthcare Tech & Landing Pages',
    description:
      'Showcase slot for GenMediTech homepage, service pages, and conversion-focused landing page screenshots.',
    desktopImageUrl: '',
    mobileImageUrl: '',
  },
  {
    id: 'shot-prospect',
    projectName: 'Prospect Healthcare Solutions',
    websiteUrl: '',
    category: 'Medical Billing & Site Structure',
    description:
      'Desktop and mobile viewport slots ready for Prospect Healthcare Solutions screenshots.',
    desktopImageUrl: '',
    mobileImageUrl: '',
  },
  {
    id: 'shot-fast-interior',
    projectName: 'Fast Interior Removal Ltd',
    websiteUrl: '',
    category: 'Local & International Service SEO',
    description:
      'Showcase slot for UK & Pakistan service pages optimized during the 25% traffic growth campaign.',
    desktopImageUrl: '',
    mobileImageUrl: '',
  },
];

export const workflowData: WorkflowItem[] = [
  {
    id: 'wf-planning',
    title: 'SEO Planning & Prioritization',
    description:
      'Translating business revenue goals and competitor intelligence into clear weekly and monthly sprint roadmaps.',
    collaborators: ['Stakeholders', 'SEO Specialists'],
  },
  {
    id: 'wf-assignment',
    title: 'Task Assignment & Quality Control',
    description:
      'Writing actionable briefs for content writers, technical tickets for developers, and visual direction for graphic designers.',
    collaborators: ['Content Writers', 'Graphic Designers'],
  },
  {
    id: 'wf-architecture',
    title: 'Website Improvement Coordination',
    description:
      'Partnering with developers on clean site architecture, schema markup, internal linking, and conversion flow refinements.',
    collaborators: ['Web Developers', 'UI/UX'],
  },
  {
    id: 'wf-offpage',
    title: 'Off-Page & Marketing Synchronization',
    description:
      'Aligning link-building campaigns, digital marketing initiatives, and social media calendars around priority landing pages.',
    collaborators: ['Off-Page SEO', 'Digital Marketing'],
  },
  {
    id: 'wf-reporting',
    title: 'Competitor Research & Executive Reporting',
    description:
      'Delivering transparent reporting on rankings, organic traffic, lead performance, ranking gaps, and next action plans.',
    collaborators: ['Leadership', 'Cross-Functional Teams'],
  },
];

export const educationData: EducationItem[] = [
  {
    id: 'edu-must',
    degree: 'BS Software Engineering',
    institution: 'Mirpur University of Science & Technology (MUST)',
    period: '2018 – 2022',
    notes:
      'Undergraduate engineering degree grounding technical SEO diagnostics, web architecture, HTML/CSS/JS fluency, and structured problem-solving.',
  },
  {
    id: 'edu-ics',
    degree: 'Intermediate (ICS)',
    institution: 'Iqra Model College, Kahmorah AJK',
    period: '2016 – 2018',
    notes: 'Foundational studies in computer science, mathematics, and analytical reasoning.',
  },
];

export const testimonialsData: TestimonialItem[] = [
  {
    id: 'test-1',
    authorName: 'Client / Manager Endorsement Slot 01',
    authorRole: 'Role / Title (Editable)',
    company: 'Organization Name (Editable)',
    quote:
      'Reserved placeholder for a verified endorsement detailing collaboration, SEO strategy execution, and measurable business impact.',
    isPlaceholder: true,
    publishStatusNote: 'Do not publish as live client feedback until verified quote and permission are added.',
  },
  {
    id: 'test-2',
    authorName: 'Colleague / Cross-Team Lead Slot 02',
    authorRole: 'Role / Title (Editable)',
    company: 'Organization Name (Editable)',
    quote:
      'Reserved placeholder for verified feedback from a developer, designer, writer, or marketing stakeholder regarding cross-team coordination.',
    isPlaceholder: true,
    publishStatusNote: 'Editable in src/data/portfolioData.ts — replace before public launch.',
  },
  {
    id: 'test-3',
    authorName: 'Healthcare / Service Client Slot 03',
    authorRole: 'Role / Title (Editable)',
    company: 'Organization Name (Editable)',
    quote:
      'Reserved placeholder for a verified recommendation covering organic search visibility, reporting clarity, and lead generation support.',
    isPlaceholder: true,
    publishStatusNote: 'Editable in src/data/portfolioData.ts — replace before public launch.',
  },
];

export const socialLinksData: SocialLinkConfig[] = [
  {
    id: 'social-linkedin',
    platform: 'LinkedIn',
    handleOrLabel: 'linkedin.com/in/fakhar-hafeez (Configure exact URL)',
    url: '',
    placeholderNote: 'Add your verified LinkedIn profile URL in src/data/portfolioData.ts',
  },
  {
    id: 'social-github',
    platform: 'GitHub',
    handleOrLabel: 'github.com/fakhar-hafeez (Configure exact URL)',
    url: '',
    placeholderNote: 'Add your verified GitHub profile URL in src/data/portfolioData.ts',
  },
  {
    id: 'social-instagram',
    platform: 'Instagram',
    handleOrLabel: 'Instagram Profile (Configure exact URL)',
    url: '',
    placeholderNote: 'Add your verified Instagram profile URL in src/data/portfolioData.ts',
  },
  {
    id: 'social-facebook',
    platform: 'Facebook',
    handleOrLabel: 'Facebook Profile / Page (Configure exact URL)',
    url: '',
    placeholderNote: 'Add your verified Facebook URL in src/data/portfolioData.ts',
  },
];
