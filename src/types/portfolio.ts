export type Language = 'en' | 'ar';

export type BilingualText = {
  en: string;
  ar: string;
};

export type SceneObjectId =
  | 'math-book'
  | 'laptop'
  | 'drawing-tools'
  | 'presentation-board'
  | 'treehouse-library'
  | 'documents'
  | 'character';

export type SectionView =
  | 'world'
  | 'about'
  | 'mathematics'
  | 'ai-technology'
  | 'design-gallery'
  | 'presentations'
  | 'projects'
  | 'project-detail'
  | 'resources';

export type ProjectCategoryId =
  | 'math-lessons'
  | 'stem-diploma'
  | 'research'
  | 'nearpod'
  | 'canva-designs'
  | 'canva-lessons'
  | 'canva-games'
  | 'notebooklm'
  | 'google-ai-studio'
  | 'canvas-lms'
  | 'presentations'
  | 'pdf-resources';

export interface ProjectCategoryMeta {
  id: ProjectCategoryId;
  label: BilingualText;
  shortLabel: string; // Preserves English technical term where appropriate
  description: BilingualText;
  accentColor: string;
}

export interface ProjectExternalLink {
  label: BilingualText;
  url: string;
}

export interface ProjectMediaEvidence {
  id: string;
  type: 'image' | 'video' | 'pdf';
  caption: BilingualText;
  url: string; // Empty string means awaiting upload/link
  fit?: 'cover' | 'contain';
}

export interface ProjectItem {
  id: string;
  category: ProjectCategoryId;
  status: 'template' | 'draft' | 'published';
  title: BilingualText;
  summary: BilingualText;
  overview: BilingualText;
  objectives: BilingualText[];
  tools: string[];
  steps: BilingualText[];
  finalProduct: BilingualText;
  mediaEvidence: ProjectMediaEvidence[];
  externalLinks: ProjectExternalLink[];
  reflection: BilingualText;
  updatedAt: string;
}

export interface ResourceTemplate {
  id: string;
  title: BilingualText;
  category: BilingualText;
  format: string;
  description: BilingualText;
  url: string; // Empty string until owner adds real file link
}

export interface PortfolioProfile {
  ownerName: BilingualText;
  roleLine: BilingualText;
  biography: BilingualText;
  teachingPhilosophy: BilingualText;
  stemFocus: BilingualText;
  aiPhilosophy: BilingualText;
  designApproach: BilingualText;
  presentationApproach: BilingualText;
  contactEmail: string;
}

export interface SceneObjectMeta {
  id: SceneObjectId;
  destination: Exclude<SectionView, 'world' | 'project-detail'>;
  defaultCategory?: ProjectCategoryId;
  title: BilingualText;
  shortDescription: BilingualText;
  overlayNote: BilingualText;
  tooltipAnchor: {
    xPct: number;
    yPct: number;
  };
  mobileOrder: number;
}

export type AchievementCategoryId =
  | 'milestone'
  | 'certificate'
  | 'participation'
  | 'project-highlight';

export interface AchievementItem {
  id: string;
  category: AchievementCategoryId;
  status: 'verified' | 'placeholder';
  featured?: boolean;
  year: string;
  title: BilingualText;
  organization: BilingualText;
  summary: BilingualText;
  details: BilingualText;
  documentUrl: string;
}

export interface PortfolioDataset {
  profile: PortfolioProfile;
  projects: ProjectItem[];
  resources: ResourceTemplate[];
  achievements: AchievementItem[];
  version: number;
}

/**
 * Contract designed so a future Firebase Firestore adapter can drop in
 * without modifying any UI component.
 */
export interface PortfolioRepository {
  readonly mode: 'local' | 'firebase';
  load(): Promise<PortfolioDataset>;
  save(dataset: PortfolioDataset): Promise<void>;
  reset(): Promise<PortfolioDataset>;
}
