import type { PortfolioDataset } from '../types/portfolio';

export const CHARACTER_ARTWORK_PATH = '/src/assets/images/mohamed_portrait_v3_1797845396319.jpg';

export const INITIAL_PORTFOLIO_DATA: PortfolioDataset = {
  version: 1,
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
      status: 'template',
      title: {
        en: 'NotebookLM Study Notebook Template',
        ar: 'قالب دفتر دراسة عبر NotebookLM',
      },
      summary: {
        en: 'Editable entry for source-grounded summaries, study guides, or concept maps built with NotebookLM.',
        ar: 'قالب قابل للتعديل لتوثيق ملخصات مستندة إلى المصادر وأدلة مراجعة عبر NotebookLM.',
      },
      overview: {
        en: 'Outline which curriculum readings or reference PDFs were organized in NotebookLM and what study outputs you created.',
        ar: 'وضّح المصادر الدراسية أو ملفات PDF التي تم تنظيمها في NotebookLM والمخرجات التي أنشأتها.',
      },
      objectives: [
        {
          en: 'Synthesize accurate, source-cited notes for revision or STEM coursework.',
          ar: 'تلخيص ملاحظات دقيقة ومرتبطة بمصادرها للمراجعة أو مساقات STEM.',
        },
      ],
      tools: ['NotebookLM', 'Source Synthesis'],
      steps: [
        {
          en: 'Upload trusted curriculum documents and reference materials.',
          ar: 'رفع الوثائق والمراجع التعليمية الموثوقة.',
        },
        {
          en: 'Generate structured FAQs, review prompts, or briefing outlines and verify accuracy.',
          ar: 'توليد أسئلة مراجعة وملخصات منظمة ثم التحقق من دقتها العلمية.',
        },
      ],
      finalProduct: {
        en: 'Editable placeholder — document the final study notebook summary here.',
        ar: 'قالب قابل للتعديل — وثّق هنا ملخص دفتر الدراسة النهائي.',
      },
      mediaEvidence: [],
      externalLinks: [],
      reflection: {
        en: 'Reflect on how AI-assisted synthesis saved preparation time while keeping human verification central.',
        ar: 'تأمل في دور التلخيص المدعوم بالذكاء الاصطناعي في توفير الوقت مع أهمية المراجعة البشرية.',
      },
      updatedAt: '2026-12-18',
    },
    {
      id: 'tpl-google-ai-studio',
      category: 'google-ai-studio',
      status: 'template',
      title: {
        en: 'Google AI Studio Prototype Template',
        ar: 'قالب نموذج أولي في Google AI Studio',
      },
      summary: {
        en: 'Placeholder for an interactive educational web app or prompt workflow prototyped in Google AI Studio.',
        ar: 'قالب لتوثيق تطبيق تعليمي تفاعلي أو مسار عمل صُمم عبر Google AI Studio.',
      },
      overview: {
        en: 'Explain the educational challenge this prototype addresses and how learners interact with it.',
        ar: 'اشرح التحدي التعليمي الذي يعالجه هذا النموذج وكيف يتفاعل المتعلمون معه.',
      },
      objectives: [
        {
          en: 'Prototype an interactive learning aid tailored to a specific concept.',
          ar: 'بناء أداة تعليمية تفاعلية مخصصة لمفهوم محدد.',
        },
      ],
      tools: ['Google AI Studio', 'Interactive Prototyping'],
      steps: [
        {
          en: 'Define the learning need, audience, and core interactive screen.',
          ar: 'تحديد الحاجة التعليمية والفئة المستهدفة والشاشة التفاعلية الأساسية.',
        },
        {
          en: 'Iterate on prompt structure, usability, and visual clarity.',
          ar: 'تحسين صياغة الأوامر وسهولة الاستخدام والوضوح البصري.',
        },
      ],
      finalProduct: {
        en: 'Editable placeholder — attach real screenshots or deployment notes when available.',
        ar: 'قالب قابل للتعديل — أرفق لقطات الشاشة الحقيقية أو ملاحظات النشر لاحقًا.',
      },
      mediaEvidence: [],
      externalLinks: [],
      reflection: {
        en: 'Document lessons learned while moving from an educational idea to a working interactive prototype.',
        ar: 'دوّن الدروس المستفادة أثناء تحويل الفكرة التعليمية إلى نموذج تفاعلي عامل.',
      },
      updatedAt: '2026-12-18',
    },
    {
      id: 'tpl-canvas-lms',
      category: 'canvas-lms',
      status: 'template',
      title: {
        en: 'Canvas LMS Course Module Template',
        ar: 'قالب وحدة دراسية على Canvas LMS',
      },
      summary: {
        en: 'Placeholder for organized course modules, rubrics, and digital assessments managed in Canvas LMS.',
        ar: 'قالب لتوثيق الوحدات الدراسية ومعايير التقييم والأنشطة الرقمية على Canvas LMS.',
      },
      overview: {
        en: 'Summarize the module sequence, navigation design, and assessment alignment inside Canvas LMS.',
        ar: 'لخّص تسلسل الوحدة الدراسية وتنظيم التنقل ومواءمة التقييم داخل Canvas LMS.',
      },
      objectives: [
        {
          en: 'Give students a predictable, accessible path through lessons and assignments.',
          ar: 'توفير مسار واضح وسهل الوصول للطلاب عبر الدروس والمهام.',
        },
      ],
      tools: ['Canvas LMS', 'Curriculum Design'],
      steps: [
        {
          en: 'Structure weekly pages, prerequisites, and clear naming conventions.',
          ar: 'هيكلة الصفحات الأسبوعية والمتطلبات المسبقة وتسمية العناصر بوضوح.',
        },
        {
          en: 'Attach transparent rubrics and constructive feedback workflows.',
          ar: 'إرفاق سلالم تقدير واضحة وآلية للتغذية الراجعة البنّاءة.',
        },
      ],
      finalProduct: {
        en: 'Editable placeholder — describe your actual Canvas LMS module structure here.',
        ar: 'قالب قابل للتعديل — صف بنية الوحدة الفعلية على Canvas LMS هنا.',
      },
      mediaEvidence: [],
      externalLinks: [],
      reflection: {
        en: 'Record how clear digital organization reduced student confusion and improved submission quality.',
        ar: 'سجّل كيف ساهم التنظيم الرقمي الواضح في تقليل تشتت الطلاب وتحسين جودة الأعمال.',
      },
      updatedAt: '2026-12-18',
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
      id: 'ach-slot-highlight',
      category: 'project-highlight',
      status: 'placeholder',
      year: 'Add Year',
      title: {
        en: 'Interactive Classroom Initiative (Placeholder)',
        ar: 'مبادرة تعليمية تفاعلية (قالب قابل للتعديل)',
      },
      organization: {
        en: 'Mathematics & EdTech Practice',
        ar: 'ممارسة الرياضيات وتكنولوجيا التعليم',
      },
      summary: {
        en: 'Editable highlight card for a completed mathematics lesson series, STEM project, or digital learning resource.',
        ar: 'بطاقة قابلة للتعديل لتسليط الضوء على سلسلة دروس رياضيات أو مشروع STEM أو مورد رقمي مكتمل.',
      },
      details: {
        en: 'Summarize the educational goal, classroom format, and honest reflection from students or peers.',
        ar: 'لخّص الهدف التربوي وآلية التنفيذ وأبرز التأملات الحقيقية من التطبيق الصفي.',
      },
      documentUrl: '',
    },
  ],
};
