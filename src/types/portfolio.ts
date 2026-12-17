export type ProjectCategory =
  | 'All Projects'
  | 'SEO Projects'
  | 'Website Development'
  | 'Healthcare / RCM'
  | 'Local SEO'
  | 'International SEO'
  | 'Digital Marketing';

export interface SiteConfig {
  brandName: string;
  fullName: string;
  roleTitle: string;
  canonicalBaseUrl: string;
  email: string;
  location: string;
  cvPdfPath: string;
  cvFileName: string;
  portraitImageUrl: string; // Leave empty to render architectural portrait placeholder
  availabilityStatus: {
    showIndicator: boolean; // Set true only after confirming current availability status
    label: string;
    note: string;
  };
  whatsappPublicNumber: string; // Set only after confirming public WhatsApp number (e.g. "+923048942466")
}

export interface HighlightMetric {
  id: string;
  value: string;
  label: string;
  context: string;
  source: string;
  needsVerification?: boolean;
  verificationNote?: string;
}

export interface SeoExpertiseGroup {
  id: string;
  index: string;
  title: string;
  description: string;
  accent: 'blue' | 'violet' | 'cyan';
  capabilities: string[];
}

export interface SeoExpertiseCategory {
  id: string;
  index: string;
  title: string;
  description: string;
  accent: 'blue' | 'violet' | 'cyan';
  items: string[];
}

export interface SeoToolItem {
  id: string;
  name: string;
  logoSrc: string;
  description: string;
  verifiedInPortfolio: boolean;
  enabled: boolean;
}

export interface SeoToolCategory {
  id: string;
  index: string;
  title: string;
  description: string;
  tools: SeoToolItem[];
}

export interface WebDevProjectItem {
  id: string;
  slug: string;
  name: string;
  websiteUrl: string;
  shortDescription: string;
  developmentRole: string;
  technologies: string[];
  desktopScreenshotUrl: string;
  mobileScreenshotUrl: string;
  screenshotStatusNote: string;
  caseStudySlug?: string;
}

export interface ExpertisePillar {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  isPrimary?: boolean;
  description: string;
  capabilities: string[];
  toolsUsed: string[];
  relatedProjectSlugs: string[];
  filterTarget: ProjectCategory;
}

export interface ToolCategory {
  id: string;
  category: string;
  summary: string;
  tools: {
    name: string;
    focus: string;
    verified: boolean;
  }[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  location?: string;
  industry: string;
  dateConflictFlag?: string;
  responsibilities: string[];
}

export interface ProjectCaseStudyLink {
  label: string;
  slug: string;
  tone?: 'blue' | 'violet' | 'cyan';
}

export interface PortfolioProject {
  id: string;
  slug: string;
  companyName: string;
  websiteUrl: string; // Configurable URL; empty if pending public URL confirmation
  screenshotUrl: string; // Optional path to actual desktop screenshot
  mobileScreenshotUrl?: string;
  industry: string;
  categoryLabel?: string; // Optional custom display label (e.g. "Healthcare | Website Development | SEO")
  role: string;
  period: string;
  categories: Exclude<ProjectCategory, 'All Projects'>[];
  summary: string;
  workPerformed: string[];
  seoContributions: string[];
  developmentContributions: string[];
  marketingContributions: string[];
  verifiedResults: string | null; // Strictly null unless verified
  caseStudySlug?: string;
  caseStudies?: ProjectCaseStudyLink[];
  isPlaceholderSlot?: boolean;
}

export interface CaseStudyMetricPlaceholder {
  id: string;
  label: string;
  metricKey: string;
  statusNote: string;
  screenshotUrl?: string;
}

export interface DevelopmentSectionItem {
  id: string;
  index: string;
  title: string;
  summary: string;
  highlights: string[];
  note?: string;
}

export interface ShowcaseVisualSlot {
  id: string;
  title: string;
  category: string;
  targetUrl: string;
  viewport: 'Desktop' | 'Mobile' | 'Navigation' | 'Page Structure';
  description: string;
  imageUrl: string; // Leave empty for polished placeholder until real screenshot is added
  altText: string;
}

export interface GscSnapshotData {
  id: string;
  badge: string;
  title: string;
  propertyUrl: string;
  reportingPeriod: string;
  searchType: string;
  dataSource: string;
  screenshotUrl: string;
  screenshotAlt: string;
  screenshotWidth: number;
  screenshotHeight: number;
  metrics: {
    clicks: string;
    impressions: string;
    impressionsExact: string;
    ctr: string;
    avgPosition: string;
  };
  insights: string[];
  disclaimer: string;
}

export interface SeoTimelinePhase {
  id: string;
  phaseLabel: string;
  title: string;
  timeframeHint: string;
  accent: 'blue' | 'violet' | 'cyan';
  points: string[];
}

export interface SeoWorkPillar {
  id: string;
  index: string;
  title: string;
  summary: string;
  activities: string[];
}

export interface SeoOpportunityItem {
  id: string;
  index: string;
  title: string;
  rationale: string;
  priorityFocus: string;
}

export interface CaseStudy {
  id: string;
  slug: string;
  variant?: 'standard' | 'development' | 'seo-growth';
  title: string;
  subtitle?: string;
  clientOrCompany: string;
  websiteUrl?: string;
  industry: string;
  role: string;
  timeframe: string;
  overview: string;
  relatedCaseStudySlug?: string;
  relatedCaseStudyLabel?: string;
  businessChallenge: string;
  initialWebsiteCondition: string;
  researchAndAnalysis: string;
  seoStrategy: string;
  technicalImprovements: string[];
  contentStrategy: string[];
  keywordStrategy: string[];
  implementation: string[];
  measurableResults: {
    verifiedSummary: string | null;
    analyticsPlaceholders: CaseStudyMetricPlaceholder[];
  };
  supportingEvidenceNote: string;
  keyLearnings: string[];
  // Optional structured extensions for dedicated Development & SEO Growth case studies
  developmentDetails?: {
    sections: DevelopmentSectionItem[];
    visualSlots: ShowcaseVisualSlot[];
    technologiesNote: string;
    confirmedStack: { name: string; role: string; confirmedScope: string }[];
  };
  seoGrowthDetails?: {
    backgroundStory: string[];
    methodologyDisclaimer: string;
    latestSnapshot: GscSnapshotData;
    earlierSnapshot: GscSnapshotData;
    timelinePhases: SeoTimelinePhase[];
    workPillars: SeoWorkPillar[];
    opportunities: SeoOpportunityItem[];
    opportunitiesDisclaimer: string;
  };
}

export interface SocialPostItem {
  id: string;
  brandId: string;
  platform: 'LinkedIn' | 'Instagram' | 'Facebook' | 'X / Twitter';
  category: 'Brand Awareness' | 'Educational / Carousel' | 'Service Highlight' | 'Campaign' | 'Content Calendar';
  title: string;
  captionPreview: string;
  format: '1080x1080 Square' | 'Editorial Card' | 'Campaign Grid' | 'Calendar Plan';
  imageUrl: string; // Replace with actual published post screenshot URL
  postUrl?: string;
  statusNote: string;
}

export interface SocialBrandAccount {
  id: string;
  brandName: string;
  logoUrl: string; // Replace with actual brand logo path
  industry: string;
  platforms: {
    platform: 'LinkedIn' | 'Instagram' | 'Facebook' | 'X / Twitter';
    profileUrl: string; // Replace with actual profile URL
  }[];
  myRole: string;
  workPerformed: string[];
  campaignExamples: string[];
  contentCalendarSummary: string;
}

export interface WebsiteScreenshotItem {
  id: string;
  projectName: string;
  websiteUrl: string;
  category: string;
  description: string;
  desktopImageUrl: string; // Replace with actual desktop screenshot
  mobileImageUrl: string; // Replace with actual mobile screenshot
}

export interface WorkflowItem {
  id: string;
  title: string;
  description: string;
  collaborators: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  notes: string;
}

export interface TestimonialItem {
  id: string;
  authorName: string;
  authorRole: string;
  company: string;
  quote: string;
  isPlaceholder: boolean;
  publishStatusNote: string;
}

export interface SocialLinkConfig {
  id: string;
  platform: string;
  handleOrLabel: string;
  url: string; // Leave empty until verified URL is supplied
  placeholderNote: string;
}
