import React, { useEffect } from 'react';
import AudioButtons from '../common/AudioButtons.jsx';
import JapaneseText from '../common/JapaneseText.jsx';
import { useApp } from '../../context/AppContext.jsx';

export default function ListeningStep({
  exercise,
  selectedId,
  onSelect,
  checked,
  isCorrect
}) {
  const { speak, sfx } = useApp();

  // Auto-play audio once when entering this listening question
  useEffect(() => {
    const t = setTimeout(() => {
      speak(exercise.audioText, 1.0, `listen-${exercise.id}-1x`);
    }, 220);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [exercise.id]);

  return (
    <div className="flex flex-col items-center w-full pt-2">
      <span className="text-xs font-black uppercase tracking-wider text-[#0284C7] bg-[#E0F2FE] px-3 py-1 rounded-full">
        Nghe & chọn nghĩa
      </span>
      <h2 className="text-xl sm:text-2xl font-black text-[#3C3C3C] text-center mt-2.5">
        {exercise.prompt}
      </h2>

      {/* Big Dual-Speed Audio Buttons */}
      <div className="my-7 w-full flex flex-col items-center gap-3">
        <AudioButtons
          text={exercise.audioText}
          idPrefix={`listen-${exercise.id}`}
          size="lg"
        />
        <p className="text-xs font-bold text-[#9CA3AF]">
          Bấm nút rùa (0.75x) nếu bạn muốn nghe chậm hơn nhé
        </p>
      </div>

      {/* Show transcript after answering so learner reinforces sound -> spelling */}
      {checked && exercise.displayRef && (
        <div
          className={`animate-pop mb-4 px-4 py-2.5 rounded-2xl border text-center ${
            isCorrect ? 'bg-[#F0FDF4] border-[#86EFAC]' : 'bg-[#FFFBEB] border-[#FCD34D]'
          }`}
        >
          <JapaneseText
            romaji={exercise.displayRef.romaji}
            ja={exercise.displayRef.ja}
            size="md"
            align="center"
          />
        </div>
      )}

      {/* 4 Vietnamese options */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
        {exercise.options.map((opt, idx) => {
          const isSelected = selectedId === opt.id;
          const isRightOpt = opt.id === exercise.correctId;

          let stateClass =
            'bg-white hover:bg-[#FFFDF5] border-[#E5E7EB] text-[#3C3C3C]';
          if (checked) {
            if (isRightOpt) {
              stateClass = 'bg-[#DCFCE7] border-[#22C55E] text-[#14532D]';
            } else if (isSelected && !isRightOpt) {
              stateClass = 'bg-[#FEE2E2] border-[#EF4444] text-[#7F1D1D] animate-shake';
            } else {
              stateClass = 'bg-[#F9FAFB] border-[#E5E7EB] text-[#9CA3AF] opacity-75';
            }
          } else if (isSelected) {
            stateClass = 'bg-[#E0F2FE] border-[#0EA5E9] text-[#0C4A6E]';
          }

          return (
            <button
              key={opt.id}
              type="button"
              disabled={checked}
              onClick={() => {
                sfx.click();
                onSelect(opt.id);
              }}
              className={`btn-3d w-full text-left p-4 rounded-2xl border-2 border-b-4 active:border-b-2 transition-all flex items-center gap-3 ${stateClass}`}
            >
              <span className="w-7 h-7 rounded-lg bg-black/5 flex items-center justify-center text-xs font-black shrink-0">
                {idx + 1}
              </span>
              <span className="font-extrabold text-sm sm:text-[15px] leading-snug">
                {opt.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
