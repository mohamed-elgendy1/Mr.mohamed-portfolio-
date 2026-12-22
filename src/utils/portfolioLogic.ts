import type {
  BilingualText,
  Language,
  ProjectCategoryId,
  ProjectItem,
} from '../types/portfolio';

export function pickText(text: BilingualText, lang: Language): string {
  return text[lang] || text.en || text.ar;
}

export function filterProjects(
  projects: ProjectItem[],
  category: ProjectCategoryId | 'all',
  query: string,
  lang: Language
): ProjectItem[] {
  const normalized = query.trim().toLowerCase();

  return projects.filter((project) => {
    const matchesCategory = category === 'all' || project.category === category;
    if (!matchesCategory) {
      return false;
    }

    if (!normalized) {
      return true;
    }

    const haystack = [
      project.title[lang],
      project.title.en,
      project.title.ar,
      project.summary[lang],
      project.overview[lang],
      project.category,
      ...project.tools,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalized);
  });
}

export function countProjectsByCategory(
  projects: ProjectItem[]
): Record<string, number> {
  const counts: Record<string, number> = { all: projects.length };
  for (const project of projects) {
    counts[project.category] = (counts[project.category] || 0) + 1;
  }
  return counts;
}

export function sanitizeExternalUrl(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) {
    return null;
  }
  // Allow safe root-relative asset paths (e.g., uploaded PDFs and images in public/assets)
  if (
    trimmed.startsWith('/assets/') &&
    !trimmed.startsWith('//') &&
    !trimmed.includes('..') &&
    !trimmed.includes('\\')
  ) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function parseLines(input: string): string[] {
  return input
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}

export function parseToolsList(input: string): string[] {
  return input
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

export function createDraftProject(
  id: string,
  category: ProjectCategoryId,
  titleEn: string,
  titleAr: string,
  updatedAt: string
): ProjectItem {
  const cleanEn = titleEn.trim();
  const cleanAr = titleAr.trim() || cleanEn;

  return {
    id,
    category,
    status: 'draft',
    title: {
      en: cleanEn,
      ar: cleanAr,
    },
    summary: {
      en: 'New project draft — open Edit Project to document goals, steps, and links.',
      ar: 'مسودة مشروع جديدة — افتح «تعديل المشروع» لتوثيق الأهداف والخطوات والروابط.',
    },
    overview: {
      en: '',
      ar: '',
    },
    objectives: [],
    tools: [],
    steps: [],
    finalProduct: {
      en: '',
      ar: '',
    },
    mediaEvidence: [],
    externalLinks: [],
    reflection: {
      en: '',
      ar: '',
    },
    updatedAt,
  };
}

/**
 * Computes sample points for f(x) = a*x^2 + b*x + c across [-5, 5]
 * for the interactive Mathematics Teaching Profile sandbox.
 */
export function computeQuadraticPoints(
  a: number,
  b: number,
  c: number,
  steps = 60
): Array<{ x: number; y: number }> {
  const points: Array<{ x: number; y: number }> = [];
  const minX = -5;
  const maxX = 5;
  for (let i = 0; i <= steps; i += 1) {
    const x = minX + ((maxX - minX) * i) / steps;
    const y = a * x * x + b * x + c;
    points.push({ x, y });
  }
  return points;
}

export function formatQuadraticEquation(a: number, b: number, c: number): string {
  const fmt = (n: number) => (Number.isInteger(n) ? `${n}` : n.toFixed(1));
  const parts: string[] = [];

  if (Math.abs(a) > 0.001) {
    if (a === 1) parts.push('x²');
    else if (a === -1) parts.push('-x²');
    else parts.push(`${fmt(a)}x²`);
  }

  if (Math.abs(b) > 0.001) {
    const absB = Math.abs(b);
    const term = absB === 1 ? 'x' : `${fmt(absB)}x`;
    if (parts.length === 0) parts.push(b < 0 ? `-${term}` : term);
    else parts.push(b < 0 ? `- ${term}` : `+ ${term}`);
  }

  if (Math.abs(c) > 0.001 || parts.length === 0) {
    const absC = Math.abs(c);
    if (parts.length === 0) parts.push(fmt(c));
    else parts.push(c < 0 ? `- ${fmt(absC)}` : `+ ${fmt(absC)}`);
  }

  return `f(x) = ${parts.join(' ')}`;
}
