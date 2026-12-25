// Subtle Duolingo-like synthesized chimes via Web Audio API (no external audio files needed)

let audioCtx = null;

function getCtx() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(freq, startOffset, duration, type = 'sine', gainPeak = 0.12) {
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playClick() {
  playTone(620, 0, 0.055, 'triangle', 0.06);
}

export function playCorrect() {
  playTone(587.33, 0, 0.14, 'triangle', 0.11); // D5
  playTone(880, 0.09, 0.24, 'triangle', 0.13); // A5
}

export function playWrong() {
  playTone(230, 0, 0.14, 'sawtooth', 0.05);
  playTone(180, 0.11, 0.22, 'sawtooth', 0.05);
  if (typeof navigator !== 'undefined' && navigator.vibrate) {
    navigator.vibrate([45, 30, 45]);
  }
}

export function playComplete() {
  playTone(523.25, 0, 0.15, 'triangle', 0.11); // C5
  playTone(659.25, 0.1, 0.15, 'triangle', 0.11); // E5
  playTone(783.99, 0.2, 0.18, 'triangle', 0.12); // G5
  playTone(1046.5, 0.32, 0.42, 'triangle', 0.14); // C6
}

export function playTick() {
  playTone(760, 0, 0.05, 'sine', 0.065);
}

export function playGo() {
  playTone(660, 0, 0.1, 'triangle', 0.1);
  playTone(990, 0.07, 0.18, 'triangle', 0.12);
}
