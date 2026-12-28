// Dynamic musical Web Audio API synthesizer for MochiGo (no external MP3 files needed)
// Hardened for iOS Safari autoplay policy with passive first-gesture unlock.

let audioCtx = null;
let unlockBound = false;

function bindFirstGestureUnlock() {
  if (typeof window === 'undefined' || unlockBound) return;
  unlockBound = true;
  const unlock = () => {
    try {
      if (audioCtx && audioCtx.state === 'suspended') {
        audioCtx.resume().catch(() => {});
      }
    } catch {
      // ignore
    }
    window.removeEventListener('pointerdown', unlock, true);
    window.removeEventListener('touchstart', unlock, true);
  };
  window.addEventListener('pointerdown', unlock, { passive: true, capture: true });
  window.addEventListener('touchstart', unlock, { passive: true, capture: true });
}

bindFirstGestureUnlock();

function getCtx() {
  if (typeof window === 'undefined') return null;
  try {
    if (!audioCtx) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return null;
      audioCtx = new AudioContextClass();
    }
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
      return null; // fail silently while suspended by autoplay policy
    }
    return audioCtx;
  } catch {
    return null;
  }
}

function playTone(freq, startOffset, duration, type = 'triangle', gainPeak = 0.11) {
  const ctx = getCtx();
  if (!ctx) return;

  try {
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  } catch {
    // ignore Web Audio scheduling errors when tab is backgrounded / blocked
  }
}

// Crisp warm marimba click
export function playClick() {
  playTone(640, 0, 0.045, 'triangle', 0.06);
  playTone(960, 0.01, 0.03, 'sine', 0.025);
}

// Ascending musical combo scale: Đô -> Rê -> Mi -> Son -> Đô cao
const COMBO_NOTES = [
  523.25, // C5 (Đô)
  587.33, // D5 (Rê)
  659.25, // E5 (Mi)
  783.99, // G5 (Son)
  1046.5 // C6 (Đô cao)
];

export function playComboCorrect(combo = 1) {
  const step = Math.max(0, Math.min(COMBO_NOTES.length - 1, Math.floor(combo) - 1));
  const root = COMBO_NOTES[step];
  const upper = step >= 4 ? 1318.51 : root * 1.25;

  playTone(root, 0, 0.18, 'triangle', 0.12);
  playTone(upper, 0.075, 0.24, 'sine', 0.095);

  if (step >= 4) {
    playTone(1567.98, 0.14, 0.34, 'sine', 0.08);
  }
}

export function playCorrect(combo = 1) {
  playComboCorrect(combo);
}

// Warm, gentle, friendly low double-tone for mistakes
export function playWrong() {
  playTone(240, 0, 0.14, 'triangle', 0.09);
  playTone(195, 0.1, 0.22, 'sine', 0.085);
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate([35, 25, 35]);
    }
  } catch {
    // ignore (iOS Safari lacks navigator.vibrate)
  }
}

// Joyful victory arpeggio with soft chord bloom
export function playComplete() {
  playTone(523.25, 0, 0.16, 'triangle', 0.11);
  playTone(659.25, 0.09, 0.16, 'triangle', 0.11);
  playTone(783.99, 0.18, 0.19, 'triangle', 0.12);
  playTone(1046.5, 0.29, 0.48, 'triangle', 0.14);
  playTone(659.25, 0.31, 0.46, 'sine', 0.055);
  playTone(783.99, 0.32, 0.46, 'sine', 0.055);
}

// Sparkling treasure chest fanfare
export function playChestOpen() {
  playTone(783.99, 0, 0.12, 'triangle', 0.1);
  playTone(987.77, 0.07, 0.13, 'triangle', 0.1);
  playTone(1174.66, 0.14, 0.15, 'triangle', 0.11);
  playTone(1567.98, 0.22, 0.42, 'sine', 0.12);
  playTone(1975.53, 0.28, 0.32, 'sine', 0.055);
}

// Crisp chime when completing a Roleplay Mission
export function playMissionCheck() {
  playTone(659.25, 0, 0.11, 'triangle', 0.1);
  playTone(987.77, 0.075, 0.22, 'sine', 0.11);
}

export function playTick() {
  playTone(760, 0, 0.05, 'sine', 0.065);
}

export function playGo() {
  playTone(660, 0, 0.1, 'triangle', 0.1);
  playTone(990, 0.07, 0.18, 'triangle', 0.12);
}
