// Warm MochiGo confetti launcher respecting prefers-reduced-motion
import confetti from 'canvas-confetti';

const MOCHI_COLORS = ['#58CC02', '#FFE066', '#FF9600', '#1CB0F6', '#F472B6'];

export function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function fireConfetti(options = {}) {
  if (typeof window === 'undefined' || prefersReducedMotion()) return;
  try {
    confetti({
      particleCount: 70,
      spread: 68,
      startVelocity: 34,
      gravity: 0.95,
      ticks: 180,
      colors: MOCHI_COLORS,
      origin: { x: 0.5, y: 0.58 },
      disableForReducedMotion: true,
      zIndex: 9999,
      ...options
    });
  } catch {
    // ignore confetti errors in headless/restricted browsers
  }
}

export function fireChestConfetti(origin = { x: 0.5, y: 0.55 }) {
  if (typeof window === 'undefined' || prefersReducedMotion()) return;
  fireConfetti({
    particleCount: 85,
    spread: 76,
    startVelocity: 40,
    origin
  });
  setTimeout(() => {
    fireConfetti({
      particleCount: 42,
      spread: 58,
      startVelocity: 28,
      scalar: 0.85,
      origin: { x: origin.x, y: Math.max(0.2, origin.y - 0.04) }
    });
  }, 160);
}
