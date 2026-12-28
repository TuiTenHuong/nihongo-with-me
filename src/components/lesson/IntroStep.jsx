import React, { useState } from 'react';
import { Volume2, Turtle, Sparkles, Mic } from 'lucide-react';
import MochiMascot from '../artwork/MochiMascot.jsx';
import JapaneseText from '../common/JapaneseText.jsx';
import AudioButtons from '../common/AudioButtons.jsx';
import SpeechStudioPanel from '../speech/SpeechStudioPanel.jsx';
import { useApp } from '../../context/AppContext.jsx';

/**
 * MochiKana-inspired Intro Step supporting 3 to 5 core yellow phrase cards cleanly
 * on both mobile and desktop viewports + particle chunking + optional Mic Pro practice.
 */
export default function IntroStep({ heading, phrases = [], onStart }) {
  const { speak, activeSpeakingId, recordSpeechMistake, sfx } = useApp();
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [showMicTry, setShowMicTry] = useState(false);

  const activePhrase = phrases[selectedIdx] || phrases[0];

  const handleCardSelect = (idx, phrase) => {
    sfx.click();
    setSelectedIdx(idx);
    setShowMicTry(false);
    speak(phrase.ja, 1.0, `intro-top-${phrase.id}`);
  };

  const gridColsClass = phrases.length >= 4 ? 'grid-cols-2 sm:grid-cols-3' : 'grid-cols-3';

  return (
    <div className="flex flex-col items-center text-center pt-2 pb-6 w-full">
      <div className="animate-bounce-soft">
        <MochiMascot mood="happy" size={104} />
      </div>

      <h2 className="text-xl sm:text-2xl font-black text-[#3C3C3C] mt-1">
        {heading || `Cùng làm quen ${phrases.length} mẫu câu cốt lõi`}
      </h2>
      <p className="text-xs sm:text-sm font-bold text-[#78716C] mt-1">
        Chạm từng thẻ vàng để nghe phát âm & xem mẹo văn hóa / ngữ cảnh dùng
      </p>

      {/* Warm yellow rounded cards with floating top speaker buttons */}
      <div className={`grid ${gridColsClass} gap-3 sm:gap-3.5 w-full mt-8`}>
        {phrases.map((phrase, idx) => {
          const selected = idx === selectedIdx;
          const isSpeaking = activeSpeakingId === `intro-top-${phrase.id}`;
          return (
            <div key={phrase.id} className="relative pt-4">
              <button
                type="button"
                aria-label={`Nghe ${phrase.romaji} tốc độ chuẩn`}
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedIdx(idx);
                  speak(phrase.ja, 1.0, `intro-top-${phrase.id}`);
                }}
                className={`absolute -top-0.5 left-1/2 -translate-x-1/2 z-10 w-10 h-10 rounded-full bg-white border-2 flex items-center justify-center shadow-md transition-transform active:scale-95 ${
                  isSpeaking
                    ? 'border-[#1CB0F6] text-[#1CB0F6] scale-105'
                    : 'border-[#F3F4F6] text-[#F59E0B] hover:scale-105'
                }`}
              >
                <Volume2 className={`w-4 h-4 sm:w-5 sm:h-5 ${isSpeaking ? 'animate-pulse' : ''}`} />
              </button>

              <div
                role="button"
                tabIndex={0}
                onClick={() => handleCardSelect(idx, phrase)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleCardSelect(idx, phrase);
                  }
                }}
                className={`cursor-pointer w-full min-h-[124px] sm:min-h-[136px] rounded-2xl px-2.5 pt-7 pb-3 flex flex-col items-center justify-between transition-all border-b-[5px] active:translate-y-1 active:border-b-2 ${
                  selected
                    ? 'bg-[#FFE066] border-[#EAB308] ring-4 ring-[#FEF08A] shadow-lg'
                    : 'bg-[#FFF0A3] hover:bg-[#FFE680] border-[#F5C518] shadow-sm'
                }`}
              >
                <div className="my-auto w-full px-0.5">
                  <JapaneseText
                    romaji={phrase.romaji}
                    ja={phrase.ja}
                    size="sm"
                    align="center"
                  />
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedIdx(idx);
                    speak(phrase.ja, 0.75, `intro-slow-${phrase.id}`);
                  }}
                  className={`mt-2 inline-flex items-center gap-1 text-[10px] font-black px-2 py-0.5 rounded-full transition-colors ${
                    activeSpeakingId === `intro-slow-${phrase.id}`
                      ? 'bg-[#58CC02] text-white'
                      : 'bg-white/80 text-[#5C4033] hover:bg-white'
                  }`}
                >
                  <Turtle className="w-3 h-3" /> 0.75x
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected phrase context, particle chunking toggle & Speech Engine Pro try-it panel */}
      {activePhrase && (
        <div
          key={activePhrase.id}
          className="animate-pop w-full mt-5 bg-[#FFFDF5] border-2 border-[#FDE68A] rounded-3xl p-4 sm:p-5 text-left shadow-sm space-y-3"
        >
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              <JapaneseText
                romaji={activePhrase.romaji}
                romajiChunked={activePhrase.romajiChunked}
                ja={activePhrase.ja}
                preferChunked
                showChunkToggle
                size="lg"
              />
              <p className="text-base font-black text-[#15803D] mt-1">{activePhrase.vi}</p>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <AudioButtons text={activePhrase.ja} idPrefix={`intro-detail-${activePhrase.id}`} />
              <button
                type="button"
                onClick={() => {
                  sfx.click();
                  setShowMicTry((v) => !v);
                }}
                className={`btn-3d inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-extrabold border border-b-2 ${
                  showMicTry
                    ? 'bg-[#0EA5E9] border-[#0284C7] text-white'
                    : 'bg-[#EEF9FF] hover:bg-[#ddf3ff] border-[#BAE6FD] text-[#0284C7]'
                }`}
              >
                <Mic className="w-3.5 h-3.5" />
                {showMicTry ? 'Ẩn Mic' : 'Thử nói'}
              </button>
            </div>
          </div>

          {showMicTry && (
            <div className="pt-2 border-t border-[#FEF08A]">
              <SpeechStudioPanel
                target={activePhrase}
                idPrefix={`intro-mic-${activePhrase.id}`}
                compact
                onScored={(res) => {
                  const hasWeak = (res.chunks || []).some(
                    (c) => c.status === 'close' || c.status === 'retry'
                  );
                  if (res.score < 75 || hasWeak) {
                    recordSpeechMistake({ ...activePhrase, source: 'speech' });
                  }
                }}
              />
            </div>
          )}

          <div className="pt-3 border-t border-[#FEF08A] flex items-start gap-2">
            <Sparkles className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm font-bold text-[#78350F] leading-relaxed">
              <span className="font-black">Mẹo văn hóa / Ngữ cảnh: </span>
              {activePhrase.nuance}
            </p>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => {
          sfx.click();
          onStart();
        }}
        className="btn-3d-green w-full sm:w-auto sm:min-w-[260px] mt-6 py-3.5 px-8 text-base sm:text-lg shadow-md"
      >
        Bắt đầu luyện tập
      </button>
    </div>
  );
}
