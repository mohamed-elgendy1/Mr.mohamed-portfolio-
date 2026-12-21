/**
 * Lightweight Web Audio synthesizer for delicate studio interactions:
 * - Warm cat meow (formant-swept harmonic tone)
 * - Soft mechanical brass lamp pull/toggle click
 * - Subtle greeting chime (optional)
 * Works completely offline with zero external audio files and safely no-ops in SSR/Node.
 */

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  if (!audioCtx) {
    try {
      audioCtx = new Ctor();
    } catch {
      return null;
    }
  }
  if (audioCtx.state === 'suspended') {
    void audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

/**
 * Plays a short, gentle, melodic cat meow synthesized with two blended harmonics
 * shaped through a softly rising-then-falling resonant bandpass filter.
 */
export function playCatMeow(muted: boolean): boolean {
  if (muted) return false;
  const ctx = getAudioContext();
  if (!ctx) return false;

  try {
    const now = ctx.currentTime;
    const duration = 0.56;

    const oscMain = ctx.createOscillator();
    const oscHarm = ctx.createOscillator();
    oscMain.type = 'triangle';
    oscHarm.type = 'sine';

    // Friendly inquisitive pitch arc ("mew-ow")
    oscMain.frequency.setValueAtTime(520, now);
    oscMain.frequency.exponentialRampToValueAtTime(840, now + 0.14);
    oscMain.frequency.exponentialRampToValueAtTime(640, now + 0.36);
    oscMain.frequency.exponentialRampToValueAtTime(420, now + duration);

    oscHarm.frequency.setValueAtTime(1040, now);
    oscHarm.frequency.exponentialRampToValueAtTime(1680, now + 0.14);
    oscHarm.frequency.exponentialRampToValueAtTime(980, now + duration);

    const harmGain = ctx.createGain();
    harmGain.gain.setValueAtTime(0.24, now);

    // Vocal formant filter sweeps from "ee" -> "aa" -> "oo"
    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.setValueAtTime(3.1, now);
    filter.frequency.setValueAtTime(1150, now);
    filter.frequency.exponentialRampToValueAtTime(1850, now + 0.16);
    filter.frequency.exponentialRampToValueAtTime(900, now + duration);

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.gain.exponentialRampToValueAtTime(0.16, now + 0.06);
    masterGain.gain.exponentialRampToValueAtTime(0.11, now + 0.28);
    masterGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    oscMain.connect(filter);
    oscHarm.connect(harmGain);
    harmGain.connect(filter);
    filter.connect(masterGain);
    masterGain.connect(ctx.destination);

    oscMain.start(now);
    oscHarm.start(now);
    oscMain.stop(now + duration + 0.04);
    oscHarm.stop(now + duration + 0.04);
    return true;
  } catch {
    return false;
  }
}

/**
 * Plays a crisp, tactile brass toggle-switch click when switching the desk lamp ON or OFF.
 */
export function playLampSwitchSound(turnOn: boolean, muted: boolean): boolean {
  if (muted) return false;
  const ctx = getAudioContext();
  if (!ctx) return false;

  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(turnOn ? 520 : 390, now);
    osc.frequency.exponentialRampToValueAtTime(turnOn ? 180 : 120, now + 0.045);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.11, now + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.055);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.06);
    return true;
  } catch {
    return false;
  }
}

/**
 * Optional gentle voice narration for the avatar greeting via Web Speech API.
 * Never throws if speech synthesis is unavailable or blocked.
 */
export function speakGreeting(text: string, lang: 'en' | 'ar', muted: boolean): void {
  if (muted || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang === 'ar' ? 'ar-EG' : 'en-US';
    utter.rate = 0.96;
    utter.pitch = 1;
    window.speechSynthesis.speak(utter);
  } catch {
    // Gracefully skip narration if blocked by browser policy
  }
}

export type ArtworkSoundVariant = 'knowledge' | 'wings';

/**
 * Plays a gentle, refined frame-interaction sound when clicking either framed wall artwork:
 * - 'knowledge': muted walnut wooden tap + soft contemplative fifth harmonic
 * - 'wings': light wooden tap + airy ascending watercolor-like chord
 */
export function playArtworkFrameSound(
  variant: ArtworkSoundVariant,
  muted: boolean
): boolean {
  if (muted) return false;
  const ctx = getAudioContext();
  if (!ctx) return false;

  try {
    const now = ctx.currentTime;

    // 1) Delicate wooden frame tap (short resonant body thump)
    const tapOsc = ctx.createOscillator();
    tapOsc.type = 'sine';
    tapOsc.frequency.setValueAtTime(variant === 'knowledge' ? 210 : 255, now);
    tapOsc.frequency.exponentialRampToValueAtTime(variant === 'knowledge' ? 92 : 112, now + 0.055);
    const tapGain = ctx.createGain();
    tapGain.gain.setValueAtTime(0.0001, now);
    tapGain.gain.exponentialRampToValueAtTime(0.095, now + 0.005);
    tapGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);
    tapOsc.connect(tapGain);
    tapGain.connect(ctx.destination);
    tapOsc.start(now);
    tapOsc.stop(now + 0.085);

    // 2) Subtle artistic harmonic shimmer unique to each artwork
    const notes = variant === 'knowledge' ? [293.66, 440.0] : [329.63, 493.88, 659.25];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + 0.02 + idx * 0.045);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(variant === 'knowledge' ? 1100 : 1650, now);

      const g = ctx.createGain();
      const start = now + 0.02 + idx * 0.045;
      const peak = variant === 'knowledge' ? 0.032 : 0.024;
      g.gain.setValueAtTime(0.0001, start);
      g.gain.exponentialRampToValueAtTime(peak, start + 0.04);
      g.gain.exponentialRampToValueAtTime(0.0001, start + 0.72);

      osc.connect(filter);
      filter.connect(g);
      g.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 0.78);
    });

    return true;
  } catch {
    return false;
  }
}

/**
 * Quiet, airy swell synchronized with the framed artwork close-up modal opening animation.
 */
export function playArtworkOpenTransitionSound(
  variant: ArtworkSoundVariant,
  muted: boolean
): boolean {
  if (muted) return false;
  const ctx = getAudioContext();
  if (!ctx) return false;

  try {
    const now = ctx.currentTime;
    const duration = 0.42;

    const bufferSize = Math.max(1, Math.floor(ctx.sampleRate * duration));
    const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * 0.25;
    }

    const noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.Q.setValueAtTime(1.8, now);
    filter.frequency.setValueAtTime(variant === 'knowledge' ? 420 : 580, now);
    filter.frequency.exponentialRampToValueAtTime(
      variant === 'knowledge' ? 780 : 1220,
      now + duration * 0.7
    );

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.036, now + 0.09);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    noise.connect(filter);
    filter.connect(gain);
    gain.connect(ctx.destination);
    noise.start(now);
    noise.stop(now + duration + 0.02);
    return true;
  } catch {
    return false;
  }
}

/**
 * Soft wood-and-paper hush played when closing an artwork close-up view back to the studio room.
 */
export function playArtworkCloseSound(muted: boolean): boolean {
  if (muted) return false;
  const ctx = getAudioContext();
  if (!ctx) return false;

  try {
    const now = ctx.currentTime;

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(240, now);
    osc.frequency.exponentialRampToValueAtTime(118, now + 0.14);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.05, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.19);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.21);
    return true;
  } catch {
    return false;
  }
}

export function stopGreetingSpeech(): void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore cancellation failures
  }
}

