import React, { useEffect, useState } from 'react';
import { Zap, Target, Clock, Flame } from 'lucide-react';
import { motion } from 'framer-motion';
import ChibiMascot from '../artwork/ChibiMascot.jsx';
import { fireConfetti, prefersReducedMotion } from '../../utils/confetti.js';

function useCountUp(target, durationMs = 700, startDelayMs = 150) {
  const [value, setValue] = useState(() => (prefersReducedMotion() ? target : 0));

  useEffect(() => {
    if (prefersReducedMotion()) {
      setValue(target);
      return undefined;
    }

    let rafId = null;
    let startTs = null;

    const timer = setTimeout(() => {
      const step = (ts) => {
        if (!startTs) startTs = ts;
        const pct = Math.min(1, (ts - startTs) / durationMs);
        const eased = 1 - Math.pow(1 - pct, 3);
        setValue(Math.round(target * eased));
        if (pct < 1) {
          rafId = requestAnimationFrame(step);
        }
      };
      rafId = requestAnimationFrame(step);
    }, startDelayMs);

    return () => {
      clearTimeout(timer);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [target, durationMs, startDelayMs]);

  return value;
}

function formatDuration(sec) {
  const s = Math.max(0, Math.round(sec));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return `${m}:${String(rem).padStart(2, '0')}`;
}

/**
 * Celebratory Lesson Complete screen with:
 * - 3 staggered Framer Motion stat cards (XP, Accuracy %, Elapsed Time) with count-up numbers
 * - Radiant Streak Flame celebration when this is the first lesson completed today
 */
export default function LessonCompleteScreen({
  title = 'Hoàn thành xuất sắc!',
  subtitle,
  xpEarned = 20,
  accuracyPct = 100,
  elapsedSeconds = 45,
  streak = 1,
  isFirstLessonToday = false,
  children,
  actions
}) {
  const animatedXp = useCountUp(xpEarned, 650, 120);
  const animatedAcc = useCountUp(accuracyPct, 750, 280);
  const animatedSec = useCountUp(elapsedSeconds, 700, 440);

  useEffect(() => {
    fireConfetti({
      particleCount: isFirstLessonToday ? 95 : 70,
      spread: 74,
      origin: { x: 0.5, y: 0.5 }
    });
  }, [isFirstLessonToday]);

  return (
    <div className="w-full max-w-md text-center py-4">
      <motion.div
        initial={{ scale: 0.7, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 360, damping: 18 }}
        className="flex justify-center pt-10"
      >
        <ChibiMascot
          state="celebrate"
          size={138}
          showBubble
          quoteKey={title}
        />
      </motion.div>

      <motion.h2
        initial={{ y: 12, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.08 }}
        className="text-2xl sm:text-3xl font-black text-[#3C3C3C] mt-2"
      >
        {title}
      </motion.h2>
      {subtitle && (
        <motion.p
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.14 }}
          className="text-sm font-bold text-[#78716C] mt-1"
        >
          {subtitle}
        </motion.p>
      )}

      {/* Glowing First-Lesson-of-the-Day Streak Flame */}
      {isFirstLessonToday && (
        <motion.div
          initial={{ scale: 0.85, opacity: 0, y: 10 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ delay: 0.18, type: 'spring', stiffness: 380, damping: 20 }}
          className="mt-4 relative overflow-hidden rounded-2xl border-2 border-[#FB923C] bg-gradient-to-r from-[#FFF7ED] via-[#FEF3C7] to-[#FFF7ED] p-3 flex items-center justify-center gap-2.5 shadow-[0_0_24px_rgba(251,146,60,0.45)]"
        >
          <motion.span
            animate={{ scale: [1, 1.18, 1] }}
            transition={{ duration: 1.3, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-[#FACC15] to-[#EA580C] text-white shadow-md"
          >
            <Flame className="w-6 h-6 fill-white" />
          </motion.span>
          <div className="text-left">
            <p className="text-xs font-black uppercase tracking-wide text-[#C2410C]">
              Thắp lửa chuỗi ngày hôm nay!
            </p>
            <p className="text-sm font-black text-[#7C2D12]">
              Streak {streak} ngày liên tiếp 🔥
            </p>
          </div>
        </motion.div>
      )}

      {/* 3 Staggered Metric Cards with count-up */}
      <div className="grid grid-cols-3 gap-2.5 sm:gap-3 mt-5">
        <motion.div
          initial={{ scale: 0.75, opacity: 0, y: 18 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ delay: 0.12, type: 'spring', stiffness: 380, damping: 22 }}
          className="bg-[#FEFCE8] border-2 border-[#FDE047] border-b-4 rounded-2xl p-3 flex flex-col items-center"
        >
          <span className="text-[10px] font-black uppercase text-[#A16207]">XP nhận</span>
          <div className="flex items-center justify-center gap-1 text-[#CA8A04] font-black text-xl sm:text-2xl mt-1">
            <Zap className="w-5 h-5 fill-[#FACC15] shrink-0" />
            <span>+{animatedXp}</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ scale: 0.75, opacity: 0, y: 18 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ delay: 0.28, type: 'spring', stiffness: 380, damping: 22 }}
          className="bg-[#F0FDF4] border-2 border-[#86EFAC] border-b-4 rounded-2xl p-3 flex flex-col items-center"
        >
          <span className="text-[10px] font-black uppercase text-[#15803D]">Chính xác</span>
          <div className="flex items-center justify-center gap-1 text-[#16A34A] font-black text-xl sm:text-2xl mt-1">
            <Target className="w-5 h-5 shrink-0" />
            <span>{animatedAcc}%</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ scale: 0.75, opacity: 0, y: 18 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          transition={{ delay: 0.44, type: 'spring', stiffness: 380, damping: 22 }}
          className="bg-[#EEF9FF] border-2 border-[#7DD3FC] border-b-4 rounded-2xl p-3 flex flex-col items-center"
        >
          <span className="text-[10px] font-black uppercase text-[#0369A1]">Thời gian</span>
          <div className="flex items-center justify-center gap-1 text-[#0284C7] font-black text-xl sm:text-2xl mt-1">
            <Clock className="w-5 h-5 shrink-0" />
            <span>{formatDuration(animatedSec)}</span>
          </div>
        </motion.div>
      </div>

      {/* Optional Phrase/Kana Recap */}
      {children}

      {/* Actions */}
      {actions && <div className="mt-6">{actions}</div>}
    </div>
  );
}
