import React, { useMemo, useState } from 'react';
import { Mic, VolumeX, CheckCircle2, RotateCcw } from 'lucide-react';
import MochiMascot from '../artwork/MochiMascot.jsx';
import JapaneseText from '../common/JapaneseText.jsx';
import AudioButtons from '../common/AudioButtons.jsx';
import SpeechStudioPanel from '../speech/SpeechStudioPanel.jsx';
import { useApp } from '../../context/AppContext.jsx';

/**
 * Interactive Speaking Exercise injected into communication lessons.
 * Features:
 * - Speech Engine Pro (LiveWaveform + MediaRecorder self-playback + 3-color fuzzy matching)
 * - Particle Chunking toggle on the target phrase
 * - "Không tiện nói?" silent choice fallback so learners anywhere can complete the step cleanly
 */
export default function SpeakingStep({
  phrase,
  lessonPhrases = [],
  onScored,
  onQuietAnswer
}) {
  const { sfx } = useApp();
  const [quietMode, setQuietMode] = useState(false);
  const [pickedOptionId, setPickedOptionId] = useState(null);
  const [quietResult, setQuietResult] = useState(null); // 'correct' | 'wrong' | null

  // Deterministic 4-choice options for silent fallback mode
  const fallbackOptions = useMemo(() => {
    const distractors = lessonPhrases
      .filter((p) => p.id !== phrase.id)
      .slice(0, 3);
    const list = [phrase, ...distractors];
    // Deterministic reorder based on phrase id
    const seed = (phrase.id || '').split('').reduce((a, ch) => a + ch.charCodeAt(0), 0);
    return list
      .map((item, idx) => ({ item, key: (idx * 37 + seed) % 100 }))
      .sort((a, b) => a.key - b.key)
      .map((x) => x.item);
  }, [phrase, lessonPhrases]);

  const handleSelectQuietOption = (opt) => {
    if (quietResult === 'correct') return;
    setPickedOptionId(opt.id);
    const ok = opt.id === phrase.id;
    if (ok) {
      setQuietResult('correct');
      onQuietAnswer?.(true);
    } else {
      setQuietResult('wrong');
      sfx.wrong();
    }
  };

  return (
    <div className="flex flex-col items-center w-full pt-2 space-y-4">
      <div className="flex items-center gap-2 flex-wrap justify-center">
        <span className="text-xs font-black uppercase tracking-wider text-[#0284C7] bg-[#E0F2FE] px-3 py-1 rounded-full inline-flex items-center gap-1">
          {quietMode ? <VolumeX className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
          {quietMode ? 'Chế độ yên lặng' : 'Luyện nói thực chiến'}
        </span>
      </div>

      <h2 className="text-xl sm:text-2xl font-black text-[#3C3C3C] text-center">
        {quietMode
          ? 'Chọn câu tiếng Nhật khớp với nghĩa này:'
          : 'Đọc to mẫu câu này rồi so sánh giọng mình nhé!'}
      </h2>

      {/* Target Phrase Card */}
      <div className="w-full bg-[#FFFDF5] border-2 border-[#FDE68A] rounded-3xl p-4 sm:p-5 space-y-3">
        <div className="flex items-center gap-3">
          <MochiMascot mood="cheer" size={64} className="shrink-0" />
          <div className="min-w-0 flex-1 text-left">
            {quietMode ? (
              <>
                <span className="text-[11px] font-black uppercase text-[#B45309]">
                  Nghĩa tiếng Việt
                </span>
                <p className="text-lg sm:text-xl font-black text-[#15803D] leading-snug">
                  “{phrase.vi}”
                </p>
              </>
            ) : (
              <>
                <JapaneseText
                  romaji={phrase.romaji}
                  romajiChunked={phrase.romajiChunked}
                  ja={phrase.ja}
                  size="lg"
                  showChunkToggle
                />
                <p className="text-sm font-extrabold text-[#15803D] mt-1">{phrase.vi}</p>
              </>
            )}
          </div>
        </div>

        {!quietMode && (
          <div className="flex justify-center pt-1 border-t border-[#FEF08A]">
            <AudioButtons text={phrase.ja} idPrefix={`speak-step-${phrase.id}`} />
          </div>
        )}
      </div>

      {!quietMode ? (
        <SpeechStudioPanel
          target={phrase}
          idPrefix={`lesson-speak-${phrase.id}`}
          onScored={(res) => onScored?.(res)}
          onQuietFallback={() => {
            setQuietMode(true);
            setPickedOptionId(null);
            setQuietResult(null);
          }}
        />
      ) : (
        <div className="w-full space-y-3">
          <div className="grid grid-cols-1 gap-2.5">
            {fallbackOptions.map((opt) => {
              const picked = pickedOptionId === opt.id;
              const isRight = opt.id === phrase.id;

              let cls = 'bg-white hover:bg-[#FFFDF5] border-[#E5E7EB] text-[#3C3C3C]';
              if (quietResult === 'correct') {
                if (isRight) cls = 'bg-[#DCFCE7] border-[#22C55E] text-[#14532D]';
                else cls = 'bg-[#F9FAFB] border-[#E5E7EB] text-[#9CA3AF] opacity-70';
              } else if (picked && !isRight) {
                cls = 'bg-[#FEE2E2] border-[#EF4444] text-[#7F1D1D] animate-shake';
              }

              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelectQuietOption(opt)}
                  className={`btn-3d w-full text-left p-3.5 rounded-2xl border-2 border-b-4 transition-all flex items-center justify-between gap-2 ${cls}`}
                >
                  <JapaneseText romaji={opt.romaji} ja={opt.ja} size="sm" />
                  {quietResult === 'correct' && isRight && (
                    <CheckCircle2 className="w-5 h-5 text-[#16A34A] shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {quietResult === 'wrong' && (
            <p className="text-xs font-extrabold text-[#B91C1C] text-center">
              Chưa đúng rồi — chọn lại đáp án khớp với “{phrase.vi}” nhé!
            </p>
          )}

          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => {
                sfx.click();
                setQuietMode(false);
              }}
              className="text-xs font-extrabold text-[#0284C7] hover:underline inline-flex items-center gap-1"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Chuyển về luyện nói bằng Mic
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
