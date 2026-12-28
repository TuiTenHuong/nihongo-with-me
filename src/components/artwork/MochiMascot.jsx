import React from 'react';
import ChibiMascot from './ChibiMascot.jsx';

/**
 * Backwards-compatible wrapper that renders the learner's active Genshin Chibi companion
 * everywhere legacy <MochiMascot /> was referenced.
 */
export default function MochiMascot({ mood = 'happy', size = 104, className = '' }) {
  const mappedState =
    mood === 'cheer' ? 'happy' : mood === 'surprised' ? 'encourage' : 'idle';
  return (
    <ChibiMascot
      state={mappedState}
      size={size}
      interactive
      className={className}
    />
  );
}
