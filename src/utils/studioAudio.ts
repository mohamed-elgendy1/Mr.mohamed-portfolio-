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
 * Plays a soft, natural wake-up cat meow using blended fundamental + gentle harmonics,
 * subtle pitch inflection, airy breath noise, and a warm resonant vocal formant filter.
 */
export function playCatMeow(muted: boolean, gentleWake = false): boolean {
  if (muted) return false;
  const ctx = getAudioContext();
  if (!ctx) return false;

  try {
    const now = ctx.currentTime;
    const duration = gentleWake ? 0.68 : 0.54;

    // Warm slightly breathy core voice (sine + soft triangle blend)
    const oscFund = ctx.createOscillator();
    const oscSecond = ctx.createOscillator();
    const oscSub = ctx.createOscillator();
    oscFund.type = 'triangle';
    oscSecond.type = 'sine';
    oscSub.type = 'sine';

    // Natural feline rising-then-sighing wake-up pitch contour ("mrr-ew-ow")
    const base = gentleWake ? 430 : 475;
    oscFund.frequency.setValueAtTime(base * 0.92, now);
    oscFund.frequency.exponentialRampToValueAtTime(base * 1.44, now + 0.14);
    oscFund.frequency.exponentialRampToValueAtTime(base * 1.28, now + 0.32);
    oscFund.frequency.exponentialRampToValueAtTime(base * 0.78, now + duration);

    oscSecond.frequency.setValueAtTime(base * 1.84, now);
    oscSecond.frequency.exponentialRampToValueAtTime(base * 2.88, now + 0.14);
    oscSecond.frequency.exponentialRampToValueAtTime(base * 1.56, now + duration);

    oscSub.frequency.setValueAtTime(base * 0.5, now);
    oscSub.frequency.exponentialRampToValueAtTime(base * 0.62, now + 0.16);
    oscSub.frequency.exponentialRampToValueAtTime(base * 0.38, now + duration);

    const fundGain = ctx.createGain();
    fundGain.gain.setValueAtTime(0.68, now);
    const secondGain = ctx.createGain();
    secondGain.gain.setValueAtTime(0.18, now);
    const subGain = ctx.createGain();
    subGain.gain.setValueAtTime(0.08, now);

    // Subtle soft breath/purr noise layer for natural texture
    const noiseLen = Math.max(1, Math.floor(ctx.sampleRate * duration));
    const noiseBuf = ctx.createBuffer(1, noiseLen, ctx.sampleRate);
    const nd = noiseBuf.getChannelData(0);
    for (let i = 0; i < noiseLen; i++) {
      nd[i] = (Math.random() * 2 - 1) * 0.22;
    }
    const breathSrc = ctx.createBufferSource();
    breathSrc.buffer = noiseBuf;
    const breathFilter = ctx.createBiquadFilter();
    breathFilter.type = 'bandpass';
    breathFilter.Q.setValueAtTime(2.6, now);
    breathFilter.frequency.setValueAtTime(1450, now);
    breathFilter.frequency.exponentialRampToValueAtTime(980, now + duration);
    const breathGain = ctx.createGain();
    breathGain.gain.setValueAtTime(0.0001, now);
    breathGain.gain.exponentialRampToValueAtTime(0.055, now + 0.08);
    breathGain.gain.exponentialRampToValueAtTime(0.0001, now + duration * 0.85);

    // Smooth formant envelope: soft "mm" -> warm "aa" -> tender "ow"
    const formant = ctx.createBiquadFilter();
    formant.type = 'bandpass';
    formant.Q.setValueAtTime(2.4, now);
    formant.frequency.setValueAtTime(920, now);
    formant.frequency.exponentialRampToValueAtTime(1620, now + 0.16);
    formant.frequency.exponentialRampToValueAtTime(760, now + duration);

    const lowShelf = ctx.createBiquadFilter();
    lowShelf.type = 'lowpass';
    lowShelf.frequency.setValueAtTime(2400, now);

    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.gain.exponentialRampToValueAtTime(gentleWake ? 0.13 : 0.11, now + 0.075);
    masterGain.gain.exponentialRampToValueAtTime(gentleWake ? 0.095 : 0.08, now + 0.29);
    masterGain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    oscFund.connect(fundGain).connect(formant);
    oscSecond.connect(secondGain).connect(formant);
    oscSub.connect(subGain).connect(formant);
    formant.connect(lowShelf).connect(masterGain);

    breathSrc.connect(breathFilter).connect(breathGain).connect(masterGain);
    masterGain.connect(ctx.destination);

    oscFund.start(now);
    oscSecond.start(now);
    oscSub.start(now);
    breathSrc.start(now);

    oscFund.stop(now + duration + 0.05);
    oscSecond.stop(now + duration + 0.05);
    oscSub.stop(now + duration + 0.05);
    breathSrc.stop(now + duration + 0.05);
    return true;
  } catch {
    return false;
  }
}

/**
 * Plays a gentle two-step crisp paper fold / rustle sound when Mohamed folds
 * the morning newspaper and sets it on the coffee table.
 */
export function playNewspaperFoldSound(muted: boolean): boolean {
  if (muted) return false;
  const ctx = getAudioContext();
  if (!ctx) return false;

  try {
    const now = ctx.currentTime;
    const playRustle = (offset: number, dur: number, freqFrom: number, freqTo: number, amp: number) => {
      const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * 0.45;
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;

      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.Q.setValueAtTime(1.1, now + offset);
      bp.frequency.setValueAtTime(freqFrom, now + offset);
      bp.frequency.exponentialRampToValueAtTime(freqTo, now + offset + dur);

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now + offset);
      g.gain.exponentialRampToValueAtTime(amp, now + offset + dur * 0.25);
      g.gain.exponentialRampToValueAtTime(0.0001, now + offset + dur);

      src.connect(bp).connect(g).connect(ctx.destination);
      src.start(now + offset);
      src.stop(now + offset + dur + 0.02);
    };

    playRustle(0, 0.22, 1600, 920, 0.065);
    playRustle(0.18, 0.18, 1250, 740, 0.05);
    return true;
  } catch {
    return false;
  }
}

/**
 * Plays a crisp, realistic newsprint page-turn / paper-click rustle when opening
 * the folded newspaper or flipping to an article inside The Morning Folio.
 */
export function playPaperRustleSound(muted: boolean): boolean {
  if (muted) return false;
  const ctx = getAudioContext();
  if (!ctx) return false;

  try {
    const now = ctx.currentTime;
    const dur = 0.21;
    const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) {
      const env = Math.sin((i / len) * Math.PI);
      data[i] = (Math.random() * 2 - 1) * (0.42 + 0.35 * env);
    }
    const src = ctx.createBufferSource();
    src.buffer = buf;

    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(650, now);

    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.Q.setValueAtTime(1.35, now);
    bp.frequency.setValueAtTime(2200, now);
    bp.frequency.exponentialRampToValueAtTime(1150, now + dur);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.09, now + 0.032);
    g.gain.exponentialRampToValueAtTime(0.038, now + 0.11);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    src.connect(hp).connect(bp).connect(g).connect(ctx.destination);
    src.start(now);
    src.stop(now + dur + 0.02);
    return true;
  } catch {
    return false;
  }
}

/**
 * Plays a gentle fluttering olive-leaf rustle when touching a studio plant.
 */
export function playLeafRustleSound(muted: boolean): boolean {
  if (muted) return false;
  const ctx = getAudioContext();
  if (!ctx) return false;

  try {
    const now = ctx.currentTime;
    const bursts = [
      { offset: 0, dur: 0.24, freqA: 2400, freqB: 1500, amp: 0.055 },
      { offset: 0.09, dur: 0.28, freqA: 3100, freqB: 1700, amp: 0.042 },
      { offset: 0.2, dur: 0.22, freqA: 2100, freqB: 1200, amp: 0.028 },
    ];
    for (const b of bursts) {
      const len = Math.max(1, Math.floor(ctx.sampleRate * b.dur));
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * 0.5;
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;

      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.Q.setValueAtTime(1.9, now + b.offset);
      bp.frequency.setValueAtTime(b.freqA, now + b.offset);
      bp.frequency.exponentialRampToValueAtTime(b.freqB, now + b.offset + b.dur);

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now + b.offset);
      g.gain.exponentialRampToValueAtTime(b.amp, now + b.offset + b.dur * 0.22);
      g.gain.exponentialRampToValueAtTime(0.0001, now + b.offset + b.dur);

      src.connect(bp).connect(g).connect(ctx.destination);
      src.start(now + b.offset);
      src.stop(now + b.offset + b.dur + 0.02);
    }
    return true;
  } catch {
    return false;
  }
}

/**
 * Plays a realistic two-stage mechanical rangefinder camera shutter click
 * with crisp curtain snap and gentle film-advance tick.
 */
export function playCameraShutterSound(muted: boolean): boolean {
  if (muted) return false;
  const ctx = getAudioContext();
  if (!ctx) return false;

  try {
    const now = ctx.currentTime;

    const makeClick = (offset: number, dur: number, freq: number, amp: number, q: number) => {
      const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp((-i / len) * 6);
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;

      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.Q.setValueAtTime(q, now + offset);
      bp.frequency.setValueAtTime(freq, now + offset);

      const g = ctx.createGain();
      g.gain.setValueAtTime(amp, now + offset);
      g.gain.exponentialRampToValueAtTime(0.0001, now + offset + dur);

      src.connect(bp).connect(g).connect(ctx.destination);
      src.start(now + offset);
      src.stop(now + offset + dur + 0.01);
    };

    // First shutter curtain snap
    makeClick(0, 0.045, 2950, 0.24, 1.4);
    // Tiny low mechanical mirror/body thud
    const bodyOsc = ctx.createOscillator();
    bodyOsc.type = 'triangle';
    bodyOsc.frequency.setValueAtTime(240, now);
    bodyOsc.frequency.exponentialRampToValueAtTime(75, now + 0.04);
    const bodyGain = ctx.createGain();
    bodyGain.gain.setValueAtTime(0.11, now);
    bodyGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.048);
    bodyOsc.connect(bodyGain).connect(ctx.destination);
    bodyOsc.start(now);
    bodyOsc.stop(now + 0.055);

    // Second shutter curtain closing click
    makeClick(0.068, 0.05, 1950, 0.16, 1.8);
    // Soft metallic advance tick
    makeClick(0.135, 0.028, 4200, 0.065, 3.2);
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

export type ArtworkSoundVariant = 'knowledge' | 'wings' | 'verse' | 'birds';

/**
 * Plays a gentle, refined frame-interaction sound when clicking any framed wall artwork:
 * - 'knowledge': muted walnut wooden tap + soft contemplative fifth harmonic
 * - 'wings': light wooden tap + airy ascending watercolor-like chord
 * - 'verse': quiet warm tap + tranquil low-register meditative harmonic
 * - 'birds': soft wooden tap + breezy high-register uplifting harmonic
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
    tapOsc.frequency.setValueAtTime(
      variant === 'knowledge' ? 210 : variant === 'verse' ? 196 : variant === 'birds' ? 278 : 255,
      now
    );
    tapOsc.frequency.exponentialRampToValueAtTime(
      variant === 'knowledge' ? 92 : variant === 'verse' ? 84 : variant === 'birds' ? 128 : 112,
      now + 0.055
    );
    const tapGain = ctx.createGain();
    tapGain.gain.setValueAtTime(0.0001, now);
    tapGain.gain.exponentialRampToValueAtTime(0.095, now + 0.005);
    tapGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.075);
    tapOsc.connect(tapGain);
    tapGain.connect(ctx.destination);
    tapOsc.start(now);
    tapOsc.stop(now + 0.085);

    // 2) Subtle artistic harmonic shimmer unique to each artwork
    const notes =
      variant === 'knowledge'
        ? [293.66, 440.0]
        : variant === 'verse'
          ? [261.63, 392.0, 523.25]
          : variant === 'birds'
            ? [392.0, 587.33, 783.99]
            : [329.63, 493.88, 659.25];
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

