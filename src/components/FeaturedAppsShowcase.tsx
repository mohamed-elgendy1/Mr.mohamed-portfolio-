import { useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Compass,
  ExternalLink,
  Gamepad2,
  GraduationCap,
  Maximize2,
  X,
} from 'lucide-react';
import {
  MATHSPACE_SCREENSHOT,
  MATHSPACE_URL,
  PYROKINEMATICS_SCREENSHOT,
  PYROKINEMATICS_URL,
} from '../data/seedData';
import type { Language } from '../types/portfolio';

interface FeaturedAppsShowcaseProps {
  lang: Language;
  onOpenProject: () => void;
}

/**
 * Organized dual-theme showcase displaying PyroKinematics 3D (3D physics
 * projectile simulation) and MathSpace (Egyptian K–9 integrated platform)
 * with their real inspected screenshots, structured feature lists, and live links.
 */
export function FeaturedAppsShowcase({
  lang,
  onOpenProject,
}: FeaturedAppsShowcaseProps) {
  const isRtl = lang === 'ar';
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null);

  const pyroFeatures = isRtl
    ? [
        'سيناريو شارع حضري ثلاثي الأبعاد مع 5 زوايا تصوير (Overview، Side، Top، Fire Truck، Fire Zone).',
        'إظهار متجهات الموقع والسرعة والتسارع وخطوط الإسقاط والمسار المثالي (Ideal Ghost).',
        'تحكم مباشر بعربة الإطفاء والمدفع الهيدروليكي (WASD / الأسهم / Q-E) مع زر التصويب التلقائي Auto-Aim.',
        'عقبة عربة إسعاف متحركة مع قراءة فورية لمقدار الخطأ (ΔY وΔZ)، وواجهة ثنائية اللغة ووضع ليلي/نهاري.',
      ]
    : [
        'Urban Street Corridor 3D scene with 5 camera views (Overview, Side, Top, Fire Truck, Fire Zone).',
        'Live Position, Velocity & Acceleration vectors, Drop Lines, and dashed Ideal Ghost reference curve.',
        'Full fire-truck steering & hydraulic cannon controls (Arrows / WASD / Q-E) plus Auto-Aim Fire.',
        'Moving ambulance obstacle, live ΔY/ΔZ feedback, bilingual Arabic/English UI, and Dark/Light themes.',
      ];

  const mathspaceFeatures = isRtl
    ? [
        'تغطية منهج الرياضيات المصري بالكامل من الصف الأول الابتدائي حتى الثالث الإعدادي (G1–G3 وG4–G6 وG7–G9).',
        'ألعاب تعليمية ومعامل تفاعلية وأنماط اختبار تكيفي يتدرج حسب مستوى الطالب.',
        'نظام تحفيز متكامل بنقاط XP ومتجر مكافآت لتشجيع الاستمرارية والتفوق.',
        'صفحات ولوحات مخصصة للطلاب والمعلمين والإدارة والضيوف، مع بحث ودليل استخدام ووضع ليلي/نهاري.',
      ]
    : [
        'Covers the Egyptian K–9 curriculum across Early Primary (G1–3), Upper Primary (G4–6), and Preparatory (G7–9).',
        'Interactive Labs & Games plus level-based adaptive exams that adjust to each learner.',
        'Built-in XP progression points and a student reward store to encourage ongoing mastery.',
        'Dedicated Student, Teacher, Admin, and Guest portals with instant search, Guide, and Dark/Light modes.',
      ];

  return (
    <div id="featured-apps-showcase" className="mt-8 space-y-6">
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {/* 1. PyroKinematics 3D Card (Orange accent) */}
        <article className="flex flex-col overflow-hidden rounded-[24px] border border-[#E25420]/35 bg-white shadow-[0_10px_28px_rgba(226,84,32,0.08)] dark:border-[#F46C38]/35 dark:bg-[#1B1B1B] dark:shadow-none">
          <div className="relative overflow-hidden bg-[#E25420] px-5 py-4 text-white sm:px-6">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.08em] text-[#FFEDD5] uppercase">
                  <Compass className="h-3.5 w-3.5 text-[#C5FF41]" aria-hidden="true" />
                  <span>{isRtl ? 'محاكاة ثلاثية الأبعاد' : '3D Physics Simulation'}</span>
                </p>
                <h3 className="sawad-display mt-1 text-xl font-extrabold leading-tight">
                  PyroKinematics 3D
                </h3>
              </div>
              <span className="inline-flex shrink-0 items-center rounded-lg bg-white/18 px-2.5 py-1 text-[11px] font-bold text-white">
                AI Studio
              </span>
            </div>
          </div>

          {/* Clickable real screenshot preview */}
          <button
            type="button"
            onClick={() =>
              setLightbox({
                src: PYROKINEMATICS_SCREENSHOT,
                alt: isRtl
                  ? 'لقطة شاشة من محاكاة PyroKinematics 3D'
                  : 'PyroKinematics 3D live simulation screenshot',
              })
            }
            aria-label={
              isRtl ? 'تكبير صورة PyroKinematics 3D' : 'Enlarge PyroKinematics 3D screenshot'
            }
            className="group relative block h-60 w-full cursor-zoom-in overflow-hidden border-b border-[#E1DED7] bg-[#F4F6FA] dark:border-[#2C2C2C]"
          >
            <img
              src={PYROKINEMATICS_SCREENSHOT}
              alt={
                isRtl
                  ? 'واجهة محاكاة PyroKinematics 3D للمقذوفات'
                  : 'PyroKinematics 3D projectile motion simulation interface'
              }
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <span className="absolute end-3 bottom-3 inline-flex items-center gap-1 rounded-lg bg-[#121212]/80 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
              <Maximize2 className="h-3 w-3" aria-hidden="true" />
              <span>{isRtl ? 'تكبير' : 'Zoom'}</span>
            </span>
          </button>

          <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
            <div>
              <p className="text-xs font-medium leading-relaxed text-[#555555] sm:text-sm dark:text-[#C2C2C2]">
                {isRtl
                  ? 'تطبيق ويب تفاعلي يحاكي حركة المقذوفات ثلاثية الأبعاد عبر مهمة إطفاء حريق في شارع حضري، لتبسيط قوانين الحركة والمتجهات عملياً.'
                  : 'An interactive 3D projectile motion web app framed as an urban firefighting mission to make kinematics and vector components tangible.'}
              </p>

              <ul className="mt-4 space-y-2">
                {pyroFeatures.map((feat, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-xs leading-relaxed text-[#3F3F3F] dark:text-[#B5B5B5]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#E25420] dark:text-[#F46C38]"
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#E1DED7] pt-4 dark:border-[#2C2C2C]">
              <a
                href={PYROKINEMATICS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#E25420] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#F46C38]"
              >
                <span>{isRtl ? 'تشغيل المحاكاة' : 'Launch Simulation'}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={onOpenProject}
                className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[#E1DED7] px-3.5 py-2.5 text-xs font-semibold text-[#121212] transition-colors hover:border-[#E25420] hover:text-[#E25420] dark:border-[#2C2C2C] dark:text-[#F5F5F5] dark:hover:border-[#F46C38] dark:hover:text-[#F46C38]"
              >
                <span>{isRtl ? 'التفاصيل' : 'Details'}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </article>

        {/* 2. MathSpace K–9 Platform Card (Lime Green accent) */}
        <article className="flex flex-col overflow-hidden rounded-[24px] border border-[#65A30D]/40 bg-white shadow-[0_10px_28px_rgba(101,163,13,0.1)] dark:border-[#C5FF41]/35 dark:bg-[#1B1B1B] dark:shadow-none">
          <div className="relative overflow-hidden bg-[#C5FF41] px-5 py-4 text-[#121212] sm:px-6">
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.08em] text-[#365314] uppercase">
                  <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isRtl ? 'منصة تعليمية شاملة · G1–G9' : 'Integrated K–9 Platform'}</span>
                </p>
                <h3 className="sawad-display mt-1 text-xl font-extrabold leading-tight">
                  MathSpace
                </h3>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-[#121212] px-2.5 py-1 text-[11px] font-bold text-[#C5FF41]">
                <Gamepad2 className="h-3 w-3" aria-hidden="true" />
                <span>XP</span>
              </span>
            </div>
          </div>

          {/* Clickable real screenshot preview */}
          <button
            type="button"
            onClick={() =>
              setLightbox({
                src: MATHSPACE_SCREENSHOT,
                alt: isRtl
                  ? 'لقطة شاشة من منصة MathSpace التعليمية'
                  : 'MathSpace K-9 educational platform screenshot',
              })
            }
            aria-label={isRtl ? 'تكبير صورة MathSpace' : 'Enlarge MathSpace screenshot'}
            className="group relative block h-60 w-full cursor-zoom-in overflow-hidden border-b border-[#E1DED7] bg-[#F8F8F4] dark:border-[#2C2C2C]"
          >
            <img
              src={MATHSPACE_SCREENSHOT}
              alt={
                isRtl
                  ? 'واجهة منصة MathSpace للصفوف من الأول الابتدائي حتى الثالث الإعدادي'
                  : 'MathSpace Egyptian K–9 STEM Studio interface'
              }
              loading="lazy"
              className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <span className="absolute end-3 bottom-3 inline-flex items-center gap-1 rounded-lg bg-[#121212]/80 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
              <Maximize2 className="h-3 w-3" aria-hidden="true" />
              <span>{isRtl ? 'تكبير' : 'Zoom'}</span>
            </span>
          </button>

          <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
            <div>
              <p className="text-xs font-medium leading-relaxed text-[#555555] sm:text-sm dark:text-[#C2C2C2]">
                {isRtl
                  ? 'منصة تعليمية مصرية متكاملة للرياضيات من الصف الأول الابتدائي إلى الثالث الإعدادي، تجمع بين التعلم التفاعلي والتحفيز ومتابعة التقدم.'
                  : 'A complete Egyptian K–9 mathematics platform (Grades 1–9) uniting structured curriculum tools, adaptive testing, gamification, and multi-role dashboards.'}
              </p>

              <ul className="mt-4 space-y-2">
                {mathspaceFeatures.map((feat, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2 text-xs leading-relaxed text-[#3F3F3F] dark:text-[#B5B5B5]"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4D7C0F] dark:text-[#C5FF41]"
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#E1DED7] pt-4 dark:border-[#2C2C2C]">
              <a
                href={MATHSPACE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#121212] px-4 py-2.5 text-xs font-bold text-[#C5FF41] transition-colors hover:bg-[#4D7C0F] hover:text-white dark:bg-[#C5FF41] dark:text-[#121212] dark:hover:bg-white"
              >
                <span>{isRtl ? 'دخول منصة MathSpace' : 'Open MathSpace'}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={onOpenProject}
                className="inline-flex cursor-pointer items-center gap-1 rounded-xl border border-[#E1DED7] px-3.5 py-2.5 text-xs font-semibold text-[#121212] transition-colors hover:border-[#65A30D] hover:text-[#4D7C0F] dark:border-[#2C2C2C] dark:text-[#F5F5F5] dark:hover:border-[#C5FF41] dark:hover:text-[#C5FF41]"
              >
                <span>{isRtl ? 'التفاصيل' : 'Details'}</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </article>
      </div>

      {/* Simple accessible screenshot zoom lightbox */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightbox.alt}
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightbox(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-xs"
        >
          <div className="relative max-h-[92vh] max-w-md overflow-hidden rounded-2xl border border-white/15 bg-[#121212] shadow-2xl">
            <button
              type="button"
              onClick={() => setLightbox(null)}
              aria-label={isRtl ? 'إغلاق الصورة' : 'Close image'}
              className="absolute end-3 top-3 z-10 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-black/75 text-white transition-colors hover:bg-[#E25420]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
            <img
              src={lightbox.src}
              alt={lightbox.alt}
              className="max-h-[90vh] w-auto object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
