import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';
import {
  getMascotById,
  getMascotImage,
  pickMascotQuote,
  preloadMascotImages
} from '../../data/mascots.ts';
import { prefersReducedMotion } from '../../utils/confetti.js';

const TAP_EXPRESSION_POOL = ['happy', 'celebrate', 'encourage'];

/**
 * Interactive Genshin Chibi Mascot powered by Framer Motion with 4 expression sprites:
 * - 'idle': default pose, gentle breathing bob
 * - 'happy': joyful pose + bounce + sparkle stars
 * - 'encourage': empathetic pout/sweatdrop pose + gentle tilt/sway
 * - 'combo' / 'celebrate': triumphant pose + energetic bounce + accentColor aura
 *
 * Preloads all 4 sprites of the mascot for instant flicker-free switching.
 * When `hideFloatingBubble={true}` (inside Lesson / Kana Feedback Banners),
 * zero `position: absolute` speech bubble is rendered.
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
  const [tempTapState, setTempTapState] = useState(null); // 'happy' | 'encourage' | 'celebrate' | null
  const [stateQuote, setStateQuote] = useState('');
  const [dismissedStateQuote, setDismissedStateQuote] = useState(false);
  const [resolvedAlign, setResolvedAlign] = useState(bubbleAlign);
  const wrapperRef = useRef(null);
  const hideTimerRef = useRef(null);

  // Silently preload all 4 expression sprites for instant switching
  useEffect(() => {
    preloadMascotImages(mascot);
  }, [mascot]);

  useEffect(() => {
    setResolvedAlign(bubbleAlign);
  }, [bubbleAlign]);

  useEffect(() => {
    setDismissedStateQuote(false);
    if (showBubble && !hideFloatingBubble && state !== 'idle') {
      setStateQuote((prev) => pickMascotQuote(mascot, state, prev));
    } else if (!showBubble || hideFloatingBubble) {
      setStateQuote('');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state, showBubble, hideFloatingBubble, quoteKey, mascot.id]);

  // Clear temporary tap reaction whenever the mascot switches
  useEffect(() => {
    setTempTapState(null);
    setTapQuote('');
  }, [mascot.id]);

  useEffect(() => {
    return () => {
      if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    };
  }, []);

  const effectiveState = !hideFloatingBubble && tempTapState ? tempTapState : state;
  const spriteSrc = getMascotImage(mascot, effectiveState);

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

    if (hideFloatingBubble) {
      const nextQuote = pickMascotQuote(mascot, 'tap', tapQuote);
      setTapQuote(nextQuote);
      onTapQuote?.(nextQuote);
      return;
    }

    // Cycle to a different random expression sprite for 2.5s on home/path taps
    const choices = TAP_EXPRESSION_POOL.filter((s) => s !== tempTapState);
    const chosenState = choices[Math.floor(Math.random() * choices.length)];
    const nextQuote = pickMascotQuote(
      mascot,
      chosenState === 'happy' ? 'tap' : chosenState,
      tapQuote
    );

    setTempTapState(chosenState);
    setTapQuote(nextQuote);
    onTapQuote?.(nextQuote);

    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    hideTimerRef.current = setTimeout(() => {
      setTempTapState(null);
      setTapQuote('');
    }, 2500);
  };

  const handleDismissBubble = (e) => {
    e.stopPropagation();
    if (hideTimerRef.current) clearTimeout(hideTimerRef.current);
    setTempTapState(null);
    setTapQuote('');
    setDismissedStateQuote(true);
  };

  const getMotionProps = () => {
    if (reduced) {
      return { animate: { y: 0, rotate: 0, scale: 1 } };
    }
    if (effectiveState === 'happy') {
      return {
        animate: {
          y: [0, -12, 0, -5, 0],
          scale: [1, 1.07, 0.99, 1.03, 1],
          rotate: [0, -3, 3, 0]
        },
        transition: { duration: 0.62, ease: 'easeOut' }
      };
    }
    if (effectiveState === 'combo') {
      return {
        animate: {
          y: [0, -16, 0, -8, 0],
          scale: [1, 1.11, 0.98, 1.06, 1],
          rotate: [0, -5, 5, -2, 0]
        },
        transition: { duration: 0.72, ease: 'easeOut' }
      };
    }
    if (effectiveState === 'encourage') {
      return {
        animate: {
          rotate: [0, -5, 4, -3, 0],
          x: [0, -2, 2, -1, 0]
        },
        transition: { duration: 0.55, ease: 'easeInOut' }
      };
    }
    if (effectiveState === 'celebrate') {
      return {
        animate: {
          y: [0, -11, 0],
          scale: [1, 1.05, 1],
          rotate: [0, -3, 3, 0]
        },
        transition: { duration: 1.5, repeat: Infinity, ease: 'easeInOut' }
      };
    }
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

  const showAura = effectiveState === 'combo' || effectiveState === 'celebrate';
  const showSparkles =
    effectiveState === 'happy' ||
    effectiveState === 'combo' ||
    effectiveState === 'celebrate' ||
    Boolean(tapQuote);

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

      {/* Sparkles */}
      <AnimatePresence>
        {showSparkles && !reduced && (
          <motion.span
            key={`sp-${effectiveState}-${tapBounce}`}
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

      {/* Interactive Chibi Sprite with smooth crossfade/bounce */}
      <motion.div
        key={`hop-${tapBounce}`}
        initial={tapBounce > 0 && !reduced ? { y: 0, scale: 1 } : false}
        animate={
          tapBounce > 0 && !reduced
            ? { y: [0, -14, 0], scale: [1, 1.1, 0.97, 1] }
            : undefined
        }
        transition={{ duration: 0.38, ease: 'easeOut' }}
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
        aria-label={interactive ? `Chạm vào ${mascot.name} để đổi biểu cảm` : mascot.name}
        title={interactive ? `Bấm vào ${mascot.name} nhé!` : mascot.name}
        className={`w-full h-full flex items-end justify-center ${
          interactive ? 'cursor-pointer focus:outline-none' : 'pointer-events-none'
        }`}
      >
        <motion.div
          className="w-full h-full flex items-end justify-center"
          {...getMotionProps()}
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.img
              key={spriteSrc}
              src={spriteSrc}
              alt={mascot.name}
              draggable={false}
              initial={reduced ? false : { opacity: 0.35, scale: 0.93 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={reduced ? undefined : { opacity: 0.35, scale: 0.95 }}
              transition={{ duration: 0.16, ease: 'easeOut' }}
              className="w-full h-full object-contain select-none pointer-events-none drop-shadow-[0_6px_10px_rgba(92,64,51,0.18)]"
            />
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </div>
  );
}
