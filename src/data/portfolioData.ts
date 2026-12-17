import type {
  CaseStudy,
  EducationItem,
  ExperienceItem,
  ExpertisePillar,
  HighlightMetric,
  PortfolioProject,
  SeoExpertiseCategory,
  SeoExpertiseGroup,
  SeoToolCategory,
  SiteConfig,
  SocialBrandAccount,
  SocialLinkConfig,
  SocialPostItem,
  TestimonialItem,
  ToolCategory,
  WebDevProjectItem,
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
  roleTitle: 'SEO Strategist & Organic Growth Specialist',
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
  primaryTitle: 'SEO Strategist & Organic Growth Specialist',
  positioningLine: 'SEO Strategy | Technical SEO | Organic Growth',
  supportingTitles: [
    'Web Development Professional',
    'Social Media & Digital Marketing Specialist',
  ],
  headlineLine1: 'Turning Search Visibility Into',
  headlineLine2: 'Sustainable Organic Growth.',
  supportingDescription:
    "I'm Fakhar Hafeez, an SEO Strategist specializing in technical optimization, organic growth, search visibility and performance-driven SEO strategies. I combine analytical thinking, technical knowledge and strategic execution to help businesses build stronger search presence.",
  specialties: [
    'SEO & Organic Growth (Primary)',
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

export const seoExpertiseCategoriesData: SeoExpertiseCategory[] = [
  {
    id: 'seo-cat-onpage',
    index: '01',
    title: 'On-Page SEO',
    description:
      'Page-level optimization aligning metadata, content depth, internal link equity, and search intent so search engines and buyers understand every URL clearly.',
    accent: 'blue',
    items: [
      'Title tags and meta descriptions',
      'Heading hierarchy',
      'Content optimization',
      'Internal linking',
      'Search intent alignment',
      'Image optimization',
      'URL structure',
    ],
  },
  {
    id: 'seo-cat-offpage',
    index: '02',
    title: 'Off-Page SEO',
    description:
      'Authority acquisition and backlink intelligence focused on editorial relevance, clean link profiles, and competitive domain trust.',
    accent: 'violet',
    items: [
      'Link building',
      'Guest posting and outreach',
      'Contextual backlinks',
      'Authority building',
      'Backlink quality audits',
      'Brand mentions',
      'Competitor backlink analysis',
    ],
  },
  {
    id: 'seo-cat-technical',
    index: '03',
    title: 'Technical SEO',
    description:
      'Engineering crawlable, indexable website foundations that eliminate technical bottlenecks and clarify structured site signals.',
    accent: 'cyan',
    items: [
      'Crawling and indexation',
      'Website architecture',
      'XML sitemaps',
      'Robots.txt',
      'Canonical tags',
      'Core Web Vitals',
      'Schema markup',
      'Technical audits',
    ],
  },
  {
    id: 'seo-cat-local',
    index: '04',
    title: 'Local SEO',
    description:
      'Strengthening regional visibility across map packs, location-specific service pages, and consistent local business entities.',
    accent: 'blue',
    items: [
      'Google Business Profile',
      'Local keyword research',
      'Location landing pages',
      'Local citations',
      'Map visibility',
      'Local competitor analysis',
    ],
  },
  {
    id: 'seo-cat-international',
    index: '05',
    title: 'International SEO',
    description:
      'Structuring multi-region search strategies tailored to country-level keyword intent, market expectations, and regional targeting.',
    accent: 'cyan',
    items: [
      'Country targeting',
      'International keyword research',
      'Market-specific content',
      'Language and location targeting',
      'International website structure',
    ],
  },
  {
    id: 'seo-cat-ecommerce',
    index: '06',
    title: 'E-Commerce SEO',
    description:
      'Turning commercial product catalogs and collection hierarchies into discoverable, structured storefronts ready for high-intent buyers.',
    accent: 'violet',
    items: [
      'Product page optimization',
      'Category and collection pages',
      'Product schema',
      'E-commerce site architecture',
      'Product keyword research',
      'Shopify and WooCommerce SEO',
    ],
  },
  {
    id: 'seo-cat-keyword-content',
    index: '07',
    title: 'Keyword Research & Content Strategy',
    description:
      'Translating SERP intelligence and competitor gaps into structured topic clusters, pillar architectures, and editorial briefs that convert.',
    accent: 'blue',
    items: [
      'Keyword mapping',
      'Competitor analysis',
      'Search intent',
      'Topic clusters',
      'Pillar pages',
      'Content briefs',
      'Content optimization',
      'Internal linking strategy',
    ],
  },
  {
    id: 'seo-cat-aeo-geo',
    index: '08',
    title: 'AEO, GEO & AI Search Optimization',
    description:
      'Structuring answer-first content, entity signals, and topical authority so brands earn visibility across answer engines and generative AI search.',
    accent: 'violet',
    items: [
      'Answer Engine Optimization',
      'Generative Engine Optimization',
      'AI search visibility',
      'Answer-first content',
      'Structured information',
      'Entity and topical relevance',
    ],
  },
];

/**
 * Configurable SEO Tools & Technology Stack ("Tools of My Trade").
 * Set `enabled: false` on any tool to hide it, or add/edit entries without touching UI components.
 */
export const seoToolsStackData: SeoToolCategory[] = [
  {
    id: 'stack-analytics',
    index: '01',
    title: 'Search Analytics & Performance',
    description:
      'Monitoring indexing health, organic search impressions, user attribution, tag tracking, and Core Web Vitals performance.',
    tools: [
      {
        id: 'tool-gsc',
        name: 'Google Search Console',
        logoSrc: '/assets/tools/googlesearchconsole-color.svg',
        description: 'Indexing coverage, query clicks, impressions, and technical alerts.',
        verifiedInPortfolio: true,
        enabled: true,
      },
      {
        id: 'tool-ga4',
        name: 'Google Analytics 4',
        logoSrc: '/assets/tools/googleanalytics-color.svg',
        description: 'Organic session behavior, attribution, and conversion tracking.',
        verifiedInPortfolio: true,
        enabled: true,
      },
      {
        id: 'tool-gtm',
        name: 'Google Tag Manager',
        logoSrc: '/assets/tools/googletagmanager-color.svg',
        description: 'Event tag deployment and conversion measurement governance.',
        verifiedInPortfolio: false,
        enabled: true,
      },
      {
        id: 'tool-looker',
        name: 'Google Looker Studio',
        logoSrc: '/assets/tools/looker.svg',
        description: 'Executive SEO reporting dashboards and KPI visualization.',
        verifiedInPortfolio: false,
        enabled: true,
      },
      {
        id: 'tool-psi',
        name: 'Google PageSpeed Insights',
        logoSrc: '/assets/tools/pagespeedinsights.svg',
        description: 'Core Web Vitals diagnostics and page loading optimization.',
        verifiedInPortfolio: false,
        enabled: true,
      },
    ],
  },
  {
    id: 'stack-research',
    index: '02',
    title: 'SEO Research & Competitive Intelligence',
    description:
      'Uncovering keyword opportunities, domain authority gaps, competitor backlink profiles, and ranking movements.',
    tools: [
      {
        id: 'tool-semrush',
        name: 'SEMrush',
        logoSrc: '/assets/tools/semrush.svg',
        description: 'Keyword gap research, domain audits, and SERP tracking.',
        verifiedInPortfolio: true,
        enabled: true,
      },
      {
        id: 'tool-ahrefs',
        name: 'Ahrefs',
        logoSrc: '/assets/tools/ahrefs.svg',
        description: 'Backlink profile intelligence, content gaps, and link audits.',
        verifiedInPortfolio: true,
        enabled: true,
      },
      {
        id: 'tool-moz',
        name: 'Moz',
        logoSrc: '/assets/tools/moz.svg',
        description: 'Domain authority checks, keyword metrics, and link research.',
        verifiedInPortfolio: false,
        enabled: true,
      },
    ],
  },
  {
    id: 'stack-technical',
    index: '03',
    title: 'Technical SEO & Audit Tools',
    description:
      'Crawling site structures, validating structured data markup, and resolving technical indexation barriers.',
    tools: [
      {
        id: 'tool-screaming-frog',
        name: 'Screaming Frog SEO Spider',
        logoSrc: '/assets/tools/screamingfrog.svg',
        description: 'Full-site crawls for redirects, canonicals, headings, and status codes.',
        verifiedInPortfolio: true,
        enabled: true,
      },
      {
        id: 'tool-psi-tech',
        name: 'Google PageSpeed Insights',
        logoSrc: '/assets/tools/pagespeedinsights.svg',
        description: 'Lab and field Core Web Vitals performance auditing.',
        verifiedInPortfolio: false,
        enabled: true,
      },
      {
        id: 'tool-rich-results',
        name: 'Google Rich Results Test',
        logoSrc: '/assets/tools/richresults.svg',
        description: 'Validating eligible structured data for Google rich snippets.',
        verifiedInPortfolio: true,
        enabled: true,
      },
      {
        id: 'tool-schema-validator',
        name: 'Schema Markup Validator',
        logoSrc: '/assets/tools/schemamarkup.svg',
        description: 'Testing JSON-LD and Schema.org entity syntax across pages.',
        verifiedInPortfolio: true,
        enabled: true,
      },
    ],
  },
  {
    id: 'stack-cms',
    index: '04',
    title: 'CMS & SEO Optimization',
    description:
      'Managing on-page metadata, XML sitemaps, schema configuration, and commercial page structures inside production CMS platforms.',
    tools: [
      {
        id: 'tool-wordpress',
        name: 'WordPress',
        logoSrc: '/assets/tools/wordpress.svg',
        description: 'SEO-ready website architecture, service hubs, and landing pages.',
        verifiedInPortfolio: true,
        enabled: true,
      },
      {
        id: 'tool-yoast',
        name: 'Yoast SEO',
        logoSrc: '/assets/tools/yoast.svg',
        description: 'On-page metadata, readability, and XML sitemap governance.',
        verifiedInPortfolio: true,
        enabled: true,
      },
      {
        id: 'tool-rankmath',
        name: 'Rank Math',
        logoSrc: '/assets/tools/rankmath.svg',
        description: 'Technical SEO controls, schema templates, and redirection rules.',
        verifiedInPortfolio: true,
        enabled: true,
      },
      {
        id: 'tool-shopify',
        name: 'Shopify',
        logoSrc: '/assets/tools/shopify.svg',
        description: 'E-commerce collection, product page, and catalog SEO structure.',
        verifiedInPortfolio: false,
        enabled: true,
      },
    ],
  },
  {
    id: 'stack-productivity',
    index: '05',
    title: 'Productivity & Reporting',
    description:
      'Building keyword mapping workbooks, content calendars, audit documentation, stakeholder decks, and team workflows.',
    tools: [
      {
        id: 'tool-excel',
        name: 'Microsoft Excel',
        logoSrc: '/assets/tools/microsoftexcel.svg',
        description: 'Large keyword clustering, crawl exports, and SEO data analysis.',
        verifiedInPortfolio: false,
        enabled: true,
      },
      {
        id: 'tool-word',
        name: 'Microsoft Word',
        logoSrc: '/assets/tools/microsoftword.svg',
        description: 'Content briefs, editorial guidelines, and audit deliverables.',
        verifiedInPortfolio: false,
        enabled: true,
      },
      {
        id: 'tool-powerpoint',
        name: 'Microsoft PowerPoint',
        logoSrc: '/assets/tools/microsoftpowerpoint.svg',
        description: 'Monthly SEO strategy decks and stakeholder presentations.',
        verifiedInPortfolio: false,
        enabled: true,
      },
      {
        id: 'tool-outlook',
        name: 'Microsoft Outlook',
        logoSrc: '/assets/tools/microsoftoutlook.svg',
        description: 'Client communication, outreach coordination, and sprint scheduling.',
        verifiedInPortfolio: false,
        enabled: true,
      },
      {
        id: 'tool-gsheets',
        name: 'Google Sheets',
        logoSrc: '/assets/tools/googlesheets.svg',
        description: 'Collaborative keyword maps, content calendars, and KPI trackers.',
        verifiedInPortfolio: false,
        enabled: true,
      },
      {
        id: 'tool-gdocs',
        name: 'Google Docs',
        logoSrc: '/assets/tools/googledocs.svg',
        description: 'Shared SEO content briefs, SOPs, and editorial reviews.',
        verifiedInPortfolio: false,
        enabled: true,
      },
    ],
  },
];

export const seoExpertiseGroupsData: SeoExpertiseGroup[] = [
  {
    id: 'seo-group-technical',
    index: '01',
    title: 'Technical Architecture & Site Diagnostics',
    description:
      'Building crawlable, indexable foundations where search engines interpret site hierarchy, canonical signals, and structured entities cleanly.',
    accent: 'blue',
    capabilities: [
      'Technical SEO',
      'SEO Audits',
      'Schema Markup',
      'Internal Linking',
    ],
  },
  {
    id: 'seo-group-strategy',
    index: '02',
    title: 'Search Intelligence & Market Targeting',
    description:
      'Uncovering high-intent opportunities across local, national, and international SERPs through deep keyword and competitor research.',
    accent: 'cyan',
    capabilities: [
      'Keyword Research',
      'Competitor Analysis',
      'Local SEO',
      'International SEO',
    ],
  },
  {
    id: 'seo-group-authority',
    index: '03',
    title: 'On-Page Relevance, Content & Authority',
    description:
      'Aligning page structure, editorial strategy, E-E-A-T trust signals, and off-page authority to earn durable organic rankings.',
    accent: 'violet',
    capabilities: [
      'On-Page SEO',
      'Content Strategy',
      'Off-Page SEO',
      'Link Building',
      'E-E-A-T',
    ],
  },
  {
    id: 'seo-group-verticals',
    index: '04',
    title: 'Commercial & Industry Verticals',
    description:
      'Specialized organic growth execution for regulated healthcare/RCM brands, e-commerce catalogs, and conversion-focused lead generation.',
    accent: 'blue',
    capabilities: [
      'Healthcare SEO',
      'E-commerce SEO',
      'Lead Generation',
    ],
  },
  {
    id: 'seo-group-ai-leadership',
    index: '05',
    title: 'AI Search Visibility & SEO Leadership',
    description:
      'Preparing brands for modern answer engines while leading writers, designers, developers, and reporting cadences.',
    accent: 'violet',
    capabilities: [
      'AEO',
      'GEO',
      'AI Search Optimization',
      'SEO Reporting',
      'SEO Team Leadership',
    ],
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
      { name: 'SEMrush', focus: 'Keyword research, competitor gap & domain audits', verified: true },
      { name: 'Ahrefs', focus: 'Backlink profile analysis & content gap research', verified: true },
      { name: 'Screaming Frog', focus: 'Technical site crawls, redirects, metadata & structure', verified: true },
      { name: 'Google Search Console', focus: 'Indexing, clicks, impressions, query diagnostics', verified: true },
      { name: 'Google Analytics', focus: 'Traffic attribution, user behavior, lead tracking', verified: true },
      { name: 'WordPress', focus: 'SEO-friendly CMS architecture, service & landing pages', verified: true },
      { name: 'Yoast', focus: 'WordPress on-page & XML sitemap governance', verified: true },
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
    period: 'March 2025 – Present (supplied CV; dates to be verified)',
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
    id: 'proj-usa-rcm',
    slug: 'usa-rcm-solutions',
    companyName: 'USA RCM Solutions',
    websiteUrl: 'https://usarcmsolutions.com/',
    screenshotUrl: '', // Replace with captured homepage desktop screenshot when available
    mobileScreenshotUrl: '',
    industry: 'Healthcare / Medical Billing / Revenue Cycle Management (RCM)',
    categoryLabel: 'Healthcare | Website Development | SEO',
    role: 'Website Development & Foundational SEO Optimization',
    period: 'Freelance Client Engagement',
    categories: ['Healthcare / RCM', 'Website Development', 'SEO Projects'],
    summary:
      'Website development and foundational SEO optimization for a healthcare-focused Revenue Cycle Management business.',
    workPerformed: [
      'Website development and structured digital presence for healthcare RCM services',
      'Service, medical billing, credentialing, and specialty page architecture',
      'Foundational technical, on-page, and search-visibility SEO setup',
    ],
    seoContributions: [
      'Google Search Console tracking setup and ongoing performance monitoring',
      'Technical SEO review (crawlability, indexability, sitemap, robots.txt, canonicals)',
      'Commercial RCM, medical billing, credentialing, and specialty keyword research',
      'On-page optimization, heading hierarchy, and service-to-blog internal linking',
    ],
    developmentContributions: [
      'Homepage, navigation, service hubs, specialty pages, and responsive layout structure',
      'Clear conversion pathways (Book Appointment, Explore Services, Get a Free Audit)',
      'WordPress & Elementor page assembly with Rank Math SEO foundation (editable)',
    ],
    marketingContributions: [
      'Healthcare provider trust positioning and service clarity across core RCM offerings',
    ],
    verifiedResults:
      'GSC custom snapshot (Mar 16, 2026 – Dec 2026): 495 clicks, 343K impressions, 0.1% avg CTR, 15.1 avg position (latest verified GSC report).',
    caseStudySlug: 'usa-rcm-solutions-web-development',
    caseStudies: [
      {
        label: 'Explore Development Case Study',
        slug: 'usa-rcm-solutions-web-development',
        tone: 'blue',
      },
      {
        label: 'Explore SEO Case Study',
        slug: 'usa-rcm-solutions-seo-growth',
        tone: 'violet',
      },
    ],
  },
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
  {
    id: 'cs-usa-rcm-dev',
    slug: 'usa-rcm-solutions-web-development',
    variant: 'development',
    title: 'Building a Professional Digital Presence for a Healthcare RCM Business',
    subtitle: 'Structured website development, service architecture, and provider-focused UX for USA RCM Solutions.',
    clientOrCompany: 'USA RCM Solutions',
    websiteUrl: 'https://usarcmsolutions.com/',
    industry: 'Healthcare / Medical Billing / Revenue Cycle Management (RCM)',
    role: 'Website Development & Foundational SEO Optimization',
    timeframe: 'Freelance Engagement (Editable Dates)',
    relatedCaseStudySlug: 'usa-rcm-solutions-seo-growth',
    relatedCaseStudyLabel: 'Explore SEO Case Study',
    overview:
      'A healthcare-focused RCM company needs a professional digital presence that communicates its services clearly, builds trust, and makes it easier for healthcare providers to explore its solutions. My contribution involved website development and establishing a structured digital experience for USA RCM Solutions.',
    businessChallenge:
      'Healthcare practices evaluating outsourced medical billing and Revenue Cycle Management partners look for immediate operational credibility, clear service scope (billing, coding, credentialing, AR, denial management), and frictionless consultation pathways.',
    initialWebsiteCondition:
      'Required a cohesive, provider-oriented website structure separating core RCM services, specialty coverage, educational resources, and conversion touchpoints.',
    researchAndAnalysis:
      'Reviewed healthcare RCM buyer expectations and aligned information architecture around primary decision journeys: exploring specific RCM services, verifying medical specialty coverage, and requesting a consultation or audit.',
    seoStrategy:
      'Built an SEO-conscious website foundation from the ground up with dedicated service URLs, clean heading hierarchy, crawlable navigation, and Rank Math technical baseline readiness.',
    technicalImprovements: [
      'Dedicated URL structure for each core RCM service and healthcare specialty hub',
      'Clean heading hierarchy and responsive layout alignment across desktop, tablet, and mobile',
      'Search-friendly internal linking connecting navigation, homepage service cards, and contact CTAs',
    ],
    contentStrategy: [
      'Organized service copy around healthcare provider pain points: billing accuracy, credentialing speed, AR recovery, and denial reduction',
      'Separated core service hubs, specialty overview pages, About Us, Blogs, and legal/compliance pages',
    ],
    keywordStrategy: [
      'Dedicated landing-page alignment for Medical Billing & Coding, Credentialing, AR Management, Denial Management, and Virtual Medical Scribe services',
    ],
    implementation: [
      'Structured homepage, navigation menus, service pages, specialty hub, and contact conversion touchpoints',
      'Configured responsive layouts and foundational on-page metadata structure',
    ],
    measurableResults: {
      verifiedSummary:
        'Delivered a live, multi-page healthcare RCM website (usarcmsolutions.com) with dedicated service, specialty, blog, and consultation pathways.',
      analyticsPlaceholders: [
        {
          id: 'rcm-dev-live',
          label: 'Live Website Deployment',
          metricKey: 'https://usarcmsolutions.com/',
          statusNote: 'Live multi-page healthcare RCM presence; visual capture slots below ready for published screenshots.',
        },
        {
          id: 'rcm-dev-seo-link',
          label: 'Companion SEO Case Study',
          metricKey: '495 Clicks · 343K Impressions (GSC)',
          statusNote: 'See the companion SEO & Organic Search Growth case study for Google Search Console evidence.',
        },
      ],
    },
    supportingEvidenceNote:
      'Visual showcase slots below include live destination links and polished placeholder frames ready for verified desktop and mobile screenshots—no synthetic mockups are presented as live captures.',
    keyLearnings: [
      'Separating Medical Billing, Credentialing, AR, and Denial Management into dedicated pages improves both provider clarity and search-intent targeting.',
      'Consistent conversion touchpoints ("Book Appointment", "Get a Free Audit", "Explore Services") reduce friction across long B2B healthcare service pages.',
    ],
    developmentDetails: {
      technologiesNote:
        'Listed below are the CMS/platform components observed on the live site alongside my confirmed website development and foundational SEO contributions. Update or expand in portfolioData.ts to reflect any additional tools used.',
      confirmedStack: [
        {
          name: 'WordPress CMS',
          role: 'Content Management & Page Architecture',
          confirmedScope: 'Observed live site platform supporting service, specialty, blog, and compliance pages (editable).',
        },
        {
          name: 'Elementor',
          role: 'Responsive Page Layout & Visual Assembly',
          confirmedScope: 'Observed page-builder layer used for structured sections, service grids, and CTA blocks (editable).',
        },
        {
          name: 'Rank Math SEO',
          role: 'Foundational On-Page & Technical SEO',
          confirmedScope: 'Observed SEO configuration layer for metadata, sitemap, and indexing controls (editable).',
        },
        {
          name: 'HTML / CSS / Responsive Structure',
          role: 'Semantic Hierarchy & Cross-Device Layout',
          confirmedScope: 'Structured heading hierarchy, responsive spacing, and clean navigation flow across desktop and mobile.',
        },
      ],
      sections: [
        {
          id: 'dev-01-overview',
          index: '01',
          title: 'Project Overview',
          summary:
            'Established a structured digital presence for USA RCM Solutions, an outsourced healthcare Revenue Cycle Management provider serving medical practices.',
          highlights: [
            'Live domain: https://usarcmsolutions.com/',
            'Combined website development with foundational SEO readiness',
            'Designed to help healthcare providers evaluate services and book consultations quickly',
          ],
        },
        {
          id: 'dev-02-requirements',
          index: '02',
          title: 'Business Requirements',
          summary:
            'Healthcare decision-makers require clarity on RCM capabilities, regulatory trustworthiness, and accessible inquiry channels before engaging a billing partner.',
          highlights: [
            'Clear presentation of core billing, coding, credentialing, AR, and denial workflows',
            'Trust-oriented corporate structure including About Us and policy pages',
            'Lead-capture pathways tailored to practice managers and physicians',
          ],
        },
        {
          id: 'dev-03-architecture',
          index: '03',
          title: 'Website Architecture',
          summary:
            'Organized the website into logical functional hubs so visitors and search crawlers can navigate directly from high-level overviews to specialized service pages.',
          highlights: [
            'Core hubs: Home (/), About Us (/about-us/), Services (/services/), Specialities (/specialities/), Blogs (/blogs/), Contact Us (/contact-us/)',
            'Dedicated service endpoints for Medical Billing & Coding, Credentialing, Accounts Receivable, Denial Management, Virtual Medical Scribe, and Healthcare Marketing',
            'Compliance & trust pages: Privacy Policy, Terms & Conditions, and Refund Policy',
          ],
        },
        {
          id: 'dev-04-homepage',
          index: '04',
          title: 'Homepage Development',
          summary:
            'Built the homepage as a clear entry point summarizing USA RCM Solutions’ value proposition, core RCM service pillars, and immediate next-step CTAs.',
          highlights: [
            'Above-the-fold healthcare RCM positioning with "Explore Services" and consultation triggers',
            'Structured overview blocks linking directly to individual service pages',
            'Balanced scannable layout suited for busy healthcare administrators',
          ],
        },
        {
          id: 'dev-05-navigation',
          index: '05',
          title: 'Navigation and User Experience',
          summary:
            'Designed straightforward top-level navigation so visitors can reach Services, Specialities, Blogs, and Contact pages within one click.',
          highlights: [
            'Direct service grouping under Services for fast discovery',
            'Clear separation between clinical/billing services and educational blog content',
            'Consistent header/footer pathways supporting both user flow and crawl depth',
          ],
        },
        {
          id: 'dev-06-services',
          index: '06',
          title: 'Service Page Structure',
          summary:
            'Structured dedicated pages for each core RCM offering rather than burying services inside a single generic page.',
          highlights: [
            'Medical Billing & Coding (/medical-billing-coding/)',
            'Medical Credentialing & Provider Enrollment (/medical-credentialling-service/)',
            'Accounts Receivable Management (/accounts-receivable-services/) & Denial Management (/denial-management-services/)',
            'Virtual Medical Scribe / Assistant (/virtual-medical-scribe/) & Healthcare Marketing (/healthcare-marketing-services/)',
          ],
        },
        {
          id: 'dev-07-specialties',
          index: '07',
          title: 'Healthcare Specialty Pages',
          summary:
            'Created a dedicated Specialties hub (/specialities/) to communicate multi-specialty billing familiarity and support specialty-intent search queries.',
          highlights: [
            'Positions RCM workflows across diverse medical practice requirements',
            'Provides a scalable foundation for expanding specialty-specific landing pages',
          ],
        },
        {
          id: 'dev-08-responsive',
          index: '08',
          title: 'Responsive Website Experience',
          summary:
            'Ensured layouts, navigation menus, service grids, and contact sections adapt cleanly across desktop, tablet, and mobile viewports.',
          highlights: [
            'Readable typography and stacked card layouts on mobile devices',
            'Accessible tap targets for primary booking and audit CTAs',
          ],
        },
        {
          id: 'dev-09-content',
          index: '09',
          title: 'Website Content Structure',
          summary:
            'Aligned page copy hierarchy (headings, scannable service summaries, and blog hub integration) to support both human comprehension and semantic SEO.',
          highlights: [
            'Clear H1/H2/H3 section flow across service and informational pages',
            'Integrated /blogs/ section to support ongoing educational articles and internal linking',
          ],
        },
        {
          id: 'dev-10-conversion',
          index: '10',
          title: 'Conversion and Contact Elements',
          summary:
            'Placed action-oriented CTAs throughout key service and homepage sections leading directly to the consultation workflow (/contact-us/).',
          highlights: [
            'Primary CTAs: "Book Appointment", "Get a Free Audit", "Book a free consultation now"',
            'Secondary discovery CTA: "Explore Services"',
          ],
        },
        {
          id: 'dev-11-tech',
          index: '11',
          title: 'Development Technologies',
          summary:
            'Built on a maintainable WordPress and Elementor foundation paired with Rank Math SEO configuration—keeping technology claims strictly aligned with confirmed work.',
          highlights: [
            'WordPress CMS + Elementor visual layout builder (observed on live site; editable)',
            'Rank Math SEO configuration for foundational metadata and indexing controls',
            'No unconfirmed custom backend frameworks or fabricated programming claims',
          ],
          note: 'Editable in src/data/portfolioData.ts — add or refine specific plugins, theme details, or custom CSS/JS work you personally delivered.',
        },
        {
          id: 'dev-12-showcase',
          index: '12',
          title: 'Final Website Showcase',
          summary:
            'Interactive visual evidence slots mapping every major page type and viewport across https://usarcmsolutions.com/.',
          highlights: [
            '8 structured showcase frames covering Homepage, Navigation, Services, Billing, Credentialing, Specialties, Desktop, and Mobile',
            'Click any frame below to inspect details in the fullscreen lightbox or open the live page',
          ],
        },
      ],
      visualSlots: [
        {
          id: 'rcm-vis-home',
          title: 'Homepage Overview',
          category: 'Homepage Screenshot',
          targetUrl: 'https://usarcmsolutions.com/',
          viewport: 'Desktop',
          description:
            'Primary landing experience introducing USA RCM Solutions, core healthcare revenue cycle services, and consultation CTAs.',
          imageUrl: '',
          altText: 'USA RCM Solutions homepage desktop layout',
        },
        {
          id: 'rcm-vis-nav',
          title: 'Main Navigation & Header Architecture',
          category: 'Main Navigation',
          targetUrl: 'https://usarcmsolutions.com/',
          viewport: 'Navigation',
          description:
            'Top-level navigation connecting Home, About Us, Services dropdown, Specialities, Blogs, and Contact Us.',
          imageUrl: '',
          altText: 'USA RCM Solutions primary navigation menu structure',
        },
        {
          id: 'rcm-vis-services',
          title: 'Services Hub Architecture',
          category: 'Service Pages',
          targetUrl: 'https://usarcmsolutions.com/services/',
          viewport: 'Page Structure',
          description:
            'Central services directory organizing Medical Billing, Credentialing, AR Management, Denial Management, and Virtual Scribe offerings.',
          imageUrl: '',
          altText: 'USA RCM Solutions services overview page',
        },
        {
          id: 'rcm-vis-billing',
          title: 'Medical Billing & Coding Page',
          category: 'Medical Billing Pages',
          targetUrl: 'https://usarcmsolutions.com/medical-billing-coding/',
          viewport: 'Page Structure',
          description:
            'Dedicated commercial landing page detailing end-to-end medical billing, coding workflows, and practice revenue support.',
          imageUrl: '',
          altText: 'USA RCM Solutions medical billing and coding service page',
        },
        {
          id: 'rcm-vis-cred',
          title: 'Credentialing & Provider Enrollment Page',
          category: 'Credentialing Pages',
          targetUrl: 'https://usarcmsolutions.com/medical-credentialling-service/',
          viewport: 'Page Structure',
          description:
            'Focused service page explaining payer enrollment, provider credentialing workflows, and audit/consultation CTAs.',
          imageUrl: '',
          altText: 'USA RCM Solutions medical credentialing service page',
        },
        {
          id: 'rcm-vis-specialties',
          title: 'Healthcare Specialties Hub',
          category: 'Specialty Pages',
          targetUrl: 'https://usarcmsolutions.com/specialities/',
          viewport: 'Page Structure',
          description:
            'Specialty showcase connecting healthcare practice verticals with tailored billing and RCM capabilities.',
          imageUrl: '',
          altText: 'USA RCM Solutions healthcare specialties page',
        },
        {
          id: 'rcm-vis-desktop',
          title: 'Full Desktop Layout System',
          category: 'Desktop Layout',
          targetUrl: 'https://usarcmsolutions.com/',
          viewport: 'Desktop',
          description:
            'Wide-viewport grid alignment, typography hierarchy, service cards, and footer navigation across desktop screens.',
          imageUrl: '',
          altText: 'USA RCM Solutions desktop responsive layout preview',
        },
        {
          id: 'rcm-vis-mobile',
          title: 'Responsive Mobile Experience',
          category: 'Mobile Layout',
          targetUrl: 'https://usarcmsolutions.com/',
          viewport: 'Mobile',
          description:
            'Mobile-adapted navigation drawer, stacked service blocks, and thumb-friendly booking CTAs for smartphone visitors.',
          imageUrl: '',
          altText: 'USA RCM Solutions mobile responsive layout preview',
        },
      ],
    },
  },
  {
    id: 'cs-usa-rcm-seo',
    slug: 'usa-rcm-solutions-seo-growth',
    variant: 'seo-growth',
    title: 'Building Organic Search Visibility for a Healthcare RCM Website',
    subtitle: 'From foundational SEO implementation to growing search visibility.',
    clientOrCompany: 'USA RCM Solutions',
    websiteUrl: 'https://usarcmsolutions.com/',
    industry: 'Healthcare / Medical Billing / Revenue Cycle Management (RCM)',
    role: 'Foundational SEO Optimization & Search Performance Monitoring',
    timeframe: 'GSC Custom Period: Mar 16, 2026 – Dec 2026',
    relatedCaseStudySlug: 'usa-rcm-solutions-web-development',
    relatedCaseStudyLabel: 'Explore Development Case Study',
    overview:
      'A progressive SEO engagement for USA RCM Solutions—moving from limited initial organic visibility and establishing Google Search Console tracking around the third month, through gradual structural and on-page optimizations, to noticeably stronger search impressions and organic click activity in recent months.',
    businessChallenge:
      'Medical billing and Revenue Cycle Management are competitive B2B healthcare search categories. The website began with limited organic search visibility and needed foundational indexing, keyword-aligned service architecture, and structured search tracking before sustainable impression growth could emerge.',
    initialWebsiteCondition:
      'Limited initial organic search presence; Google Search Console tracking was established around the third month of the engagement (exact project start date not fabricated) to create a factual visibility baseline.',
    researchAndAnalysis:
      'Evaluated commercial medical billing, RCM, credentialing, and specialty search terms using Google Search Console and SEMrush, identifying opportunities to align dedicated service pages and supporting blog content with provider search intent.',
    seoStrategy:
      'Followed a steady, foundational-first SEO approach: verify crawlability and indexability, structure dedicated service and specialty pages, optimize on-page signals and internal links, and monitor Search Console trends to guide next-stage CTR and ranking-gap optimizations.',
    technicalImprovements: [
      'Website crawlability, indexability, XML sitemap, and robots.txt review',
      'Canonical tag verification and technical issue identification (including URL hygiene observations)',
    ],
    contentStrategy: [
      'Service page optimization aligned with Medical Billing, Credentialing, AR, and Denial Management intent',
      'Specialty page structuring, supporting blog strategy, topic clusters, and service-to-blog internal linking',
    ],
    keywordStrategy: [
      'Medical billing, Revenue Cycle Management (RCM), and provider credentialing keywords',
      'Specialty-related and commercial search intent terms informed by competitor keyword research',
    ],
    implementation: [
      'Established Google Search Console tracking around month three and monitored SEMrush + GSC performance',
      'Executed progressive title tag, meta description, heading hierarchy, image optimization, and internal linking updates',
    ],
    measurableResults: {
      verifiedSummary:
        'Latest Google Search Console custom report (beginning March 16, 2026 through December 2026): 495 total organic clicks, 343,000 total impressions, 0.1% average CTR, and 15.1 average position.',
      analyticsPlaceholders: [
        {
          id: 'rcm-gsc-clicks',
          label: 'Total Organic Clicks (Latest GSC)',
          metricKey: '495 Clicks',
          statusNote: 'Custom reporting period starting Mar 16, 2026 extending into Dec 2026 (Web Search).',
        },
        {
          id: 'rcm-gsc-impressions',
          label: 'Total Search Impressions (Latest GSC)',
          metricKey: '343,000 (343K)',
          statusNote: 'Noticeably stronger upward impression trend observed during the latest 3–4 months.',
        },
      ],
    },
    supportingEvidenceNote:
      'Both Google Search Console screenshots displayed in this case study are genuine uploaded snapshots from https://usarcmsolutions.com/. Metrics from the two separate reporting windows are never added together or converted into unverified growth rates.',
    keyLearnings: [
      'Consistent foundational SEO and structured service pages build impression momentum before CTR and top-3 click conversion mature.',
      'With 343K impressions at an average position of 15.1 and 0.1% CTR, the highest-leverage next phase is targeting positions 8–20 and improving SERP click-through appeal.',
    ],
    seoGrowthDetails: {
      backgroundStory: [
        'The website initially had limited organic search visibility in a competitive healthcare RCM market.',
        'Google Search Console tracking was established around the third month of the project to capture baseline search impressions, clicks, CTR, and average position without guessing prior unmeasured history.',
        'After establishing tracking, foundational technical reviews, website structure improvements, keyword research, and on-page SEO activities progressed gradually.',
        'During the latest three to four months shown in the Search Console chart, the website began showing a noticeably stronger upward trend in search impressions and organic click activity—reflecting cumulative indexing, content alignment, and broader search factors rather than claiming single-factor attribution.',
      ],
      methodologyDisclaimer:
        'Data Integrity Note: The two Google Search Console screenshots represent separate reporting snapshots (a Custom range from March 16, 2026 into December 2026, and a 3-Month snapshot from September 16, 2026 into December 2026). Their metrics are never combined, no growth percentages are calculated between them, and no synthetic daily data is generated.',
      latestSnapshot: {
        id: 'gsc-latest-custom',
        badge: 'Primary Evidence · Custom Period',
        title: 'Latest Google Search Console Performance Report',
        propertyUrl: 'https://usarcmsolutions.com/',
        reportingPeriod: 'Custom Range: March 16, 2026 – December 2026 (Daily)',
        searchType: 'Search type: Web (text)',
        dataSource: 'Google Search Console (Genuine Uploaded Screenshot)',
        screenshotUrl: '/assets/projects/usa-rcm/gsc-custom-march-dec-2026.jpg',
        screenshotAlt:
          'Google Search Console performance graph for usarcmsolutions.com from March 16, 2026 to December 2026 showing 495 total clicks, 343K total impressions, 0.1% average CTR, and 15.1 average position',
        screenshotWidth: 1907,
        screenshotHeight: 792,
        metrics: {
          clicks: '495',
          impressions: '343K',
          impressionsExact: '343,000',
          ctr: '0.1%',
          avgPosition: '15.1',
        },
        insights: [
          'Search visibility started near baseline in mid-March 2026 and built gradually through mid-year.',
          'Click activity began spiking intermittently in late September / early October 2026 alongside rising impression volume.',
          'Late October through December 2026 displays a sustained upward impression curve reaching up to ~8K–10K daily impressions.',
          'High impressions (343K) paired with a 0.1% CTR and 15.1 average position confirm broad query discovery with substantial room to convert page-2/lower-page-1 visibility into clicks.',
        ],
        disclaimer:
          'Primary KPI dashboard figures are sourced directly from this Custom March 16, 2026 – December 2026 Search Console screenshot.',
      },
      earlierSnapshot: {
        id: 'gsc-earlier-3m',
        badge: 'Supplementary Evidence · 3-Month Snapshot',
        title: 'Earlier / Supplementary 3-Month GSC Reporting Snapshot',
        propertyUrl: 'https://usarcmsolutions.com/',
        reportingPeriod: '3 Months Filter: September 16, 2026 – December 2026 (Daily)',
        searchType: 'Search type: Web (text)',
        dataSource: 'Google Search Console (Genuine Uploaded Screenshot)',
        screenshotUrl: '/assets/projects/usa-rcm/gsc-three-months-snapshot.jpg',
        screenshotAlt:
          'Google Search Console 3-month performance snapshot for usarcmsolutions.com showing 340 total clicks, 288K total impressions, 0.1% average CTR, and 14.1 average position',
        screenshotWidth: 1903,
        screenshotHeight: 774,
        metrics: {
          clicks: '340',
          impressions: '288K',
          impressionsExact: '288,000',
          ctr: '0.1%',
          avgPosition: '14.1',
        },
        insights: [
          'Displayed strictly as a separate 3-month reporting snapshot—not added to or compared as a percentage growth rate against the custom range.',
          'Illustrates concentrated search impressions (288K) and click activity (340) during the recent active window.',
        ],
        disclaimer:
          'Separate reporting window shown solely as supplementary evidence; do not sum with the Custom period totals.',
      },
      timelinePhases: [
        {
          id: 'phase-01',
          phaseLabel: 'PHASE 01',
          title: 'Initial Tracking & Baseline',
          timeframeHint: 'Around Month 3 · Early GSC Baseline (Mar 2026 onward)',
          accent: 'blue',
          points: [
            'Google Search Console tracking established around the third month of the project.',
            'Initial organic search visibility monitored across Web search queries.',
            'Website performance baseline observed (low initial daily impressions and clicks).',
            'Initial technical, structural, and content optimization opportunities identified.',
          ],
        },
        {
          id: 'phase-02',
          phaseLabel: 'PHASE 02',
          title: 'Foundation & Progressive Optimization',
          timeframeHint: 'Mid-Year Progression · Gradual Structural & On-Page Work',
          accent: 'violet',
          points: [
            'Gradual SEO implementation coordinated alongside website structure improvements.',
            'Keyword research and commercial search intent analysis across RCM & billing topics.',
            'On-page SEO improvements (titles, meta descriptions, headings, internal linking).',
            'Technical SEO review covering crawlability, indexability, sitemaps, and canonicals.',
            'Ongoing search visibility monitoring and progressive page optimization.',
          ],
        },
        {
          id: 'phase-03',
          phaseLabel: 'PHASE 03',
          title: 'Stronger Search Visibility',
          timeframeHint: 'Latest 3–4 Months · Upward Impression & Activity Trend',
          accent: 'cyan',
          points: [
            'Noticeably stronger search impressions in recent months visible on the GSC trend line.',
            'Increased organic search activity and recurring daily click engagement.',
            'More frequent search visibility across broader healthcare RCM queries (343K total impressions).',
            'Continued opportunity to elevate average position (15.1) and improve 0.1% CTR.',
            'Next-stage optimization opportunities mapped from live GSC & SEMrush data.',
          ],
        },
      ],
      workPillars: [
        {
          id: 'seo-pillar-tech',
          index: '01',
          title: 'Technical SEO',
          summary: 'Ensuring search engines can crawl, index, and canonicalize core RCM pages cleanly.',
          activities: [
            'Website crawlability review',
            'Indexability verification across service and specialty pages',
            'XML sitemap review',
            'Robots.txt review',
            'Canonical tags audit',
            'Technical issue identification and prioritization',
          ],
        },
        {
          id: 'seo-pillar-keywords',
          index: '02',
          title: 'Keyword Research',
          summary: 'Mapping high-intent healthcare B2B queries across core services and medical specialties.',
          activities: [
            'Medical billing keywords',
            'Revenue cycle management (RCM) keywords',
            'Provider credentialing keywords',
            'Specialty-related keywords',
            'Commercial search intent segmentation',
            'Competitor keyword research',
          ],
        },
        {
          id: 'seo-pillar-onpage',
          index: '03',
          title: 'On-Page SEO',
          summary: 'Refining page-level relevancy signals and internal link pathways for users and crawlers.',
          activities: [
            'Title tag optimization',
            'Meta descriptions refinement',
            'Heading structure (H1–H3) alignment',
            'Content relevance improvements',
            'Image optimization & alt attributes',
            'Internal linking across core pages',
          ],
        },
        {
          id: 'seo-pillar-structure',
          index: '04',
          title: 'Website Structure',
          summary: 'Building topical depth connecting commercial service hubs with educational content.',
          activities: [
            'Service page optimization',
            'Specialty page structure planning',
            'Supporting blog strategy',
            'Topic clusters development',
            'Service-to-blog internal linking',
          ],
        },
        {
          id: 'seo-pillar-monitoring',
          index: '05',
          title: 'Performance Monitoring',
          summary: 'Tracking visibility, click behavior, and landing page performance via verified tools.',
          activities: [
            'Google Search Console reporting',
            'SEMrush keyword & visibility tracking',
            'Organic clicks & search impressions monitoring',
            'CTR & average position analysis',
            'Keyword rankings & landing page performance review',
          ],
        },
      ],
      opportunitiesDisclaimer:
        'All items below are strategic optimization opportunities identified from current Search Console data—presented transparently as next-step priorities rather than completed results.',
      opportunities: [
        {
          id: 'opp-01',
          index: '01',
          title: 'Improve CTR on high-impression queries',
          rationale: 'With 343K impressions and a 0.1% average CTR, testing sharper value-driven title tags and meta descriptions can unlock more clicks from existing visibility.',
          priorityFocus: 'High Impact · SERP Snippets',
        },
        {
          id: 'opp-02',
          index: '02',
          title: 'Identify relevant keywords ranking between positions 8 and 20',
          rationale: 'Current average position is 15.1—queries sitting on bottom of page 1 or page 2 represent fast-track targets for page-1 click growth.',
          priorityFocus: 'High Impact · Striking Distance',
        },
        {
          id: 'opp-03',
          index: '03',
          title: 'Improve service page relevance',
          rationale: 'Deepen commercial service copy, FAQ coverage, and schema clarity on core billing, credentialing, AR, and denial pages.',
          priorityFocus: 'Commercial Intent',
        },
        {
          id: 'opp-04',
          index: '04',
          title: 'Strengthen specialty page optimization',
          rationale: 'Expand specialty-specific proof points, terminology, and dedicated landing paths under the Specialties hub.',
          priorityFocus: 'Topical Depth',
        },
        {
          id: 'opp-05',
          index: '05',
          title: 'Improve internal linking',
          rationale: 'Channel authority from high-impression informational blog pages directly into core commercial RCM service pages using descriptive anchor text.',
          priorityFocus: 'Site Equity',
        },
        {
          id: 'opp-06',
          index: '06',
          title: 'Expand supporting content',
          rationale: 'Publish targeted topic-cluster articles addressing payer enrollment, claim denial codes, and specialty RCM workflows.',
          priorityFocus: 'Topic Clusters',
        },
        {
          id: 'opp-07',
          index: '07',
          title: 'Review keyword cannibalization',
          rationale: 'Audit Search Console query-to-URL mappings to ensure multiple pages are not competing for identical billing or credentialing keywords.',
          priorityFocus: 'Query Consolidation',
        },
        {
          id: 'opp-08',
          index: '08',
          title: 'Monitor indexing and technical health',
          rationale: 'Keep track of canonicals, crawl errors, URL slug consistency, and sitemap coverage as new content is published.',
          priorityFocus: 'Technical Hygiene',
        },
        {
          id: 'opp-09',
          index: '09',
          title: 'Improve conversion tracking',
          rationale: 'Connect organic landing page performance with appointment booking and free-audit form conversion events for full-funnel attribution.',
          priorityFocus: 'Measurement & ROI',
        },
      ],
    },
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

export const webDevProjectsData: WebDevProjectItem[] = [
  {
    id: 'webdev-usa-rcm',
    slug: 'usa-rcm-solutions-web-development',
    name: 'USA RCM Solutions',
    websiteUrl: 'https://usarcmsolutions.com/',
    shortDescription:
      'Multi-page healthcare Revenue Cycle Management website built to communicate medical billing, credentialing, AR, and denial management services clearly to healthcare providers.',
    developmentRole: 'Website Development & Foundational SEO Architecture',
    technologies: ['WordPress', 'Elementor', 'Rank Math SEO', 'Responsive Page Structure'],
    desktopScreenshotUrl: '', // Provide actual desktop homepage capture to replace placeholder
    mobileScreenshotUrl: '', // Provide actual mobile capture when available
    screenshotStatusNote: 'Actual homepage screenshot pending upload — please provide a verified capture of usarcmsolutions.com.',
    caseStudySlug: 'usa-rcm-solutions-web-development',
  },
  {
    id: 'webdev-genmeditech',
    slug: 'genmeditech-web-development',
    name: 'GenMediTech',
    websiteUrl: '',
    shortDescription:
      'Healthcare technology website architecture featuring conversion-focused service pages, location landing pages, and editorial content hubs.',
    developmentRole: 'Website Structure, Landing Page Planning & Technical Improvements',
    technologies: ['WordPress', 'HTML / CSS', 'Conversion Page Structure'],
    desktopScreenshotUrl: '',
    mobileScreenshotUrl: '',
    screenshotStatusNote: 'Add actual desktop and mobile homepage screenshots for GenMediTech in portfolioData.ts.',
  },
  {
    id: 'webdev-prospect',
    slug: 'prospect-healthcare-web-development',
    name: 'Prospect Healthcare Solutions',
    websiteUrl: '',
    shortDescription:
      'Medical billing and healthcare services website with streamlined navigation, internal linking structure, and inquiry conversion pathways.',
    developmentRole: 'Website Structure Optimization & Developer/UI Coordination',
    technologies: ['WordPress', 'HTML / CSS', 'Navigation & Conversion Architecture'],
    desktopScreenshotUrl: '',
    mobileScreenshotUrl: '',
    screenshotStatusNote: 'Add actual desktop and mobile homepage screenshots for Prospect Healthcare Solutions in portfolioData.ts.',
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
    handleOrLabel: 'linkedin.com/in/engr-fakhar-hafeez',
    url: 'https://www.linkedin.com/in/engr-fakhar-hafeez/',
    placeholderNote: 'Verified LinkedIn profile URL',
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
