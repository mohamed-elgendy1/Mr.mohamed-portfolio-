import type { PortfolioDataset } from '../types/portfolio';

export const CHARACTER_ARTWORK_PATH = '/assets/aistudio/IMG_________________f3d4a82a.jpg';

export const NOTEBOOKLM_COMIC_PDF_PATH = '/assets/aistudio/DOC-20261222-WA0009_5fe5b20d.pdf';
export const NOTEBOOKLM_VIDEO_PATH = '/assets/aistudio/VID-20261222-WA0008_fcd2a08a.mp4';

export const NOTEBOOKLM_LINKS = [
  {
    id: 'nb-1',
    url: 'https://notebooklm.link.google/CJRNMOVJ4klh',
    label: {
      en: 'NotebookLM 01 — Interactive Study Notebook',
      ar: 'NotebookLM 01 — دفتر دراسة تفاعلي',
    },
  },
  {
    id: 'nb-2',
    url: 'https://notebooklm.link.google/XhPEIBQOf6AO',
    label: {
      en: 'NotebookLM 02 — Guided Concept Notebook',
      ar: 'NotebookLM 02 — دفتر مفاهيم موجّه',
    },
  },
  {
    id: 'nb-3',
    url: 'https://notebooklm.link.google/Jkty70cIpP5g',
    label: {
      en: 'NotebookLM 03 — Visual Learning Notebook',
      ar: 'NotebookLM 03 — دفتر تعلّم بصري',
    },
  },
  {
    id: 'nb-4',
    url: 'https://notebooklm.link.google/M05vBegGZdHm',
    label: {
      en: 'NotebookLM 04 — STEM & EdTech Notebook',
      ar: 'NotebookLM 04 — دفتر STEM وتكنولوجيا التعليم',
    },
  },
] as const;

export const GEMINI_CANVAS_LINKS = [
  {
    id: 'gc-1',
    url: 'https://g.co/gemini/share/f63ca30c352b019481e887b1b9b5c41c',
    label: {
      en: 'Gemini Canvas 01 — Interactive Creation',
      ar: 'العمل الأول — Gemini Canvas',
    },
  },
  {
    id: 'gc-2',
    url: 'https://g.co/gemini/share/292d4c60995021fab7a6993ae0021e0d',
    label: {
      en: 'Gemini Canvas 02 — Interactive Creation',
      ar: 'العمل الثاني — Gemini Canvas',
    },
  },
] as const;

export const PYROKINEMATICS_URL =
  'https://ai.studio/apps/55775f7a-8738-4a56-9c3c-fdd16428854f?fullscreenApplet=true';
export const PYROKINEMATICS_SCREENSHOT =
  '/assets/aistudio/Screenshot_____-__-__-__-__-__-___40deb401b9ffe8e1df2f1cc5ba480b12_ebff574f.jpg';

export const MATHSPACE_URL = 'https://mathspace-1.ai.studio';
export const MATHSPACE_SCREENSHOT =
  '/assets/aistudio/Screenshot_____-__-__-__-__-__-___40deb401b9ffe8e1df2f1cc5ba480b12_d760185b.jpg';

export const INITIAL_PORTFOLIO_DATA: PortfolioDataset = {
  version: 4,
  profile: {
    ownerName: {
      en: 'Mohamed Alaa',
      ar: 'محمد علاء',
    },
    roleLine: {
      en: 'Mathematics Teacher · Professional STEM Diploma Student · EdTech Creator',
      ar: 'معلم رياضيات · طالب دبلوم STEM المهني · صانع محتوى تعليمي رقمي',
    },
    biography: {
      en: 'I am a Mathematics teacher and a student in a Professional STEM Diploma program, passionate about thoughtful educational technology. I enjoy creating educational designs, presentations, images, and videos using modern AI tools, and I am continuously exploring ways to craft calm, interactive educational experiences that help learners see the beauty behind mathematical ideas.',
      ar: 'أنا معلم رياضيات وطالب في برنامج الدبلوم المهني في STEM، مهتم بتكنولوجيا التعليم الهادفة. أعمل على إعداد التصاميم التعليمية والعروض التقديمية والصور ومقاطع الفيديو باستخدام أدوات الذكاء الاصطناعي، وأسعى باستمرار إلى تطوير تجارب تعليمية تفاعلية واضحة تساعد المتعلمين على اكتشاف جمال الأفكار الرياضية.',
    },
    teachingPhilosophy: {
      en: 'This section is an editable placeholder for your Mathematics teaching philosophy. You can outline your grade levels, preferred visual representations, classroom routines, and how you connect algebraic reasoning with real-world STEM contexts.',
      ar: 'هذه المساحة قالب قابل للتعديل لعرض فلسفتك في تدريس الرياضيات. يمكنك توثيق المراحل الدراسية التي تدرّسها، واستراتيجيات التمثيل البصري، وروتين الحصة، وكيفية ربط التفكير الجبري بسياقات STEM الواقعية.',
    },
    stemFocus: {
      en: 'Document your Professional STEM Diploma coursework, capstone ideas, inquiry-based lesson experiments, and interdisciplinary reflections here.',
      ar: 'وثّق هنا مساقات دبلوم STEM المهني، وأفكار مشروع التخرج، وتجارب الدروس القائمة على الاستقصاء، وتأملاتك حول التكامل بين التخصصات.',
    },
    aiPhilosophy: {
      en: 'A thoughtful approach to AI in education treats technology as a creative companion: drafting clearer explanations, producing custom visual illustrations, structuring presentations, and prototyping interactive web experiences while keeping pedagogy at the center.',
      ar: 'يتعامل هذا النهج مع الذكاء الاصطناعي في التعليم كأداة مساعدة للإبداع التربوي: صياغة شروحات أوضح، وتوليد رسوم بصرية مخصصة، وتنظيم العروض التقديمية، وبناء نماذج تفاعلية مع بقاء الهدف التربوي في المركز.',
    },
    designApproach: {
      en: 'Every educational visual aims for calm hierarchy, generous breathing room, and legible typography—helping students focus on the mathematical relationship instead of visual clutter.',
      ar: 'يركز كل تصميم تعليمي على وضوح الترتيب البصري، والمساحات المريحة، وسهولة القراءة، ليتمكن الطالب من التركيز على العلاقة الرياضية بدلًا من التشتت البصري.',
    },
    presentationApproach: {
      en: 'Presentations are structured as clear narrative arcs: motivating question, visual exploration, formal concept, guided example, and concise reflection prompt.',
      ar: 'تُبنى العروض التقديمية وفق تسلسل سردي واضح: سؤال محفز، استكشاف بصري، صياغة المفهوم، مثال موجه، وخاتمة تأملية موجزة.',
    },
    contactEmail: '',
  },
  projects: [
    {
      id: 'tpl-nearpod',
      category: 'nearpod',
      status: 'template',
      title: {
        en: 'Interactive Nearpod Lesson Template',
        ar: 'قالب درس Nearpod تفاعلي',
      },
      summary: {
        en: 'Placeholder entry ready for a documented Nearpod lesson with formative checks and student activities.',
        ar: 'بطاقة نموذجية جاهزة لتوثيق درس Nearpod يتضمن أنشطة تفاعلية وتقويمًا تكوينيًا.',
      },
      overview: {
        en: 'Replace this overview with the topic, grade level, and instructional context of your actual Nearpod lesson.',
        ar: 'استبدل هذا النص بوصف الموضوع والمرحلة الدراسية وسياق التدريس الخاص بدرس Nearpod الحقيقي.',
      },
      objectives: [
        {
          en: 'Add the first measurable learning objective for this lesson.',
          ar: 'أضف هدف التعلم الأول القابل للقياس لهذا الدرس.',
        },
        {
          en: 'Describe how students demonstrate understanding during the interactive slides.',
          ar: 'صف كيف يُظهر الطلاب فهمهم عبر الشرائح التفاعلية.',
        },
      ],
      tools: ['Nearpod', 'Interactive Slides', 'Formative Assessment'],
      steps: [
        {
          en: 'Introduce the core concept with a warm-up poll or open question.',
          ar: 'تمهيد للفكرة الأساسية عبر استطلاع رأي أو سؤال مفتوح.',
        },
        {
          en: 'Guide students through worked examples and a Draw It or matching check.',
          ar: 'توجيه الطلاب عبر أمثلة محلولة ونشاط رسم أو مطابقة.',
        },
        {
          en: 'Close with a brief exit prompt and record reflections.',
          ar: 'الختام بسؤال تقييم سريع وتدوين الملاحظات الصفية.',
        },
      ],
      finalProduct: {
        en: 'Editable placeholder — attach a summary of the completed Nearpod deck once ready.',
        ar: 'قالب قابل للتعديل — أضف ملخصًا للعرض التفاعلي النهائي عند اكتماله.',
      },
      mediaEvidence: [],
      externalLinks: [],
      reflection: {
        en: 'Use this reflection space to note what engaged learners most and what you would refine in a future iteration.',
        ar: 'استخدم هذه المساحة لتسجيل أكثر الأنشطة تفاعلًا وما تخطط لتحسينه في المرات القادمة.',
      },
      updatedAt: '2026-12-18',
    },
    {
      id: 'tpl-canva-designs',
      category: 'canva-designs',
      status: 'template',
      title: {
        en: 'Canva Educational Visual Series',
        ar: 'سلسلة التصاميم التعليمية على Canva',
      },
      summary: {
        en: 'Editable slot for infographics, classroom posters, or visual mathematics summary cards.',
        ar: 'مساحة قابلة للتعديل للإنفوجرافيك والملصقات الصفية وبطاقات ملخصات الرياضيات.',
      },
      overview: {
        en: 'Document the visual concept, target audience, and color/typography decisions behind your Canva designs here.',
        ar: 'وثّق هنا الفكرة البصرية والفئة المستهدفة وخيارات الألوان والخطوط المستخدمة في تصاميمك.',
      },
      objectives: [
        {
          en: 'Clarify a key idea at a glance using balanced visual hierarchy.',
          ar: 'توضيح الفكرة الأساسية بلمحة سريعة باستخدام تسلسل بصري متوازن.',
        },
      ],
      tools: ['Canva', 'Typography & Layout'],
      steps: [
        {
          en: 'Outline the essential information and prune unnecessary text.',
          ar: 'تحديد المعلومات الجوهرية وإزالة النصوص غير الضرورية.',
        },
        {
          en: 'Arrange visual cues, diagrams, and clean spacing in Canva.',
          ar: 'تنظيم المؤشرات البصرية والمخططات والمسافات في Canva.',
        },
      ],
      finalProduct: {
        en: 'Editable placeholder — describe your exported posters, cards, or infographics here.',
        ar: 'قالب قابل للتعديل — صف التصاميم النهائية المصدّرة هنا.',
      },
      mediaEvidence: [],
      externalLinks: [],
      reflection: {
        en: 'Reflect on how visual simplicity supported comprehension and student recall.',
        ar: 'تأمل في مدى مساهمة البساطة البصرية في الفهم وتذكّر المعلومة.',
      },
      updatedAt: '2026-12-18',
    },
    {
      id: 'tpl-canva-lessons',
      category: 'canva-lessons',
      status: 'template',
      title: {
        en: 'Canva Educational Lesson Template',
        ar: 'قالب درس تعليمي في Canva',
      },
      summary: {
        en: 'Placeholder for a structured Canva lesson integrating visuals, prompts, and guided practice.',
        ar: 'قالب لدرس منظم في Canva يجمع بين العناصر البصرية والأسئلة والتدريب الموجه.',
      },
      overview: {
        en: 'Replace with the lesson topic, duration, and instructional sequence designed inside Canva.',
        ar: 'استبدل هذا النص بموضوع الدرس ومدته وتسلسل الشرح المصمم داخل Canva.',
      },
      objectives: [
        {
          en: 'Define the conceptual goal students should reach by the end of the lesson.',
          ar: 'حدد الهدف المفاهيمي الذي ينبغي أن يصل إليه الطالب بنهاية الدرس.',
        },
      ],
      tools: ['Canva', 'Visual Storytelling'],
      steps: [
        {
          en: 'Draft the lesson arc from hook to independent practice.',
          ar: 'صياغة مسار الدرس من التمهيد حتى التطبيق المستقل.',
        },
        {
          en: 'Embed visual models and reflection questions on dedicated slides.',
          ar: 'دمج النماذج البصرية وأسئلة التأمل في شرائح مخصصة.',
        },
      ],
      finalProduct: {
        en: 'Editable placeholder — summarize your finished Canva lesson once documented.',
        ar: 'قالب قابل للتعديل — أضف وصفًا لدرس Canva النهائي عند توثيقه.',
      },
      mediaEvidence: [],
      externalLinks: [],
      reflection: {
        en: 'Note how pacing, readability, and student questioning worked during delivery.',
        ar: 'سجّل ملاحظاتك حول إيقاع الشرح ووضوح العرض وتفاعل الطلاب.',
      },
      updatedAt: '2026-12-18',
    },
    {
      id: 'tpl-canva-games',
      category: 'canva-games',
      status: 'template',
      title: {
        en: 'Canva Educational Game Template',
        ar: 'قالب لعبة تعليمية في Canva',
      },
      summary: {
        en: 'Structured placeholder for a playful review game or interactive quiz built with Canva.',
        ar: 'مساحة منظمة لتوثيق لعبة مراجعة تعليمية أو تحدٍ تفاعلي مصمم عبر Canva.',
      },
      overview: {
        en: 'Describe the game rules, mathematics skill practiced, and classroom format (individual, pairs, or teams).',
        ar: 'صف قواعد اللعبة والمهارة الرياضية المستهدفة وطريقة تنفيذها في الصف (فردي، ثنائي، أو مجموعات).',
      },
      objectives: [
        {
          en: 'Reinforce procedural fluency and reasoning through low-stress play.',
          ar: 'تعزيز الطلاقة الإجرائية والتفكير المنطقي عبر أنشطة لعب هادئة ومحفّزة.',
        },
      ],
      tools: ['Canva', 'Game-Based Learning'],
      steps: [
        {
          en: 'Design clear prompts, score tracking, and instant feedback slides.',
          ar: 'تصميم أسئلة واضحة ونظام متابعة وتغذية راجعة فورية.',
        },
        {
          en: 'Test navigation links and pacing before classroom use.',
          ar: 'اختبار روابط التنقل وتوقيت الجولات قبل التطبيق الصفي.',
        },
      ],
      finalProduct: {
        en: 'Editable placeholder — add notes and screenshots of your completed game.',
        ar: 'قالب قابل للتعديل — أضف ملاحظاتك ولقطات الشاشة للعبتك المكتملة.',
      },
      mediaEvidence: [],
      externalLinks: [],
      reflection: {
        en: 'Record how the game balanced enjoyment with genuine mathematical thinking.',
        ar: 'دوّن كيف وازنت اللعبة بين المتعة والتفكير الرياضي العميق.',
      },
      updatedAt: '2026-12-18',
    },
    {
      id: 'tpl-notebooklm',
      category: 'notebooklm',
      status: 'published',
      title: {
        en: 'NotebookLM Educational AI Collection',
        ar: 'مجموعة إنجازات NotebookLM التعليمية',
      },
      summary: {
        en: 'Four live NotebookLM study notebooks paired with a 5-page illustrated math comic PDF (triangle similarity & parallelism) and a narrated explainer video (ESP, CBI & SIOP).',
        ar: 'أربعة دفاتر تعليمية تفاعلية عبر NotebookLM، مع قصة مصوّرة من 5 صفحات (PDF) حول تشابه المثلثات والتوازي، وفيديو شرح مرئي لطرق تدريس العلوم والرياضيات بالإنجليزية لغير الناطقين بها.',
      },
      overview: {
        en: 'A published collection demonstrating how NotebookLM turns curriculum concepts into engaging multi-format learning experiences: four source-grounded interactive notebooks, a visual storytelling PDF comic applying Thales’ theorem and its converse to measure a 21 m oil spill near the shore, and a short narrated explainer comparing ESP, CBI, and SIOP instructional frameworks.',
        ar: 'مجموعة منشورة توضّح كيف يحوّل NotebookLM المفاهيم الدراسية إلى تجارب تعلّم متعددة الوسائط: أربعة دفاتر تفاعلية مستندة إلى المصادر، وقصة مصوّرة (5 صفحات PDF) تطبّق تشابه المثلثات والتوازي وعكس النظرية لقياس بقعة زيت بطول 21 متراً قرب الشاطئ، وفيديو شرح مسموع يقارن بين مناهج ESP وCBI وSIOP.',
      },
      objectives: [
        {
          en: 'Explain triangle similarity, parallel lines, and proportional segments through an authentic marine-surveying comic scenario.',
          ar: 'تبسيط تشابه المثلثات والتوازي والنسب (جزء على جزء وجزء على كل) عبر قصة واقعية لمساحة بحرية على الشاطئ.',
        },
        {
          en: 'Compare ESP, CBI, and SIOP approaches for teaching science and mathematics in English to non-native learners.',
          ar: 'مقارنة مناهج ESP وCBI وSIOP لتدريس العلوم والرياضيات باللغة الإنجليزية للطلاب غير الناطقين بها.',
        },
        {
          en: 'Share four curated, source-grounded NotebookLM notebooks ready for direct exploration and classroom adaptation.',
          ar: 'إتاحة أربعة دفاتر NotebookLM موثّقة وجاهزة للاستكشاف المباشر والتطبيق الصفي.',
        },
      ],
      tools: ['NotebookLM', 'Source Synthesis', 'Illustrated PDF Comic', 'Explainer Video'],
      steps: [
        {
          en: 'Organize verified mathematics and pedagogy sources inside four focused NotebookLM notebooks.',
          ar: 'تنظيم المصادر العلمية والتربوية الموثّقة داخل أربعة دفاتر متخصصة في NotebookLM.',
        },
        {
          en: 'Generate the 5-page illustrated Arabic comic explaining triangle similarity (أ س / أ ب = س ص / ب ج) and the converse parallelism check.',
          ar: 'إنتاج قصة مصوّرة من 5 صفحات باللغة العربية تشرح تشابه المثلثات (أ س / أ ب = س ص / ب ج) واختبار عكس النظرية للتوازي.',
        },
        {
          en: 'Produce the narrated vertical explainer video breaking down ESP, CBI, and SIOP strategies with clear classroom examples.',
          ar: 'إنتاج فيديو شرح عمودي بالصوت يوضّح استراتيجيات ESP وCBI وSIOP مع أمثلة صفية ملموسة.',
        },
      ],
      finalProduct: {
        en: '4 live NotebookLM shared notebooks, 1 downloadable 5-page illustrated comic PDF (21 m oil-spill geometry challenge), and 1 narrated explainer MP4 video.',
        ar: '4 دفاتر NotebookLM مشاركة ومباشرة، وقصة مصوّرة PDF من 5 صفحات (مسألة قياس بقعة الزيت 21 م)، وفيديو شرح مرئي ومسموع بصيغة MP4.',
      },
      mediaEvidence: [
        {
          id: 'nb-media-comic-pdf',
          type: 'pdf',
          caption: {
            en: 'Illustrated Comic PDF (5 pages) — Triangle Similarity & Parallelism: measuring a 21 m oil spill with a rope on dry sand.',
            ar: 'قصة مصوّرة PDF (5 صفحات) — تشابه المثلثات والتوازي: قياس بقعة زيت بطول 21 متراً بالحبل على الشاطئ.',
          },
          url: NOTEBOOKLM_COMIC_PDF_PATH,
        },
        {
          id: 'nb-media-video',
          type: 'video',
          caption: {
            en: 'Explainer Video (MP4) — Teaching Science & Mathematics in English to Non-Native Speakers (ESP, CBI & SIOP).',
            ar: 'فيديو شرح (MP4) — ثلاثة مناهج لتدريس العلوم والرياضيات بالإنجليزية لغير الناطقين بها (ESP وCBI وSIOP).',
          },
          url: NOTEBOOKLM_VIDEO_PATH,
        },
      ],
      externalLinks: NOTEBOOKLM_LINKS.map((item) => ({
        label: item.label,
        url: item.url,
      })),
      reflection: {
        en: 'Combining visual storytelling comics, short narrated explainers, and interactive source-grounded notebooks makes abstract math theorems and pedagogical frameworks far more memorable for learners.',
        ar: 'الجمع بين القصة المصوّرة والفيديو المختصر والدفاتر التفاعلية المستندة إلى المصادر يجعل النظريات الرياضية والمناهج التربوية أقرب للفهم وأعمق أثراً لدى المتعلمين.',
      },
      updatedAt: '2026-12-22',
    },
    {
      id: 'tpl-google-ai-studio',
      category: 'google-ai-studio',
      status: 'published',
      title: {
        en: 'PyroKinematics 3D & MathSpace (K–9 STEM Studio)',
        ar: 'محاكاة PyroKinematics 3D ومنصة MathSpace التعليمية',
      },
      summary: {
        en: 'Two flagship interactive web apps: a 3D physics projectile simulator (PyroKinematics 3D) and a complete Egyptian K–9 mathematics platform (MathSpace) with adaptive exams, games, XP rewards, and role portals.',
        ar: 'تطبيقان تعليميان تفاعليان متكاملان: محاكاة فيزيائية ثلاثية الأبعاد للمقذوفات (PyroKinematics 3D) ومنصة رياضيات شاملة من الصف الأول الابتدائي حتى الثالث الإعدادي (MathSpace) باختبارات تكيفية وألعاب ونظام نقاط XP ومتجر وصفحات للطلاب والمعلمين والإدارة.',
      },
      overview: {
        en: 'PyroKinematics 3D turns projectile kinematics into a hands-on 3D firefighting challenge with 5 camera angles (Overview, Side, Top, Fire Truck, Fire Zone), real-time velocity/position/acceleration vectors, drop lines, an ideal reference arc, moving ambulance obstacle, and WASD/Auto-Aim hydraulic cannon controls. MathSpace serves the Egyptian K–9 curriculum (Early Primary G1–3, Upper Primary G4–6, Preparatory G7–9) with Curriculum & Exams, Labs & Games, adaptive testing, XP points & reward store, and dedicated Student, Teacher, Admin, and Guest views.',
        ar: 'يحوّل تطبيق PyroKinematics 3D قوانين المقذوفات إلى محاكاة ثلاثية الأبعاد تفاعلية تضم 5 زوايا تصوير (Overview، Side، Top، Fire Truck، Fire Zone)، وإظهار متجهات الموقع والسرعة والتسارع وخطوط الإسقاط والمسار المثالي (Ideal Ghost)، ومركبة إسعاف متحركة، وتحكم كامل بعربة الإطفاء والمدفع الهيدروليكي عبر WASD أو التصويب التلقائي Auto-Aim. بينما تغطي منصة MathSpace منهج الرياضيات المصري من الصف الأول الابتدائي حتى الثالث الإعدادي (G1–G9) مع أقسام المنهج والاختبارات التكيفية، والمعامل والألعاب التعليمية، ونظام نقاط XP ومتجر المكافآت، وصفحات مخصصة للطلاب والمعلمين والإدارة والضيوف.',
      },
      objectives: [
        {
          en: 'PyroKinematics 3D: Help learners visualize 3D projectile trajectories, ΔY/ΔZ errors, and vector components in an interactive urban street corridor.',
          ar: 'PyroKinematics 3D: تمكين الطلاب من تصور حركة المقذوفات ثلاثية الأبعاد وتحليل المتجهات والفرق في الإحداثيات (ΔY وΔZ) عملياً.',
        },
        {
          en: 'MathSpace (G1–G9): Deliver grade-aligned Egyptian math lessons (e.g., Grade 5 milliards, GCF/LCM factor trees, decimals, metric ladder & ratios) with adaptive assessment.',
          ar: 'MathSpace (G1–G9): تقديم محتوى الرياضيات المصري لكل صف (مثل المليارات وعوامل GCF/LCM والكسور العشرية والقياس والنسب) مع اختبارات تكيفية حسب المستوى.',
        },
        {
          en: 'Motivate learners via XP points, a reward store, interactive math games, and streamlined dashboards for students, teachers, and administrators.',
          ar: 'تحفيز المتعلمين عبر نقاط XP ومتجر مكافآت وألعاب تعليمية تفاعلية مع لوحات متابعة مخصصة للطلاب والمعلمين والإدارة.',
        },
      ],
      tools: ['Google AI Studio', '3D Physics Simulation', 'Adaptive Learning', 'Gamification & XP'],
      steps: [
        {
          en: 'Design PyroKinematics 3D with bilingual UI (العربية/English), Dark/Light themes, 5 camera views, moving obstacle, and live hydraulic cannon steering.',
          ar: 'بناء محاكاة PyroKinematics 3D بواجهة ثنائية اللغة (عربي/إنجليزي) ووضع نهاري/ليلي و5 زوايا كاميرا وعقبات متحركة وتحكم مباشر بالمدفع.',
        },
        {
          en: 'Architect MathSpace by educational stage: Early Primary (G1–3), Upper Primary (G4–6), and Preparatory (G7–9) with instant launchpad navigation.',
          ar: 'تنظيم منصة MathSpace حسب المراحل الدراسية (ابتدائي مبكر G1–3، ابتدائي أعلى G4–6، إعدادي G7–9) مع واجهة إطلاق سريعة.',
        },
        {
          en: 'Integrate adaptive level-based exams, educational games, XP progression, reward store, and Student/Teacher/Admin/Guest portals.',
          ar: 'دمج الاختبارات التكيفية حسب المستوى والألعاب التعليمية ونظام نقاط XP والمتجر وصفحات الطلاب والمعلمين والإدارة والضيوف.',
        },
      ],
      finalProduct: {
        en: 'Two live deployed interactive web applications: PyroKinematics 3D (AI Studio) and MathSpace Egyptian K–9 STEM Studio (mathspace-1.ai.studio).',
        ar: 'تطبيقان منشوران ويعملان مباشرة عبر الويب: محاكاة PyroKinematics 3D ومنصة MathSpace التعليمية المتكاملة للصفوف من 1 ابتدائي إلى 3 إعدادي.',
      },
      mediaEvidence: [
        {
          id: 'ai-media-pyrokinematics',
          type: 'image',
          caption: {
            en: 'PyroKinematics 3D — Urban Street Corridor projectile simulation with 5 camera angles, live vectors, Ideal Ghost curve, moving ambulance, and WASD/Auto-Aim hydraulic cannon.',
            ar: 'PyroKinematics 3D — محاكاة ثلاثية الأبعاد للمقذوفات مع 5 زوايا كاميرا ومتجهات حية ومسار مثالي وإسعاف متحرك وتحكم بالمدفع الهيدروليكي.',
          },
          url: PYROKINEMATICS_SCREENSHOT,
        },
        {
          id: 'ai-media-mathspace',
          type: 'image',
          caption: {
            en: 'MathSpace — Egyptian K–9 STEM Studio (Grades 1–9) featuring adaptive exams, labs & games, XP store, and Student/Teacher/Admin/Guest portals.',
            ar: 'MathSpace — المنصة التعليمية المصرية (G1–G9) مع المنهج والاختبارات التكيفية والمعامل والألعاب ونظام XP ومتجر وصفحات الطلاب والمعلمين والإدارة.',
          },
          url: MATHSPACE_SCREENSHOT,
        },
      ],
      externalLinks: [
        {
          label: {
            en: 'Launch PyroKinematics 3D Simulation',
            ar: 'تشغيل محاكاة PyroKinematics 3D',
          },
          url: PYROKINEMATICS_URL,
        },
        {
          label: {
            en: 'Open MathSpace Platform (G1–G9)',
            ar: 'فتح منصة MathSpace التعليمية (G1–G9)',
          },
          url: MATHSPACE_URL,
        },
      ],
      reflection: {
        en: 'Bringing physics simulation, adaptive K–9 mathematics, and playful XP gamification together shows how modern educational web apps can support both visual intuition and structured mastery.',
        ar: 'يوضح الجمع بين المحاكاة ثلاثية الأبعاد والرياضيات التكيفية والتحفيز بنقاط XP كيف يمكن لتطبيقات الويب التعليمية الحديثة أن تعزز الفهم البصري والإتقان المنظم معاً.',
      },
      updatedAt: '2026-12-22',
    },
    {
      id: 'tpl-canvas-lms',
      category: 'canvas-lms',
      status: 'published',
      title: {
        en: 'Gemini Canvas Interactive Creations',
        ar: 'أعمالي التفاعلية على Gemini Canvas',
      },
      summary: {
        en: 'Two live shared interactive creations built with Gemini Canvas, linked directly for instant exploration.',
        ar: 'عملان تفاعليان منشوران عبر Gemini Canvas، مضافان بروابطهما المباشرة للتجربة والاستكشاف.',
      },
      overview: {
        en: 'Direct showcase of my published Gemini Canvas shared links. You can open each link below to explore the interactive work, and edit the titles or add screenshots anytime from the editor.',
        ar: 'عرض مباشر لأعمالي المنشورة على Gemini Canvas. يمكنك فتح كل رابط أدناه لاستكشاف العمل التفاعلي، وتعديل العنوان أو الوصف في أي وقت عبر زر التعديل.',
      },
      objectives: [
        {
          en: 'Share working interactive web creations directly from Gemini Canvas inside the portfolio.',
          ar: 'إتاحة الأعمال التفاعلية المنشورة على Gemini Canvas مباشرة داخل البورتفوليو.',
        },
      ],
      tools: ['Gemini Canvas', 'Interactive Web', 'Educational AI'],
      steps: [
        {
          en: 'Build and iterate on interactive educational experiences inside Gemini Canvas.',
          ar: 'بناء وتطوير التجارب التعليمية التفاعلية داخل Gemini Canvas.',
        },
        {
          en: 'Publish public share links and embed them directly in the portfolio.',
          ar: 'نشر روابط المشاركة المباشرة وتضمينها داخل البورتفوليو.',
        },
      ],
      finalProduct: {
        en: '2 live shared Gemini Canvas links ready to open and explore.',
        ar: 'رابطان مباشران لأعمال منشورة على Gemini Canvas جاهزان للفتح والاستكشاف.',
      },
      mediaEvidence: [],
      externalLinks: GEMINI_CANVAS_LINKS.map((item) => ({
        label: item.label,
        url: item.url,
      })),
      reflection: {
        en: 'Gemini Canvas helps turn educational ideas into shareable interactive creations rapidly for classroom and portfolio showcase.',
        ar: 'يساعد Gemini Canvas في تحويل الأفكار التعليمية بسرعة إلى تجارب تفاعلية قابلة للمشاركة داخل الصف والبورتفوليو.',
      },
      updatedAt: '2026-12-22',
    },
    {
      id: 'tpl-presentations',
      category: 'presentations',
      status: 'template',
      title: {
        en: 'Educational Presentation Deck Template',
        ar: 'قالب عرض تقديمي تعليمي',
      },
      summary: {
        en: 'Placeholder for a structured lesson presentation or STEM workshop slide deck.',
        ar: 'قالب لعرض تقديمي لدرس رياضيات أو ورشة عمل ضمن مساقات STEM.',
      },
      overview: {
        en: 'Detail the presentation subject, audience, duration, and core visual storytelling approach.',
        ar: 'أضف موضوع العرض والجمهور المستهدف ومدته وأسلوب السرد البصري المعتمد.',
      },
      objectives: [
        {
          en: 'Present complex ideas step by step with clean pacing and visual clarity.',
          ar: 'عرض الأفكار المركّبة خطوة بخطوة بإيقاع هادئ ووضوح بصري.',
        },
      ],
      tools: ['Presentation Design', 'Visual Hierarchy'],
      steps: [
        {
          en: 'Map each slide to a single idea or visual transition.',
          ar: 'تخصيص كل شريحة لفكرة واحدة أو انتقال بصري واضح.',
        },
        {
          en: 'Pair concise notation with diagrams and speaker notes.',
          ar: 'الجمع بين الرموز المختصرة والمخططات وملاحظات المتحدث.',
        },
      ],
      finalProduct: {
        en: 'Editable placeholder — link or summarize your finished presentation deck when ready.',
        ar: 'قالب قابل للتعديل — اربط أو لخّص عرضك التقديمي النهائي عند جاهزيته.',
      },
      mediaEvidence: [],
      externalLinks: [],
      reflection: {
        en: 'Reflect on audience engagement and slides that invited the strongest discussion.',
        ar: 'تأمل في تفاعل الحضور والشرائح التي أثارت أفضل نقاش.',
      },
      updatedAt: '2026-12-18',
    },
    {
      id: 'tpl-pdf-resources',
      category: 'pdf-resources',
      status: 'template',
      title: {
        en: 'PDF Educational Resource Template',
        ar: 'قالب مورد تعليمي بصيغة PDF',
      },
      summary: {
        en: 'Placeholder for printable mathematics worksheets, revision packets, or illustrated guides.',
        ar: 'قالب لأوراق عمل الرياضيات القابلة للطباعة وكتيبات المراجعة والأدلة المصوّرة.',
      },
      overview: {
        en: 'Add the resource focus, target grade, page count, and recommended classroom or home-study use.',
        ar: 'أضف محور المورد والمرحلة المستهدفة وعدد الصفحات وطريقة استخدامه في الصف أو المنزل.',
      },
      objectives: [
        {
          en: 'Provide learners with structured, print-friendly practice and clear worked steps.',
          ar: 'تزويد المتعلمين بتدريب منظم سهل الطباعة وخطوات حل واضحة.',
        },
      ],
      tools: ['PDF Design', 'Mathematical Typesetting'],
      steps: [
        {
          en: 'Sequence tasks from foundational recall to deeper reasoning.',
          ar: 'ترتيب التمارين من الفهم الأساسي إلى التفكير الأعمق.',
        },
        {
          en: 'Ensure crisp readability, margins for writing, and clean notation.',
          ar: 'ضمان وضوح الطباعة وتوفير مساحات للكتابة ودقة الرموز الرياضية.',
        },
      ],
      finalProduct: {
        en: 'Editable placeholder — attach your real PDF resource link when ready.',
        ar: 'قالب قابل للتعديل — أرفق رابط ملف PDF الفعلي عند جاهزيته.',
      },
      mediaEvidence: [],
      externalLinks: [],
      reflection: {
        en: 'Note which practice problems helped students build confidence and where hints are helpful.',
        ar: 'دوّن التمارين التي عززت ثقة الطلاب والمواضع التي تحتاج إلى تلميحات إضافية.',
      },
      updatedAt: '2026-12-18',
    },
  ],
  resources: [
    {
      id: 'res-math-sheet',
      title: {
        en: 'Mathematics Concept Sheet (Template)',
        ar: 'ورقة مفاهيم الرياضيات (قالب)',
      },
      category: {
        en: 'Mathematics Teaching',
        ar: 'تدريس الرياضيات',
      },
      format: 'PDF',
      description: {
        en: 'Structured space for a printable summary sheet covering formulas, graphs, and guided examples.',
        ar: 'مساحة منظمة لورقة ملخص قابلة للطباعة تشمل القوانين والتمثيلات البيانية والأمثلة الموجهة.',
      },
      url: '',
    },
    {
      id: 'res-stem-guide',
      title: {
        en: 'STEM Activity Guide (Template)',
        ar: 'دليل نشاط STEM (قالب)',
      },
      category: {
        en: 'Professional STEM Diploma',
        ar: 'دبلوم STEM المهني',
      },
      format: 'PDF',
      description: {
        en: 'Editable slot for inquiry prompts, student observation tables, and interdisciplinary notes.',
        ar: 'مساحة قابلة للتعديل لأسئلة الاستقصاء وجداول الملاحظة وملاحظات التكامل المعرفي.',
      },
      url: '',
    },
    {
      id: 'res-ai-prompt-pack',
      title: {
        en: 'AI Lesson Preparation Notes (Template)',
        ar: 'ملاحظات إعداد الدروس بالذكاء الاصطناعي (قالب)',
      },
      category: {
        en: 'AI & Educational Technology',
        ar: 'الذكاء الاصطناعي وتكنولوجيا التعليم',
      },
      format: 'DOC / PDF',
      description: {
        en: 'Slot for verified prompt templates and visual planning checklists used with educational AI tools.',
        ar: 'مساحة لقوالب الأوامر الموثوقة وقوائم التخطيط البصري المستخدمة مع أدوات الذكاء الاصطناعي.',
      },
      url: '',
    },
    {
      id: 'res-canva-checklist',
      title: {
        en: 'Visual Design Checklist for Slides (Template)',
        ar: 'قائمة فحص التصميم البصري للشرائح (قالب)',
      },
      category: {
        en: 'Creative Design & Presentations',
        ar: 'التصميم الإبداعي والعروض',
      },
      format: 'PDF',
      description: {
        en: 'Readable spacing, contrast, and typography checklist for preparing classroom decks.',
        ar: 'قائمة للتحقق من المسافات والتباين ووضوح الخطوط عند إعداد الشرائح الصفية.',
      },
      url: '',
    },
    {
      id: 'res-notebooklm-comic',
      title: {
        en: 'Triangle Similarity & Parallelism Comic',
        ar: 'قصة مصوّرة: تشابه المثلثات والتوازي',
      },
      category: {
        en: 'NotebookLM · Mathematics',
        ar: 'NotebookLM · الرياضيات',
      },
      format: 'PDF (5 Pages)',
      description: {
        en: 'Illustrated 5-page Arabic geometry story created with NotebookLM applying similar triangles and the converse theorem to measure a 21 m oil spill.',
        ar: 'قصة مصوّرة من 5 صفحات أنشئت عبر NotebookLM لشرح تشابه المثلثات والتوازي وعكس النظرية عبر قياس بقعة زيت بطول 21 متراً قرب الشاطئ.',
      },
      url: NOTEBOOKLM_COMIC_PDF_PATH,
    },
    {
      id: 'res-mathspace-platform',
      title: {
        en: 'MathSpace — Egyptian K–9 STEM Studio',
        ar: 'منصة MathSpace التعليمية (G1–G9)',
      },
      category: {
        en: 'Interactive Platform · G1–G9',
        ar: 'منصة تعليمية متكاملة · G1–G9',
      },
      format: 'Web App',
      description: {
        en: 'Full K–9 math platform with adaptive exams, labs & educational games, XP reward store, and Student / Teacher / Admin portals.',
        ar: 'منصة شاملة من الصف الأول الابتدائي للثالث الإعدادي بألعاب تعليمية واختبارات تكيفية ونظام XP ومتجر وصفحات للطلاب والمعلمين والإدارة.',
      },
      url: MATHSPACE_URL,
    },
  ],
  achievements: [
    {
      id: 'ach-stem-diploma',
      category: 'milestone',
      status: 'verified',
      featured: true,
      year: 'In Progress',
      title: {
        en: 'Professional STEM Diploma Journey',
        ar: 'رحلة الدبلوم المهني في تعليم STEM',
      },
      organization: {
        en: 'Add institution name when ready',
        ar: 'أضف اسم المؤسسة التعليمية عند الجاهزية',
      },
      summary: {
        en: 'Ongoing postgraduate study focused on integrating inquiry-based mathematics, engineering thinking, and purposeful educational technology.',
        ar: 'دراسة مهنية جارية تركز على دمج الرياضيات القائمة على الاستقصاء والتفكير الهندسي وتكنولوجيا التعليم الهادفة.',
      },
      details: {
        en: 'Editable milestone reflecting your current Professional STEM Diploma enrollment noted in your biography. Replace the placeholder note above with your institution, cohort year, capstone topic, and supporting documentation link.',
        ar: 'محطة مهنية قابلة للتعديل تعكس التحاقك الحالي ببرنامج الدبلوم المهني في STEM المذكور في نبذتك التعريفية. يمكنك إضافة اسم المؤسسة وسنة الدفعة وموضوع المشروع ورابط الوثيقة الموثّقة.',
      },
      documentUrl: '',
    },
    {
      id: 'ach-slot-certificate',
      category: 'certificate',
      status: 'placeholder',
      year: 'Add Year',
      title: {
        en: 'Verified Certificate (Editable Placeholder)',
        ar: 'شهادة موثقة (قالب قابل للتعديل)',
      },
      organization: {
        en: 'Issuer / Academy name',
        ar: 'اسم الجهة المانحة',
      },
      summary: {
        en: 'Dedicated slot to add a real certificate, workshop completion, or credential along with a supporting preview link.',
        ar: 'مساحة مخصصة لإضافة شهادة حقيقية أو ورشة عمل مكتملة أو اعتماد مهني مع رابط الوثيقة الداعمة.',
      },
      details: {
        en: 'Edit or remove this placeholder anytime, or add a new verified certificate directly from the Achievements section.',
        ar: 'يمكنك تعديل هذا القالب أو حذفه في أي وقت، أو إضافة شهادة موثقة جديدة مباشرة من قسم الإنجازات.',
      },
      documentUrl: '',
    },
    {
      id: 'ach-slot-participation',
      category: 'participation',
      status: 'placeholder',
      year: 'Add Year',
      title: {
        en: 'Workshop or Conference Participation (Placeholder)',
        ar: 'مشاركة في ورشة أو مؤتمر (قالب قابل للتعديل)',
      },
      organization: {
        en: 'Event / School / Community',
        ar: 'اسم الفعالية أو المدرسة أو المجتمع',
      },
      summary: {
        en: 'Reserve this record for a documented teaching workshop, training seminar, or educational community presentation.',
        ar: 'مساحة لتوثيق مشاركة حقيقية في ورشة تدريبية أو ندوة تربوية أو عرض لمجتمع المعلمين.',
      },
      details: {
        en: 'Add the date, role, takeaways, and optional slide deck or photo link once verified.',
        ar: 'أضف التاريخ والدور وأبرز المخرجات ورابط العرض أو الصور الموثقة عند توفرها.',
      },
      documentUrl: '',
    },
    {
      id: 'ach-notebooklm-showcase',
      category: 'project-highlight',
      status: 'verified',
      year: '2026',
      title: {
        en: 'NotebookLM AI Learning Collection (4 Notebooks, Comic & Video)',
        ar: 'إنجازات NotebookLM التعليمية (4 دفاتر وقصة مصوّرة وفيديو)',
      },
      organization: {
        en: 'Google NotebookLM · Mathematics & EdTech',
        ar: 'Google NotebookLM · الرياضيات وتكنولوجيا التعليم',
      },
      summary: {
        en: 'Published four shared NotebookLM notebooks alongside an illustrated 5-page triangle similarity comic PDF and a narrated explainer video on ESP, CBI, and SIOP.',
        ar: 'نشر أربعة دفاتر NotebookLM تفاعلية مع قصة مصوّرة من 5 صفحات (PDF) حول تشابه المثلثات والتوازي، وفيديو شرح مرئي حول مناهج ESP وCBI وSIOP.',
      },
      details: {
        en: 'Includes direct links to all 4 NotebookLM notebooks, the downloadable 5-page Arabic geometry comic PDF (21 m oil-spill measurement problem), and the narrated MP4 explainer video.',
        ar: 'يتضمن روابط مباشرة لجميع دفاتر NotebookLM الأربعة، والقصة المصوّرة بصيغة PDF، وفيديو الشرح المسموع بصيغة MP4 داخل مشروع NotebookLM في المعرض.',
      },
      documentUrl: 'https://notebooklm.link.google/CJRNMOVJ4klh',
    },
    {
      id: 'ach-gemini-canvas',
      category: 'project-highlight',
      status: 'verified',
      year: '2026',
      title: {
        en: 'Gemini Canvas Interactive Creations (2 Live Shares)',
        ar: 'أعمالي التفاعلية على Gemini Canvas (عملان مباشران)',
      },
      organization: {
        en: 'Google Gemini Canvas',
        ar: 'Google Gemini Canvas',
      },
      summary: {
        en: 'Published two shareable interactive creations on Gemini Canvas, embedded directly in the portfolio.',
        ar: 'نشر عملين تفاعليين على Gemini Canvas وتضمين روابطهما المباشرة داخل البورتفوليو.',
      },
      details: {
        en: 'Both live share links are available in the Gemini Canvas showcase card and inside the project detail page.',
        ar: 'يتوفر الرابطان المباشران داخل لوحة Gemini Canvas في الصفحة الخارجية وكذلك في صفحة تفاصيل المشروع.',
      },
      documentUrl: 'https://g.co/gemini/share/f63ca30c352b019481e887b1b9b5c41c',
    },
    {
      id: 'ach-pyrokinematics-3d',
      category: 'project-highlight',
      status: 'verified',
      year: '2026',
      title: {
        en: 'PyroKinematics 3D — Interactive Projectile Motion Simulation',
        ar: 'محاكاة PyroKinematics 3D ثلاثية الأبعاد للمقذوفات',
      },
      organization: {
        en: 'Google AI Studio · Physics & Math Simulation',
        ar: 'Google AI Studio · محاكاة الفيزياء والرياضيات',
      },
      summary: {
        en: 'Built an interactive 3D firefighting kinematics simulator with 5 camera views, live vectors, Ideal Ghost arc, moving ambulance obstacle, and WASD/Auto-Aim controls.',
        ar: 'تطوير محاكاة ثلاثية الأبعاد تضم 5 زوايا تصوير ومتجهات الموقع والسرعة والتسارع والمسار المثالي وعربة إسعاف متحركة وتحكم مباشر بالمدفع الهيدروليكي.',
      },
      details: {
        en: 'Features bilingual Arabic/English interface, Light/Dark themes, real-time ΔY/ΔZ feedback, Drop Lines, and full Urban Street Corridor scenario.',
        ar: 'يتميز بواجهة ثنائية اللغة (عربي/إنجليزي)، ووضع نهاري وليلي، ومؤشرات ΔY/ΔZ الفورية، وخطوط الإسقاط، وسيناريو الشارع الحضري.',
      },
      documentUrl: PYROKINEMATICS_URL,
    },
    {
      id: 'ach-mathspace-k9',
      category: 'project-highlight',
      status: 'verified',
      year: '2026',
      title: {
        en: 'MathSpace — Egyptian K–9 Integrated Educational Platform',
        ar: 'منصة MathSpace التعليمية المتكاملة (1 ابتدائي – 3 إعدادي)',
      },
      organization: {
        en: 'MathSpace · Egyptian K–9 STEM Studio',
        ar: 'MathSpace · منصة تعليم الرياضيات المتكاملة',
      },
      summary: {
        en: 'Comprehensive K–9 platform featuring curriculum & adaptive exams, interactive labs & games, XP points & student store, and Student/Teacher/Admin portals.',
        ar: 'منصة تعليمية شاملة من الصف الأول الابتدائي إلى الثالث الإعدادي تضم ألعاباً تعليمية واختبارات تكيفية ومتجر نقاط XP وصفحات للطلاب والمعلمين والإدارة.',
      },
      details: {
        en: 'Organized by stage (Early Primary G1–3, Upper Primary G4–6, Preparatory G7–9) with instant launchpad navigation, search, guide, Dark/Light themes, and bilingual support.',
        ar: 'مقسّمة حسب المراحل الدراسية (G1–3 وG4–6 وG7–9) مع واجهة إطلاق سريعة وبحث ودليل استخدام ووضع ليلي/نهاري ودعم اللغتين العربية والإنجليزية.',
      },
      documentUrl: MATHSPACE_URL,
    },
  ],
};
