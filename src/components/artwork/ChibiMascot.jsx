import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';
import { getMascotById, pickMascotQuote } from '../../data/mascots.ts';
import { prefersReducedMotion } from '../../utils/confetti.js';

/**
 * Interactive Genshin Chibi Mascot powered by Framer Motion.
 * States:
 * - 'idle': gentle breathing bob
 * - 'happy': joyful jump + sparkle stars + personality quote
 * - 'combo': energetic bounce + accentColor aura + combo cheer
 * - 'encourage': gentle empathetic tilt/sway + friendly reassurance
 * - 'celebrate': triumphant spring bounce + soft glow ring
 * Tap/Click: bounces joyfully and pops a random Japanese-flavored cheer bubble!
 */
export default function ChibiMascot({
  mascotId,
  state = 'idle',
  size = 96,
  interactive = true,
  showBubble = false,
  hideFloatingBubble = false,
  bubbleAlign = 'center',
  quoteKey,
  onTapQuote,
  className = ''
}) {
  const { progress, sfx } = useApp();
  const mascot = getMascotById(mascotId || progress.activeMascotId);
  const reduced = prefersReducedMotion();

  const [tapBounce, setTapBounce] = useState(0);
  const [tapQuote, setTapQuote] = useState('');
  const [stateQuote, setStateQuote] = useState('');
  const [dismissedStateQuote, setDismissedStateQuote] = useState(false);
  const [resolvedAlign, setResolvedAlign] = useState(bubbleAlign);
  const wrapperRef = useRef(null);
  const hideTimerRef = useRef(null);

  // Sync resolved alignment when prop changes
  useEffect(() => {
    setResolvedAlign(bubbleAlign);
  }, [bubbleAlign]);

  // Update contextual quote whenever state / quoteKey / character changes
  useEffect(() => {
    setDismissedStateQuote(false);
    if (showBubble && !hideFloatingBubble && state !== 'idle') {
      setStateQuote((prev) => pickMascotQuote(mascot, state, prev));
    } else if (!showBubble || hideFloatingBubble) {
      setStateQuote('');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state, showBubble, hideFloatingBubble, quoteKey, mascot.id]);

  // Cleanup tap bubble timer
  useEffect(() => {
    return () => {
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    };
  }, []);

  const activeBubbleText = hideFloatingBubble
    ? ''
    : tapQuote || (showBubble && !dismissedStateQuote ? stateQuote : '');

  // Clamp floating bubble horizontally so it stays safely inside viewport bounds
  useEffect(() => {
    if (!activeBubbleText || hideFloatingBubble || !wrapperRef.current) return undefined;
    const measure = () => {
      const rect = wrapperRef.current?.getBoundingClientRect();
      if (!rect) return;
      const vw = window.innerWidth;
      if (rect.left < 115) setResolvedAlign('left');
      else if (vw - rect.right < 115) setResolvedAlign('right');
      else setResolvedAlign(bubbleAlign);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [activeBubbleText, hideFloatingBubble, bubbleAlign]);

  const handleTap = (e) => {
    if (!interactive) return;
    e.stopPropagation();
    sfx.click();
    setTapBounce((n) => n + 1);
    const nextQuote = pickMascotQuote(mascot, 'tap', tapQuote);
    if (hideFloatingBubble) {
      onTapQuote?.(nextQuote);
      return;
    }
    setTapQuote(nextQuote);
    onTapQuote?.(nextQuote);
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    hideTimerRef.current = setTimeout(() => {
      setTapQuote('');
    }, 3000);
  };

  const handleDismissBubble = (e) => {
    e.stopPropagation();
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    setTapQuote('');
    setDismissedStateQuote(true);
  };

  const getMotionProps = () => {
    if (reduced) {
      return { animate: { y: 0, rotate: 0, scale: 1 } };
    }
    if (state === 'happy') {
      return {
        animate: {
          y: [0, -14, 0, -6, 0],
          scale: [1, 1.08, 0.98, 1.04, 1],
          rotate: [0, -4, 4, 0]
        },
        transition: { duration: 0.65, ease: 'easeOut' }
      };
    }
    if (state === 'combo') {
      return {
        animate: {
          y: [0, -18, 0, -10, 0],
          scale: [1, 1.12, 0.98, 1.07, 1],
          rotate: [0, -6, 6, -3, 0]
        },
        transition: { duration: 0.72, ease: 'easeOut' }
      };
    }
    if (state === 'encourage') {
      return {
        animate: {
          rotate: [0, -6, 5, -4, 0],
          x: [0, -3, 3, -2, 0]
        },
        transition: { duration: 0.55, ease: 'easeInOut' }
      };
    }
    if (state === 'celebrate') {
      return {
        animate: {
          y: [0, -12, 0],
          scale: [1, 1.06, 1],
          rotate: [0, -3, 3, 0]
        },
        transition: { duration: 1.5, repeat: Infinity, ease: 'easeInOut' }
      };
    }
    // 'idle' gentle breathing bob
    return {
      animate: {
        y: [0, -4, 0],
        scaleY: [1, 1.022, 1]
      },
      transition: { duration: 2.8, repeat: Infinity, ease: 'easeInOut' }
    };
  };

  const bubblePositionClass =
    resolvedAlign === 'left'
      ? 'left-0'
      : resolvedAlign === 'right'
      ? 'right-0'
      : 'left-1/2 -translate-x-1/2';

  const tailPositionClass =
    resolvedAlign === 'left'
      ? 'left-6'
      : resolvedAlign === 'right'
      ? 'right-6'
      : 'left-1/2 -translate-x-1/2';

  const showAura = state === 'combo' || state === 'celebrate';
  const showSparkles = state === 'happy' || state === 'combo' || state === 'celebrate' || Boolean(tapQuote);

  return (
    <div
      ref={wrapperRef}
      className={`relative inline-flex flex-col items-center justify-end select-none ${className}`}
      style={{ width: size, height: size }}
    >
      {/* Floating Speech Bubble (only on main screens where hideFloatingBubble is false) */}
      <AnimatePresence>
        {!hideFloatingBubble && activeBubbleText && (
          <motion.div
            key={activeBubbleText}
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 4, scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 460, damping: 26 }}
            onClick={handleDismissBubble}
            role="button"
            tabIndex={0}
            aria-label="Đóng câu thoại nhân vật"
            title="Chạm để đóng"
            style={{
              borderColor: mascot.accentBorder,
              maxWidth: 'min(204px, calc(100vw - 24px))'
            }}
            className={`absolute bottom-full mb-2.5 z-40 w-max bg-white/95 backdrop-blur border-2 rounded-2xl px-3 py-2 shadow-lg pointer-events-auto cursor-pointer text-left ${bubblePositionClass}`}
          >
            <span
              className="inline-block text-[9px] font-black uppercase tracking-wide text-white px-1.5 py-0.5 rounded-full mb-0.5"
              style={{ backgroundColor: mascot.accentColor }}
            >
              {mascot.shortName}
            </span>
            <p className="text-[11px] font-extrabold text-[#3C3C3C] leading-snug">
              {activeBubbleText}
            </p>
            <span
              style={{ borderColor: mascot.accentBorder }}
              className={`absolute -bottom-[6px] w-2.5 h-2.5 bg-white border-r-2 border-b-2 rotate-45 ${tailPositionClass}`}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Glowing Combo / Celebrate Aura */}
      {showAura && (
        <motion.div
          animate={reduced ? undefined : { scale: [0.92, 1.12, 0.92], opacity: [0.35, 0.65, 0.35] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            background: `radial-gradient(circle, ${mascot.accentColor}55 0%, ${mascot.accentColor}00 72%)`
          }}
          className="absolute inset-[-14%] rounded-full pointer-events-none"
        />
      )}

      {/* Sparkles for happy / combo / celebrate / tap */}
      <AnimatePresence>
        {showSparkles && !reduced && (
          <motion.span
            key={`sp-${state}-${tapBounce}`}
            initial={{ opacity: 0, scale: 0.4, y: 8 }}
            animate={{ opacity: [0, 1, 0.9], scale: [0.5, 1.15, 0.95], y: -6 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
            style={{ color: mascot.accentColor }}
            className="absolute -top-1 -right-1 pointer-events-none z-20"
          >
            <Sparkles className="w-5 h-5 fill-current" />
          </motion.span>
        )}
      </AnimatePresence>

      {/* Interactive Chibi Image */}
      <motion.div
        key={`hop-${tapBounce}`}
        initial={tapBounce > 0 && !reduced ? { y: 0, scale: 1 } : false}
        animate={
          tapBounce > 0 && !reduced
            ? { y: [0, -14, 0], scale: [1, 1.12, 0.96, 1] }
            : undefined
        }
        transition={{ duration: 0.4, ease: 'easeOut' }}
        onClick={interactive ? handleTap : undefined}
        onKeyDown={
          interactive
            ? (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleTap(e);
                }
              }
            : undefined
        }
        role={interactive ? 'button' : undefined}
        tabIndex={interactive ? 0 : undefined}
        aria-label={interactive ? `Chạm vào ${mascot.name} để nhận lời cổ vũ` : mascot.name}
        title={interactive ? `Bấm vào ${mascot.name} nhé!` : mascot.name}
        className={`w-full h-full flex items-end justify-center ${
          interactive ? 'cursor-pointer focus:outline-none' : 'pointer-events-none'
        }`}
      >
        <motion.div className="w-full h-full flex items-end justify-center" {...getMotionProps()}>
          <img
            src={mascot.image}
            alt={mascot.name}
            draggable={false}
            className="w-full h-full object-contain select-none pointer-events-none drop-shadow-[0_6px_10px_rgba(92,64,51,0.18)]"
          />
        </motion.div>
      </motion.div>
    </div>
  );
}
