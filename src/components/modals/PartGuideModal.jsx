import React from 'react';
import { X, Sparkles } from 'lucide-react';
import { PARTS_BY_NUMBER } from '../../data/index.js';
import JapaneseText from '../common/JapaneseText.jsx';
import AudioButtons from '../common/AudioButtons.jsx';

export default function PartGuideModal({ partMeta, onClose }) {
  if (!partMeta) return null;
  const partData = PARTS_BY_NUMBER[partMeta.number];
  const phrases = partData?.lessons?.flatMap((l) => l.intro) || [];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-sm p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <div className="animate-pop bg-white rounded-3xl max-w-xl w-full shadow-2xl border-2 border-[#E5E7EB] overflow-hidden flex flex-col max-h-[88vh]">
        <div className="bg-[#58CC02] text-white p-5 relative">
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng sổ tay"
            className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center"
          >
            <X className="w-5 h-5" />
          </button>
          <span className="text-xs font-black uppercase tracking-wider text-white/90">
            Sổ tay Part {partMeta.number}
          </span>
          <h2 className="text-xl font-black mt-0.5 pr-10">{partMeta.title}</h2>
          <p className="text-xs font-bold text-white/90 mt-1">{partMeta.subtitle}</p>
        </div>

        <div className="p-5 overflow-y-auto space-y-4">
          <div className="bg-[#FFFBEB] border-2 border-[#FDE68A] rounded-2xl p-4 flex gap-3 items-start">
            <Sparkles className="w-5 h-5 text-[#D97706] shrink-0 mt-0.5" />
            <div>
              <p className="text-xs font-black text-[#92400E] uppercase">Mẹo văn hóa giao tiếp</p>
              <p className="text-sm font-semibold text-[#78350F] mt-0.5 leading-relaxed">
                {partMeta.guideTip}
              </p>
            </div>
          </div>

          <div className="space-y-2.5">
            {phrases.map((phrase) => (
              <div
                key={phrase.id}
                className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-2xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex-1 min-w-0">
                  <JapaneseText
                    romaji={phrase.romaji}
                    romajiChunked={phrase.romajiChunked}
                    ja={phrase.ja}
                    preferChunked
                    size="md"
                  />
                  <p className="text-sm font-bold text-[#15803D] mt-0.5">{phrase.vi}</p>
                </div>
                <AudioButtons text={phrase.ja} idPrefix={`guide-${phrase.id}`} size="sm" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
