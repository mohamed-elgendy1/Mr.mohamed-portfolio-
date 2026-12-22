import { useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  Film,
  Sparkles,
} from 'lucide-react';
import {
  NOTEBOOKLM_COMIC_PDF_PATH,
  NOTEBOOKLM_LINKS,
  NOTEBOOKLM_VIDEO_PATH,
} from '../data/seedData';
import type { Language } from '../types/portfolio';

interface NotebookLMShowcaseProps {
  lang: Language;
  onOpenProject: () => void;
}

/**
 * Dual-theme showcase panel embedded on the external landing page displaying
 * all four live NotebookLM links, the 5-page illustrated triangle similarity
 * comic PDF (on-demand preview/open/download), and the narrated explainer video.
 */
export function NotebookLMShowcase({ lang, onOpenProject }: NotebookLMShowcaseProps) {
  const isRtl = lang === 'ar';
  const [showPdfPreview, setShowPdfPreview] = useState(false);

  return (
    <div
      id="notebooklm-showcase"
      className="mt-10 overflow-hidden rounded-[24px] border border-[#7C3AED]/35 bg-white shadow-[0_10px_30px_rgba(124,58,237,0.08)] dark:border-[#8B5CF6]/35 dark:bg-[#1B1B1B] dark:shadow-none"
    >
      {/* Purple sticky-note header bar */}
      <div className="relative overflow-hidden bg-[#7C3AED] px-5 py-5 text-white sm:px-7 sm:py-6">
        <svg
          aria-hidden="true"
          viewBox="0 0 420 120"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
          preserveAspectRatio="none"
        >
          <polygon
            points="280,-10 410,35 375,130 240,110"
            fill="none"
            stroke="white"
            strokeWidth="3"
          />
          <line x1="280" y1="-10" x2="240" y2="110" stroke="white" strokeWidth="2" />
          <circle cx="280" cy="-10" r="5" fill="white" />
          <circle cx="375" cy="110" r="5" fill="white" />
        </svg>

        <div className="relative z-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="min-w-0">
            <p className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.08em] text-[#E9D5FF] uppercase">
              <Sparkles className="h-3.5 w-3.5 text-[#C5FF41]" aria-hidden="true" />
              <span>Google NotebookLM</span>
            </p>
            <h3 className="sawad-display mt-1 text-xl font-extrabold leading-tight sm:text-2xl">
              {isRtl
                ? 'إنجازات NotebookLM التعليمية'
                : 'NotebookLM AI Learning Collection'}
            </h3>
            <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-white/90 sm:text-sm">
              {isRtl
                ? '4 دفاتر تعليمية تفاعلية مباشرة، مع قصة مصوّرة من 5 صفحات (PDF) حول تشابه المثلثات والتوازي، وفيديو شرح مرئي لطرق تدريس العلوم والرياضيات بالإنجليزية.'
                : '4 live interactive notebooks paired with a 5-page illustrated triangle similarity comic PDF and a narrated explainer video on ESP, CBI, and SIOP.'}
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenProject}
            className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-1.5 self-start whitespace-nowrap rounded-xl bg-[#C5FF41] px-4 text-xs font-extrabold text-[#121212] transition-colors hover:bg-white sm:self-auto"
          >
            <span>{isRtl ? 'تفاصيل المشروع' : 'Full Details'}</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="p-5 sm:p-7">
        {/* 4 Live NotebookLM Links Grid */}
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
          {NOTEBOOKLM_LINKS.map((item, idx) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-3 rounded-xl border border-[#E1DED7] bg-[#FAF9F6] px-4 py-3 text-start transition-colors hover:border-[#7C3AED] hover:bg-[#F5F3FF] dark:border-[#2C2C2C] dark:bg-[#141414] dark:hover:border-[#A78BFA] dark:hover:bg-[#7C3AED]/15"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="sawad-display inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#7C3AED]/12 text-xs font-extrabold text-[#6D28D9] dark:bg-[#7C3AED]/25 dark:text-[#C4B5FD]">
                  0{idx + 1}
                </span>
                <div className="min-w-0">
                  <span className="block truncate text-xs font-bold text-[#121212] sm:text-sm dark:text-[#F5F5F5]">
                    {item.label[lang]}
                  </span>
                  <span
                    dir="ltr"
                    className="block truncate text-[11px] text-[#666666] dark:text-[#9A9A9A]"
                  >
                    {item.url.replace('https://', '')}
                  </span>
                </div>
              </div>
              <ExternalLink
                className="h-4 w-4 shrink-0 text-[#7C3AED] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-[#A78BFA]"
                aria-hidden="true"
              />
            </a>
          ))}
        </div>

        {/* Attached Media: Illustrated PDF Comic + Narrated Explainer Video */}
        <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {/* Comic PDF Card */}
          <article className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E1DED7] bg-[#FAF9F6] dark:border-[#2C2C2C] dark:bg-[#141414]">
            <div className="p-5">
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E25420]/14 text-[#E25420] dark:bg-[#E25420]/20 dark:text-[#F46C38]">
                  <FileText className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[#C2410C] dark:text-[#F46C38]">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{isRtl ? 'PDF · 5 صفحات' : 'PDF · 5 Pages'}</span>
                </span>
              </div>

              <h4 className="sawad-display mt-3 text-base font-extrabold text-[#121212] sm:text-lg dark:text-[#F5F5F5]">
                {isRtl
                  ? 'قصة مصوّرة: تشابه المثلثات والتوازي'
                  : 'Illustrated Math Comic: Triangle Similarity'}
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-[#555555] sm:text-[13px] dark:text-[#9A9A9A]">
                {isRtl
                  ? 'رحلة م. سلمى وكريم في قياس بقعة زيت بطول 21 متراً قرب الشاطئ باستخدام الحبل الموازي ونظرية التناسب وعكسها دون النزول إلى الماء.'
                  : 'Follow Eng. Salma and Kareem as they measure a 21 m oil spill near the shore using a parallel rope on dry sand, proportional ratios, and the converse parallelism test.'}
              </p>

              {showPdfPreview && (
                <div className="mt-4 overflow-hidden rounded-xl border border-[#E1DED7] bg-white dark:border-[#2C2C2C]">
                  <iframe
                    src={NOTEBOOKLM_COMIC_PDF_PATH}
                    title={
                      isRtl
                        ? 'معاينة قصة تشابه المثلثات والتوازي'
                        : 'Triangle Similarity Comic PDF Preview'
                    }
                    className="h-[380px] w-full bg-white"
                  />
                </div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2 border-t border-[#E1DED7] bg-white px-5 py-3.5 dark:border-[#2C2C2C] dark:bg-[#1B1B1B]">
              <button
                type="button"
                onClick={() => setShowPdfPreview((v) => !v)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#E25420] px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-[#F46C38]"
              >
                {showPdfPreview ? (
                  <>
                    <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{isRtl ? 'إخفاء المعاينة' : 'Hide Preview'}</span>
                  </>
                ) : (
                  <>
                    <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{isRtl ? 'معاينة القصة' : 'Preview Comic'}</span>
                  </>
                )}
              </button>
              <a
                href={NOTEBOOKLM_COMIC_PDF_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E1DED7] px-3 py-2 text-xs font-semibold text-[#121212] transition-colors hover:border-[#E25420] hover:text-[#E25420] dark:border-[#2C2C2C] dark:text-[#F5F5F5] dark:hover:border-[#F46C38] dark:hover:text-[#F46C38]"
              >
                <span>{isRtl ? 'فتح PDF' : 'Open PDF'}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={NOTEBOOKLM_COMIC_PDF_PATH}
                download
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E1DED7] px-3 py-2 text-xs font-semibold text-[#121212] transition-colors hover:border-[#7C3AED] hover:text-[#7C3AED] dark:border-[#2C2C2C] dark:text-[#F5F5F5] dark:hover:border-[#A78BFA] dark:hover:text-[#A78BFA]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isRtl ? 'تحميل' : 'Download'}</span>
              </a>
            </div>
          </article>

          {/* Explainer Video Card */}
          <article className="flex flex-col justify-between overflow-hidden rounded-2xl border border-[#E1DED7] bg-[#FAF9F6] dark:border-[#2C2C2C] dark:bg-[#141414]">
            <div className="p-5">
              <div className="flex items-start justify-between gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2563EB]/14 text-[#2563EB] dark:bg-[#2563EB]/20 dark:text-[#60A5FA]">
                  <Film className="h-5 w-5" aria-hidden="true" />
                </span>
                <span className="text-[11px] font-bold text-[#1D4ED8] dark:text-[#60A5FA]">
                  {isRtl ? 'فيديو شرح · MP4' : 'Explainer Video · MP4'}
                </span>
              </div>

              <h4 className="sawad-display mt-3 text-base font-extrabold text-[#121212] sm:text-lg dark:text-[#F5F5F5]">
                {isRtl
                  ? 'تدريس العلوم والرياضيات بالإنجليزية لغير الناطقين بها'
                  : 'Teaching Science & Math in English (ESP, CBI & SIOP)'}
              </h4>
              <p className="mt-1.5 text-xs leading-relaxed text-[#555555] sm:text-[13px] dark:text-[#9A9A9A]">
                {isRtl
                  ? 'مقارنة مرئية وصوتية مبسطة بين مناهج ESP وCBI وSIOP لدمج المحتوى العلمي واللغة بأسلوب عملي واضح.'
                  : 'A concise narrated comparison of ESP, CBI, and SIOP frameworks for integrating scientific content and academic language.'}
              </p>

              <div className="mt-4 overflow-hidden rounded-xl border border-[#E1DED7] bg-black dark:border-[#2C2C2C]">
                <video
                  controls
                  playsInline
                  preload="metadata"
                  src={NOTEBOOKLM_VIDEO_PATH}
                  className="mx-auto max-h-[380px] w-full object-contain"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E1DED7] bg-white px-5 py-3.5 text-xs text-[#555555] dark:border-[#2C2C2C] dark:bg-[#1B1B1B] dark:text-[#9A9A9A]">
              <span>
                {isRtl ? 'صوت عربي · إنتاج NotebookLM' : 'Arabic narration · NotebookLM'}
              </span>
              <a
                href={NOTEBOOKLM_VIDEO_PATH}
                download
                className="inline-flex items-center gap-1.5 font-bold text-[#1D4ED8] transition-opacity hover:opacity-80 dark:text-[#60A5FA]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{isRtl ? 'تحميل الفيديو' : 'Download Video'}</span>
              </a>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
