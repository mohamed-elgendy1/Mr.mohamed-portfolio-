import { useEffect, useRef, useState } from 'react';
import { Volume2, X } from 'lucide-react';
import {
  playArtworkCloseSound,
  playArtworkFrameSound,
  playArtworkOpenTransitionSound,
  type ArtworkSoundVariant,
} from '../utils/studioAudio';
import type { Language } from '../types/portfolio';

export interface ArtworkFrameSpec {
  id: ArtworkSoundVariant;
  image: string;
  quote: string;
  alt: string;
  roomLabel: { en: string; ar: string };
}

export const ARTWORK_FRAMES: Record<ArtworkSoundVariant, ArtworkFrameSpec> = {
  knowledge: {
    id: 'knowledge',
    image: '/src/assets/images/frame_knowledge_freedom_1797848221978.jpg',
    quote: 'Knowledge Gives Meaning to Freedom',
    alt: '2D hand-illustrated watercolor and sepia-ink artwork showing a solitary seated man with face hidden in shadow and long graceful feathered wings extending behind him, accompanied by dark soaring birds',
    roomLabel: { en: 'Mathematics Room', ar: 'غرفة الرياضيات' },
  },
  wings: {
    id: 'wings',
    image: '/src/assets/images/frame_grow_wings_1797848223606.jpg',
    quote: 'If the world refuses to give you wings, grow your own.',
    alt: '2D hand-illustrated watercolor artwork on warm aged paper showing a lone young man viewed from behind standing in shallow blue-green seawater while his shadow takes the form of large outstretched wings',
    roomLabel: { en: 'Main Lounge', ar: 'الصالة الرئيسية' },
  },
  verse: {
    id: 'verse',
    image: '/assets/aistudio/e981d97e6949d7b12d491939712a5b04_2825a70c.jpg',
    quote: 'Surah Al-Qasas · 28:16',
    alt: 'Deep emerald-teal ocean cliff with small boat and Surah Al-Qasas 28:16 calligraphy: My Lord, indeed I have wronged myself, so forgive me',
    roomLabel: { en: 'Main Lounge', ar: 'الصالة الرئيسية' },
  },
  birds: {
    id: 'birds',
    image:
      '/assets/aistudio/silhouette-person-birds-her-head-silhouette-person-transforms-murmuration-birds-symbolizing-freedom-306396534_ea2e3093.jpg',
    quote: 'Freedom of Thought',
    alt: 'Profile silhouette of a person transforming into a murmuration of dark soaring birds against a warm golden sunset sky',
    roomLabel: { en: 'Main Lounge', ar: 'الصالة الرئيسية' },
  },
};

interface ArtworkFrameModalProps {
  variant: ArtworkSoundVariant;
  lang: Language;
  isDark: boolean;
  soundMuted: boolean;
  onClose: () => void;
}

/**
 * Interactive museum-grade close-up frame viewer synced with gentle acoustic sound effects.
 * Displays the artwork inside the archival cream mat and carved walnut frame with only
 * the clean frame quote/title inside the mat (no external poetic caption below the frame).
 */
export function ArtworkFrameModal({
  variant,
  lang,
  isDark,
  soundMuted,
  onClose,
}: ArtworkFrameModalProps) {
  const isRtl = lang === 'ar';
  const spec = ARTWORK_FRAMES[variant];
  const [entered, setEntered] = useState(false);
  const closingRef = useRef(false);
  const closeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    closingRef.current = false;
    const raf = window.requestAnimationFrame(() => setEntered(true));
    playArtworkOpenTransitionSound(variant, soundMuted);
    return () => {
      window.cancelAnimationFrame(raf);
      if (closeTimerRef.current !== null) {
        window.clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
    };
  }, [variant, soundMuted]);

  const handleClose = () => {
    if (closingRef.current) return;
    closingRef.current = true;
    playArtworkCloseSound(soundMuted);
    setEntered(false);
    closeTimerRef.current = window.setTimeout(() => {
      closeTimerRef.current = null;
      onClose();
    }, 160);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        handleClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [soundMuted, onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={spec.quote}
      data-testid={`artwork-modal-${variant}`}
      className={`fixed inset-0 z-50 flex items-center justify-center bg-[#0a0a0a]/78 p-4 backdrop-blur-[4px] transition-opacity duration-200 sm:p-6 ${
        entered ? 'opacity-100' : 'opacity-0'
      }`}
      onClick={handleClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative flex max-h-[92dvh] w-full max-w-[500px] flex-col items-center transition-all duration-250 ease-out ${
          entered ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-3 scale-[0.95] opacity-0'
        }`}
      >
        {/* Always-visible gallery controls bar directly above the frame */}
        <div
          dir={isRtl ? 'rtl' : 'ltr'}
          className="mb-3 flex w-full shrink-0 items-center justify-between gap-2 px-1"
        >
          <span className="text-xs font-medium tracking-wide text-[#F5F5F5]/85">
            {spec.roomLabel[lang]}
          </span>
          <div className="flex items-center gap-2">
            {!soundMuted && (
              <button
                type="button"
                onClick={() => playArtworkFrameSound(variant, soundMuted)}
                aria-label={isRtl ? 'إعادة صوت اللوحة' : 'Replay frame chime'}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#2E2E2E] bg-[#1F1F1F] text-[#FF8340] transition-colors hover:border-[#FF8340] hover:bg-[#262626]"
              >
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
            <button
              type="button"
              onClick={handleClose}
              data-testid="artwork-close-button"
              aria-label={isRtl ? 'العودة إلى الغرفة' : 'Return to room'}
              className="flex h-8 cursor-pointer items-center gap-1.5 rounded-full border border-[#2E2E2E] bg-[#1F1F1F] px-3 text-xs font-medium text-[#F5F5F5] transition-colors hover:border-[#FF8340] hover:text-[#FF8340]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{isRtl ? 'إغلاق' : 'Close'}</span>
            </button>
          </div>
        </div>

        {/* Carved antique walnut & brushed-brass gallery frame with archival cream mat */}
        <div
          className="relative w-full overflow-hidden rounded-[6px] p-[12px] shadow-[0_32px_70px_-14px_rgba(0,0,0,0.68),0_2px_0_rgba(255,244,216,0.16)_inset] sm:p-[16px]"
          style={{
            background: isDark
              ? 'linear-gradient(145deg, #5d4329 0%, #3d2b19 48%, #2a1d11 100%)'
              : 'linear-gradient(145deg, #8b6742 0%, #68492c 52%, #4a331d 100%)',
            border: '1px solid rgba(30, 20, 12, 0.85)',
          }}
        >
          {/* Thin inner brushed-brass fillet */}
          <div
            className="rounded-[2px] p-[3px]"
            style={{
              background:
                'linear-gradient(135deg, #cfa65b 0%, #8d682a 48%, #dfb96e 100%)',
            }}
          >
            {/* Archival warm cream passe-partout mat */}
            <div
              className="flex flex-col items-center px-5 pt-5 pb-4 sm:px-7 sm:pt-7 sm:pb-6"
              style={{
                background: isDark
                  ? 'linear-gradient(180deg, #efe6d4 0%, #e4d8be 100%)'
                  : 'linear-gradient(180deg, #fbf6ea 0%, #f1e8d4 100%)',
              }}
            >
              {/* Beveled inner mat window framing the artwork */}
              <div
                className="relative w-full overflow-hidden"
                style={{
                  border: '1px solid rgba(90, 68, 42, 0.34)',
                  boxShadow: 'inset 0 2px 6px rgba(45, 32, 18, 0.16)',
                  maxHeight: '62dvh',
                }}
              >
                <img
                  src={spec.image}
                  alt={spec.alt}
                  referrerPolicy="no-referrer"
                  className="mx-auto block max-h-[60dvh] w-auto max-w-full object-contain object-center select-none"
                />
                {/* Ultra-subtle museum glass reflection sheen */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(128deg, rgba(255,252,244,0.16) 0%, rgba(255,252,244,0.03) 34%, rgba(255,252,244,0) 48%)',
                  }}
                />
              </div>

              {/* Delicate horizontal brass hairline rule */}
              <div
                aria-hidden="true"
                className="mt-4 h-[1px] w-16 bg-[#9b7638]/55 sm:mt-5"
              />

              {/* Clean verbatim title/quote inside the archival mat */}
              <blockquote
                dir="ltr"
                lang="en"
                className="mt-3 text-center font-serif text-[17px] leading-snug font-medium tracking-[0.01em] text-[#281e14] sm:text-[19.5px]"
              >
                &ldquo;{spec.quote}&rdquo;
              </blockquote>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
