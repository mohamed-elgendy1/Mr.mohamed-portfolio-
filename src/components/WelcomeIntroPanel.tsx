import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Volume2, X } from 'lucide-react';
import { CHARACTER_ARTWORK_PATH } from '../data/seedData';
import type { Language } from '../types/portfolio';

interface WelcomeIntroPanelProps {
  lang: Language;
  isDark: boolean;
  soundMuted: boolean;
  onListen: (text: string) => void;
  onStopAudio: () => void;
  onOpenAbout: () => void;
  onClose: () => void;
}

export const WELCOME_CONTENT: Record<
  Language,
  {
    heading: string;
    paragraphs: string[];
    photoAlt: string;
    photoHint: string;
    closeAria: string;
    listenAria: string;
    fullSpeech: string;
  }
> = {
  en: {
    heading: 'WELCOME TO MY WORLD!',
    paragraphs: [
      "Hello! I'm Mohamed Alaa, a Mathematics Teacher passionate about STEM Education, creative learning, and educational technology.",
      'I believe mathematics is more than formulas and calculations; it is a way of thinking, exploring, and understanding the world.',
      "I'm glad you're here. Feel free to explore my world and discover my educational journey, projects, and interests.",
    ],
    photoAlt: 'Mohamed Alaa — Mathematics Teacher portrait',
    photoHint: 'About Me',
    closeAria: 'Dismiss welcome introduction',
    listenAria: 'Listen to welcome introduction',
    fullSpeech:
      "Welcome to my world! Hello! I'm Mohamed Alaa, a Mathematics Teacher passionate about STEM Education, creative learning, and educational technology. I believe mathematics is more than formulas and calculations; it is a way of thinking, exploring, and understanding the world. I'm glad you're here. Feel free to explore my world and discover my educational journey, projects, and interests.",
  },
  ar: {
    heading: 'أهلًا بك في عالمي!',
    paragraphs: [
      'مرحبًا، أنا محمد علاء، معلم رياضيات مهتم بتعليم STEM والتعلم الإبداعي وتكنولوجيا التعليم.',
      'أؤمن أن الرياضيات ليست مجرد قوانين ومعادلات، بل طريقة للتفكير والاستكشاف وفهم العالم من حولنا.',
      'سعيد بزيارتك، وأدعوك لاكتشاف رحلتي التعليمية ومشروعاتي واهتماماتي.',
    ],
    photoAlt: 'صورة محمد علاء — معلم الرياضيات',
    photoHint: 'عني',
    closeAria: 'إغلاق رسالة الترحيب',
    listenAria: 'الاستماع إلى رسالة الترحيب',
    fullSpeech:
      'أهلًا بك في عالمي! مرحبًا، أنا محمد علاء، معلم رياضيات مهتم بتعليم ستيم والتعلم الإبداعي وتكنولوجيا التعليم. أؤمن أن الرياضيات ليست مجرد قوانين ومعادلات، بل طريقة للتفكير والاستكشاف وفهم العالم من حولنا. سعيد بزيارتك، وأدعوك لاكتشاف رحلتي التعليمية ومشروعاتي واهتماماتي.',
  },
};

const DISPLAY_DURATION_MS = 12000;
const EXIT_ANIM_MS = 480;

/**
 * Refined one-time editorial welcome panel showing Mohamed Alaa's portrait
 * beside his personal bilingual introduction. Smoothly enters once per session,
 * stays visible long enough to read comfortably (pauses on hover/focus), then
 * exits smoothly without interrupting room exploration.
 */
export function WelcomeIntroPanel({
  lang,
  isDark,
  soundMuted,
  onListen,
  onStopAudio,
  onOpenAbout,
  onClose,
}: WelcomeIntroPanelProps) {
  const copy = WELCOME_CONTENT[lang];
  const isRtl = lang === 'ar';

  const [phase, setPhase] = useState<'entering' | 'visible' | 'exiting'>('entering');
  const [paused, setPaused] = useState(false);
  const remainingRef = useRef(DISPLAY_DURATION_MS);
  const startedAtRef = useRef<number>(Date.now());
  const exitTimerRef = useRef<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  const beginExit = () => {
    setPhase((curr) => {
      if (curr === 'exiting') return curr;
      onStopAudio();
      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
        exitTimerRef.current = null;
      }
      closeTimerRef.current = window.setTimeout(() => {
        onClose();
      }, EXIT_ANIM_MS);
      return 'exiting';
    });
  };

  // Smooth mount reveal
  useEffect(() => {
    const raf = window.requestAnimationFrame(() => {
      setPhase((curr) => (curr === 'entering' ? 'visible' : curr));
    });
    return () => {
      window.cancelAnimationFrame(raf);
      if (exitTimerRef.current !== null) window.clearTimeout(exitTimerRef.current);
      if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  // Gentle auto-dismiss countdown that pauses cleanly while the visitor reads/hovers
  useEffect(() => {
    if (phase === 'exiting') return;
    if (paused) {
      const elapsed = Date.now() - startedAtRef.current;
      remainingRef.current = Math.max(1800, remainingRef.current - elapsed);
      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
        exitTimerRef.current = null;
      }
      return;
    }

    startedAtRef.current = Date.now();
    exitTimerRef.current = window.setTimeout(() => {
      beginExit();
    }, remainingRef.current);

    return () => {
      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
        exitTimerRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [paused, phase]);

  // Allow Escape to dismiss cleanly
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') beginExit();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const isShown = phase === 'visible';

  return (
    <div
      role="dialog"
      aria-modal="false"
      aria-labelledby="welcome-intro-heading"
      data-testid="welcome-intro-panel"
      dir={isRtl ? 'rtl' : 'ltr'}
      className="pointer-events-none fixed inset-x-0 bottom-3.5 z-30 flex justify-center px-3 sm:bottom-5 sm:px-6"
    >
      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
        className={`pointer-events-auto relative w-full max-w-[680px] overflow-hidden rounded-2xl border shadow-[0_26px_64px_-22px_rgba(12,18,16,0.48)] transition-all duration-[460ms] ease-out ${
          isShown
            ? 'translate-y-0 scale-100 opacity-100'
            : phase === 'exiting'
              ? 'translate-y-5 scale-[0.985] opacity-0'
              : 'translate-y-6 scale-[0.985] opacity-0'
        } ${
          isDark
            ? 'border-[#e4ba6c]/35 bg-[#121c2c] text-[#f6ebd4]'
            : 'border-[#5a452d]/22 bg-[#fbf6ec] text-[#221b14]'
        }`}
      >
        {/* Top subtle brass hairline accent */}
        <div
          aria-hidden="true"
          className={`h-[2px] w-full ${
            isDark
              ? 'bg-gradient-to-r from-transparent via-[#e4ba6c]/75 to-transparent'
              : 'bg-gradient-to-r from-transparent via-[#9c6f2f]/65 to-transparent'
          }`}
        />

        <div className="flex flex-col gap-3 p-3.5 sm:flex-row sm:items-stretch sm:gap-5 sm:p-4">
          {/* Interactive portrait photograph — opens existing About Me section */}
          <button
            type="button"
            onClick={() => {
              onStopAudio();
              onClose();
              onOpenAbout();
            }}
            data-testid="welcome-photo-button"
            aria-label={lang === 'ar' ? 'فتح صفحة عني — محمد علاء' : 'Open About Me — Mohamed Alaa'}
            className={`group relative mx-auto flex h-[126px] w-[126px] shrink-0 cursor-pointer flex-col overflow-hidden rounded-xl border transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-amber)] sm:mx-0 sm:h-auto sm:w-[152px] ${
              isDark
                ? 'border-[#e4ba6c]/40 bg-[#1a2639] hover:border-[#f0cb80]'
                : 'border-[#6d5336]/28 bg-[#efe6d4] hover:border-[#244032]/55'
            }`}
          >
            <img
              src={CHARACTER_ARTWORK_PATH}
              alt={copy.photoAlt}
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-[50%_18%] transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <span
              className={`absolute inset-x-0 bottom-0 flex items-center justify-center gap-1 py-1.5 text-[10.5px] font-semibold tracking-wide transition-colors ${
                isDark
                  ? 'bg-[#0e1624]/86 text-[#f2d084] group-hover:bg-[#19263c]/95'
                  : 'bg-[#1f372b]/84 text-[#f8f2e4] group-hover:bg-[#16281f]/92'
              }`}
            >
              <span>{copy.photoHint}</span>
              <ArrowUpRight className={`h-3 w-3 ${isRtl ? '-scale-x-100' : ''}`} aria-hidden="true" />
            </span>
          </button>

          {/* Editorial personal introduction copy */}
          <div className="flex min-w-0 flex-1 flex-col justify-center">
            <div className="flex items-start justify-between gap-2">
              <div>
                <h2
                  id="welcome-intro-heading"
                  className={`font-display text-lg font-semibold tracking-wide sm:text-[21px] ${
                    isDark ? 'text-[#f0cd84]' : 'text-[#1f3a2c]'
                  }`}
                >
                  {copy.heading}
                </h2>
                <p
                  className={`mt-0.5 text-[11px] font-medium tracking-[0.04em] ${
                    isDark ? 'text-[#d8c7a3]/80' : 'text-[#7b5d33]'
                  }`}
                >
                  {lang === 'ar'
                    ? 'محمد علاء · معلم رياضيات وتعليم STEM'
                    : 'Mohamed Alaa · Mathematics Teacher & STEM Education'}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-1">
                <button
                  type="button"
                  onClick={() => {
                    if (!soundMuted) onListen(copy.fullSpeech);
                  }}
                  disabled={soundMuted}
                  aria-label={copy.listenAria}
                  className={`inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border transition-colors disabled:cursor-not-allowed disabled:opacity-35 ${
                    isDark
                      ? 'border-[#e4ba6c]/25 bg-white/5 text-[#f0cd84] hover:bg-white/12'
                      : 'border-[#5a452d]/18 bg-[#f2eadb] text-[#244032] hover:bg-[#e8dcc6]'
                  }`}
                >
                  <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={beginExit}
                  aria-label={copy.closeAria}
                  data-testid="welcome-dismiss-button"
                  className={`inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border transition-colors ${
                    isDark
                      ? 'border-[#e4ba6c]/25 bg-white/5 text-[#e6d7b9] hover:bg-white/12'
                      : 'border-[#5a452d]/18 bg-[#f2eadb] text-[#463626] hover:bg-[#e8dcc6]'
                  }`}
                >
                  <X className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div
              className={`mt-2.5 space-y-1.5 text-[12.5px] leading-[1.6] sm:text-[13px] ${
                isDark ? 'text-[#e8dcc2]/92' : 'text-[#31261b]'
              }`}
            >
              {copy.paragraphs.map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
