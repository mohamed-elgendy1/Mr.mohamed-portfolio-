import type {
  AchievementCategoryId,
  AchievementItem,
  ProjectCategoryId,
  ProjectItem,
} from '../types/portfolio';
import { sanitizeExternalUrl } from './portfolioLogic';

export type ShowcaseGroupId =
  | 'all'
  | 'math-learning'
  | 'stem'
  | 'design'
  | 'presentations'
  | 'ai-tech'
  | 'reports';

export interface ShowcaseGroupDef {
  id: ShowcaseGroupId;
  label: { en: string; ar: string };
  categories: ProjectCategoryId[];
}

export const SHOWCASE_GROUPS: ShowcaseGroupDef[] = [
  {
    id: 'all',
    label: { en: 'All Work', ar: 'جميع الأعمال' },
    categories: [],
  },
  {
    id: 'math-learning',
    label: { en: 'Mathematics & Interactive', ar: 'الرياضيات والتعلم التفاعلي' },
    categories: ['nearpod', 'canva-games'],
  },
  {
    id: 'stem',
    label: { en: 'STEM Education', ar: 'تعليم STEM' },
    categories: ['canva-lessons', 'canvas-lms'],
  },
  {
    id: 'design',
    label: { en: 'Creative Design', ar: 'التصميم الإبداعي' },
    categories: ['canva-designs'],
  },
  {
    id: 'presentations',
    label: { en: 'Presentations', ar: 'العروض التقديمية' },
    categories: ['presentations'],
  },
  {
    id: 'ai-tech',
    label: { en: 'AI & EdTech', ar: 'الذكاء الاصطناعي وتقنية التعليم' },
    categories: ['notebooklm', 'google-ai-studio'],
  },
  {
    id: 'reports',
    label: { en: 'Projects & Reports', ar: 'المشاريع والتقارير' },
    categories: ['pdf-resources'],
  },
];

export function filterProjectsByShowcaseGroup(
  projects: ProjectItem[],
  groupId: ShowcaseGroupId
): ProjectItem[] {
  if (groupId === 'all') return projects;
  const def = SHOWCASE_GROUPS.find((g) => g.id === groupId);
  if (!def || def.categories.length === 0) return projects;
  return projects.filter((item) => def.categories.includes(item.category));
}

export function getShowcaseGroupForCategory(category: ProjectCategoryId): ShowcaseGroupDef {
  return (
    SHOWCASE_GROUPS.find((g) => g.id !== 'all' && g.categories.includes(category)) ??
    SHOWCASE_GROUPS[1]
  );
}

export function filterAchievements(
  achievements: AchievementItem[],
  category: AchievementCategoryId | 'all'
): AchievementItem[] {
  if (category === 'all') return achievements;
  return achievements.filter((item) => item.category === category);
}

export function createAchievementRecord(input: {
  id: string;
  category: AchievementCategoryId;
  year: string;
  titleEn: string;
  titleAr: string;
  orgEn: string;
  orgAr: string;
  summaryEn: string;
  summaryAr: string;
  documentUrl?: string;
}): AchievementItem {
  const safeUrl = sanitizeExternalUrl(input.documentUrl ?? '');
  return {
    id: input.id,
    category: input.category,
    status: 'verified',
    featured: false,
    year: input.year.trim() || new Date().getFullYear().toString(),
    title: {
      en: input.titleEn.trim() || input.titleAr.trim(),
      ar: input.titleAr.trim() || input.titleEn.trim(),
    },
    organization: {
      en: input.orgEn.trim() || input.orgAr.trim() || 'Editable organization',
      ar: input.orgAr.trim() || input.orgEn.trim() || 'جهة قابلة للتعديل',
    },
    summary: {
      en: input.summaryEn.trim() || input.summaryAr.trim(),
      ar: input.summaryAr.trim() || input.summaryEn.trim(),
    },
    details: {
      en: input.summaryEn.trim() || input.summaryAr.trim(),
      ar: input.summaryAr.trim() || input.summaryEn.trim(),
    },
    documentUrl: safeUrl ?? '',
  };
}
