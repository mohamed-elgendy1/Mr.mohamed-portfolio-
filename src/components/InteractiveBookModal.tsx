import { useEffect, useState } from 'react';
import { BookOpen, ChevronLeft, ChevronRight, Edit3, Save, X } from 'lucide-react';
import type { Language, PortfolioProfile } from '../types/portfolio';

export type BookVariant = 'math-notebook' | 'library-book' | 'studio-sketchbook';

interface BookSpread {
  leftChapter: string;
  leftTitle: string;
  leftBody: string;
  leftFootnote?: string;
  leftDiagram?: 'parabola' | 'geometry' | 'shelf' | 'sketch';
  rightChapter: string;
  rightTitle: string;
  rightBody: string;
  rightFootnote?: string;
  isEditable?: boolean;
}

interface InteractiveBookModalProps {
  variant: BookVariant;
  lang: Language;
  profile: PortfolioProfile;
  onClose: () => void;
  onExploreSection?: () => void;
}

const NOTES_STORAGE_PREFIX = 'eduverse_book_note_v1_';

function BookDiagram({ type }: { type: BookSpread['leftDiagram'] }) {
  if (type === 'parabola') {
    return (
      <svg
        viewBox="0 0 220 110"
        aria-hidden="true"
        className="mt-4 w-full rounded-lg border border-[#c9bba2]/60 bg-[#f6f1e4] p-2"
      >
        <line x1="20" y1="90" x2="200" y2="90" stroke="#7d7262" strokeWidth="1" />
        <line x1="110" y1="12" x2="110" y2="98" stroke="#7d7262" strokeWidth="1" />
        <path
          d="M 45 20 Q 110 118 175 20"
          fill="none"
          stroke="#214234"
          strokeWidth="2.2"
        />
        <circle cx="110" cy="69" r="3.5" fill="#b07a2c" />
        <text
          x="110"
          y="84"
          textAnchor="middle"
          fontSize="8.5"
          fill="#5e4b32"
          fontFamily="Lora, Georgia, serif"
        >
          Vertex (h, k)
        </text>
        <text
          x="110"
          y="16"
          textAnchor="middle"
          fontSize="9.5"
          fill="#214234"
          fontFamily="Lora, Georgia, serif"
          fontStyle="italic"
        >
          f(x) = ax² + bx + c
        </text>
      </svg>
    );
  }
  if (type === 'geometry') {
    return (
      <svg
        viewBox="0 0 220 110"
        aria-hidden="true"
        className="mt-4 w-full rounded-lg border border-[#c9bba2]/60 bg-[#f6f1e4] p-2"
      >
        <polygon
          points="36,88 110,18 184,88"
          fill="rgba(36,64,50,0.08)"
          stroke="#214234"
          strokeWidth="1.8"
        />
        <line x1="110" y1="18" x2="110" y2="88" stroke="#b07a2c" strokeWidth="1.3" strokeDasharray="3 3" />
        <rect x="110" y="79" width="9" height="9" fill="none" stroke="#b07a2c" strokeWidth="1.2" />
        <circle cx="110" cy="62" r="24" fill="none" stroke="#6c5d47" strokeWidth="1.1" strokeDasharray="2 2" />
        <text x="115" y="54" fontSize="8.5" fill="#5e4b32" fontFamily="Lora, Georgia, serif">
          h
        </text>
      </svg>
    );
  }
  if (type === 'shelf') {
    return (
      <svg
        viewBox="0 0 220 104"
        aria-hidden="true"
        className="mt-4 w-full rounded-lg border border-[#c9bba2]/60 bg-[#f6f1e4] p-2"
      >
        <line x1="18" y1="84" x2="202" y2="84" stroke="#6d563c" strokeWidth="3" />
        {[28, 46, 66, 92, 114, 140, 160, 178].map((x, i) => (
          <rect
            key={x}
            x={x}
            y={i % 2 === 0 ? 28 : 38}
            width={i % 3 === 0 ? 15 : 12}
            height={i % 2 === 0 ? 55 : 45}
            rx="1.5"
            fill={['#2b4a3d', '#8c6239', '#5a6f7f', '#b28445'][i % 4]}
            opacity="0.86"
          />
        ))}
      </svg>
    );
  }
  return (
    <svg
      viewBox="0 0 220 96"
      aria-hidden="true"
      className="mt-4 w-full rounded-lg border border-[#c9bba2]/60 bg-[#f6f1e4] p-2"
    >
      <rect x="22" y="16" width="52" height="30" rx="3" fill="none" stroke="#5d503d" strokeWidth="1.4" />
      <rect x="84" y="16" width="52" height="30" rx="3" fill="none" stroke="#214234" strokeWidth="1.4" />
      <rect x="146" y="16" width="52" height="30" rx="3" fill="none" stroke="#b07a2c" strokeWidth="1.4" />
      <path d="M 48 64 Q 110 82 172 60" fill="none" stroke="#b07a2c" strokeWidth="1.6" strokeDasharray="3 2" />
    </svg>
  );
}

export function InteractiveBookModal({
  variant,
  lang,
  profile,
  onClose,
  onExploreSection,
}: InteractiveBookModalProps) {
  const isRtl = lang === 'ar';
  const noteKey = `${NOTES_STORAGE_PREFIX}${variant}`;

  const [spreadIndex, setSpreadIndex] = useState(0);
  const [flipState, setFlipState] = useState<'idle' | 'next' | 'prev'>('idle');
  const [editingNote, setEditingNote] = useState(false);
  const [personalNote, setPersonalNote] = useState<string>(() => {
    try {
      return window.localStorage.getItem(noteKey) ?? '';
    } catch {
      return '';
    }
  });
  const [noteDraft, setNoteDraft] = useState(personalNote);

  const spreads: BookSpread[] =
    variant === 'math-notebook'
      ? [
          {
            leftChapter: lang === 'ar' ? 'الفصل الأول' : 'Chapter I',
            leftTitle: lang === 'ar' ? 'الحدس البصري قبل الرموز' : 'Visual Intuition Before Symbols',
            leftBody: profile.teachingPhilosophy[lang],
            leftFootnote: lang === 'ar' ? 'دفتر الرياضيات — صفحة قابلة للتعديل' : 'Math Sketchbook · Editable placeholder',
            leftDiagram: 'parabola',
            rightChapter: lang === 'ar' ? 'مبادئ التدريس' : 'Teaching Principles',
            rightTitle: lang === 'ar' ? 'بناء الفهم خطوة بخطوة' : 'Scaffolding Conceptual Understanding',
            rightBody:
              lang === 'ar'
                ? 'ينتقل المتعلم من السؤال اليومي المألوف، إلى التمثيل البياني، ثم الصياغة الجبرية الدقيقة. كل رسم في هذا الدفتر يربط المعادلة بالشكل الهندسي.'
                : 'Learners move gently from a relatable question, to a visual sketch, to formal algebraic notation. Every graph in this notebook links equation parameters directly to geometric shape.',
          },
          {
            leftChapter: lang === 'ar' ? 'الفصل الثاني' : 'Chapter II',
            leftTitle: lang === 'ar' ? 'دراسة الدوال والهندسة' : 'Functions & Geometric Harmony',
            leftBody:
              lang === 'ar'
                ? 'كيف يؤثر معامل الانفتاح (a) والإزاحة الأفقية (h) والرأسية (k) في موضع القطع المكافئ؟ مساحة مخصصة لتوثيق أمثلة الدروس الصفية.'
                : 'Explore how scale (a) and vertex shifts (h, k) transform a parabola across the coordinate plane. Replace this placeholder spread with your own classroom lesson derivations.',
            leftDiagram: 'geometry',
            rightChapter: lang === 'ar' ? 'مساحة ملاحظاتك' : 'Editable Margin Notes',
            rightTitle: lang === 'ar' ? 'ملاحظات شخصية قابلة للتعديل' : 'Your Editable Notebook Page',
            rightBody: '',
            isEditable: true,
          },
        ]
      : variant === 'library-book'
        ? [
            {
              leftChapter: lang === 'ar' ? 'الفهرس' : 'Archive Index',
              leftTitle: lang === 'ar' ? 'دليل المكتبة الرقمية' : 'Inside the Digital Library',
              leftBody:
                lang === 'ar'
                  ? 'يضم هذا الكتاب فهرساً لرفوف المشاريع التعليمية التسعة: Nearpod، تصاميم ودروس وألعاب Canva، NotebookLM، Google AI Studio، Canvas LMS، العروض التقديمية، وملفات PDF.'
                  : 'This folio indexes all nine educational project shelves: Nearpod, Canva Designs, Lessons & Games, NotebookLM, Google AI Studio, Canvas LMS, Presentations, and PDF Resources.',
              leftDiagram: 'shelf',
              rightChapter: lang === 'ar' ? 'رؤية التعلم' : 'STEM Focus',
              rightTitle: lang === 'ar' ? 'توثيق المساقات والتأملات' : 'Documenting STEM Inquiry',
              rightBody: profile.stemFocus[lang],
              rightFootnote: lang === 'ar' ? 'محتوى تمهيدي قابل للاستبدال' : 'Editable placeholder awaiting real docs',
            },
            {
              leftChapter: lang === 'ar' ? 'الأرشيف' : 'Curated Notes',
              leftTitle: lang === 'ar' ? 'المصادر والمراجع التعليمية' : 'Worksheets & Study Guides',
              leftBody:
                lang === 'ar'
                  ? 'يمكنك ربط كل مرجع حقيقي أو ملف PDF في قسم المكتبة الرقمية دون إضافة روابط وهمية.'
                  : 'Attach verified PDF links, worksheets, and study guides through the Digital Library section. No placeholder downloads pretend to be real files.',
              rightChapter: lang === 'ar' ? 'صفحة حرة' : 'Open Leaf',
              rightTitle: lang === 'ar' ? 'دفتر المقتطفات القابل للتعديل' : 'Editable Reading Notes',
              rightBody: '',
              isEditable: true,
            },
          ]
        : [
            {
              leftChapter: lang === 'ar' ? 'دفتر الأفكار' : 'Studio Notebook',
              leftTitle: lang === 'ar' ? 'التصميم والهدوء البصري' : 'Clarity Through Calm Design',
              leftBody: profile.designApproach[lang],
              leftDiagram: 'sketch',
              rightChapter: lang === 'ar' ? 'السرد البصري' : 'Visual Storytelling',
              rightTitle: lang === 'ar' ? 'بناء العروض والأنشطة' : 'Crafting Lesson Arcs',
              rightBody: profile.presentationApproach[lang],
            },
            {
              leftChapter: lang === 'ar' ? 'التقنية' : 'AI & Craft',
              leftTitle: lang === 'ar' ? 'أدوات الذكاء الاصطناعي في التعليم' : 'Thoughtful AI Companion',
              leftBody: profile.aiPhilosophy[lang],
              rightChapter: lang === 'ar' ? 'مسودة حرة' : 'Scratchpad',
              rightTitle: lang === 'ar' ? 'مساحة أفكار قابلة للتعديل' : 'Editable Idea Page',
              rightBody: '',
              isEditable: true,
            },
          ];

  const bookTitle =
    variant === 'math-notebook'
      ? lang === 'ar'
        ? 'دفتر الرياضيات والهندسة'
        : 'Mathematics Sketchbook'
      : variant === 'library-book'
        ? lang === 'ar'
          ? 'مجلد المكتبة والأرشيف'
          : 'Library Archive Folio'
        : lang === 'ar'
          ? 'دفتر أفكار الاستوديو'
          : 'Studio Sketchbook';

  const triggerTurn = (dir: 'next' | 'prev') => {
    const nextIdx =
      dir === 'next'
        ? Math.min(spreads.length - 1, spreadIndex + 1)
        : Math.max(0, spreadIndex - 1);
    if (nextIdx === spreadIndex) return;
    setFlipState(dir);
    window.setTimeout(() => {
      setSpreadIndex(nextIdx);
      setEditingNote(false);
      setFlipState('idle');
    }, 170);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') triggerTurn(isRtl ? 'prev' : 'next');
      else if (e.key === 'ArrowLeft') triggerTurn(isRtl ? 'next' : 'prev');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const handleSaveNote = () => {
    setPersonalNote(noteDraft);
    try {
      window.localStorage.setItem(noteKey, noteDraft);
    } catch {
      // Ignore storage quota errors
    }
    setEditingNote(false);
  };

  const spread = spreads[spreadIndex];
  const leftPageNum = spreadIndex * 2 + 1;
  const rightPageNum = spreadIndex * 2 + 2;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a0a0a]/82 p-3 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={bookTitle}
        data-testid="interactive-book-modal"
        className="animate-overlay-rise relative flex max-h-[92vh] w-full max-w-[960px] flex-col items-center"
      >
        {/* Top quiet book bar */}
        <div className="mb-3 flex w-full items-center justify-between gap-3 text-[#F5F5F5]">
          <div className="flex items-center gap-2">
            <BookOpen className="h-4.5 w-4.5 text-[#FF8340]" aria-hidden="true" />
            <span className="font-display text-sm font-semibold sm:text-base">{bookTitle}</span>
            <span className="text-xs text-[#8A8A8A]">
              · {lang === 'ar' ? `الصفحتان ${leftPageNum}–${rightPageNum}` : `Pages ${leftPageNum}–${rightPageNum}`}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {onExploreSection && (
              <button
                type="button"
                onClick={onExploreSection}
                className="cursor-pointer rounded-lg border border-[#FF8340]/45 bg-[#1F1F1F] px-3 py-1.5 text-xs font-semibold text-[#FF8340] transition-colors hover:bg-[#2a2a2a]"
              >
                {lang === 'ar' ? 'فتح القسم الكامل' : 'Open full section'}
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label={lang === 'ar' ? 'إغلاق الكتاب' : 'Close book'}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-[#2E2E2E] bg-[#1F1F1F] text-[#F5F5F5] transition-colors hover:border-[#FF8340]/50"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Realistic leather-bound open book spread */}
        <div
          className={`relative w-full overflow-y-auto rounded-[18px] border-[6px] border-[#4b3523] bg-[#3a2819] p-2 shadow-[0_32px_90px_rgba(0,0,0,0.68)] transition-all duration-200 sm:border-[10px] sm:p-2.5 ${
            flipState === 'next'
              ? 'scale-[0.985] opacity-75'
              : flipState === 'prev'
                ? 'scale-[0.985] opacity-75'
                : 'scale-100 opacity-100'
          }`}
        >
          {/* Two visible cream paper pages with stitched spine crease */}
          <div className="relative grid grid-cols-1 overflow-hidden rounded-lg bg-[#fbf6ea] text-[#211c16] md:grid-cols-2">
            {/* Center gutter shadow on desktop */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-12 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#3d2b18]/22 to-transparent md:block"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-[1px] bg-[#6e563c]/30 md:block"
            />

            {/* Page 1 */}
            <article className="flex min-h-[300px] flex-col justify-between border-b border-[#d6c8ad] p-6 sm:min-h-[420px] sm:p-9 md:border-b-0">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8d6325]">
                  {spread.leftChapter}
                </p>
                <h3 className="font-display mt-2 text-2xl font-bold leading-snug text-[#182d25]">
                  {spread.leftTitle}
                </h3>
                <div className="my-3.5 h-[1px] w-14 bg-[#b48943]/60" />
                <p className="text-[14.5px] leading-[1.82] text-[#332c22]">
                  {spread.leftBody}
                </p>
                {spread.leftDiagram && <BookDiagram type={spread.leftDiagram} />}
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#ded2ba] pt-3 text-[11px] text-[#7a6b54]">
                <span>{spread.leftFootnote ?? bookTitle}</span>
                <span className="font-mono font-semibold tabular-nums">{leftPageNum}</span>
              </div>
            </article>

            {/* Page 2 */}
            <article className="flex min-h-[300px] flex-col justify-between p-6 sm:min-h-[420px] sm:p-9">
              <div className="flex-1">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#8d6325]">
                  {spread.rightChapter}
                </p>
                <h3 className="font-display mt-2 text-2xl font-bold leading-snug text-[#182d25]">
                  {spread.rightTitle}
                </h3>
                <div className="my-3.5 h-[1px] w-14 bg-[#b48943]/60" />

                {spread.isEditable ? (
                  <div className="space-y-3">
                    {!editingNote ? (
                      <>
                        <div className="min-h-[160px] whitespace-pre-wrap rounded-lg border border-dashed border-[#c7b79b] bg-[#f5eedf]/80 p-4 text-[14px] leading-relaxed text-[#352d22]">
                          {personalNote.trim()
                            ? personalNote
                            : lang === 'ar'
                              ? 'مساحة قابلة للتعديل (قالب تجريبي). اضغط «كتابة ملاحظة» لإضافة أفكارك أو ملخص درسك هنا.'
                              : 'Editable sample page (placeholder). Click "Edit Note" to write your own lesson notes or ideas — saved locally in this browser.'}
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setNoteDraft(personalNote);
                            setEditingNote(true);
                          }}
                          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#8d6325]/45 bg-[#f2e5cb] px-3.5 py-2 text-xs font-semibold text-[#5b3d12] transition-colors hover:bg-[#e8d5af]"
                        >
                          <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{lang === 'ar' ? 'كتابة ملاحظة' : 'Edit Note'}</span>
                        </button>
                      </>
                    ) : (
                      <div className="space-y-2.5">
                        <textarea
                          rows={6}
                          value={noteDraft}
                          onChange={(e) => setNoteDraft(e.target.value)}
                          placeholder={
                            lang === 'ar' ? 'اكتب ملاحظاتك هنا...' : 'Write your notes on this page...'
                          }
                          className="w-full rounded-lg border border-[#9e7434] bg-white p-3 text-sm leading-relaxed text-[#221c15] focus:outline-none"
                        />
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={handleSaveNote}
                            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#193329] px-3.5 py-2 text-xs font-semibold text-[#f8f1e4]"
                          >
                            <Save className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>{lang === 'ar' ? 'حفظ' : 'Save'}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingNote(false)}
                            className="cursor-pointer rounded-lg border border-[#c7b79b] px-3 py-2 text-xs font-medium text-[#5e503d]"
                          >
                            {lang === 'ar' ? 'إلغاء' : 'Cancel'}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ) : (
                  <p className="text-[14.5px] leading-[1.82] text-[#332c22]">
                    {spread.rightBody}
                  </p>
                )}
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-[#ded2ba] pt-3 text-[11px] text-[#7a6b54]">
                <span>{spread.rightFootnote ?? (lang === 'ar' ? 'مجلد تفاعلي' : 'Interactive folio')}</span>
                <span className="font-mono font-semibold tabular-nums">{rightPageNum}</span>
              </div>
            </article>
          </div>
        </div>

        {/* Bottom page-turning controls */}
        <div className="mt-3 flex items-center gap-3">
          <button
            type="button"
            disabled={spreadIndex === 0}
            onClick={() => triggerTurn('prev')}
            data-testid="book-prev-page"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#2E2E2E] bg-[#1F1F1F] px-4 py-2 text-xs font-semibold text-[#F5F5F5] transition-colors hover:border-[#FF8340]/60 hover:bg-[#262626] disabled:cursor-not-allowed disabled:opacity-40"
          >
            {isRtl ? (
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{lang === 'ar' ? 'الصفحة السابقة' : 'Previous Page'}</span>
          </button>

          <span className="text-xs font-medium text-[#A8A8A8] tabular-nums">
            {spreadIndex + 1} / {spreads.length}
          </span>

          <button
            type="button"
            disabled={spreadIndex === spreads.length - 1}
            onClick={() => triggerTurn('next')}
            data-testid="book-next-page"
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#2E2E2E] bg-[#1F1F1F] px-4 py-2 text-xs font-semibold text-[#F5F5F5] transition-colors hover:border-[#FF8340]/60 hover:bg-[#262626] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <span>{lang === 'ar' ? 'الصفحة التالية' : 'Next Page'}</span>
            {isRtl ? (
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            ) : (
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
