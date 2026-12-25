import React from 'react';
import MochiMascot from '../artwork/MochiMascot.jsx';
import JapaneseText from '../common/JapaneseText.jsx';
import AudioButtons from '../common/AudioButtons.jsx';
import { useApp } from '../../context/AppContext.jsx';

export default function SituationStep({
  exercise,
  selectedId,
  onSelect,
  checked
}) {
  const { sfx } = useApp();

  return (
    <div className="flex flex-col items-center w-full pt-2">
      <span className="text-xs font-black uppercase tracking-wider text-[#7C3AED] bg-[#EDE9FE] px-3 py-1 rounded-full">
        Phản xạ tình huống thực tế
      </span>

      {/* Scenario Card with Mochi mascot */}
      <div className="w-full mt-4 bg-[#FFFDF5] border-2 border-[#FDE68A] rounded-3xl p-4 sm:p-5 flex items-center gap-4 shadow-sm">
        <div className="shrink-0">
          <MochiMascot mood={exercise.mascotMood || 'surprised'} size={76} />
        </div>
        <div className="flex-1 text-left">
          <p className="text-[11px] font-black uppercase text-[#B45309] mb-1">
            Tình huống
          </p>
          <p className="text-sm sm:text-base font-extrabold text-[#3C3C3C] leading-relaxed">
            {exercise.prompt}
          </p>
        </div>
      </div>

      {/* Response options */}
      <div className="flex flex-col gap-3 w-full mt-5">
        {exercise.options.map((opt) => {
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
              stateClass = 'bg-[#F9FAFB] border-[#E5E7EB] text-[#9CA3AF] opacity-80';
            }
          } else if (isSelected) {
            stateClass = 'bg-[#F3E8FF] border-[#8B5CF6] text-[#4C1D95]';
          }

          return (
            <div
              key={opt.id}
              role="button"
              tabIndex={checked ? -1 : 0}
              onClick={() => {
                if (checked) return;
                sfx.click();
                onSelect(opt.id);
              }}
              onKeyDown={(e) => {
                if (!checked && (e.key === 'Enter' || e.key === ' ')) {
                  e.preventDefault();
                  sfx.click();
                  onSelect(opt.id);
                }
              }}
              className={`btn-3d w-full text-left p-4 rounded-2xl border-2 border-b-4 active:border-b-2 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 cursor-pointer ${stateClass}`}
            >
              <div className="flex-1 min-w-0">
                <JapaneseText romaji={opt.romaji} ja={opt.ja} size="md" />
                {checked && opt.vi && (
                  <p className="text-xs font-bold mt-1 opacity-85">→ {opt.vi}</p>
                )}
              </div>
              <AudioButtons
                text={opt.ja}
                idPrefix={`sit-${exercise.id}-${opt.id}`}
                size="sm"
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
