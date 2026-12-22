import type { PortfolioDataset } from '../types/portfolio';

export const CHARACTER_ARTWORK_PATH = '/assets/aistudio/IMG_________________f3d4a82a.jpg';

export const INITIAL_PORTFOLIO_DATA: PortfolioDataset = {
  version: 2,
  profile: {
    ownerName: {
      en: 'Mohamed Alaa El-Din Mahmoud',
      ar: 'محمد علاء الدين محمود',
    },
    roleLine: {
      en: 'Mathematics Teacher · Professional STEM Diploma Student · EdTech Creator',
      ar: 'معلم رياضيات · طالب دبلوم STEM المهني · صانع محتوى تعليمي رقمي',
    },
    biography: {
      en: 'I am a Mathematics teacher and a student in a Professional STEM Diploma program (Mathematics Specialization Group, 2026/2027), passionate about thoughtful educational technology. I create structured lesson plans, STEM field reports, academic research, educational infographics, brand identities, and interactive simulations that help learners see the reasoning behind mathematical ideas.',
      ar: 'أنا معلم رياضيات وطالب في برنامج الدبلوم المهني في STEM (مجموعة تخصص الرياضيات 2026/2027)، ومهتم بتكنولوجيا التعليم الهادفة. أعمل على إعداد خطط الدروس المنظمة، والتقارير الميدانية، والأبحاث التربوية، والإنفوجرافيك التعليمي، والهويات البصرية، والمحاكاة الرياضية التفاعلية التي تساعد المتعلمين على فهم المنطق الكامن وراء الأفكار الرياضية.',
    },
    teachingPhilosophy: {
      en: 'Mathematics becomes meaningful when learners move beyond memorizing rules to modeling real-world situations, explaining their reasoning, and connecting algebra, geometry, and trigonometry with science, technology, and engineering.',
      ar: 'تصبح الرياضيات ذات معنى حقيقي عندما ينتقل المتعلم من مجرد حفظ القواعد إلى نمذجة المواقف الواقعية، وتفسير خطوات الحل، وربط الجبر والهندسة وحساب المثلثات بالعلوم والتكنولوجيا والهندسة.',
    },
    stemFocus: {
      en: 'Documented coursework, inquiry-based lesson plans (MA.1.06 & MA.1.07), classroom observations from Minya STEM School, and collaborative projects with the Mathematics Specialization Group (STEM Titans — Group 3).',
      ar: 'مساقات الدبلوم المهني في STEM، وخطط الدروس القائمة على الاستقصاء (MA.1.06 وMA.1.07)، والملاحظات الميدانية الموثّقة بمدرسة المتفوقين بالمنيا، والمشاريع الجماعية لمجموعة تخصص الرياضيات (STEM Titans — Group 3).',
    },
    aiPhilosophy: {
      en: 'A thoughtful approach to AI in education treats technology as a creative companion: building interactive mathematical simulations in Google AI Studio, producing custom visual illustrations, structuring presentations, and organizing grounded study workflows while keeping pedagogy at the center.',
      ar: 'يتعامل هذا النهج مع الذكاء الاصطناعي في التعليم كأداة مساعدة للإبداع التربوي: بناء تطبيقات المحاكاة الرياضية التفاعلية عبر Google AI Studio، وتصميم الوسائل البصرية المخصصة، وتنظيم العروض التقديمية، مع بقاء الهدف التربوي في المركز.',
    },
    designApproach: {
      en: 'Every educational visual aims for calm hierarchy, generous breathing room, and legible typography—helping students focus on the mathematical relationship or STEM concept instead of visual clutter.',
      ar: 'يركز كل تصميم تعليمي على وضوح الترتيب البصري، والمساحات المريحة، وسهولة القراءة، ليتمكن الطالب من التركيز على العلاقة الرياضية أو مفهوم STEM بدلًا من التشتت البصري.',
    },
    presentationApproach: {
      en: 'Presentations are structured as clear narrative arcs: motivating question, visual exploration, field evidence, formal concept, and concise reflection prompt.',
      ar: 'تُبنى العروض التقديمية وفق تسلسل سردي واضح: سؤال محفز، استكشاف بصري، أدلة ميدانية، صياغة المفهوم، وخاتمة تأملية موجزة.',
    },
    contactEmail: '',
  },
  projects: [
    // ─── AI & Educational Technology (Google AI Studio) ───
    {
      id: 'proj-math-simulation',
      category: 'google-ai-studio',
      status: 'published',
      title: {
        en: 'Interactive Mathematics Simulation App',
        ar: 'تطبيق المحاكاة الرياضية التفاعلية',
      },
      summary: {
        en: 'A live interactive mathematics simulation built with Google AI Studio to help learners explore mathematical concepts visually and hands-on.',
        ar: 'تطبيق محاكاة رياضية تفاعلي مطوّر عبر Google AI Studio لمساعدة المتعلمين على استكشاف المفاهيم الرياضية بصريًا وتطبيقيًا.',
      },
      overview: {
        en: 'Designed and prototyped in Google AI Studio, this interactive web application transforms abstract mathematical relationships into a direct, manipulable simulation that encourages questioning, experimentation, and deeper conceptual understanding.',
        ar: 'صُمم هذا التطبيق التفاعلي عبر Google AI Studio لتحويل العلاقات الرياضية المجردة إلى محاكاة بصرية مباشرة تتيح للطالب التجريب والملاحظة وبناء فهم مفاهيمي أعمق بعيدًا عن التلقين.',
      },
      objectives: [
        {
          en: 'Visualize mathematical relationships dynamically through interactive controls.',
          ar: 'تمثيل العلاقات الرياضية ديناميكيًا عبر أدوات تحكم تفاعلية.',
        },
        {
          en: 'Encourage inquiry-based exploration and immediate hypothesis testing in the classroom.',
          ar: 'تشجيع الاستقصاء الرياضي واختبار الفرضيات بصورة فورية داخل الصف.',
        },
      ],
      tools: ['Google AI Studio', 'Interactive Web App', 'Mathematics Visualization'],
      steps: [
        {
          en: 'Defined the core mathematical concept and learner interaction goals.',
          ar: 'تحديد المفهوم الرياضي الأساسي وأهداف تفاعل المتعلم معه.',
        },
        {
          en: 'Prototyped and iterated the interactive simulation interface in Google AI Studio.',
          ar: 'بناء النموذج التفاعلي وتطوير واجهة المحاكاة وتجربتها عبر Google AI Studio.',
        },
        {
          en: 'Published as a fullscreen interactive applet ready for live classroom demonstrations.',
          ar: 'نشر التطبيق بوضع ملء الشاشة ليكون جاهزًا للعرض التفاعلي المباشر.',
        },
      ],
      finalProduct: {
        en: 'Live fullscreen interactive mathematics simulation hosted on Google AI Studio.',
        ar: 'تطبيق محاكاة رياضية تفاعلي يعمل مباشرةً بوضع ملء الشاشة عبر Google AI Studio.',
      },
      mediaEvidence: [],
      externalLinks: [
        {
          label: {
            en: 'Launch Interactive Math Simulation',
            ar: 'تشغيل المحاكاة الرياضية التفاعلية',
          },
          url: 'https://ai.studio/apps/55775f7a-8738-4a56-9c3c-fdd16428854f?fullscreenApplet=true',
        },
      ],
      reflection: {
        en: 'Interactive simulations turn passive observation into active mathematical discovery, allowing students to test “what if?” scenarios effortlessly.',
        ar: 'تحوّل المحاكاة التفاعلية المشاهدة السلبية إلى استكشاف رياضي نشط يمكّن الطالب من طرح تساؤلات «ماذا لو؟» واختبارها فورًا.',
      },
      updatedAt: '2026-12-22',
    },

    // ─── Mathematics Lessons & Curriculum Resources (Math Lessons) ───
    {
      id: 'proj-lesson-ma-106',
      category: 'math-lessons',
      status: 'published',
      title: {
        en: 'Lesson Plan MA.1.06: Linear & Step Functions (Grade 10B)',
        ar: 'خطة درس MA.1.06: النمذجة بالدوال الخطية والدالة الدرجية (الصف 10B)',
      },
      summary: {
        en: 'Complete 95-minute STEM Elmenya lesson plan covering linear regression, piecewise, absolute-value, and step functions with real-world modeling tasks.',
        ar: 'خطة درس متكاملة لمدة 95 دقيقة لمدرسة STEM المنيا تتناول الدوال الخطية والانحدار الخطي ودوال القيمة المطلقة والدالة الدرجية مع تطبيقات واقعية.',
      },
      overview: {
        en: 'Prepared for Grade 10B at STEM Elmenya (Period 1, Tuesday 17 Nov 2026). Integrates brainstorming warm-ups, Desmos regression modeling, piecewise tariff analysis, think-pair-share gallery walks, jigsaw problem-solving, and exit tickets.',
        ar: 'خطة أُعدّت للصف العاشر (10B) بمدرسة المتفوقين للعلوم والتكنولوجيا بالمنيا. تدمج بين العصف الذهني، واستكشاف خط الانحدار عبر Desmos، ونمذجة التعريفات الواقعية، وممشى المعرض، واستراتيجية جيكسو، وتذكرة الخروج.',
      },
      objectives: [
        {
          en: 'Create linear models from real data, compute the least-squares regression line, and interpret correlation (r).',
          ar: 'بناء نموذج خطي من بيانات واقعية وحساب خط انحدار المربعات الصغرى وتفسير معامل الارتباط.',
        },
        {
          en: 'Identify, graph, and interpret piecewise, absolute-value, and step functions in real-world contexts.',
          ar: 'تمثيل وتفسير الدوال المتعددة التعريف ودوال القيمة المطلقة والدالة الدرجية في مواقف حياتية.',
        },
        {
          en: 'Distinguish between inverse variation and inverse functions, and perform function composition.',
          ar: 'التمييز بين التغير العكسي والدالة العكسية وتنفيذ تركيب الدوال.',
        },
      ],
      tools: ['STEM Lesson Template', 'Desmos', 'Graphing Calculator', 'PDF (5 pages)'],
      steps: [
        {
          en: 'Warm-up brainstorming: classify real-life functional relationships (10 min).',
          ar: 'تهيئة وعصف ذهني لتصنيف علاقات حياتية إلى خطية وغير خطية (10 دقائق).',
        },
        {
          en: 'Practical group investigation: scatter plot and regression line using Desmos (25 min).',
          ar: 'استقصاء جماعي عملي لرسم مخطط التشتت وخط الانحدار باستخدام Desmos (25 دقيقة).',
        },
        {
          en: 'Problem-based modeling of parking-fee/electricity tariffs as step functions (15 min).',
          ar: 'نمذجة جداول الرسوم والتعريفات كدوال درجية ومتعددة التعريف (15 دقيقة).',
        },
        {
          en: 'Pair gallery walk for absolute-value translations (15 min), jigsaw on variation & inverses (20 min), and exit ticket (10 min).',
          ar: 'ممشى المعرض لتحويلات القيمة المطلقة (15 د)، وجيكسو للتغير والعكسية (20 د)، وتذكرة خروج (10 د).',
        },
      ],
      finalProduct: {
        en: 'Printable 5-page official lesson plan PDF with assessment rubrics, Capstone links, and homework references.',
        ar: 'ملف PDF رسمي مكوّن من 5 صفحات يتضمن أنشطة التقويم التكويني والربط بمشروع الكابستون والواجب المنزلي.',
      },
      mediaEvidence: [],
      externalLinks: [
        {
          label: {
            en: 'Open Lesson Plan MA.1.06 (PDF — 5 pages)',
            ar: 'فتح خطة الدرس MA.1.06 (PDF — 5 صفحات)',
          },
          url: '/assets/aistudio/Lesson_Plan_MA.1.06_Grade_10B_d685b0de.pdf',
        },
      ],
      reflection: {
        en: 'Because the outcome is dense with concepts, combining active group tasks with structured follow-up practice keeps pacing realistic without sacrificing conceptual depth.',
        ar: 'نظرًا لثراء المخرج التعليمي بالمفاهيم، فإن الجمع بين الأنشطة الجماعية النشطة والتدريب المنظم بعد الحصة يحقق توازنًا بين الإيقاع والفهم العميق.',
      },
      updatedAt: '2026-11-17',
    },
    {
      id: 'proj-lesson-ma-107',
      category: 'math-lessons',
      status: 'published',
      title: {
        en: 'Lesson Plan MA.1.07: Trigonometric Ratios & Modeling (Grade 10B)',
        ar: 'خطة درس MA.1.07: النسب المثلثية والنمذجة (الصف 10B)',
      },
      summary: {
        en: 'Complete 95-minute STEM Elmenya lesson plan covering the unit circle, directed angles, six trig functions, sine/cosine laws, and clinometer field measurements.',
        ar: 'خطة درس متكاملة لمدة 95 دقيقة لمدرسة STEM المنيا تشمل دائرة الوحدة والزوايا الموجهة والدوال المثلثية الست وقانوني الجيب وجيب التمام وقياس الارتفاعات.',
      },
      overview: {
        en: 'Prepared for Grade 10B at STEM Elmenya (Period 1, Tuesday 15 Dec 2026). Connects right-triangle trigonometry to GeoGebra unit-circle investigations, group derivations of sine and cosine laws, and hands-on indirect height measurement using a clinometer.',
        ar: 'خطة أُعدّت للصف العاشر (10B) بمدرسة المتفوقين بالمنيا. تربط بين النسب المثلثية واستكشاف دائرة الوحدة عبر GeoGebra، واشتقاق قانوني الجيب وجيب التمام، وقياس الارتفاعات غير المباشرة عمليًا بجهاز الكلينومتر.',
      },
      objectives: [
        {
          en: 'Construct positive, negative, and co-terminal angles and link unit circle coordinates to (cos θ, sin θ).',
          ar: 'رسم الزوايا الموجبة والسالبة والمتكافئة وربط إحداثيات دائرة الوحدة بجيب التمام والجيب.',
        },
        {
          en: 'Define all six trigonometric functions, quadrant signs, and related angles.',
          ar: 'تعريف الدوال المثلثية الست وتحديد إشاراتها في الأرباع الأربعة واستخدام الزوايا المرتبطة.',
        },
        {
          en: 'Derive and apply the Laws of Sines and Cosines and solve elevation/depression modeling problems.',
          ar: 'اشتقاق وتطبيق قانوني الجيب وجيب التمام وحل مسائل زوايا الارتفاع والانخفاض الواقعية.',
        },
      ],
      tools: ['STEM Lesson Template', 'GeoGebra', 'Desmos', 'Clinometer', 'PDF (5 pages)'],
      steps: [
        {
          en: 'Quick quiz warm-up reviewing right-triangle ratios and Pythagorean theorem (10 min).',
          ar: 'مراجعة سريعة للنسب المثلثية ونظرية فيثاغورس (10 دقائق).',
        },
        {
          en: 'Group investigation building the unit circle and directed angles (20 min).',
          ar: 'استقصاء جماعي لبناء دائرة الوحدة والزوايا الموجهة (20 دقيقة).',
        },
        {
          en: 'Pairs define reciprocal functions and complete quadrant sign tables (15 min).',
          ar: 'عمل ثنائي لتعريف المقلوبات المثلثية واستكمال جدول الإشارات (15 دقيقة).',
        },
        {
          en: 'Jigsaw derivations of sine/cosine laws (25 min), hands-on clinometer height measurement (15 min), and exit ticket (10 min).',
          ar: 'اشتقاق قانوني الجيب وجيب التمام بأسلوب جيكسو (25 د)، وتطبيق عملي بالكلينومتر (15 د)، وتذكرة خروج (10 د).',
        },
      ],
      finalProduct: {
        en: 'Printable 5-page official lesson plan PDF integrating practical surveying tasks linked to physics and capstone prototypes.',
        ar: 'ملف PDF رسمي مكوّن من 5 صفحات يربط حساب المثلثات بالفيزياء ومهام المساحة في مشاريع الكابستون.',
      },
      mediaEvidence: [],
      externalLinks: [
        {
          label: {
            en: 'Open Lesson Plan MA.1.07 (PDF — 5 pages)',
            ar: 'فتح خطة الدرس MA.1.07 (PDF — 5 صفحات)',
          },
          url: '/assets/aistudio/Lesson_Plan_MA.1.07_Grade_10B_f778d1a9.pdf',
        },
      ],
      reflection: {
        en: 'Measuring real classroom heights with a clinometer turns abstract elevation angles into an unforgettable hands-on mathematical experience.',
        ar: 'قياس ارتفاعات حقيقية باستخدام جهاز الكلينومتر يحوّل زوايا الارتفاع والانخفاض المجردة إلى تجربة رياضية ملموسة لا تُنسى.',
      },
      updatedAt: '2026-12-15',
    },
    {
      id: 'proj-math-glossary',
      category: 'math-lessons',
      status: 'published',
      title: {
        en: 'Mathematics Glossary in English (Grades 1–6 · Egypt)',
        ar: 'قاموس مصطلحات الرياضيات باللغة الإنجليزية (الصفوف 1–6)',
      },
      summary: {
        en: 'A comprehensive 35-page bilingual Arabic–English visual mathematics reference organized across 14 units with color-coded grade badges, diagrams, formulas, and question keywords.',
        ar: 'مرجع مصوّر شامل ثنائي اللغة (35 صفحة) يضم 14 وحدة تغطي مصطلحات المرحلة الابتدائية في مصر بألوان مخصصة لكل صف دراسي مع رسومات توضيحية وقوانين وكلمات مفتاحية للمسائل.',
      },
      overview: {
        en: 'Collaborative group reference developed under the supervision of Prof. Marwa Gamal M. Shehata (2026/2027 Edition) by Mohamed Alaa El-Din Mahmoud, Mahmoud Sayed Mohamed, Noury Hazem Farouk, Shrouk Nasif Ahmed, and Marwa Mohamed Mostafa.',
        ar: 'مشروع جماعي من إعداد محمد علاء الدين محمود، محمود سيد محمد، نوري حازم فاروق، شروق ناصف أحمد، ومروة محمد مصطفى، تحت إشراف أ.د. مروة جمال شحاتة (إصدار 2026/2027).',
      },
      objectives: [
        {
          en: 'Bridge Arabic and English mathematical vocabulary clearly for Egyptian primary learners (Grades 1–6).',
          ar: 'تيسير الانتقال وفهم المصطلحات الرياضية باللغتين العربية والإنجليزية لطلاب الصفوف 1–6.',
        },
        {
          en: 'Provide visual diagrams (arrays, fraction strips, factor trees, unit conversion ladders, and bar graphs).',
          ar: 'تضمين رسوم توضيحية عملية كالشريط الكسري وشجرة العوامل وسلم التحويل والتمثيل بالأعمدة.',
        },
      ],
      tools: ['Bilingual Typesetting', 'Visual Diagrams', 'Curriculum Alignment', 'PDF (35 pages)'],
      steps: [
        {
          en: 'Mapped all primary mathematics terms across 14 progressive units and tagged the introducing grade level.',
          ar: 'حصر مصطلحات الرياضيات وتصنيفها ضمن 14 وحدة مع ترميز لوني يوضح صف بداية تدريس كل مصطلح.',
        },
        {
          en: 'Designed illustrated visual anchors, formulas sheet, instruction words, and common word-problem phrases.',
          ar: 'تصميم الرسوم التوضيحية وقسم الرموز والقوانين الشائعة وكلمات التعليمات والعبارات الكلامية.',
        },
      ],
      finalProduct: {
        en: 'Publication-ready 35-page bilingual Mathematics Glossary PDF (2026/2027 Edition).',
        ar: 'قاموس رياضيات ثنائي اللغة جاهز للطباعة والاستخدام الصفي (35 صفحة، إصدار 2026/2027).',
      },
      mediaEvidence: [],
      externalLinks: [
        {
          label: {
            en: 'Open Mathematics Glossary (PDF — 35 pages)',
            ar: 'فتح قاموس مصطلحات الرياضيات (PDF — 35 صفحة)',
          },
          url: '/assets/aistudio/Math_Glossary_Grades_1-6__2__a57163c4.pdf',
        },
      ],
      reflection: {
        en: 'Language barriers often hide a concept a student already understands; visual bilingual glossaries protect confidence and mathematical accuracy.',
        ar: 'كثيرًا ما تحجب اللغة مفهومًا يفهمه الطالب بالفعل؛ لذا تسهم القواميس البصرية ثنائية اللغة في حماية ثقة المتعلم ودقة تعبيره الرياضي.',
      },
      updatedAt: '2026-12-20',
    },

    // ─── STEM Diploma Coursework & Field Visits ───
    {
      id: 'proj-professionalism-math',
      category: 'stem-diploma',
      status: 'published',
      title: {
        en: 'Professionalism in Mathematics Teaching',
        ar: 'المهنية في مجال تدريس الرياضيات',
      },
      summary: {
        en: 'Bilingual (Arabic & English) 7-page reflective essay exploring fairness, respect, subject mastery, pedagogical skill, collaboration, and ethical impact in STEM mathematics classrooms.',
        ar: 'مقال تأملي ثنائي اللغة (7 صفحات) يناقش معنى المهنية الحقيقية لمعلم الرياضيات: العدالة والتقييم المنصف، احترام أفكار الطلاب، إتقان المادة، ومراعاة الفروق الفردية في بيئة STEM.',
      },
      overview: {
        en: 'Prepared as part of the STEM Diploma under the supervision of Dr. Mostafa Khalil (Specialization: Mathematics). Structured into nine core principles presented in both Arabic and English.',
        ar: 'أُعدّ ضمن برنامج دبلوم STEM تحت إشراف د. مصطفى خليل (تخصص الرياضيات)، ويضم تسعة محاور أساسية معروضة باللغتين العربية والإنجليزية.',
      },
      objectives: [
        {
          en: 'Articulate an ethical and pedagogical framework for professionalism in mathematics teaching.',
          ar: 'صياغة إطار أخلاقي وتربوي واضح للمهنية في تدريس الرياضيات.',
        },
        {
          en: 'Connect teacher professionalism directly to inquiry and reasoning inside STEM learning environments.',
          ar: 'ربط مهنية المعلم بتعزيز التفكير والاستقصاء داخل بيئات STEM.',
        },
      ],
      tools: ['Reflective Essay', 'Bilingual AR/EN', 'STEM Diploma', 'PDF (7 pages)'],
      steps: [
        {
          en: 'Synthesized nine core dimensions of professionalism from classroom experience and STEM coursework.',
          ar: 'تحديد تسعة أبعاد جوهرية للمهنية التربوية استنادًا إلى الخبرة الصفية ودراسة الدبلوم.',
        },
        {
          en: 'Authored and formatted matching Arabic and English editions into a clean 7-page document.',
          ar: 'صياغة وتنسيق نسختين متكافئتين بالعربية والإنجليزية ضمن وثيقة منظمة من 7 صفحات.',
        },
      ],
      finalProduct: {
        en: 'Complete 7-page bilingual reflective essay PDF.',
        ar: 'مقال تأملي ثنائي اللغة مكتمل ومصمم بصيغة PDF (7 صفحات).',
      },
      mediaEvidence: [],
      externalLinks: [
        {
          label: {
            en: 'Open Essay (PDF — 7 pages)',
            ar: 'فتح مقال المهنية في تدريس الرياضيات (PDF — 7 صفحات)',
          },
          url: '/assets/aistudio/________________________________53547e99.pdf',
        },
      ],
      reflection: {
        en: 'The true impact of a teacher is measured not only by what is explained in class, but by what remains in students’ ways of thinking and belief in their potential.',
        ar: 'الأثر الحقيقي للمعلم لا يُقاس فقط بما يشرحه داخل الفصل، بل بما يتركه في طريقة تفكير طلابه ونظرتهم إلى أنفسهم وإمكاناتهم.',
      },
      updatedAt: '2026-12-12',
    },
    {
      id: 'proj-stem-vs-traditional',
      category: 'stem-diploma',
      status: 'published',
      title: {
        en: 'Comparison Between STEM Schools and Traditional Schools',
        ar: 'مقارنة بين مدارس STEM والمدارس التقليدية',
      },
      summary: {
        en: 'Structured 4-page comparison across teacher/student roles, learning environment, facilities, and a practical Functions example from mathematics.',
        ar: 'مقارنة منظمة (4 صفحات) بين مدارس STEM والمدارس التقليدية عبر أربعة محاور: أدوار المعلم والطالب، بيئة التعلّم، التجهيزات والموارد، ومثال تطبيقي من درس الدوال.',
      },
      overview: {
        en: 'Prepared by Mohamed Alaa El-Din Mahmoud under the supervision of Dr. Mostafa Khalil. Contrasts problem-first inquiry (e.g., modeling water-bottle production cost) with concept-first textbook exercises.',
        ar: 'تقرير مقارن بإشراف د. مصطفى خليل، يبرز الفارق الجوهري بين البدء بمشكلة واقعية لاستكشاف مفهوم الدالة وبين الشرح التقليدي المباشر.',
      },
      objectives: [
        {
          en: 'Compare pedagogical roles, environments, and Fablab/technology resources side by side.',
          ar: 'المقارنة المنهجية بين الأدوار التربوية وبيئة التعلم والتجهيزات المعملية.',
        },
        {
          en: 'Illustrate the contrast using a concrete mathematics topic (Functions).',
          ar: 'توضيح الفارق العملي عبر مثال تطبيقي واضح لموضوع الدوال في الرياضيات.',
        },
      ],
      tools: ['Comparative Analysis', 'STEM Pedagogy', 'Mathematics Example', 'PDF (4 pages)'],
      steps: [
        {
          en: 'Built side-by-side comparison tables covering roles, environment, and facilities.',
          ar: 'إعداد جداول مقارنة واضحة للأدوار والبيئة التعليمية والموارد المتاحة.',
        },
        {
          en: 'Authored a practical Functions scenario contrasting real-world modeling with routine exercises.',
          ar: 'صياغة مثال الدوال لمقارنة النمذجة الواقعية بحل التمارين التقليدية.',
        },
      ],
      finalProduct: {
        en: 'Formatted 4-page comparative analysis PDF.',
        ar: 'تقرير مقارن منسق بصيغة PDF (4 صفحات).',
      },
      mediaEvidence: [],
      externalLinks: [
        {
          label: {
            en: 'Open Comparison Report (PDF — 4 pages)',
            ar: 'فتح تقرير المقارنة (PDF — 4 صفحات)',
          },
          url: '/assets/aistudio/Comparison_Between_STEM_and_Traditional_Schools_387f751d.pdf',
        },
      ],
      reflection: {
        en: 'The real value of STEM is not only modern laboratories—it is transforming the student from a passive receiver into an active investigator and problem-solver.',
        ar: 'القيمة الحقيقية لتعليم STEM ليست في الأجهزة الحديثة فحسب، بل في تحويل دور الطالب من متلقٍ للمعلومة إلى باحث ومستكشف وحلّال للمشكلات.',
      },
      updatedAt: '2026-11-28',
    },
    {
      id: 'proj-features-stem',
      category: 'stem-diploma',
      status: 'published',
      title: {
        en: 'A New Era of Education: Features of STEM Schools',
        ar: 'عصر جديد للتعليم: خصائص مدارس STEM',
      },
      summary: {
        en: 'Concise 1-page editorial essay introducing STEM school origins in Egypt, project-based learning, teamwork, scientific inquiry, and future student opportunities.',
        ar: 'مقال تعريفي موجز (صفحة واحدة) يستعرض نشأة مدارس STEM في مصر، والتعلم القائم على المشاريع، والعمل الجماعي، والاستقصاء العلمي، والفرص المستقبلية للطلاب.',
      },
      overview: {
        en: 'An accessible overview highlighting how Egyptian STEM schools reform secondary education by connecting interdisciplinary knowledge to real-world inquiry and higher-education readiness.',
        ar: 'نظرة مركزة حول دور مدارس المتفوقين للعلوم والتكنولوجيا في مصر في تطوير التعليم الثانوي وربط المعرفة بالاستقصاء العلمي والعمل الجماعي.',
      },
      objectives: [
        {
          en: 'Summarize the defining educational features of STEM schools clearly and concisely.',
          ar: 'تلخيص أبرز خصائص مدارس STEM بأسلوب واضح ومركّز.',
        },
      ],
      tools: ['Academic Essay', 'STEM Overview', 'PDF (1 page)'],
      steps: [
        {
          en: 'Drafted concise paragraphs linking global origins, Egyptian implementation, and student outcomes.',
          ar: 'صياغة المقال وربط النشأة العالمية بالتجربة المصرية وأثرها على الطلاب والأسر.',
        },
      ],
      finalProduct: {
        en: 'Clean framed 1-page printable PDF essay.',
        ar: 'مقال أنيق من صفحة واحدة جاهز للطباعة بصيغة PDF.',
      },
      mediaEvidence: [],
      externalLinks: [
        {
          label: {
            en: 'Open Essay (PDF — 1 page)',
            ar: 'فتح المقال (PDF — صفحة واحدة)',
          },
          url: '/assets/aistudio/Task_Mohamed_alaa_features_of_stem_schools__01cbdca7.pdf',
        },
      ],
      reflection: {
        en: 'Communicating STEM principles in plain, concise language helps families and educators appreciate its transformative vision.',
        ar: 'تقديم مبادئ STEM بلغة واضحة وموجزة يساعد المعلمين وأولياء الأمور على استيعاب قيمتها التربوية.',
      },
      updatedAt: '2026-11-10',
    },
    {
      id: 'proj-field-visit-1',
      category: 'stem-diploma',
      status: 'published',
      title: {
        en: 'My First Field Visit to a STEM School (Report 1)',
        ar: 'تقرير الزيارة الميدانية الأولى لمدرسة STEM بالمنيا',
      },
      summary: {
        en: 'Detailed 7-page observation report documenting laboratories, Fablab 3D printing, Capstone projects, scientific library, teacher roles, and residential school life.',
        ar: 'تقرير ميداني مفصّل (7 صفحات) يوثق المعامل، ومعمل التصنيع الرقمي (Fablab)، ومشاريع الكابستون، والمكتبة العلمية، ودور المعلم، والحياة المدرسية الداخلية.',
      },
      overview: {
        en: 'First official field visit report prepared by Mohamed Alaa El-Din Mahmoud under the supervision of Dr. Mostafa Khalil (STEM Diploma, Mathematics Specialization).',
        ar: 'التقرير الرسمي الأول للزيارة الميدانية، بإشراف د. مصطفى خليل ضمن متطلبات دبلوم STEM (تخصص الرياضيات).',
      },
      objectives: [
        {
          en: 'Observe how inquiry-based learning and Fablab prototyping operate in real school life.',
          ar: 'ملاحظة آلية تطبيق التعلم بالاستقصاء والنمذجة في معمل Fablab على أرض الواقع.',
        },
        {
          en: 'Connect Capstone challenges (water desalination, pH sensors, recycling) with mathematics modeling.',
          ar: 'ربط مشروعات الكابستون (تحلية المياه وحساسات القياس وإعادة التدوير) بالنمذجة الرياضية.',
        },
      ],
      tools: ['Field Observation', 'Reflective Report', 'STEM Diploma', 'PDF (7 pages)'],
      steps: [
        {
          en: 'Toured laboratories, library, Fablab, classrooms, and residential facilities at Minya STEM School.',
          ar: 'جولة ميدانية شملت المعامل والمكتبة ومعمل التصنيع والفصول والسكن المدرسي.',
        },
        {
          en: 'Organized observations into six reflective sections with table of contents and conclusion.',
          ar: 'تنظيم الملاحظات ضمن ستة محاور تأملية متكاملة وفهرس وخاتمة.',
        },
      ],
      finalProduct: {
        en: 'Structured 7-page illustrated-cover field visit report PDF.',
        ar: 'تقرير زيارة ميدانية منسق من 7 صفحات بصيغة PDF.',
      },
      mediaEvidence: [],
      externalLinks: [
        {
          label: {
            en: 'Open Field Visit Report 1 (PDF — 7 pages)',
            ar: 'فتح تقرير الزيارة الأولى (PDF — 7 صفحات)',
          },
          url: '/assets/aistudio/My_First_Field_Visit_to_a_STEM_School_8210b96d.pdf',
        },
      ],
      reflection: {
        en: 'Mathematics stopped feeling like isolated calculations—I saw it operating as a vital tool for analyzing data, modeling phenomena, and driving real student inventions.',
        ar: 'لم تعد الرياضيات مجرد حسابات معزولة؛ بل رأيتها أداة حيوية لتحليل البيانات ونمذجة الظواهر وتطوير حلول ابتكارية حقيقية.',
      },
      updatedAt: '2026-11-22',
    },
    {
      id: 'proj-field-visit-2',
      category: 'stem-diploma',
      status: 'published',
      title: {
        en: 'My Next Field Visit to a STEM School (Report 2)',
        ar: 'تقرير الزيارة الميدانية الثانية لمدرسة STEM بالمنيا',
      },
      summary: {
        en: 'Focused 5-page classroom observation report examining cooperative learning, flipped classroom routines, scaffolding, formative assessment, and vocabulary challenges.',
        ar: 'تقرير ملاحظة صفية مركّز (5 صفحات) يرصد التعلم التعاوني والفصل المقلوب والسقالات التعليمية والتقويم التكويني وتحدي المصطلحات الرياضية بالإنجليزية.',
      },
      overview: {
        en: 'Follow-up field visit report prepared by Mohamed Alaa El-Din Mahmoud under the supervision of Dr. Mostafa Khalil, linking live mathematics lessons directly to modern learning theories.',
        ar: 'تقرير الزيارة الميدانية الثانية بإشراف د. مصطفى خليل، يربط بين الممارسات الصفية الفعلية في حصص الرياضيات ونظريات التعلّم الحديثة.',
      },
      objectives: [
        {
          en: 'Identify practical classroom strategies: Cooperative Learning, Flipped Classroom, Peer Learning, Scaffolding, and Formative Assessment.',
          ar: 'رصد وتوثيق استراتيجيات التعلم التعاوني والفصل المقلوب وتعلم الأقران والسقالات والتقويم التكويني.',
        },
        {
          en: 'Analyze real instructional challenges such as curriculum density and English mathematical terminology.',
          ar: 'تحليل التحديات الواقعية مثل كثافة المنهج وصعوبة المصطلحات الرياضية باللغة الإنجليزية.',
        },
      ],
      tools: ['Classroom Observation', 'Pedagogical Analysis', 'STEM Diploma', 'PDF (5 pages)'],
      steps: [
        {
          en: 'Observed small-group (~15 students) mathematics classes, student presentations, and teacher scaffolding.',
          ar: 'حضور حصص الرياضيات ذات الكثافة الصغيرة (~15 طالبًا) وعروض الطلاب وتوجيهات المعلم.',
        },
        {
          en: 'Mapped each classroom routine to its educational approach and future teaching takeaways.',
          ar: 'ربط كل ممارسة صفية بالنهج التربوي المقابل واستخلاص الدروس لممارستي التدريسية المستقبلية.',
        },
      ],
      finalProduct: {
        en: 'Formatted 5-page classroom observation report PDF.',
        ar: 'تقرير ملاحظة صفية احترافي من 5 صفحات بصيغة PDF.',
      },
      mediaEvidence: [],
      externalLinks: [
        {
          label: {
            en: 'Open Field Visit Report 2 (PDF — 5 pages)',
            ar: 'فتح تقرير الزيارة الثانية (PDF — 5 صفحات)',
          },
          url: '/assets/aistudio/My_Next_Field_Visit_toSTEM_School_e80f1ec4.pdf',
        },
      ],
      reflection: {
        en: 'My future classroom goal became clear: guide students to think and justify their reasoning rather than handing them ready-made solutions.',
        ar: 'تبلور هدفي المستقبلي في التدريس بوضوح: مساعدة الطلاب على التفكير وبناء الفهم بدلًا من تقديم الحلول الجاهزة.',
      },
      updatedAt: '2026-12-05',
    },

    // ─── Academic Research & Reports ───
    {
      id: 'proj-sel-research',
      category: 'research',
      status: 'published',
      title: {
        en: 'Social and Emotional Learning (SEL) in STEM Schools',
        ar: 'التعلّم الاجتماعي والعاطفي (SEL) في مدارس STEM',
      },
      summary: {
        en: 'A 10-page collaborative academic report (17 peer-reviewed references) examining CASEL competencies, international and Egyptian evidence, field observations, and schoolwide implementation.',
        ar: 'بحث أكاديمي جماعي (10 صفحات و17 مرجعًا علميًا) يتناول كفاءات CASEL والأدلة الدولية والمصرية والملاحظات الميدانية واستراتيجيات دمج التعلّم الاجتماعي والعاطفي في مدارس STEM.',
      },
      overview: {
        en: 'Prepared by the Mathematics Specialization Group (STEM Diploma 2026/2027) under the supervision of Dr. Mostafa Khalil. Synthesizes meta-analyses (213 to 424 studies), Egyptian STEM student buoyancy research (n=916), a teacher-survey data chart, and practical SAFE integration routines.',
        ar: 'أعدّته مجموعة تخصص الرياضيات (دبلوم STEM 2026/2027) بإشراف د. مصطفى خليل. يجمع بين مراجعة دراسات ميتا تحليلية كبرى، ودراسة مصرية على 916 طالبًا، ورسم بياني لاستطلاع المعلمين، وتوصيات عملية للتطبيق.',
      },
      objectives: [
        {
          en: 'Explain the five CASEL SEL competencies and their theoretical grounding in STEM inquiry.',
          ar: 'توضيح كفاءات CASEL الخمس وأسسها النظرية داخل بيئات استقصاء STEM.',
        },
        {
          en: 'Evaluate teacher practice internationally and qualitatively through Minya STEM School visits.',
          ar: 'تقييم ممارسات المعلمين دوليًا ونوعيًا بالاستناد إلى الزيارات الميدانية.',
        },
        {
          en: 'Propose realistic solutions for curriculum time, bilingual vocabulary, and measurement challenges.',
          ar: 'تقديم حلول عملية لتحديات الوقت وكثافة المنهج والمصطلحات الإنجليزية والقياس.',
        },
      ],
      tools: ['Academic Research', 'Data Visualization', 'CASEL Framework', '17 References', 'PDF (10 pages)'],
      steps: [
        {
          en: 'Reviewed 17 published studies, meta-analyses, and national education reports.',
          ar: 'مراجعة وتحليل 17 مرجعًا ودراسة علمية وتقريرًا تربويًا.',
        },
        {
          en: 'Integrated qualitative observations from Minya STEM School field visits.',
          ar: 'دمج الملاحظات الميدانية النوعية المستخلصة من زيارات مدرسة المنيا للمتفوقين.',
        },
        {
          en: 'Designed a structured 10-page report with chart, references, and actionable recommendations.',
          ar: 'إخراج التقرير الأكاديمي في 10 صفحات متكاملة مع رسم بياني وقائمة مراجع وتوصيات.',
        },
      ],
      finalProduct: {
        en: 'Complete 10-page research report PDF with contents, data chart, 17 references, and letter of thanks.',
        ar: 'تقرير بحثي أكاديمي متكامل بصيغة PDF (10 صفحات) شامل الفهرس والبيانات والمراجع.',
      },
      mediaEvidence: [],
      externalLinks: [
        {
          label: {
            en: 'Open SEL Research Report (PDF — 10 pages)',
            ar: 'فتح بحث التعلّم الاجتماعي والعاطفي (PDF — 10 صفحات)',
          },
          url: '/assets/aistudio/SEL_in_STEM_Schools_de6d79fa.pdf',
        },
      ],
      reflection: {
        en: 'Behind every formula and every failed lab trial is a young learner building resilience; strong scientific knowledge and emotional maturity grow together.',
        ar: 'خلف كل معادلة وتجربة علمية متعلم يبني مرونته وصبره؛ فالمعرفة العلمية المتينة والنضج العاطفي ينموان معًا.',
      },
      updatedAt: '2026-12-18',
    },
    {
      id: 'proj-online-lectures',
      category: 'research',
      status: 'published',
      title: {
        en: 'The Advantages and Disadvantages of Online Lectures',
        ar: 'مزايا وعيوب المحاضرات عبر الإنترنت',
      },
      summary: {
        en: 'A balanced 3-page analytical paper weighing accessibility, cost savings, and flexibility against communication barriers, distractions, and infrastructure challenges.',
        ar: 'ورقة تحليلية متوازنة (3 صفحات) تناقش مزايا المحاضرات الإلكترونية كالمرونة وتوفير التكاليف مقابل تحديات التفاعل والتشتت والاتصال التقني.',
      },
      overview: {
        en: 'Prepared by Mohamed Alaa El-Din Mahmoud under the supervision of Dr. Hala Ismail (STEM Diploma 2026/2027). Concludes by advocating a blended model combining online flexibility with direct classroom interaction.',
        ar: 'أعدّها محمد علاء الدين محمود تحت إشراف د. هالة إسماعيل (دبلوم STEM 2026/2027)، وتخلص إلى أهمية الدمج المدروس بين التعليم الإلكتروني والحضوري.',
      },
      objectives: [
        {
          en: 'Present an objective, balanced evaluation of online lectures for students and universities.',
          ar: 'تقديم تقييم موضوعي متوازن للمحاضرات الإلكترونية بالنسبة للطلاب والجامعات.',
        },
        {
          en: 'Recommend blended learning practices to overcome isolation and connectivity hurdles.',
          ar: 'اقتراح التعليم المدمج لتحقيق التوازن بين المرونة والتفاعل المباشر.',
        },
      ],
      tools: ['Academic Writing', 'Critical Analysis', 'PDF (3 pages)'],
      steps: [
        {
          en: 'Structured into four clear sections: Introduction, Advantages, Disadvantages, and Conclusion.',
          ar: 'تنظيم المقال في أربعة أقسام متدرجة: المقدمة، المزايا، العيوب، والخاتمة.',
        },
      ],
      finalProduct: {
        en: 'Formatted 3-page analytical PDF paper.',
        ar: 'ورقة تحليلية منسقة بصيغة PDF (3 صفحات).',
      },
      mediaEvidence: [],
      externalLinks: [
        {
          label: {
            en: 'Open Paper (PDF — 3 pages)',
            ar: 'فتح ورقة المحاضرات عبر الإنترنت (PDF — 3 صفحات)',
          },
          url: '/assets/aistudio/task_Mohamed_alaa_ed36410c.pdf',
        },
      ],
      reflection: {
        en: 'Effective digital learning depends as much on thoughtful human connection and reliable infrastructure as on the platform itself.',
        ar: 'نجاح التعليم الرقمي يعتمد على التفاعل البشري المدروس والبنية التقنية الموثوقة بقدر اعتماده على المنصة نفسها.',
      },
      updatedAt: '2026-11-15',
    },

    // ─── Presentations & Event Posters ───
    {
      id: 'proj-field-experiences-deck',
      category: 'presentations',
      status: 'published',
      title: {
        en: 'Our Field Experiences in STEM Schools (Presentation)',
        ar: 'خبراتنا الميدانية في مدارس STEM (عرض تقديمي)',
      },
      summary: {
        en: 'A 10-slide editorial presentation featuring authentic Minya STEM School classroom photos, connecting observations directly to Vygotsky, constructivism, and scaffolding.',
        ar: 'عرض تقديمي احترافي من 10 شرائح مدعّم بصور حقيقية من فصول ومعامل مدرسة STEM بالمنيا، يربط الملاحظات الميدانية بنظريات البنائية الاجتماعية والسقالات التعليمية.',
      },
      overview: {
        en: 'Created by the Mathematics Specialization Group (5 members led by Mohamed Alaa El-Din Mahmoud) under the supervision of Dr. Mostafa Khalil. Visualizes collaborative groups (~15 students), the Prepare–Explain–Reflect cycle, interactive boards, and interdisciplinary AI/science capstone projects.',
        ar: 'عرض جماعي لمجموعة تخصص الرياضيات (5 أعضاء بقيادة محمد علاء الدين محمود) بإشراف د. مصطفى خليل. يوثّق التعلم التعاوني، ودورة «التحضير – الشرح – التأمل»، والسبورات التفاعلية، وتوظيف الرياضيات في مشاريع العلوم والذكاء الاصطناعي.',
      },
      objectives: [
        {
          en: 'Translate live field photographs and notes into a structured learning-theory presentation.',
          ar: 'تحويل الصور والملاحظات الميدانية الحقيقية إلى عرض تقديمي مرتبط بنظريات التعلّم.',
        },
        {
          en: 'Demonstrate how mathematics acts as the modeling language across physics, chemistry, and AI projects.',
          ar: 'إبراز دور الرياضيات كلغة نمذجة مشتركة في مشاريع الفيزياء والكيمياء والذكاء الاصطناعي.',
        },
      ],
      tools: ['Presentation Design', 'Field Photography', 'Learning Theories', 'PDF (10 slides)'],
      steps: [
        {
          en: 'Selected authentic photographs from classroom visits and student project exhibitions.',
          ar: 'اختيار صور حقيقية معبّرة من داخل الفصول ومعارض مشاريع الطلاب.',
        },
        {
          en: 'Designed a cohesive 10-slide editorial deck balancing visual storytelling with theory takeaways.',
          ar: 'تصميم عرض متناسق من 10 شرائح يوازن بين السرد البصري والخلاصة التربوية.',
        },
      ],
      finalProduct: {
        en: 'Complete 10-slide presentation deck PDF.',
        ar: 'عرض تقديمي مكتمل مكوّن من 10 شرائح بصيغة PDF.',
      },
      mediaEvidence: [],
      externalLinks: [
        {
          label: {
            en: 'Open Presentation Deck (PDF — 10 slides)',
            ar: 'فتح العرض التقديمي (PDF — 10 شرائح)',
          },
          url: '/assets/aistudio/Our_Field_Experiences_in_STEM_Schools_bdb39684.pdf',
        },
      ],
      reflection: {
        en: 'Pairing real classroom photography with concise theoretical callouts makes faculty discussions richer and immediately grounded in reality.',
        ar: 'ربط الصور الواقعية من داخل الصف بملاحظات نظرية موجزة يجعل النقاش الأكاديمي أكثر حيوية وارتباطًا بالواقع.',
      },
      updatedAt: '2026-12-16',
    },
    {
      id: 'proj-sel-posters',
      category: 'presentations',
      status: 'published',
      title: {
        en: 'Emotional & Motivational Factors — Presentation Posters',
        ar: 'ملصقات فعالية: العوامل العاطفية والتحفيزية في مدارس STEM',
      },
      summary: {
        en: 'Two distinct event poster designs created for STEM TITANS (Group 3) presentation day: an editorial dark-navy collage and a bold blue announcement card.',
        ar: 'تصميمان متميزان لملصقات يوم العرض لمجموعة STEM TITANS (Group 3): نسخة تحريرية داكنة بكولاج صور ونسخة إعلانية زرقاء جذابة.',
      },
      overview: {
        en: 'Promotional visual campaign supporting the group presentation on emotional and motivational factors in STEM learning (“Where hearts power minds”).',
        ar: 'حملة ملصقات تعريفية لمرافقة عرض المجموعة حول العوامل العاطفية والدافعية في تعلّم STEM.',
      },
      objectives: [
        {
          en: 'Build anticipation and clear visual identity for the group presentation day.',
          ar: 'صناعة حضور بصري احترافي وهوية واضحة ليوم العرض التقديمي.',
        },
      ],
      tools: ['Canva', 'Event Poster Design', 'Editorial Layout', 'Visual Branding'],
      steps: [
        {
          en: 'Produced an announcement teaser poster with B&W classroom photography and curved color block.',
          ar: 'تصميم ملصق تشويقي يجمع بين التصوير الأحادي ومساحة لونية منحنية واضحة.',
        },
        {
          en: 'Refined a high-contrast dark navy Presentation Day collage poster featuring the official STEM TITANS logo.',
          ar: 'تصميم نسخة العرض النهائية بأسلوب كولاج داكن متباين يحمل الشعار الرسمي للمجموعة.',
        },
      ],
      finalProduct: {
        en: 'Two high-resolution vertical event posters ready for digital sharing and print.',
        ar: 'ملصقان عاليا الدقة جاهزان للنشر الرقمي والطباعة.',
      },
      mediaEvidence: [
        {
          id: 'poster-sel-editorial',
          type: 'image',
          url: '/assets/aistudio/stem_titans_presentation_poster_0aa5609e.png',
          caption: {
            en: 'Final Presentation Day Poster — Dark Navy Editorial Collage (“Where hearts power minds.”)',
            ar: 'ملصق يوم العرض النهائي — كولاج كحلي داكن («حيث تُحرّك القلوبُ العقول»)',
          },
          fit: 'cover',
        },
        {
          id: 'poster-sel-announcement',
          type: 'image',
          url: '/assets/aistudio/STEM_TITANS_Poster_v3_693490a5.png',
          caption: {
            en: 'Teaser Announcement Poster — “Join Us for Our Next Presentation”',
            ar: 'ملصق الدعوة التشويقي — «انضموا إلينا في عرضنا القادم»',
          },
          fit: 'cover',
        },
      ],
      externalLinks: [
        {
          label: {
            en: 'Open Final Poster (PNG)',
            ar: 'فتح الملصق النهائي (PNG)',
          },
          url: '/assets/aistudio/stem_titans_presentation_poster_0aa5609e.png',
        },
        {
          label: {
            en: 'Open Announcement Poster (PNG)',
            ar: 'فتح ملصق الدعوة (PNG)',
          },
          url: '/assets/aistudio/STEM_TITANS_Poster_v3_693490a5.png',
        },
      ],
      reflection: {
        en: 'Exploring two contrasting moods—playful teaser vs. editorial showcase—strengthens audience alignment across each stage of an event.',
        ar: 'إنتاج نسختين مختلفتين بصريًا (تشويقية ونهائية) يعزز وضوح الرسالة وتناسبها مع كل مرحلة من مراحل الفعالية.',
      },
      updatedAt: '2026-12-19',
    },

    // ─── Creative Design, Infographics & Visual Identity ───
    {
      id: 'proj-stem-transformation',
      category: 'canva-designs',
      status: 'published',
      title: {
        en: 'My Transformation After the STEM Diploma (Infographic)',
        ar: 'تحوّلي التربوي بعد دبلوم STEM (إنفوجرافيك)',
      },
      summary: {
        en: 'Visual spectrum infographic tracing the shift from traditional teacher-centered instruction to inquiry-based STEM pedagogy across seven key discoveries.',
        ar: 'إنفوجرافيك بصري مميز يوثّق التحول من التدريس التقليدي المتمحور حول المعلم إلى تعليم STEM القائم على الاستقصاء عبر سبعة اكتشافات رئيسية.',
      },
      overview: {
        en: 'Prepared by Mohamed Alaa El-Din Mahmoud under the supervision of Dr. Mostafa Khalil. Uses a wave-spectrum metaphor (“one grey signal in, seven discoveries out”) comparing before and after perspectives. Deduplicated from matching JPG + PDF exports into a single showcase.',
        ar: 'بإشراف د. مصطفى خليل. يستخدم استعارة الطيف الموجي للمقارنة بين الرؤية التدريسية قبل الدبلوم وبعده. تم دمج نسختي الصورة وملف PDF المكررتين في بطاقة واحدة تعرض الصورة بدقة عالية وتوفر PDF للتحميل.',
      },
      objectives: [
        {
          en: 'Visualize personal pedagogical growth cleanly in one scannable poster.',
          ar: 'تصوير التطور المهني الشخصي بوضوح في لوحة بصرية واحدة سهلة القراءة.',
        },
      ],
      tools: ['Infographic Design', 'Visual Metaphor', 'High-Res JPG + PDF'],
      steps: [
        {
          en: 'Mapped before-and-after dimensions: teacher role, student role, method, process, environment, assessment, and goal.',
          ar: 'تحديد أبعاد المقارنة قبل وبعد: دور المعلم، دور الطالب، الطريقة، العملية، البيئة، التقييم، والهدف.',
        },
        {
          en: 'Designed unified high-resolution poster exported as both JPG preview and printable PDF.',
          ar: 'إخراج الإنفوجرافيك بدقة عالية كصورة للعرض ونسخة PDF للطباعة.',
        },
      ],
      finalProduct: {
        en: 'High-resolution visual infographic (JPG preview + matching printable PDF).',
        ar: 'إنفوجرافيك عالي الدقة متاح للمعاينة المباشرة والتحميل بصيغة PDF.',
      },
      mediaEvidence: [
        {
          id: 'img-stem-transform',
          type: 'image',
          url: '/assets/aistudio/STEM_Transformation_Infographic__2__33e7ccf6.jpg',
          caption: {
            en: 'My Transformation After the STEM Diploma — From Traditional Teaching to STEM-Based Teaching',
            ar: 'تحوّلي بعد دبلوم STEM — من التدريس التقليدي إلى التعليم القائم على STEM',
          },
          fit: 'contain',
        },
      ],
      externalLinks: [
        {
          label: {
            en: 'Open Printable PDF Version',
            ar: 'فتح نسخة PDF القابلة للطباعة',
          },
          url: '/assets/aistudio/trans_program_STEM_0012d045.pdf',
        },
        {
          label: {
            en: 'Open Full-Resolution Image (JPG)',
            ar: 'فتح الصورة بدقة كاملة (JPG)',
          },
          url: '/assets/aistudio/STEM_Transformation_Infographic__2__33e7ccf6.jpg',
        },
      ],
      reflection: {
        en: 'STEM did not only change how I teach; it changed how I understand learning itself.',
        ar: 'لم يغيّر STEM طريقتي في التدريس فقط، بل غيّر فهمي للتعلّم ذاته.',
      },
      updatedAt: '2026-12-14',
    },
    {
      id: 'proj-habits-of-mind',
      category: 'canva-designs',
      status: 'published',
      title: {
        en: 'Habits of Mind Bilingual Mind Map (16 Habits)',
        ar: 'خريطة ذهنية: عادات العقل الـ 16 (ثنائية اللغة)',
      },
      summary: {
        en: 'Color-coded Arabic–English mind map organizing all 16 Habits of Mind into four balanced pillars: Self-Regulation, Thinking & Inquiry, Communication & Collaboration, and Creativity & Openness.',
        ar: 'خريطة ذهنية ثنائية اللغة ومنظّمة بالألوان تصنّف عادات العقل الـ 16 ضمن أربعة محاور رئيسية: التحكم الذاتي، التفكير والاستقصاء، التواصل والتعاون، والإبداع والانفتاح.',
      },
      overview: {
        en: 'Designed as a quick-reference classroom visual linking cognitive and dispositional habits essential for deep STEM problem-solving.',
        ar: 'أداة مرجعية سريعة للطلاب والمعلمين توضح العادات العقلية والوجدانية الداعمة لحل المشكلات والتفكير العميق.',
      },
      objectives: [
        {
          en: 'Present all 16 Habits of Mind simultaneously in clear Arabic and English.',
          ar: 'عرض عادات العقل الست عشرة معًا بصياغة عربية وإنجليزية واضحة.',
        },
      ],
      tools: ['Mind Mapping', 'Bilingual Infographic', 'PNG'],
      steps: [
        {
          en: 'Grouped the 16 habits into four color-coded cognitive branches for instant recall.',
          ar: 'تجميع العادات في أربعة فروع لونية مميزة لتسهيل الاستيعاب والتذكر.',
        },
      ],
      finalProduct: {
        en: 'Landscape high-resolution bilingual mind map PNG.',
        ar: 'خريطة ذهنية أفقية عالية الدقة ثنائية اللغة بصيغة PNG.',
      },
      mediaEvidence: [
        {
          id: 'img-habits-of-mind',
          type: 'image',
          url: '/assets/aistudio/Habits_of_Mind_20261210_162813______9399387a.png',
          caption: {
            en: 'Habits of Mind — Four Pillars Bilingual Visual Map (عادات العقل)',
            ar: 'خريطة عادات العقل — المحاور الأربعة ثنائية اللغة',
          },
          fit: 'contain',
        },
      ],
      externalLinks: [
        {
          label: {
            en: 'Open Mind Map (PNG)',
            ar: 'فتح الخريطة الذهنية (PNG)',
          },
          url: '/assets/aistudio/Habits_of_Mind_20261210_162813______9399387a.png',
        },
      ],
      reflection: {
        en: 'Bilingual mind maps help learners internalize metacognitive vocabulary alongside core academic content.',
        ar: 'تساعد الخرائط الذهنية ثنائية اللغة المتعلمين على ترسيخ مفردات ما وراء المعرفة بالتوازي مع المحتوى الأكاديمي.',
      },
      updatedAt: '2026-12-10',
    },
    {
      id: 'proj-renewable-energy',
      category: 'canva-designs',
      status: 'published',
      title: {
        en: 'Renewable Energy Sources Infographic',
        ar: 'إنفوجرافيك: مصادر الطاقة المتجددة',
      },
      summary: {
        en: 'Rich five-column educational infographic comparing Solar, Wind, Hydropower, Geothermal, and Biomass energy along with four key sustainability benefits.',
        ar: 'إنفوجرافيك تعليمي شامل من خمسة أعمدة يقارن بين الطاقة الشمسية وطاقة الرياح والطاقة المائية والطاقة الحرارية الأرضية والكتلة الحيوية وأبرز فوائد الاستدامة.',
      },
      overview: {
        en: 'Branded with the STEM TITANS (Group 3) identity for STEM environmental and energy topics. Organizes advantages, main uses, and sustainability outcomes in an accessible visual grid.',
        ar: 'إنفوجرافيك يحمل هوية مجموعة STEM TITANS (Group 3) لتوضيح أنواع الطاقة المتجددة ومميزاتها واستخداماتها الرئيسية بطريقة بصرية جذابة.',
      },
      objectives: [
        {
          en: 'Compare five clean energy sources at a glance using consistent iconography and color coding.',
          ar: 'المقارنة السريعة بين خمسة مصادر للطاقة النظيفة باستخدام أيقونات وألوان متسقة.',
        },
      ],
      tools: ['Infographic Design', 'STEM Content', 'Visual Hierarchy', 'PNG'],
      steps: [
        {
          en: 'Structured each energy column identically: visual photo, definition, three advantages, and main uses.',
          ar: 'توحيد هيكل كل عمود: صورة واقعية، تعريف مبسط، ثلاث مزايا، وأهم الاستخدامات.',
        },
        {
          en: 'Added bottom summary strip highlighting environmental, security, economic, and future benefits.',
          ar: 'إضافة شريط سفلي يلخص الفوائد البيئية والاقتصادية وأمن الطاقة والمستقبل المستدام.',
        },
      ],
      finalProduct: {
        en: 'High-resolution printable STEM infographic PNG.',
        ar: 'إنفوجرافيك STEM عالي الدقة جاهز للعرض والطباعة.',
      },
      mediaEvidence: [
        {
          id: 'img-renewable-energy',
          type: 'image',
          url: '/assets/aistudio/file_0000000089b481f48180f07011efa753_c95fba02.png',
          caption: {
            en: 'Renewable Energy Sources — Solar, Wind, Hydropower, Geothermal & Biomass',
            ar: 'مصادر الطاقة المتجددة — الشمسية، الرياح، المائية، الحرارية الأرضية، والكتلة الحيوية',
          },
          fit: 'contain',
        },
      ],
      externalLinks: [
        {
          label: {
            en: 'Open Infographic (PNG)',
            ar: 'فتح الإنفوجرافيك (PNG)',
          },
          url: '/assets/aistudio/file_0000000089b481f48180f07011efa753_c95fba02.png',
        },
      ],
      reflection: {
        en: 'Consistent parallel columns make scientific comparisons effortless for learners to read and remember.',
        ar: 'توحيد الأعمدة المتوازية يسهّل على الطالب عقد المقارنات العلمية واستيعاب الفروق بلمحة سريعة.',
      },
      updatedAt: '2026-12-08',
    },
    {
      id: 'proj-effective-stem-teacher',
      category: 'canva-designs',
      status: 'published',
      title: {
        en: 'The Effective STEM Teacher — Mind Map (v2 & Doodle Draft)',
        ar: 'خريطة ذهنية: معلم STEM الفعّال (النسخة المطوّرة والمسودة الأولى)',
      },
      summary: {
        en: 'Visual A3 mind map mapping the teacher’s ultimate goals, student roles, professional competencies, STEM mindset, and personal trait roots—preserving both final tree and doodle draft.',
        ar: 'خريطة ذهنية بمقاس A3 توضح أهداف المعلم، وأدواره مع الطلاب، والكفايات المهنية، وعقلية STEM، والجذور الشخصية—تضم النسخة المطوّرة على شكل شجرة إلى جانب المسودة الأولى المرسومة.',
      },
      overview: {
        en: 'Combines two iterations of the same mind map into one structured entry so viewers can compare the polished iconographic tree version alongside the earlier hand-drawn doodle layout.',
        ar: 'تجمع هذه البطاقة بين مرحلتين من تصميم نفس الخريطة الذهنية: النسخة النهائية الاحترافية بأسلوب الشجرة والأيقونات، والنسخة الأولى بأسلوب الرسم اليدوي.',
      },
      objectives: [
        {
          en: 'Synthesize the complete profile of an effective STEM educator on a single A3 visual sheet.',
          ar: 'تلخيص ملامح معلم STEM الفعّال في لوحة بصرية واحدة بمقاس A3.',
        },
      ],
      tools: ['Mind Mapping', 'A3 Print Design', 'Visual Iteration'],
      steps: [
        {
          en: 'Version 1 (Doodle): drafted core structure with warm hand-drawn boxes and arrows.',
          ar: 'الإصدار الأول (Doodle): تخطيط المحاور الأساسية بإطارات وأسهم مرسومة يدويًا.',
        },
        {
          en: 'Version 2 (Final Tree): transformed layout into a growth-tree metaphor with crisp vector icons.',
          ar: 'الإصدار الثاني (الشجرة النهائية): تطوير التصميم إلى استعارة شجرة النمو بأيقونات واضحة ومتناسقة.',
        },
      ],
      finalProduct: {
        en: 'Two A3-ready mind map visuals (Final Tree v2 + Early Doodle Draft v1).',
        ar: 'لوحتان جاهزتان للطباعة بمقاس A3 (الشجرة النهائية والمسودة الأولى).',
      },
      mediaEvidence: [
        {
          id: 'img-teacher-tree-v2',
          type: 'image',
          url: '/assets/aistudio/The_Effective_STEM_Teacher_MindMap_A3__7__c6c80e1a.png',
          caption: {
            en: 'Final Version (v2) — Polished Tree Metaphor with Icons',
            ar: 'النسخة النهائية (v2) — تصميم الشجرة المطوّر بالأيقونات',
          },
          fit: 'contain',
        },
        {
          id: 'img-teacher-doodle-v1',
          type: 'image',
          url: '/assets/aistudio/The_Effective_STEM_Teacher_MindMap_Doodle_A3_a1be7632.png',
          caption: {
            en: 'Earlier Draft (v1) — Hand-Drawn Doodle Style Layout',
            ar: 'المسودة الأولى (v1) — تخطيط بأسلوب الرسم اليدوي',
          },
          fit: 'contain',
        },
      ],
      externalLinks: [
        {
          label: {
            en: 'Open Final Tree Map (PNG)',
            ar: 'فتح الخريطة النهائية (PNG)',
          },
          url: '/assets/aistudio/The_Effective_STEM_Teacher_MindMap_A3__7__c6c80e1a.png',
        },
        {
          label: {
            en: 'Open Doodle Draft v1 (PNG)',
            ar: 'فتح المسودة الأولى (PNG)',
          },
          url: '/assets/aistudio/The_Effective_STEM_Teacher_MindMap_Doodle_A3_a1be7632.png',
        },
      ],
      reflection: {
        en: 'Turning boxes into a living tree made the connection between personal roots, professional competencies, and student goals unmistakable.',
        ar: 'تحويل المربعات إلى شجرة حيّة جعل العلاقة بين الجذور الشخصية والكفايات المهنية وثمار التعلم واضحة فورًا.',
      },
      updatedAt: '2026-12-11',
    },
    {
      id: 'proj-stem-titans-branding',
      category: 'canva-designs',
      status: 'published',
      title: {
        en: 'Logo & Visual Identity: STEM TITANS — Group 3 (8 Variants)',
        ar: 'الهوية البصرية وتصميم الشعارات: STEM TITANS — Group 3 (8 نسخ)',
      },
      summary: {
        en: 'Complete brand exploration archive for STEM TITANS (Group 3) featuring the official atom-gear wordmark plus 7 color, layout, minimal, and early monochrome concepts.',
        ar: 'أرشيف متكامل لتطوير شعار وهوية مجموعة STEM TITANS (Group 3) يضم الشعار الرسمي بالذرة والترس إلى جانب 7 تنويعات لونية وبسيطة ومسودات أولية بالأبيض والأسود.',
      },
      overview: {
        en: 'All eight visual identity explorations gathered into one clean portfolio collection—including the adopted official horizontal wordmark, burgundy/navy and yellow/black gear-flask emblems, cream/navy badge, colorful minimal concepts, and the two earliest monochrome silhouette drafts.',
        ar: 'مجموعة موحّدة تضم جميع الشعارات الـ 8 الخاصة بمجموعة STEM TITANS (Group 3): الشعار الرسمي المعتمد، ونسخ الترس والدورق بالألوان العنابي والكحلي والأصفر والأسود، والنسخ الملونة البسيطة، إضافةً إلى المسودتين الأوليين بالأبيض والأسود.',
      },
      objectives: [
        {
          en: 'Document the full iterative design journey from rough monochrome sketches to the adopted team logo.',
          ar: 'توثيق رحلة تطوير الشعار كاملةً من المسودات الأولية حتى الشعار الرسمي المعتمد.',
        },
        {
          en: 'Unify science (flask/atom), engineering (gear), technology (<>), and mathematics (π) symbols visually.',
          ar: 'دمج رموز العلوم (الدورق والذرة) والهندسة (الترس) والتكنولوجيا (<>) والرياضيات (π) في هوية متسقة.',
        },
      ],
      tools: ['Brand Identity', 'Logo Design', 'Canva', '8 Variations (PNG)'],
      steps: [
        {
          en: 'Sketched early bold monochrome flask concepts to test silhouette strength (includes two early B&W drafts with “TITENS” spelling).',
          ar: 'إعداد المسودات الأولى بالأبيض والأسود لاختبار وضوح الكتلة البصرية (نسختان مبكرتان بتهجئة TITENS).',
        },
        {
          en: 'Explored multiple palettes and symbols: cream/navy rays, playful colorful flask/leaf, and gear/flask emblems with π and <> icons.',
          ar: 'تجربة عدة توجهات لونية ورمزية: الكحلي مع الكريمي، والخطوط الملونة البسيطة، ودمج رموز π و<> داخل الترس.',
        },
        {
          en: 'Adopted the horizontal blue-atom + gold-gear wordmark used across posters and STEM infographics.',
          ar: 'اعتماد الشعار الأفقي ذي الذرة الزرقاء والترس الذهبي في الملصقات والإنفوجرافيك الرسمية.',
        },
      ],
      finalProduct: {
        en: '8 cohesive logo files archived in one visual identity gallery.',
        ar: '8 نسخ شعارات موثقة ومنظمة داخل معرض هوية بصرية واحد.',
      },
      mediaEvidence: [
        {
          id: 'logo-official',
          type: 'image',
          url: '/assets/aistudio/_________________20261106_002259______f9f2bb5f.png',
          caption: {
            en: '01 · Official Adopted Wordmark — Atom & Gold Gear',
            ar: '01 · الشعار الرسمي المعتمد — الذرة الزرقاء والترس الذهبي',
          },
          fit: 'contain',
        },
        {
          id: 'logo-burgundy-navy',
          type: 'image',
          url: '/assets/aistudio/logo_1_light_background_a3673117.png',
          caption: {
            en: '02 · Burgundy & Navy STEM Badge (Gear, Flask, <> & π)',
            ar: '02 · شارة عنابي وكحلي (ترس ودورق ورموز <> وπ)',
          },
          fit: 'contain',
        },
        {
          id: 'logo-smart-gold',
          type: 'image',
          url: '/assets/aistudio/STEM_TITANS_smart_style_8521d578.png',
          caption: {
            en: '03 · Smart Gold & Black Variant (Gear, Flask, <> & π)',
            ar: '03 · نسخة ذهبي وأسود (ترس ودورق ورموز <> وπ)',
          },
          fit: 'contain',
        },
        {
          id: 'logo-cream-navy',
          type: 'image',
          url: '/assets/aistudio/style1_cream_navy_a7ff6f17.png',
          caption: {
            en: '04 · Classic Cream & Navy Radiant Flask',
            ar: '04 · شعار كلاسيكي كريمي وكحلي بدورق مشعّ',
          },
          fit: 'contain',
        },
        {
          id: 'logo-multi-cream',
          type: 'image',
          url: '/assets/aistudio/multi_cream_4d2003ea.png',
          caption: {
            en: '05 · Line-Art Multicolor Emblem (Flask, Leaf, Gear & π)',
            ar: '05 · شعار خطّي ملون (دورق ونبتة وترس وπ)',
          },
          fit: 'contain',
        },
        {
          id: 'logo-olive-minimal',
          type: 'image',
          url: '/assets/aistudio/olive3_multi_light_252d669f.png',
          caption: {
            en: '06 · Minimalist Lowercase Wordmark',
            ar: '06 · نسخة حديثة بسيطة بحروف صغيرة',
          },
          fit: 'contain',
        },
        {
          id: 'logo-bw-light-draft',
          type: 'image',
          url: '/assets/aistudio/Black_and_White_Modern_Fishing_Club_Sport_Logo_20261019_165518______a0ffedea.png',
          caption: {
            en: '07 · Early Monochrome Draft (Light Bg — “TITENS” spelling)',
            ar: '07 · مسودة أولية أحادية اللون (خلفية فاتحة — تهجئة TITENS)',
          },
          fit: 'contain',
        },
        {
          id: 'logo-bw-dark-draft',
          type: 'image',
          url: '/assets/aistudio/Black_and_White_Modern_Fishing_Club_Sport_Logo_20261019_165518______7034953c.png',
          caption: {
            en: '08 · Early Monochrome Draft (Dark Bg — “TITENS” spelling)',
            ar: '08 · مسودة أولية أحادية اللون (خلفية داكنة — تهجئة TITENS)',
          },
          fit: 'contain',
        },
      ],
      externalLinks: [
        {
          label: {
            en: 'Open Official Logo (PNG)',
            ar: 'فتح الشعار الرسمي المعتمد (PNG)',
          },
          url: '/assets/aistudio/_________________20261106_002259______f9f2bb5f.png',
        },
      ],
      reflection: {
        en: 'Keeping early sketches alongside the final emblem shows honest creative iteration and how visual clarity improves over time.',
        ar: 'الاحتفاظ بالمسودات الأولى إلى جانب الشعار النهائي يوثق رحلة التصميم الحقيقية وكيف تتطور الفكرة البصرية إلى نسختها الأنضج.',
      },
      updatedAt: '2026-11-06',
    },
  ],

  // ─── Digital Library / Real PDF References ───
  resources: [
    {
      id: 'res-esp-curriculum',
      title: {
        en: 'Curriculum of English for Specific Purposes (Course Reference)',
        ar: 'مقرر اللغة الإنجليزية لأغراض محددة في تعليم STEM (مرجع أكاديمي)',
      },
      category: {
        en: 'Course Reference · Prof. Marwa Gamal M. Shehata (Minia University)',
        ar: 'مرجع مقرّر · تأليف أ.د. مروة جمال شحاتة (جامعة المنيا)',
      },
      format: 'PDF · 38p',
      description: {
        en: 'Foundational academic textbook covering CBI, SIOP, ESP in STEM, scaffolding, inquiry questioning strategies, and communicating scientific graphs.',
        ar: 'مرجع أكاديمي معتمد يغطي تدريس STEM بالإنجليزية (ESP/CBI/SIOP)، والسقالات التعليمية، واستراتيجيات الأسئلة الاستقصائية، وتمثيل الرسوم البيانية العلمية.',
      },
      url: '/assets/aistudio/Curriculum_of_English_for_Specific_Purposes_formatted_165dcd50.pdf',
    },
    {
      id: 'res-math-glossary-pdf',
      title: {
        en: 'Mathematics Glossary in English (Grades 1–6 · Egypt)',
        ar: 'قاموس مصطلحات الرياضيات باللغة الإنجليزية (الصفوف 1–6)',
      },
      category: {
        en: 'Mathematics Reference · Bilingual AR/EN',
        ar: 'مرجع رياضيات · ثنائي اللغة عربي/إنجليزي',
      },
      format: 'PDF · 35p',
      description: {
        en: 'Illustrated primary mathematics glossary across 14 units with color-coded grade badges, formulas, symbols, and word-problem instruction keywords.',
        ar: 'قاموس مصور من 14 وحدة لمصطلحات المرحلة الابتدائية بألوان مخصصة لكل صف مع القوانين والرموز وكلمات الأسئلة الشائعة.',
      },
      url: '/assets/aistudio/Math_Glossary_Grades_1-6__2__a57163c4.pdf',
    },
    {
      id: 'res-sel-report-pdf',
      title: {
        en: 'Social and Emotional Learning (SEL) in STEM Schools',
        ar: 'تقرير التعلّم الاجتماعي والعاطفي (SEL) في مدارس STEM',
      },
      category: {
        en: 'Academic Research · 17 References',
        ar: 'بحث أكاديمي · 17 مرجعًا',
      },
      format: 'PDF · 10p',
      description: {
        en: 'Group research report linking CASEL competencies, Egyptian and international evidence, and Minya STEM School classroom observations.',
        ar: 'تقرير بحثي جماعي يربط كفاءات CASEL بالأدلة الدولية والمصرية والملاحظات الميدانية من مدرسة المتفوقين بالمنيا.',
      },
      url: '/assets/aistudio/SEL_in_STEM_Schools_de6d79fa.pdf',
    },
    {
      id: 'res-lesson-ma106-pdf',
      title: {
        en: 'Lesson Plan MA.1.06 — Linear & Step Functions (Grade 10B)',
        ar: 'خطة درس MA.1.06 — الدوال الخطية والدالة الدرجية (10B)',
      },
      category: {
        en: 'STEM Lesson Plan · STEM Elmenya',
        ar: 'خطة درس · مدرسة STEM المنيا',
      },
      format: 'PDF · 5p',
      description: {
        en: 'Ready-to-print 95-minute lesson plan covering regression lines, piecewise, absolute-value, and step functions with assessment activities.',
        ar: 'خطة درس جاهزة للطباعة (95 دقيقة) تغطي خط الانحدار والدوال المتعددة التعريف والقيمة المطلقة والدالة الدرجية.',
      },
      url: '/assets/aistudio/Lesson_Plan_MA.1.06_Grade_10B_d685b0de.pdf',
    },
    {
      id: 'res-lesson-ma107-pdf',
      title: {
        en: 'Lesson Plan MA.1.07 — Trigonometric Ratios & Modeling (Grade 10B)',
        ar: 'خطة درس MA.1.07 — النسب المثلثية والنمذجة (10B)',
      },
      category: {
        en: 'STEM Lesson Plan · STEM Elmenya',
        ar: 'خطة درس · مدرسة STEM المنيا',
      },
      format: 'PDF · 5p',
      description: {
        en: 'Ready-to-print 95-minute lesson plan covering unit circle, directed angles, sine/cosine laws, and clinometer field measurement.',
        ar: 'خطة درس جاهزة للطباعة (95 دقيقة) تغطي دائرة الوحدة والزوايا الموجهة وقانوني الجيب وجيب التمام والكلينومتر.',
      },
      url: '/assets/aistudio/Lesson_Plan_MA.1.07_Grade_10B_f778d1a9.pdf',
    },
    {
      id: 'res-field-experiences-pdf',
      title: {
        en: 'Our Field Experiences in STEM Schools (Slide Deck)',
        ar: 'خبراتنا الميدانية في مدارس STEM (عرض تقديمي)',
      },
      category: {
        en: 'Presentation · Minya STEM School',
        ar: 'عرض تقديمي · مدرسة STEM المنيا',
      },
      format: 'PDF · 10 slides',
      description: {
        en: 'Classroom photography deck connecting cooperative learning, scaffolding, and interdisciplinary capstone math to learning theory.',
        ar: 'عرض تقديمي بالصور الواقعية يربط التعلم التعاوني والسقالات والنمذجة الرياضية بنظريات التعلم.',
      },
      url: '/assets/aistudio/Our_Field_Experiences_in_STEM_Schools_bdb39684.pdf',
    },
  ],

  // ─── Real Verified Achievements (No fake placeholders) ───
  achievements: [
    {
      id: 'ach-stem-diploma',
      category: 'milestone',
      status: 'verified',
      featured: true,
      year: '2026 / 2027',
      title: {
        en: 'Professional STEM Diploma — Mathematics Specialization Group',
        ar: 'الدبلوم المهني في تعليم STEM — مجموعة تخصص الرياضيات',
      },
      organization: {
        en: 'Faculty of Education · Minia University (STEM Titans — Group 3)',
        ar: 'كلية التربية · جامعة المنيا (مجموعة STEM Titans — Group 3)',
      },
      summary: {
        en: 'Postgraduate diploma journey combining documented field visits to Minya STEM School, Grades 10B lesson planning, bilingual math glossary authoring, SEL research, and interactive EdTech prototypes.',
        ar: 'مسار دراسي مهني يجمع بين الزيارات الميدانية الموثقة بمدرسة STEM المنيا، وإعداد خطط دروس الصف العاشر، وتأليف قاموس الرياضيات ثنائي اللغة، وبحث SEL، وتطوير تطبيق المحاكاة الرياضية التفاعلي.',
      },
      details: {
        en: 'Completed under the supervision of Dr. Mostafa Khalil, Prof. Marwa Gamal M. Shehata, and Dr. Hala Ismail — integrating mathematics teaching with inquiry, scientific modeling, and purposeful educational technology.',
        ar: 'أعمال موثقة تحت إشراف د. مصطفى خليل وأ.د. مروة جمال شحاتة ود. هالة إسماعيل، تجمع بين تدريس الرياضيات والاستقصاء العلمي وتكنولوجيا التعليم الهادفة.',
      },
      documentUrl: '/assets/aistudio/Our_Field_Experiences_in_STEM_Schools_bdb39684.pdf',
    },
  ],
};
