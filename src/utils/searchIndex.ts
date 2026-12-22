import { SCENE_OBJECTS } from '../data/sceneObjects';
import type {
  Language,
  ProjectItem,
  ResourceTemplate,
  SceneObjectId,
  SectionView,
} from '../types/portfolio';
import type { SimRoomId } from './simulationLogic';

export type PortfolioTopicAction =
  | { type: 'section'; view: SectionView }
  | { type: 'room'; roomId: SimRoomId }
  | { type: 'object'; objectId: SceneObjectId }
  | { type: 'project'; projectId: string }
  | { type: 'contact' };

export interface PortfolioSearchResult {
  id: string;
  kind: 'section' | 'object' | 'project' | 'resource';
  title: string;
  subtitle: string;
  action: PortfolioTopicAction;
}

interface StaticSectionEntry {
  id: string;
  title: { en: string; ar: string };
  subtitle: { en: string; ar: string };
  keywords: string;
  action: PortfolioTopicAction;
}

export const PORTFOLIO_SECTIONS: StaticSectionEntry[] = [
  {
    id: 'sec-math',
    title: { en: 'Mathematics', ar: 'الرياضيات' },
    subtitle: {
      en: 'Teaching profile, geometry chalkboard & math sketchbook',
      ar: 'ملف التدريس وسبورة الهندسة ودفتر الرياضيات',
    },
    keywords: 'mathematics math geometry algebra calculus equations quadratic functions ma.1.06 ma.1.07 trigonometry glossary رياضيات هندسة جبر مثلثات قاموس دروس',
    action: { type: 'section', view: 'mathematics' },
  },
  {
    id: 'sec-design',
    title: { en: 'Design Gallery', ar: 'معرض التصميم' },
    subtitle: {
      en: 'Canva visuals, classroom posters & illustrated media',
      ar: 'تصاميم Canva والملصقات الصفية والوسائط البصرية',
    },
    keywords: 'design gallery canva visual poster infographic camera photography تصميم معرض كاميرا',
    action: { type: 'section', view: 'design-gallery' },
  },
  {
    id: 'sec-presentations',
    title: { en: 'Presentations', ar: 'العروض التقديمية' },
    subtitle: {
      en: 'Slide decks, lesson narratives & storyboard easel',
      ar: 'شرائح الدروس والسرد البصري ولوحة العروض',
    },
    keywords: 'presentations slides deck storyboard easel nearpod عروض تقديمية شرائح',
    action: { type: 'section', view: 'presentations' },
  },
  {
    id: 'sec-stem',
    title: { en: 'STEM Education', ar: 'تعليم STEM' },
    subtitle: {
      en: 'Professional STEM Diploma, inquiry & interdisciplinary practice',
      ar: 'دبلوم STEM المهني والتعلم القائم على الاستقصاء',
    },
    keywords: 'stem education science technology engineering mathematics diploma inquiry minya elmenya field visit mostafa khalil marwa shehata hala ismail ستيم تعليم دبلوم المنيا زيارة ميدانية',
    action: { type: 'section', view: 'about' },
  },
  {
    id: 'sec-ai-tech',
    title: { en: 'AI & Technology', ar: 'الذكاء الاصطناعي والتكنولوجيا' },
    subtitle: {
      en: 'Google AI Studio, NotebookLM & interactive learning workflows',
      ar: 'Google AI Studio و NotebookLM وسير العمل التفاعلي',
    },
    keywords: 'ai technology artificial intelligence notebooklm studio simulation interactive laptop computer ذكاء اصطناعي تكنولوجيا حاسوب محاكاة تفاعلية',
    action: { type: 'section', view: 'ai-technology' },
  },
  {
    id: 'sec-edtech',
    title: { en: 'Educational Technology', ar: 'تكنولوجيا التعليم' },
    subtitle: {
      en: 'Canvas LMS, Nearpod & interactive classroom platforms',
      ar: 'Canvas LMS و Nearpod ومنصات التعلم التفاعلي',
    },
    keywords: 'educational technology edtech canvas lms nearpod games interactive تكنولوجيا التعليم منصات',
    action: { type: 'section', view: 'projects' },
  },
  {
    id: 'sec-library',
    title: { en: 'Digital Library', ar: 'المكتبة الرقمية' },
    subtitle: {
      en: 'PDF resources, worksheets, revision guides & archive',
      ar: 'ملفات PDF وأوراق العمل وأدلة المراجعة والأرشيف',
    },
    keywords: 'digital library resources pdf worksheets books documents archive esp english marwa shehata glossary sel مكتبة رقمية موارد كتب ملفات مرجع',
    action: { type: 'section', view: 'resources' },
  },
  {
    id: 'sec-about',
    title: { en: 'About Mohamed Alaa', ar: 'عن محمد علاء' },
    subtitle: {
      en: 'Biography, teaching philosophy & vision',
      ar: 'السيرة الذاتية وفلسفة التدريس والرؤية',
    },
    keywords: 'about mohamed alaa biography teacher profile عني سيرة ذاتية معلم محمد علاء',
    action: { type: 'section', view: 'about' },
  },
  {
    id: 'sec-contact',
    title: { en: 'Contact Us', ar: 'تواصل معنا' },
    subtitle: {
      en: 'Message draft & editable contact details',
      ar: 'مسودة رسالة وبيانات تواصل قابلة للتعديل',
    },
    keywords: 'contact email message reach connect تواصل بريد رسالة',
    action: { type: 'contact' },
  },
];

export function searchPortfolio(
  rawQuery: string,
  lang: Language,
  projects: ProjectItem[],
  resources: ResourceTemplate[],
  limit = 10
): PortfolioSearchResult[] {
  const q = rawQuery.trim().toLowerCase();
  if (!q) {
    // Return top curated portfolio sections when opening empty search for quick discovery
    return PORTFOLIO_SECTIONS.slice(0, 7).map((sec) => ({
      id: sec.id,
      kind: 'section',
      title: sec.title[lang],
      subtitle: sec.subtitle[lang],
      action: sec.action,
    }));
  }

  const hits: PortfolioSearchResult[] = [];

  for (const sec of PORTFOLIO_SECTIONS) {
    const hay = `${sec.title.en} ${sec.title.ar} ${sec.subtitle.en} ${sec.subtitle.ar} ${sec.keywords}`.toLowerCase();
    if (hay.includes(q)) {
      hits.push({
        id: sec.id,
        kind: 'section',
        title: sec.title[lang],
        subtitle: sec.subtitle[lang],
        action: sec.action,
      });
    }
  }

  for (const obj of SCENE_OBJECTS) {
    const hay = `${obj.title.en} ${obj.title.ar} ${obj.shortDescription.en} ${obj.shortDescription.ar}`.toLowerCase();
    if (hay.includes(q)) {
      hits.push({
        id: `obj-${obj.id}`,
        kind: 'object',
        title: obj.title[lang],
        subtitle: lang === 'ar' ? 'عنصر تفاعلي داخل الشقة' : 'Interactive room object',
        action: { type: 'object', objectId: obj.id },
      });
    }
  }

  for (const proj of projects) {
    const hay = `${proj.title.en} ${proj.title.ar} ${proj.summary.en} ${proj.summary.ar} ${proj.category} ${proj.tools.join(' ')}`.toLowerCase();
    if (hay.includes(q)) {
      hits.push({
        id: `proj-${proj.id}`,
        kind: 'project',
        title: proj.title[lang],
        subtitle: proj.tools.slice(0, 2).join(' · ') || proj.category,
        action: { type: 'project', projectId: proj.id },
      });
    }
  }

  for (const res of resources) {
    const hay = `${res.title.en} ${res.title.ar} ${res.description.en} ${res.description.ar} ${res.format}`.toLowerCase();
    if (hay.includes(q)) {
      hits.push({
        id: `res-${res.id}`,
        kind: 'resource',
        title: res.title[lang],
        subtitle: `${res.category[lang]} · ${res.format}`,
        action: { type: 'section', view: 'resources' },
      });
    }
  }

  return hits.slice(0, limit);
}
