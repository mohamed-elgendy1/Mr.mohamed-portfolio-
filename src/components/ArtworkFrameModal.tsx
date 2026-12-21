import { useEffect, useState } from 'react';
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
  note: { en: string; ar: string };
}

export const ARTWORK_FRAMES: Record<ArtworkSoundVariant, ArtworkFrameSpec> = {
  knowledge: {
    id: 'knowledge',
    image: '/src/assets/images/frame_knowledge_freedom_1797848221978.jpg',
    quote: 'Knowledge Gives Meaning to Freedom',
    alt: '2D hand-illustrated watercolor and sepia-ink artwork showing a solitary seated man with face hidden in shadow and long graceful feathered wings extending behind him, accompanied by dark soaring birds',
    roomLabel: { en: 'Mathematics Room', ar: 'غرفة الرياضيات' },
    note: {
      en: 'A quiet study in reflection, learning, and the inner expanse opened by understanding.',
      ar: 'تأمل هادئ في المعرفة والتفكير والاتساع الداخلي الذي يمنحه الفهم.',
    },
  },
  wings: {
    id: 'wings',
    image: '/src/assets/images/frame_grow_wings_1797848223606.jpg',
    quote: 'If the world refuses to give you wings, grow your own.',
    alt: '2D hand-illustrated watercolor artwork on warm aged paper showing a lone young man viewed from behind standing in shallow blue-green seawater while his shadow takes the form of large outstretched wings',
    roomLabel: { en: 'Main Lounge', ar: 'الصالة الرئيسية' },
    note: {
      en: 'A contemplative reminder that freedom begins within our own imagination and persistence.',
      ar: 'تذكير شاعري بأن الأجنحة الحقيقية تنبع من الإرادة والخيال والمثابرة.',
    },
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
 * Preserves the exact verbatim English phrase inside the archival cream mat and carved walnut frame.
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

  useEffect(() => {
    const raf = window.requestAnimationFrame(() => setEntered(true));
    // Play quiet airy opening transition synced with the frame zoom-in animation
    playArtworkOpenTransitionSound(variant, soundMuted);
    return () => window.cancelAnimationFrame(raf);
  }, [variant, soundMuted]);

  const handleClose = () => {
    playArtworkCloseSound(soundMuted);
    setEntered(false);
    window.setTimeout(onClose, 180);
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
  }, [soundMuted]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={spec.quote}
      data-testid={`artwork-modal-${variant}`}
      className={`fixed inset-0 z-50 flex items-center justify-center p-4 backdrop-blur-[4px] transition-opacity duration-250 sm:p-6 ${
        entered ? 'opacity-100' : 'opacity-0'
      } ${isDark ? 'bg-[#070b12]/80' : 'bg-[#121614]/65'}`}
      onClick={handleClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative flex max-h-[92dvh] w-full max-w-[500px] flex-col items-center transition-all duration-300 ease-out ${
          entered ? 'translate-y-0 scale-100 opacity-100' : 'translate-y-3 scale-[0.95] opacity-0'
        }`}
      >
        {/* Subtle gallery controls bar directly above the frame */}
        <div
          dir={isRtl ? 'rtl' : 'ltr'}
          className="mb-3 flex w-full items-center justify-between gap-2 px-1"
        >
          <span
            className={`text-xs font-medium tracking-wide ${
              isDark ? 'text-[#e8d9b8]/85' : 'text-[#fbf5e8]/92'
            }`}
          >
            {spec.roomLabel[lang]}
          </span>
          <div className="flex items-center gap-2">
            {!soundMuted && (
              <button
                type="button"
                onClick={() => playArtworkFrameSound(variant, soundMuted)}
                aria-label={isRtl ? 'إعادة صوت اللوحة' : 'Replay frame chime'}
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#e4ba6c]/35 bg-[#161e2b]/75 text-[#f2dfb5] transition-colors hover:bg-[#232f42]"
              >
                <Volume2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
            <button
              type="button"
              onClick={handleClose}
              data-testid="artwork-close-button"
              aria-label={isRtl ? 'العودة إلى الغرفة' : 'Return to room'}
              className="flex h-8 cursor-pointer items-center gap-1.5 rounded-full border border-[#e4ba6c]/35 bg-[#161e2b]/80 px-3 text-xs font-medium text-[#f6ebd4] transition-colors hover:bg-[#232f42]"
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
                  maxHeight: '58dvh',
                }}
              >
                <img
                  src={spec.image}
                  alt={spec.alt}
                  className="block max-h-[58dvh] w-full object-cover object-center select-none"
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

              {/* Exact verbatim English phrase — never altered or translated */}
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

        {/* Quiet poetic caption note below the frame */}
        <p
          dir={isRtl ? 'rtl' : 'ltr'}
          className={`mt-3 max-w-[420px] text-center text-xs leading-relaxed ${
            isDark ? 'text-[#ded1b6]/80' : 'text-[#f8f1e4]/88'
          }`}
        >
          {spec.note[lang]}
        </p>
      </div>
    </div>
  );
}
