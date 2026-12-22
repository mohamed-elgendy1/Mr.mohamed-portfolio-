import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, FastForward, Volume2, X } from 'lucide-react';
import { CHARACTER_ARTWORK_PATH } from '../data/seedData';
import type { Language } from '../types/portfolio';

interface WelcomeIntroPanelProps {
  lang: Language;
  isDark: boolean;
  soundMuted: boolean;
  autoDismiss?: boolean;
  onListen: (text: string) => void;
  onStopAudio: () => void;
  onOpenAbout: () => void;
  onClose: () => void;
}

export const WELCOME_CONTENT: Record<
  Language,
  {
    heading: string;
    subtitle: string;
    paragraphs: string[];
    photoAlt: string;
    photoHint: string;
    closeAria: string;
    listenAria: string;
    skipLabel: string;
    continueLabel: string;
    fullSpeech: string;
  }
> = {
  en: {
    heading: 'WELCOME TO MY WORLD!',
    subtitle: 'Mohamed Alaa · Mathematics Teacher & STEM Education',
    paragraphs: [
      "Hello! I'm Mohamed Alaa, a Mathematics Teacher passionate about STEM Education, creative learning, and educational technology.",
      'I believe mathematics is more than formulas and calculations; it is a way of thinking, exploring, and understanding the world.',
      "I'm glad you're here. Feel free to explore my world and discover my educational journey, projects, and interests.",
    ],
    photoAlt: 'Mohamed Alaa — Mathematics Teacher portrait',
    photoHint: 'About Me',
    closeAria: 'Dismiss welcome introduction',
    listenAria: 'Listen to welcome introduction',
    skipLabel: 'Skip',
    continueLabel: 'Continue',
    fullSpeech:
      "Welcome to my world! Hello! I'm Mohamed Alaa, a Mathematics Teacher passionate about STEM Education, creative learning, and educational technology. I believe mathematics is more than formulas and calculations; it is a way of thinking, exploring, and understanding the world. I'm glad you're here. Feel free to explore my world and discover my educational journey, projects, and interests.",
  },
  ar: {
    heading: 'أهلًا بك في عالمي!',
    subtitle: 'محمد علاء · معلم رياضيات وتعليم STEM',
    paragraphs: [
      'مرحبًا، أنا محمد علاء، معلم رياضيات مهتم بتعليم STEM والتعلم الإبداعي وتكنولوجيا التعليم.',
      'أؤمن أن الرياضيات ليست مجرد قوانين ومعادلات، بل طريقة للتفكير والاستكشاف وفهم العالم من حولنا.',
      'سعيد بزيارتك، وأدعوك لاكتشاف رحلتي التعليمية ومشروعاتي واهتماماتي.',
    ],
    photoAlt: 'صورة محمد علاء — معلم الرياضيات',
    photoHint: 'عني',
    closeAria: 'إغلاق رسالة الترحيب',
    listenAria: 'الاستماع إلى رسالة الترحيب',
    skipLabel: 'تخطي',
    continueLabel: 'متابعة',
    fullSpeech:
      'أهلًا بك في عالمي! مرحبًا، أنا محمد علاء، معلم رياضيات مهتم بتعليم ستيم والتعلم الإبداعي وتكنولوجيا التعليم. أؤمن أن الرياضيات ليست مجرد قوانين ومعادلات، بل طريقة للتفكير والاستكشاف وفهم العالم من حولنا. سعيد بزيارتك، وأدعوك لاكتشاف رحلتي التعليمية ومشروعاتي واهتماماتي.',
  },
};

const DISPLAY_DURATION_MS = 12000;
const EXIT_ANIM_MS = 380;
const BASE_CHAR_DELAY_MS = 22;
const PUNCT_CHAR_DELAY_MS = 95;
const PAUSE_CHARS = new Set(['.', '!', '،', ',', '؛', ':', '·']);

/**
 * Splits text into visual grapheme clusters so Arabic letters with combining marks
 * (e.g. أهلًا، مرحبًا) reveal cleanly without breaking shaping or flickering.
 */
function splitGraphemes(text: string): string[] {
  const SegmenterCtor = (
    Intl as unknown as {
      Segmenter?: new (
        locales?: string | string[],
        options?: { granularity?: 'grapheme' | 'word' | 'sentence' }
      ) => { segment: (input: string) => Iterable<{ segment: string }> };
    }
  ).Segmenter;

  if (typeof SegmenterCtor === 'function') {
    const seg = new SegmenterCtor(undefined, { granularity: 'grapheme' });
    return Array.from(seg.segment(text), (part) => part.segment);
  }

  // Fallback: keep combining marks attached to their preceding base character
  const clusters: string[] = [];
  for (const ch of Array.from(text)) {
    if (/\p{M}/u.test(ch) && clusters.length > 0) {
      clusters[clusters.length - 1] += ch;
    } else {
      clusters.push(ch);
    }
  }
  return clusters;
}

/**
 * Editorial About introduction panel showing Mohamed Alaa's full-color portrait
 * beside a smooth, zero-reflow, GPU-isolated typewriter reveal with Skip and Continue controls.
 */
export function WelcomeIntroPanel({
  lang,
  isDark: _isDark,
  soundMuted,
  autoDismiss = false,
  onListen,
  onStopAudio,
  onOpenAbout,
  onClose,
}: WelcomeIntroPanelProps) {
  const copy = WELCOME_CONTENT[lang];
  const isRtl = lang === 'ar';

  const [phase, setPhase] = useState<'entering' | 'visible' | 'exiting'>('entering');
  const [paused, setPaused] = useState(false);

  const segments = useMemo(
    () => [copy.heading, copy.subtitle, ...copy.paragraphs],
    [copy.heading, copy.subtitle, copy.paragraphs]
  );

  const graphemeSegments = useMemo(
    () => segments.map((s) => splitGraphemes(s)),
    [segments]
  );

  const totalClusters = useMemo(
    () => graphemeSegments.reduce((sum, list) => sum + list.length, 0),
    [graphemeSegments]
  );

  const [typingDone, setTypingDone] = useState<boolean>(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return true;
    }
    return false;
  });

  const textRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const caretRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const activeCaretIdxRef = useRef<number>(-1);
  const typeRafRef = useRef<number | null>(null);
  const typingFinishedRef = useRef<boolean>(typingDone);
  const remainingRef = useRef(DISPLAY_DURATION_MS);
  const startedAtRef = useRef<number>(Date.now());
  const exitTimerRef = useRef<number | null>(null);
  const closeTimerRef = useRef<number | null>(null);

  const onStopAudioRef = useRef(onStopAudio);
  onStopAudioRef.current = onStopAudio;
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const setCaretAt = (segIdx: number) => {
    const prevIdx = activeCaretIdxRef.current;
    if (prevIdx === segIdx) return;
    if (prevIdx >= 0) {
      const prevEl = caretRefs.current[prevIdx];
      if (prevEl) prevEl.style.display = 'none';
    }
    if (segIdx >= 0) {
      const nextEl = caretRefs.current[segIdx];
      if (nextEl) nextEl.style.display = 'inline-block';
    }
    activeCaretIdxRef.current = segIdx;
  };

  const revealAllImmediately = () => {
    if (typeRafRef.current !== null) {
      window.cancelAnimationFrame(typeRafRef.current);
      typeRafRef.current = null;
    }
    segments.forEach((seg, idx) => {
      const el = textRefs.current[idx];
      if (el && el.textContent !== seg) {
        el.textContent = seg;
      }
    });
    setCaretAt(-1);
    if (!typingFinishedRef.current) {
      typingFinishedRef.current = true;
      setTypingDone(true);
    }
  };

  // Drive typewriter via requestAnimationFrame + direct textContent writes:
  // zero React re-renders per character and zero layout reflows (phantom sizers lock dimensions).
  useEffect(() => {
    if (phase === 'exiting') return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      revealAllImmediately();
      return;
    }

    // Reset DOM text cleanly for current language
    typingFinishedRef.current = false;
    setTypingDone(false);
    segments.forEach((_, idx) => {
      const el = textRefs.current[idx];
      if (el) el.textContent = '';
      const caretEl = caretRefs.current[idx];
      if (caretEl) caretEl.style.display = 'none';
    });
    activeCaretIdxRef.current = -1;
    setCaretAt(0);

    const buffers = segments.map(() => '');
    let segIdx = 0;
    let charIdx = 0;
    let globalDone = 0;
    let lastTime = performance.now();
    let accumulator = 0;
    let nextDelay = BASE_CHAR_DELAY_MS;

    const step = (now: number) => {
      if (typingFinishedRef.current) return;

      // Clamp frame delta so background tab switches never freeze or burst excessively
      const dt = Math.min(80, Math.max(0, now - lastTime));
      lastTime = now;
      accumulator += dt;

      let dirtyFrom = -1;
      let dirtyTo = -1;

      while (accumulator >= nextDelay && segIdx < graphemeSegments.length) {
        accumulator -= nextDelay;
        const clusterList = graphemeSegments[segIdx];
        const cluster = clusterList[charIdx] ?? '';

        buffers[segIdx] += cluster;
        if (dirtyFrom === -1) dirtyFrom = segIdx;
        dirtyTo = segIdx;

        charIdx += 1;
        globalDone += 1;

        const trimmed = cluster.trim();
        nextDelay =
          trimmed.length === 1 && PAUSE_CHARS.has(trimmed)
            ? PUNCT_CHAR_DELAY_MS
            : BASE_CHAR_DELAY_MS;

        if (charIdx >= clusterList.length) {
          segIdx += 1;
          charIdx = 0;
          while (segIdx < graphemeSegments.length && graphemeSegments[segIdx].length === 0) {
            segIdx += 1;
          }
          if (segIdx < graphemeSegments.length) {
            setCaretAt(segIdx);
          }
        }
      }

      if (dirtyFrom !== -1) {
        for (let i = dirtyFrom; i <= dirtyTo; i += 1) {
          const textEl = textRefs.current[i];
          if (textEl) textEl.textContent = buffers[i];
        }
      }

      if (globalDone >= totalClusters || segIdx >= graphemeSegments.length) {
        setCaretAt(-1);
        typingFinishedRef.current = true;
        setTypingDone(true);
        typeRafRef.current = null;
        return;
      }

      typeRafRef.current = window.requestAnimationFrame(step);
    };

    typeRafRef.current = window.requestAnimationFrame(step);

    return () => {
      if (typeRafRef.current !== null) {
        window.cancelAnimationFrame(typeRafRef.current);
        typeRafRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang, segments, graphemeSegments, totalClusters]);

  const handleSkip = () => {
    revealAllImmediately();
  };

  const handleContinue = () => {
    if (typeRafRef.current !== null) {
      window.cancelAnimationFrame(typeRafRef.current);
      typeRafRef.current = null;
    }
    onStopAudioRef.current();
    onCloseRef.current();
    onOpenAbout();
  };

  const beginExit = () => {
    setPhase((curr) => {
      if (curr === 'exiting') return curr;
      onStopAudioRef.current();
      if (typeRafRef.current !== null) {
        window.cancelAnimationFrame(typeRafRef.current);
        typeRafRef.current = null;
      }
      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
        exitTimerRef.current = null;
      }
      closeTimerRef.current = window.setTimeout(() => {
        onCloseRef.current();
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
      if (typeRafRef.current !== null) window.cancelAnimationFrame(typeRafRef.current);
      if (exitTimerRef.current !== null) window.clearTimeout(exitTimerRef.current);
      if (closeTimerRef.current !== null) window.clearTimeout(closeTimerRef.current);
    };
  }, []);

  // Optional auto-dismiss countdown (disabled when opened manually)
  useEffect(() => {
    if (!autoDismiss || !typingDone || phase === 'exiting') return;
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
  }, [autoDismiss, typingDone, paused, phase]);

  // Allow Escape to dismiss cleanly
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') beginExit();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const renderStackedSegment = (segIdx: number, fullText: string) => (
    <span className="grid">
      {/* Invisible sizer locks exact wrapped width & height so panel never jumps while typing */}
      <span
        aria-hidden="true"
        className="pointer-events-none invisible col-start-1 row-start-1 select-none"
      >
        {fullText}
      </span>
      <span className="col-start-1 row-start-1">
        <span
          ref={(el) => {
            textRefs.current[segIdx] = el;
          }}
        />
        <span
          ref={(el) => {
            caretRefs.current[segIdx] = el;
          }}
          aria-hidden="true"
          style={{ display: 'none' }}
          className="typewriter-caret ms-0.5 inline-block h-[0.95em] w-[2px] bg-[#FF8340] align-[-0.12em]"
        />
      </span>
    </span>
  );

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
        className={`pointer-events-auto relative w-full max-w-[700px] overflow-hidden rounded-2xl border border-[#383838] bg-[#1F1F1F] text-[#F5F5F5] shadow-xl transition-[transform,opacity] duration-[320ms] ease-out [contain:layout_paint_style] ${
          isShown
            ? 'translate-y-0 opacity-100'
            : phase === 'exiting'
              ? 'translate-y-4 opacity-0'
              : 'translate-y-4 opacity-0'
        }`}
      >
        {/* Top subtle #FF8340 hairline accent */}
        <div
          aria-hidden="true"
          className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#FF8340]/85 to-transparent"
        />

        <div className="flex flex-col gap-3 p-3.5 sm:flex-row sm:items-stretch sm:gap-5 sm:p-4">
          {/* Interactive full-color portrait photograph — opens About Me section */}
          <button
            type="button"
            onClick={handleContinue}
            data-testid="welcome-photo-button"
            aria-label={lang === 'ar' ? 'فتح صفحة عني — محمد علاء' : 'Open About Me — Mohamed Alaa'}
            className="group relative mx-auto flex h-[126px] w-[126px] shrink-0 cursor-pointer flex-col overflow-hidden rounded-xl border border-[#2E2E2E] bg-[#171717] transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-[#FF8340] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF8340] sm:mx-0 sm:h-auto sm:w-[152px]"
          >
            <img
              src={CHARACTER_ARTWORK_PATH}
              alt={copy.photoAlt}
              decoding="async"
              referrerPolicy="no-referrer"
              className="pointer-events-none h-full w-full select-none object-cover object-[50%_18%] transition-transform duration-300 group-hover:scale-[1.03]"
            />
            <span className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-1 bg-[#171717]/88 py-1.5 text-[10.5px] font-semibold tracking-wide text-[#FF8340] transition-colors group-hover:bg-[#FF8340] group-hover:text-[#171717]">
              <span>{copy.photoHint}</span>
              <ArrowUpRight className={`h-3 w-3 ${isRtl ? '-scale-x-100' : ''}`} aria-hidden="true" />
            </span>
          </button>

          {/* Computer-typed personal introduction copy */}
          <div className="flex min-w-0 flex-1 flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <h2
                    id="welcome-intro-heading"
                    className="font-display text-lg font-semibold tracking-wide text-[#F5F5F5] sm:text-[21px]"
                  >
                    {renderStackedSegment(0, copy.heading)}
                  </h2>
                  <p className="mt-0.5 text-[11px] font-medium tracking-[0.04em] text-[#FF8340]">
                    {renderStackedSegment(1, copy.subtitle)}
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
                    className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-[#2E2E2E] bg-[#171717] text-[#FF8340] transition-colors hover:border-[#FF8340]/60 hover:bg-[#262626] disabled:cursor-not-allowed disabled:opacity-35"
                  >
                    <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={beginExit}
                    aria-label={copy.closeAria}
                    data-testid="welcome-dismiss-button"
                    className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-[#2E2E2E] bg-[#171717] text-[#F5F5F5] transition-colors hover:border-[#FF8340]/60 hover:bg-[#262626]"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="mt-2.5 space-y-1.5 text-[12.5px] leading-[1.6] text-[#F5F5F5]/88 sm:text-[13px]">
                {copy.paragraphs.map((paragraph, i) => (
                  <p key={i}>{renderStackedSegment(i + 2, paragraph)}</p>
                ))}
              </div>
            </div>

            {/* Typewriter Skip / Continue controls */}
            <div className="mt-3 flex items-center justify-end gap-2 border-t border-[#2E2E2E] pt-2.5">
              {!typingDone && (
                <button
                  type="button"
                  onClick={handleSkip}
                  data-testid="welcome-skip-button"
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#2E2E2E] bg-[#171717] px-3 py-1.5 text-xs font-medium text-[#F5F5F5]/85 transition-colors hover:border-[#FF8340]/60 hover:text-[#F5F5F5]"
                >
                  <FastForward className={`h-3.5 w-3.5 ${isRtl ? 'rotate-180' : ''}`} aria-hidden="true" />
                  <span>{copy.skipLabel}</span>
                </button>
              )}
              <button
                type="button"
                onClick={handleContinue}
                data-testid="welcome-continue-button"
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-[#FF8340] px-4 py-1.5 text-xs font-bold text-[#171717] transition-colors hover:bg-[#ff945b]"
              >
                <span>{copy.continueLabel}</span>
                {isRtl ? (
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                ) : (
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
