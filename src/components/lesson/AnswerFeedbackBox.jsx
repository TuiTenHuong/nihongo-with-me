import React, { useEffect, useState } from 'react';
import { CheckCircle2, XCircle, Sparkles } from 'lucide-react';
import AudioButtons from '../common/AudioButtons.jsx';
import ChibiMascot from '../artwork/ChibiMascot.jsx';
import { useApp } from '../../context/AppContext.jsx';
import { pickMascotQuote } from '../../data/mascots.ts';

/**
 * Standardized Answer Feedback Box in pure normal Flexbox flow (ZERO overlapping absolute bubbles).
 * - Desktop (>= 640px): [ChibiMascot shrink-0] — [Heading + Inline Mascot Quote Card + 1, 2, 3]
 * - Mobile (< 640px):
 *   Row 1: [Compact ChibiMascot] + [Heading + Inline Mascot Quote Card]
 *   Row 2: [1. Ngữ cảnh, 2. Mẹo 5s, 3. Nhại theo + 1.0x / 0.75x]
 */
export default function AnswerFeedbackBox({
  isCorrect,
  heading,
  why,
  quickTip,
  audioText,
  idPrefix = 'fb',
  mascotState = 'happy',
  quoteKey
}) {
  const { activeMascot } = useApp();
  const [quote, setQuote] = useState(() => pickMascotQuote(activeMascot, mascotState));

  useEffect(() => {
    setQuote((prev) => pickMascotQuote(activeMascot, mascotState, prev));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [quoteKey, mascotState, activeMascot.id]);

  const quoteCard = (
    <div
      style={{
        borderColor: activeMascot.accentBorder,
        backgroundColor: 'rgba(255,255,255,0.92)'
      }}
      className="border-2 rounded-xl px-2.5 py-1.5 flex items-start gap-1.5 shadow-sm"
    >
      <span
        style={{ backgroundColor: activeMascot.accentColor }}
        className="shrink-0 text-[9px] font-black uppercase tracking-wide text-white px-1.5 py-0.5 rounded-full mt-0.5"
      >
        {activeMascot.shortName.toUpperCase()}
      </span>
      <p className="text-[11px] sm:text-xs font-extrabold text-[#3C3C3C] leading-snug min-w-0">
        {quote}
      </p>
    </div>
  );

  const headingRow = (
    <div className="flex items-center gap-1.5 min-w-0">
      {isCorrect ? (
        <CheckCircle2 className="w-5 h-5 sm:w-6 sm:h-6 text-[#16A34A] shrink-0" />
      ) : (
        <XCircle className="w-5 h-5 sm:w-6 sm:h-6 text-[#DC2626] shrink-0" />
      )}
      <p
        className={`text-sm sm:text-base font-black leading-tight ${
          isCorrect ? 'text-[#15803D]' : 'text-[#B91C1C]'
        }`}
      >
        {heading}
      </p>
    </div>
  );

  const detailsBlock = (
    <div className="space-y-1.5 pt-2 border-t border-black/5">
      {/* (1) Vì sao chọn / ngữ cảnh */}
      <p
        className={`text-xs font-bold leading-snug ${
          isCorrect ? 'text-[#166534]' : 'text-[#991B1B]'
        }`}
      >
        <span className="font-black">1. Ngữ cảnh: </span>
        {why}
      </p>

      {/* (2) Mẹo nhớ nhanh 5 giây */}
      {quickTip && (
        <p
          className={`text-[11px] sm:text-xs font-bold leading-snug flex items-start gap-1 ${
            isCorrect ? 'text-[#14532D]' : 'text-[#7F1D1D]'
          }`}
        >
          <Sparkles className="w-3.5 h-3.5 text-[#D97706] shrink-0 mt-0.5" />
          <span>
            <span className="font-black">2. Mẹo 5s: </span>
            {quickTip}
          </span>
        </p>
      )}

      {/* (3) Nút loa nghe lại & nhại theo */}
      {audioText && (
        <div className="pt-0.5 flex flex-wrap items-center gap-1.5">
          <span
            className={`text-[10px] font-black uppercase ${
              isCorrect ? 'text-[#15803D]' : 'text-[#B91C1C]'
            }`}
          >
            3. Nhại theo:
          </span>
          <AudioButtons text={audioText} idPrefix={idPrefix} size="sm" />
        </div>
      )}
    </div>
  );

  return (
    <div className="flex-1 min-w-0 text-left">
      {/* Mobile Layout (< 640px): Top row (Chibi + Heading/Quote) + Middle (1, 2, 3) */}
      <div className="sm:hidden space-y-2.5">
        <div className="flex items-center gap-3">
          <ChibiMascot
            state={mascotState}
            size={60}
            hideFloatingBubble
            onTapQuote={(q) => setQuote(q)}
            className="shrink-0"
          />
          <div className="flex-1 min-w-0 space-y-1.5">
            {headingRow}
            {quoteCard}
          </div>
        </div>
        {detailsBlock}
      </div>

      {/* Desktop Layout (>= 640px): [Chibi shrink-0] — [Heading + Quote + 1, 2, 3] */}
      <div className="hidden sm:flex items-start gap-4">
        <ChibiMascot
          state={mascotState}
          size={78}
          hideFloatingBubble
          onTapQuote={(q) => setQuote(q)}
          className="shrink-0 mt-0.5"
        />
        <div className="flex-1 min-w-0 space-y-2">
          {headingRow}
          {quoteCard}
          {detailsBlock}
        </div>
      </div>
    </div>
  );
}
