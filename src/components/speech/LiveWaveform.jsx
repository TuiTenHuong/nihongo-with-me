import React, { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../../utils/confetti.js';

const BAR_COLORS = [
  '#58CC02',
  '#58CC02',
  '#74D61C',
  '#A3E635',
  '#EAB308',
  '#F5C518',
  '#FF9600',
  '#F5C518',
  '#EAB308',
  '#A3E635',
  '#74D61C',
  '#58CC02'
];

/**
 * Real-time audio waveform visualizer synced with Web Audio AnalyserNode.
 * Uses warm MochiGo green -> honey yellow -> orange bars and honors prefers-reduced-motion.
 */
export default function LiveWaveform({ analyser, active, barCount = 20, className = '' }) {
  const barRefs = useRef([]);
  const rafRef = useRef(null);

  useEffect(() => {
    const reduced = prefersReducedMotion();
    const bars = barRefs.current;

    if (!active) {
      bars.forEach((el) => {
        if (el) el.style.height = '18%';
      });
      return undefined;
    }

    if (reduced) {
      bars.forEach((el, idx) => {
        if (el) el.style.height = `${28 + ((idx * 17) % 34)}%`;
      });
      return undefined;
    }

    const dataArray = analyser ? new Uint8Array(analyser.frequencyBinCount) : null;
    let phase = 0;

    const tick = () => {
      phase += 0.14;
      if (analyser && dataArray) {
        analyser.getByteFrequencyData(dataArray);
      }

      for (let i = 0; i < barCount; i++) {
        const el = bars[i];
        if (!el) continue;

        let level = 0;
        if (analyser && dataArray) {
          // Focus on lower/mid vocal frequencies where human speech lives
          const binSpan = Math.max(1, Math.floor((dataArray.length * 0.65) / barCount));
          const startBin = i * binSpan;
          let sum = 0;
          for (let b = 0; b < binSpan; b++) {
            sum += dataArray[Math.min(dataArray.length - 1, startBin + b)] || 0;
          }
          level = sum / binSpan / 255;
        } else {
          // Smooth lively fallback while SpeechRecognition runs without AnalyserNode
          const wave = Math.sin(phase + i * 0.55) * 0.5 + 0.5;
          const wave2 = Math.cos(phase * 0.7 - i * 0.35) * 0.5 + 0.5;
          level = 0.2 + wave * 0.45 + wave2 * 0.2;
        }

        const pct = Math.max(16, Math.min(100, Math.round(16 + level * 84)));
        el.style.height = `${pct}%`;
      }

      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [analyser, active, barCount]);

  return (
    <div
      className={`flex items-center justify-center gap-[3px] h-9 px-2 ${className}`}
      aria-label="Sóng âm micro trực tiếp"
    >
      {Array.from({ length: barCount }).map((_, idx) => {
        const color = BAR_COLORS[idx % BAR_COLORS.length];
        return (
          <span
            key={idx}
            ref={(el) => {
              barRefs.current[idx] = el;
            }}
            className="w-[4px] rounded-full transition-[height] duration-75 ease-out"
            style={{
              height: active ? '24%' : '18%',
              backgroundColor: color
            }}
          />
        );
      })}
    </div>
  );
}
