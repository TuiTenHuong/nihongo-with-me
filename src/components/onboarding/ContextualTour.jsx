import React, { useEffect, useState } from 'react';
import { X, ArrowRight, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { TOUR_STEPS } from '../../data/tourSteps.js';
import { useApp } from '../../context/AppContext.jsx';

function findVisibleTargetRect(selector) {
  if (typeof document === 'undefined' || !selector) return null;
  const nodes = Array.from(document.querySelectorAll(`[data-tour="${selector}"]`));
  for (const el of nodes) {
    const rect = el.getBoundingClientRect();
    if (rect.width > 0 && rect.height > 0) {
      return rect;
    }
  }
  return null;
}

/**
 * Lightweight Contextual Spotlight Tour using Framer Motion:
 * - Shows ONLY 2-3 short bubbles (< 120 chars each) the first time the user enters each tab
 * - Replays anytime via the compact "?" button in each tab header
 */
export default function ContextualTour({ activeTab, disabled = false }) {
  const { progress, activeTourTab, markTourSeen, closeTour, sfx } = useApp();
  const [stepIdx, setStepIdx] = useState(0);
  const [rect, setRect] = useState(null);

  const shouldAutoShow =
    !disabled &&
    progress.onboardingNicknameSeen &&
    Boolean(TOUR_STEPS[activeTab]?.length) &&
    !progress.seenTours?.[activeTab];

  const isVisible = !disabled && (activeTourTab === activeTab || shouldAutoShow);
  const steps = TOUR_STEPS[activeTab] || [];
  const current = steps[stepIdx] || steps[0];

  useEffect(() => {
    setStepIdx(0);
  }, [activeTab, activeTourTab]);

  useEffect(() => {
    if (!isVisible || !current) return undefined;

    const measure = () => {
      const found = findVisibleTargetRect(current.target);
      setRect(found);
    };

    // Delay briefly so tab content mounts & scrolls settle
    const t = setTimeout(measure, 120);
    window.addEventListener('resize', measure);
    window.addEventListener('scroll', measure, true);

    return () => {
      clearTimeout(t);
      window.removeEventListener('resize', measure);
      window.removeEventListener('scroll', measure, true);
    };
  }, [isVisible, current]);

  const handleFinish = () => {
    sfx.click();
    markTourSeen(activeTab);
    closeTour();
  };

  const handleNext = () => {
    sfx.click();
    if (stepIdx + 1 >= steps.length) {
      handleFinish();
      return;
    }
    setStepIdx((i) => i + 1);
  };

  // Safe tooltip coordinates kept fully inside viewport (works cleanly at 375px & desktop)
  const vw = typeof window !== 'undefined' ? window.innerWidth : 375;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 812;
  const cardWidth = Math.min(316, vw - 24);

  let cardStyle = {
    width: cardWidth,
    left: Math.round((vw - cardWidth) / 2),
    top: Math.round(vh * 0.36)
  };

  if (rect) {
    const centerX = rect.left + rect.width / 2;
    const left = Math.max(12, Math.min(vw - cardWidth - 12, Math.round(centerX - cardWidth / 2)));
    const spaceBelow = vh - rect.bottom;
    const placeBelow = spaceBelow >= 170 || rect.top < 170;
    const top = placeBelow
      ? Math.min(vh - 180, Math.round(rect.bottom + 14))
      : Math.max(16, Math.round(rect.top - 156));
    cardStyle = { width: cardWidth, left, top };
  }

  return (
    <AnimatePresence>
      {isVisible && current && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-[65]"
          aria-live="polite"
        >
          {/* Soft dark scrim */}
          <div
            className="absolute inset-0 bg-black/40"
            onClick={handleFinish}
          />

          {/* Warm Spotlight Highlight Ring around active element */}
          {rect && (
            <motion.div
              key={current.id}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: 'spring', stiffness: 420, damping: 30 }}
              style={{
                left: Math.max(4, rect.left - 5),
                top: Math.max(4, rect.top - 5),
                width: Math.min(vw - 8, rect.width + 10),
                height: rect.height + 10
              }}
              className="fixed pointer-events-none rounded-2xl border-[3px] border-[#FFE066] shadow-[0_0_0_9999px_rgba(0,0,0,0.06),0_0_24px_rgba(255,224,102,0.8)]"
            />
          )}

          {/* Short floating guidance bubble */}
          <motion.div
            key={`bubble-${current.id}`}
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 440, damping: 28 }}
            style={cardStyle}
            onClick={(e) => e.stopPropagation()}
            className="fixed z-10 bg-[#FFFDF5] border-2 border-[#F5C518] rounded-3xl p-4 shadow-2xl space-y-2.5"
          >
            <div className="flex items-start justify-between gap-2">
              <div>
                <span className="text-[10px] font-black uppercase text-[#B45309] bg-[#FFF4B8] px-2 py-0.5 rounded-full">
                  Mẹo {stepIdx + 1}/{steps.length}
                </span>
                <h3 className="text-sm sm:text-base font-black text-[#5C4033] mt-1 leading-tight">
                  {current.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={handleFinish}
                aria-label="Đóng hướng dẫn"
                className="w-7 h-7 rounded-full hover:bg-[#F3F4F6] flex items-center justify-center text-[#78716C] shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs font-bold text-[#57534E] leading-relaxed">
              {current.body}
            </p>

            <div className="flex items-center justify-between pt-1">
              <div className="flex items-center gap-1.5">
                {steps.map((s, i) => (
                  <span
                    key={s.id}
                    className={`h-1.5 rounded-full transition-all ${
                      i === stepIdx ? 'w-5 bg-[#58CC02]' : 'w-1.5 bg-[#D1D5DB]'
                    }`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleFinish}
                  className="text-xs font-extrabold text-[#78716C] hover:text-[#3C3C3C] px-2 py-1"
                >
                  Bỏ qua
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="btn-3d-green px-3.5 py-1.5 text-xs inline-flex items-center gap-1"
                >
                  {stepIdx + 1 >= steps.length ? (
                    <>
                      <Check className="w-3.5 h-3.5" /> Đã hiểu
                    </>
                  ) : (
                    <>
                      Tiếp <ArrowRight className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
