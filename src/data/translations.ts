import type { Language } from '../types/portfolio';

export interface Translations {
  brand: string;
  tagline: string;
  nav: {
    world: string;
    projects: string;
    about: string;
    resources: string;
    home: string;
    languageToggle: string;
    languageToggleAria: string;
    searchPlaceholder: string;
    searchAria: string;
    noSearchResults: string;
    switchToNight: string;
    switchToDay: string;
    nightLabel: string;
    dayLabel: string;
  };
  world: {
    heroTitle: string;
    heroSubtitle: string;
    exploreHint: string;
    objectsLabel: string;
    openObjectPrefix: string;
    sceneAriaLabel: string;
    viewAllProjects: string;
  };
  game: {
    objective: string;
    objectiveComplete: string;
    hint: string;
    hintAllFound: string;
    menu: string;
    discoveredLabel: string;
    menuTitle: string;
    menuSubtitle: string;
    menuLandmarks: string;
    menuSections: string;
    resetProgress: string;
    discoveredTag: string;
  };
  overlay: {
    exploreMore: string;
    close: string;
    previewLabel: string;
    destinationLabel: string;
  };
  status: {
    template: string;
    draft: string;
    published: string;
    awaitingContent: string;
    unconfiguredLink: string;
  };
  projects: {
    title: string;
    subtitle: string;
    allCategories: string;
    searchPlaceholder: string;
    searchLabel: string;
    addDraft: string;
    newDraftTitleEn: string;
    newDraftTitleAr: string;
    newDraftCategory: string;
    createDraft: string;
    cancel: string;
    emptyTitle: string;
    emptySubtitle: string;
    clearFilters: string;
    showingCount: string;
    openDetail: string;
    backToProjects: string;
  };
  detail: {
    overview: string;
    objectives: string;
    tools: string;
    steps: string;
    finalProduct: string;
    mediaEvidence: string;
    externalLinks: string;
    reflection: string;
    editProject: string;
    saveChanges: string;
    cancelEdit: string;
    noLinksYet: string;
    noMediaYet: string;
    addLinkLabel: string;
    addLinkUrl: string;
    addLinkButton: string;
    removeLink: string;
    statusLabel: string;
    titleLabel: string;
    summaryLabel: string;
    overviewLabel: string;
    finalProductLabel: string;
    reflectionLabel: string;
    objectivesHint: string;
    stepsHint: string;
    toolsHint: string;
    savedNotice: string;
  };
  about: {
    title: string;
    subtitle: string;
    editBiography: string;
    saveBiography: string;
    cancel: string;
    nameLabel: string;
    roleLabel: string;
    bioLabel: string;
    pillarsTitle: string;
    pillarMathTitle: string;
    pillarMathBody: string;
    pillarStemTitle: string;
    pillarStemBody: string;
    pillarEdtechTitle: string;
    pillarEdtechBody: string;
    pillarDesignTitle: string;
    pillarDesignBody: string;
    portraitCaption: string;
    savedNotice: string;
    resetData: string;
    resetConfirm: string;
  };
  sections: {
    mathTitle: string;
    mathSubtitle: string;
    mathPhilosophyHeading: string;
    mathSandboxHeading: string;
    mathSandboxDesc: string;
    mathResetCurve: string;
    mathBrowseProjects: string;
    aiTitle: string;
    aiSubtitle: string;
    aiApproachHeading: string;
    aiWorkflowTitle: string;
    aiBrowseProjects: string;
    designTitle: string;
    designSubtitle: string;
    designApproachHeading: string;
    designBrowseProjects: string;
    presentationsTitle: string;
    presentationsSubtitle: string;
    presentationsApproachHeading: string;
    presentationsBrowseProjects: string;
    resourcesTitle: string;
    resourcesSubtitle: string;
    resourcesEmptyLink: string;
    resourcesOpenFile: string;
    storageNote: string;
    relatedCategoryHeading: string;
  };
  footer: {
    copyright: string;
    returnToWorld: string;
    exploreProjects: string;
    aboutOwner: string;
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    brand: 'Mohamed Alaa',
    tagline: 'Mathematics · STEM · Educational Technology',
    nav: {
      world: 'Studio',
      projects: 'Projects',
      about: 'About',
      resources: 'Resources',
      home: 'Home',
      languageToggle: 'ع',
      languageToggleAria: 'Switch language to Arabic',
      searchPlaceholder: 'Search studio, projects, tools...',
      searchAria: 'Search Mohamed Alaa portfolio',
      noSearchResults: 'No matching items found.',
      switchToNight: 'Switch to night mode',
      switchToDay: 'Switch to day mode',
      nightLabel: 'Night',
      dayLabel: 'Day',
    },
    world: {
      heroTitle: 'A calm studio where mathematics, design, and learning technology meet.',
      heroSubtitle:
        'Select any object inside the studio to open its overview, teaching profile, or project shelf.',
      exploreHint: 'Click or press Tab to explore all 7 spaces',
      objectsLabel: 'Interactive areas',
      openObjectPrefix: 'Open',
      sceneAriaLabel: 'Interactive architectural study studio with seven clickable destinations',
      viewAllProjects: 'Browse project shelf',
    },
    game: {
      objective: 'Explore all 7 interactive destinations in the studio.',
      objectiveComplete: 'All 7 destinations explored.',
      hint: 'Hint',
      hintAllFound: 'Complete',
      menu: 'Index',
      discoveredLabel: 'Explored',
      menuTitle: 'Studio Index',
      menuSubtitle: 'Navigate directly to any destination or portfolio section.',
      menuLandmarks: 'Studio Destinations',
      menuSections: 'Sections',
      resetProgress: 'Reset progress',
      discoveredTag: 'Visited',
    },
    overlay: {
      exploreMore: 'Explore More',
      close: 'Close',
      previewLabel: 'Chapter Preview',
      destinationLabel: 'Destination',
    },
    status: {
      template: 'Editable template',
      draft: 'Draft',
      published: 'Documented',
      awaitingContent: 'Awaiting your project details',
      unconfiguredLink: 'Link not added yet',
    },
    projects: {
      title: 'Educational Projects',
      subtitle:
        'Curated real works across math lessons, STEM Diploma coursework, research reports, presentations, visual design, brand identity, and interactive simulations.',
      allCategories: 'All Categories',
      searchPlaceholder: 'Search projects or tools...',
      searchLabel: 'Search projects',
      addDraft: 'Add Project Draft',
      newDraftTitleEn: 'Title (English)',
      newDraftTitleAr: 'Title (Arabic)',
      newDraftCategory: 'Category',
      createDraft: 'Create Draft',
      cancel: 'Cancel',
      emptyTitle: 'No matching projects found',
      emptySubtitle: 'Try clearing your search query or choosing a different category.',
      clearFilters: 'Clear filters',
      showingCount: 'Showing',
      openDetail: 'Open project',
      backToProjects: 'Back to Projects',
    },
    detail: {
      overview: 'Project Overview',
      objectives: 'Purpose & Learning Objectives',
      tools: 'Tools Used',
      steps: 'Implementation Steps',
      finalProduct: 'Final Product',
      mediaEvidence: 'Images & Video Evidence',
      externalLinks: 'External Project Links',
      reflection: 'Personal Reflection',
      editProject: 'Edit Project',
      saveChanges: 'Save Changes',
      cancelEdit: 'Cancel',
      noLinksYet:
        'No external project link has been added yet. Use Edit Project when you are ready to attach a real link.',
      noMediaYet:
        'No images or video evidence uploaded yet. Replace this slot with your own lesson captures or screen recordings.',
      addLinkLabel: 'Link label',
      addLinkUrl: 'https://...',
      addLinkButton: 'Add link',
      removeLink: 'Remove',
      statusLabel: 'Status',
      titleLabel: 'Project title',
      summaryLabel: 'Short summary',
      overviewLabel: 'Project overview',
      finalProductLabel: 'Final product description',
      reflectionLabel: 'Personal reflection',
      objectivesHint: 'Learning objectives (one per line)',
      stepsHint: 'Implementation steps (one per line)',
      toolsHint: 'Tools used (comma separated)',
      savedNotice: 'Changes saved locally.',
    },
    about: {
      title: 'About Me',
      subtitle: 'Educator, lifelong learner, and creator of thoughtful digital learning experiences.',
      editBiography: 'Edit Biography',
      saveBiography: 'Save Biography',
      cancel: 'Cancel',
      nameLabel: 'Portfolio Owner Name',
      roleLabel: 'Headline Role',
      bioLabel: 'Biography',
      pillarsTitle: 'Focus Areas',
      pillarMathTitle: 'Mathematics Teaching',
      pillarMathBody:
        'Designing clear, structured mathematics explanations that connect abstract notation with visual intuition.',
      pillarStemTitle: 'Professional STEM Diploma',
      pillarStemBody:
        'Pursuing interdisciplinary inquiry connecting science, technology, engineering, and mathematics in classroom practice.',
      pillarEdtechTitle: 'Educational Technology & AI',
      pillarEdtechBody:
        'Crafting educational designs, presentations, images, and videos with modern AI tools to support active learning.',
      pillarDesignTitle: 'Interactive Experiences',
      pillarDesignBody:
        'Exploring ways to turn lessons, worksheets, and study guides into calm, engaging interactive spaces.',
      portraitCaption: 'Mohamed Alaa — Studio Portrait',
      savedNotice: 'Biography saved locally.',
      resetData: 'Reset sample templates',
      resetConfirm: 'Click again to confirm reset',
    },
    sections: {
      mathTitle: 'Mathematics Teaching Profile',
      mathSubtitle:
        'Clarity before speed: bridging formal mathematical notation with visual intuition and guided exploration.',
      mathPhilosophyHeading: 'Teaching Approach',
      mathSandboxHeading: 'Interactive Function Study',
      mathSandboxDesc:
        'Adjust the coefficients below to observe how a quadratic curve transforms across the coordinate plane.',
      mathResetCurve: 'Reset values',
      mathBrowseProjects: 'Explore mathematics & lesson shelves',
      aiTitle: 'AI & Technology',
      aiSubtitle:
        'Using generative AI and modern web platforms thoughtfully to prepare clearer explanations, visuals, and interactive activities.',
      aiApproachHeading: 'Workflow & Philosophy',
      aiWorkflowTitle: 'Tools & Platforms Explored',
      aiBrowseProjects: 'Open AI & platform projects',
      designTitle: 'Creative Design Gallery',
      designSubtitle:
        'A curated space for educational designs, visual worksheets, Canva lessons, and game-based learning assets.',
      designApproachHeading: 'Design Language',
      designBrowseProjects: 'View Canva design shelves',
      presentationsTitle: 'Presentations',
      presentationsSubtitle:
        'Structured slide decks and visual lesson narratives crafted for classroom clarity and pacing.',
      presentationsApproachHeading: 'How Decks Are Structured',
      presentationsBrowseProjects: 'Browse presentation projects',
      resourcesTitle: 'Resources & Files',
      resourcesSubtitle:
        'Organized folder index for downloadable PDF sheets, guides, and lesson documentation.',
      resourcesEmptyLink: 'File link pending upload',
      resourcesOpenFile: 'Open resource',
      storageNote: 'Edits persist in this browser and are structured for future Firebase sync.',
      relatedCategoryHeading: 'Related Project Shelves',
    },
    footer: {
      copyright: 'Mohamed Alaa · Mathematics, STEM & Educational Technology',
      returnToWorld: 'Studio',
      exploreProjects: 'Projects',
      aboutOwner: 'About',
    },
  },
  ar: {
    brand: 'Mohamed Alaa',
    tagline: 'رياضيات · STEM · تكنولوجيا التعليم',
    nav: {
      world: 'الاستوديو',
      projects: 'المشاريع',
      about: 'عني',
      resources: 'الموارد',
      home: 'الرئيسية',
      languageToggle: 'en',
      languageToggleAria: 'تبديل اللغة إلى الإنجليزية',
      searchPlaceholder: 'ابحث في الاستوديو أو المشاريع أو الأدوات...',
      searchAria: 'البحث في معرض Mohamed Alaa',
      noSearchResults: 'لا توجد نتائج مطابقة.',
      switchToNight: 'التبديل إلى الوضع الليلي',
      switchToDay: 'التبديل إلى الوضع النهاري',
      nightLabel: 'ليل',
      dayLabel: 'نهار',
    },
    world: {
      heroTitle: 'مساحة هادئة تلتقي فيها الرياضيات والتصميم وتكنولوجيا التعليم.',
      heroSubtitle:
        'اختر أي عنصر داخل الاستوديو لفتح نبذته أو ملف التدريس أو رف المشاريع المرتبط به.',
      exploreHint: 'انقر أو استخدم مفتاح Tab لاستكشاف المساحات السبعة',
      objectsLabel: 'المساحات التفاعلية',
      openObjectPrefix: 'فتح',
      sceneAriaLabel: 'مشهد استوديو معماري تفاعلي يحتوي على سبع وجهات قابلة للنقر',
      viewAllProjects: 'تصفح رف المشاريع',
    },
    game: {
      objective: 'استكشف الوجهات السبعة التفاعلية داخل الاستوديو.',
      objectiveComplete: 'تم استكشاف جميع الوجهات السبعة.',
      hint: 'تلميح',
      hintAllFound: 'مكتمل',
      menu: 'الفهرس',
      discoveredLabel: 'تم استكشاف',
      menuTitle: 'فهرس الاستوديو',
      menuSubtitle: 'انتقل مباشرة إلى أي وجهة أو قسم داخل المعرض.',
      menuLandmarks: 'وجهات الاستوديو',
      menuSections: 'الأقسام',
      resetProgress: 'إعادة ضبط التقدم',
      discoveredTag: 'تمت الزيارة',
    },
    overlay: {
      exploreMore: 'استكشف المزيد',
      close: 'إغلاق',
      previewLabel: 'معاينة الفصل',
      destinationLabel: 'الوجهة',
    },
    status: {
      template: 'قالب قابل للتعديل',
      draft: 'مسودة',
      published: 'موثّق',
      awaitingContent: 'بانتظار إضافة تفاصيل مشروعك',
      unconfiguredLink: 'لم يُضف الرابط بعد',
    },
    projects: {
      title: 'المشاريع التعليمية',
      subtitle:
        'أعمال حقيقية مفهرسة تشمل دروس الرياضيات، وأعمال دبلوم STEM، والأبحاث والتقارير، والعروض والملصقات، والتصميم والهوية البصرية، والمحاكاة التفاعلية.',
      allCategories: 'جميع الفئات',
      searchPlaceholder: 'ابحث في المشاريع أو الأدوات...',
      searchLabel: 'البحث في المشاريع',
      addDraft: 'إضافة مسودة مشروع',
      newDraftTitleEn: 'العنوان (بالإنجليزية)',
      newDraftTitleAr: 'العنوان (بالعربية)',
      newDraftCategory: 'الفئة',
      createDraft: 'إنشاء المسودة',
      cancel: 'إلغاء',
      emptyTitle: 'لم يتم العثور على مشاريع مطابقة',
      emptySubtitle: 'جرّب مسح نص البحث أو اختيار فئة أخرى.',
      clearFilters: 'إعادة ضبط الفلاتر',
      showingCount: 'عرض',
      openDetail: 'فتح المشروع',
      backToProjects: 'العودة إلى المشاريع',
    },
    detail: {
      overview: 'نظرة عامة على المشروع',
      objectives: 'الهدف ومخرجات التعلم',
      tools: 'الأدوات المستخدمة',
      steps: 'خطوات التنفيذ',
      finalProduct: 'المنتج النهائي',
      mediaEvidence: 'الصور والفيديو التوثيقي',
      externalLinks: 'الروابط الخارجية للمشروع',
      reflection: 'التأمل الشخصي',
      editProject: 'تعديل المشروع',
      saveChanges: 'حفظ التغييرات',
      cancelEdit: 'إلغاء',
      noLinksYet:
        'لم تتم إضافة رابط خارجي لهذا المشروع بعد. استخدم زر «تعديل المشروع» لإضافة رابط حقيقي عند جاهزيته.',
      noMediaYet:
        'لم يتم إرفاق صور أو فيديوهات بعد. يمكنك استبدال هذه المساحة بلقطات درسك أو تسجيلات الشاشة.',
      addLinkLabel: 'عنوان الرابط',
      addLinkUrl: 'https://...',
      addLinkButton: 'إضافة رابط',
      removeLink: 'حذف',
      statusLabel: 'الحالة',
      titleLabel: 'عنوان المشروع',
      summaryLabel: 'ملخص قصير',
      overviewLabel: 'نظرة عامة',
      finalProductLabel: 'وصف المنتج النهائي',
      reflectionLabel: 'التأمل الشخصي',
      objectivesHint: 'أهداف التعلم (هدف واحد في كل سطر)',
      stepsHint: 'خطوات التنفيذ (خطوة واحدة في كل سطر)',
      toolsHint: 'الأدوات المستخدمة (مفصولة بفاصلة)',
      savedNotice: 'تم حفظ التغييرات محليًا.',
    },
    about: {
      title: 'عني',
      subtitle: 'معلم رياضيات ومتعلم شغوف وصانع لتجارب تعليمية رقمية متقنة.',
      editBiography: 'تعديل السيرة الذاتية',
      saveBiography: 'حفظ السيرة الذاتية',
      cancel: 'إلغاء',
      nameLabel: 'اسم صاحب المعرض',
      roleLabel: 'المسمى التعريفي',
      bioLabel: 'السيرة الذاتية',
      pillarsTitle: 'مجالات التركيز',
      pillarMathTitle: 'تدريس الرياضيات',
      pillarMathBody:
        'بناء شروحات واضحة ومنظمة تربط الرموز الرياضية المجردة بالحدس البصري والفهم العميق.',
      pillarStemTitle: 'دبلوم STEM المهني',
      pillarStemBody:
        'دراسة متعددة التخصصات تربط العلوم والتكنولوجيا والهندسة والرياضيات داخل الممارسة الصفية.',
      pillarEdtechTitle: 'تكنولوجيا التعليم والذكاء الاصطناعي',
      pillarEdtechBody:
        'إعداد التصاميم والعروض والصور ومقاطع الفيديو التعليمية باستخدام أدوات الذكاء الاصطناعي لدعم التعلم النشط.',
      pillarDesignTitle: 'التجارب التعليمية التفاعلية',
      pillarDesignBody:
        'استكشاف أساليب تحويل الدروس وأوراق العمل والأدلة التعليمية إلى مساحات تفاعلية هادئة وجذابة.',
      portraitCaption: 'Mohamed Alaa — بورتريه الاستوديو',
      savedNotice: 'تم حفظ السيرة الذاتية محليًا.',
      resetData: 'إعادة ضبط القوالب النموذجية',
      resetConfirm: 'انقر مرة أخرى لتأكيد الإعادة',
    },
    sections: {
      mathTitle: 'ملف تدريس الرياضيات',
      mathSubtitle:
        'الوضوح قبل السرعة: ربط الصياغة الرياضية الرسمية بالتمثيل البصري والاستكشاف الموجه.',
      mathPhilosophyHeading: 'منهجية التدريس',
      mathSandboxHeading: 'استكشاف تفاعلي للدالة التربيعية',
      mathSandboxDesc:
        'عدّل المعاملات أدناه لملاحظة تغيّر شكل القطع المكافئ على المستوى الإحداثي.',
      mathResetCurve: 'إعادة القيم',
      mathBrowseProjects: 'تصفح مشاريع الرياضيات والدروس',
      aiTitle: 'الذكاء الاصطناعي والتكنولوجيا',
      aiSubtitle:
        'توظيف الذكاء الاصطناعي والمنصات الرقمية الحديثة بوعي لإعداد شروحات أوضح ومواد بصرية وتفاعلية.',
      aiApproachHeading: 'منهجية العمل والرؤية',
      aiWorkflowTitle: 'الأدوات والمنصات التعليمية',
      aiBrowseProjects: 'فتح مشاريع الذكاء الاصطناعي والمنصات',
      designTitle: 'معرض التصميم الإبداعي',
      designSubtitle:
        'مساحة منتقاة للتصاميم التعليمية وأوراق العمل البصرية ودروس Canva والألعاب التعليمية.',
      designApproachHeading: 'اللغة البصرية',
      designBrowseProjects: 'عرض أرفف تصاميم Canva',
      presentationsTitle: 'العروض التقديمية',
      presentationsSubtitle:
        'شرائح منظمة وسرد بصري للدروس مصمم لوضوح الفكرة وإيقاع الحصة.',
      presentationsApproachHeading: 'طريقة بناء العروض',
      presentationsBrowseProjects: 'تصفح مشاريع العروض التقديمية',
      resourcesTitle: 'الموارد والملفات',
      resourcesSubtitle:
        'فهرس منظم للمجلدات وملفات PDF التعليمية والأدلة والوثائق الصفية.',
      resourcesEmptyLink: 'رابط الملف بانتظار الرفع',
      resourcesOpenFile: 'فتح المورد',
      storageNote: 'تُحفظ التعديلات في هذا المتصفح وهي مهيأة للربط المستقبلي مع Firebase.',
      relatedCategoryHeading: 'أرفف المشاريع المرتبطة',
    },
    footer: {
      copyright: 'Mohamed Alaa · رياضيات · STEM · تكنولوجيا التعليم',
      returnToWorld: 'الاستوديو',
      exploreProjects: 'المشاريع',
      aboutOwner: 'عني',
    },
  },
};
