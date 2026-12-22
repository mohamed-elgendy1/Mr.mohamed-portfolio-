import type { ProjectCategoryMeta, SceneObjectId, SceneObjectMeta } from '../types/portfolio';

export const STUDIO_OBJECT_INDEX: Record<SceneObjectId, string> = {
  'presentation-board': '01',
  laptop: '02',
  'math-book': '03',
  character: '04',
  'treehouse-library': '05',
  documents: '06',
  'drawing-tools': '07',
};

export const SCENE_OBJECTS: SceneObjectMeta[] = [
  {
    id: 'character',
    destination: 'about',
    title: {
      en: 'About Me',
      ar: 'عني',
    },
    shortDescription: {
      en: 'Meet Mohamed Alaa — a Mathematics teacher, Professional STEM Diploma student, and educational technology creator.',
      ar: 'تعرّف على محمد علاء — معلم رياضيات، طالب دبلوم STEM المهني، ومبتكر محتوى تعليمي رقمي.',
    },
    overlayNote: {
      en: 'Editable biography · Teaching & EdTech vision',
      ar: 'سيرة ذاتية قابلة للتعديل · رؤية التدريس والتقنية',
    },
    tooltipAnchor: { xPct: 45, yPct: 46 },
    mobileOrder: 1,
  },
  {
    id: 'math-book',
    destination: 'mathematics',
    title: {
      en: 'Mathematics Book',
      ar: 'كتاب الرياضيات',
    },
    shortDescription: {
      en: 'Discover teaching principles, conceptual scaffolding, and an interactive quadratic function study connecting equations to visual intuition.',
      ar: 'اكتشف مبادئ التدريس والتدرج المفاهيمي واستكشافًا تفاعليًا للدالة التربيعية يربط المعادلات بالحدس البصري.',
    },
    overlayNote: {
      en: 'Mathematics Teaching Profile · Interactive f(x)',
      ar: 'ملف تدريس الرياضيات · استكشاف تفاعلي للدالة f(x)',
    },
    tooltipAnchor: { xPct: 18, yPct: 74 },
    mobileOrder: 2,
  },
  {
    id: 'laptop',
    destination: 'ai-technology',
    title: {
      en: 'Laptop',
      ar: 'الحاسوب المحمول',
    },
    shortDescription: {
      en: 'See how AI tools, NotebookLM, Google AI Studio, and Canvas LMS support clearer explanations, visual assets, and interactive lessons.',
      ar: 'تعرّف على كيفية توظيف أدوات الذكاء الاصطناعي و NotebookLM و Google AI Studio و Canvas LMS لبناء دروس أوضح وتفاعلية.',
    },
    overlayNote: {
      en: 'AI & Technology · Interactive platforms',
      ar: 'الذكاء الاصطناعي والتكنولوجيا · منصات تفاعلية',
    },
    tooltipAnchor: { xPct: 15, yPct: 48 },
    mobileOrder: 3,
  },
  {
    id: 'drawing-tools',
    destination: 'design-gallery',
    defaultCategory: 'canva-designs',
    title: {
      en: 'Camera & Design Tools',
      ar: 'الكاميرا وأدوات التصميم',
    },
    shortDescription: {
      en: 'Visual design templates, Canva educational lessons, photography & AI imagery, and interactive game-based learning layouts.',
      ar: 'قوالب التصميم البصري ودروس Canva التعليمية والصور والتصاميم البصرية والألعاب التعليمية المنظّمة بعناية.',
    },
    overlayNote: {
      en: 'Creative Design Gallery · Canva & Visuals',
      ar: 'معرض التصميم الإبداعي · Canva والوسائط البصرية',
    },
    tooltipAnchor: { xPct: 42, yPct: 84 },
    mobileOrder: 4,
  },
  {
    id: 'presentation-board',
    destination: 'presentations',
    defaultCategory: 'presentations',
    title: {
      en: 'Presentation Board',
      ar: 'لوحة العروض',
    },
    shortDescription: {
      en: 'Classroom-ready slide decks and structured visual stories crafted to pace mathematical concepts clearly.',
      ar: 'شرائح جاهزة للصف وقصص بصرية منظمة تساعد على تقديم المفاهيم الرياضية بإيقاع واضح.',
    },
    overlayNote: {
      en: 'Presentations · Visual storytelling',
      ar: 'العروض التقديمية · السرد البصري',
    },
    tooltipAnchor: { xPct: 18, yPct: 24 },
    mobileOrder: 5,
  },
  {
    id: 'treehouse-library',
    destination: 'projects',
    title: {
      en: 'Oak Tree Library',
      ar: 'مكتبة الشجرة',
    },
    shortDescription: {
      en: 'Explore organized project shelves spanning mathematics lessons, STEM Diploma coursework, research reports, visual design, presentations, and educational technology.',
      ar: 'استكشف أرفف المشاريع المنظّمة التي تشمل دروس الرياضيات ومساقات دبلوم STEM والأبحاث والتصميم البصري والعروض وتقنية التعليم.',
    },
    overlayNote: {
      en: 'Educational Projects · Indexed archive',
      ar: 'المشاريع التعليمية · أرشيف مفهرس',
    },
    tooltipAnchor: { xPct: 79, yPct: 22 },
    mobileOrder: 6,
  },
  {
    id: 'documents',
    destination: 'resources',
    defaultCategory: 'pdf-resources',
    title: {
      en: 'Satchel & Documents',
      ar: 'الحقيبة والملفات',
    },
    shortDescription: {
      en: 'An indexed folder drawer for PDF educational resources, worksheets, lesson guides, and study documentation.',
      ar: 'فهرس منظم للمجلدات وملفات PDF التعليمية وأوراق العمل والأدلة الإرشادية ووثائق الدراسة.',
    },
    overlayNote: {
      en: 'Resources & Files · PDF sheets & guides',
      ar: 'الموارد والملفات · أوراق PDF وأدلة منظمة',
    },
    tooltipAnchor: { xPct: 33, yPct: 68 },
    mobileOrder: 7,
  },
];

export const PROJECT_CATEGORIES: ProjectCategoryMeta[] = [
  {
    id: 'math-lessons',
    shortLabel: 'Math Lessons',
    label: { en: 'Math Lessons', ar: 'دروس الرياضيات' },
    description: {
      en: 'STEM high school mathematics lesson plans, modeling activities, and bilingual glossaries.',
      ar: 'خطط دروس الرياضيات لمدارس STEM، وأنشطة النمذجة، وقواميس المصطلحات ثنائية اللغة.',
    },
    accentColor: '#65A30D',
  },
  {
    id: 'stem-diploma',
    shortLabel: 'STEM Diploma',
    label: { en: 'STEM Diploma', ar: 'دبلوم STEM' },
    description: {
      en: 'Professional STEM Diploma essays, school comparisons, and documented field visits to Minya STEM School.',
      ar: 'مقالات وتقارير الدبلوم المهني في STEM والمقارنات التربوية والزيارات الميدانية الموثّقة.',
    },
    accentColor: '#2563EB',
  },
  {
    id: 'research',
    shortLabel: 'Research',
    label: { en: 'Research & Reports', ar: 'الأبحاث والتقارير' },
    description: {
      en: 'Structured educational research reports and analytical papers with cited academic references.',
      ar: 'أبحاث تربوية وتقارير تحليلية موثّقة بالمراجع الأكاديمية.',
    },
    accentColor: '#7C3AED',
  },
  {
    id: 'nearpod',
    shortLabel: 'Nearpod',
    label: { en: 'Nearpod', ar: 'Nearpod' },
    description: {
      en: 'Interactive classroom lessons with live polls, formative checks, and collaborative boards.',
      ar: 'دروس صفية تفاعلية تتضمن استطلاعات فورية وأسئلة تقويم تكويني ولوحات تعاونية.',
    },
    accentColor: '#FF8340',
  },
  {
    id: 'canva-designs',
    shortLabel: 'Canva Designs',
    label: { en: 'Canva Designs', ar: 'تصاميم Canva' },
    description: {
      en: 'Educational posters, infographics, visual anchors, and concept summary sheets.',
      ar: 'ملصقات تعليمية وإنفوجرافيك ومرتكزات بصرية وملخصات للمفاهيم.',
    },
    accentColor: '#F59E6B',
  },
  {
    id: 'canva-lessons',
    shortLabel: 'Canva Educational Lessons',
    label: { en: 'Canva Educational Lessons', ar: 'دروس Canva التعليمية' },
    description: {
      en: 'Guided multi-slide interactive lessons built visually for classroom instruction.',
      ar: 'دروس تفاعلية متعددة الشرائح مصممة بصريًا للشرح والتفاعل الصفي.',
    },
    accentColor: '#A8A8A8',
  },
  {
    id: 'canva-games',
    shortLabel: 'Canva Educational Games',
    label: { en: 'Canva Educational Games', ar: 'ألعاب Canva التعليمية' },
    description: {
      en: 'Playful review challenges, quizzes, and interactive practice decks designed in Canva.',
      ar: 'تحديات مراجعة تفاعلية واختبارات وأنشطة قائمة على اللعب مصممة في Canva.',
    },
    accentColor: '#FF8340',
  },
  {
    id: 'notebooklm',
    shortLabel: 'NotebookLM',
    label: { en: 'NotebookLM', ar: 'NotebookLM' },
    description: {
      en: 'Source-grounded study guides, audio briefings, and structured research synthesis.',
      ar: 'أدلة دراسية مستندة إلى المصادر وملخصات صوتية وتنظيم معرفي منظم.',
    },
    accentColor: '#C4C4C4',
  },
  {
    id: 'google-ai-studio',
    shortLabel: 'Google AI Studio',
    label: { en: 'Google AI Studio', ar: 'Google AI Studio' },
    description: {
      en: 'Interactive web prototypes, learning explorers, and structured prompt workflows.',
      ar: 'نماذج ويب تفاعلية ومستكشفات تعليمية ومسارات عمل منظمة للأوامر.',
    },
    accentColor: '#FF8340',
  },
  {
    id: 'canvas-lms',
    shortLabel: 'Canvas LMS',
    label: { en: 'Canvas LMS', ar: 'Canvas LMS' },
    description: {
      en: 'Course modules, assignment rubrics, and organized digital classroom pathways.',
      ar: 'وحدات دراسية ومعايير تقييم ومسارات رقمية منظمة للمقررات.',
    },
    accentColor: '#A8A8A8',
  },
  {
    id: 'presentations',
    shortLabel: 'Presentations',
    label: { en: 'Presentations', ar: 'العروض التقديمية' },
    description: {
      en: 'Visual teaching decks built to clarify progression from intuition to formal reasoning.',
      ar: 'عروض تقديمية تعليمية تنقل المتعلم بسلاسة من الفهم الحسي إلى البرهان الرياضي.',
    },
    accentColor: '#F59E6B',
  },
  {
    id: 'pdf-resources',
    shortLabel: 'PDF Educational Resources',
    label: { en: 'PDF Educational Resources', ar: 'موارد PDF التعليمية' },
    description: {
      en: 'Printable worksheets, revision booklets, and annotated mathematics reference sheets.',
      ar: 'أوراق عمل قابلة للطباعة وكتيبات مراجعة ومراجع رياضيات مشروحة.',
    },
    accentColor: '#D4D4D4',
  },
];
