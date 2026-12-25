import React, { useEffect, useState } from 'react';
import { X, FastForward, CheckCircle2, XCircle, Trophy } from 'lucide-react';
import { PARTS_BY_NUMBER } from '../../data/index.js';
import { useApp } from '../../context/AppContext.jsx';
import MochiMascot from '../artwork/MochiMascot.jsx';
import JapaneseText from '../common/JapaneseText.jsx';
import AudioButtons from '../common/AudioButtons.jsx';

export default function JumpModal({ partMeta, onClose, onUnlocked }) {
  const { sfx, unlockPart, addBonusXp } = useApp();
  const questions = PARTS_BY_NUMBER[partMeta?.number]?.jumpQuiz || [];

  const [started, setStarted] = useState(false);
  const [index, setIndex] = useState(0);
  const [selectedId, setSelectedId] = useState(null);
  const [checked, setChecked] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    if (!partMeta) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [partMeta, onClose]);

  useEffect(() => {
    setStarted(false);
    setIndex(0);
    setSelectedId(null);
    setChecked(false);
    setScore(0);
    setFinished(false);
  }, [partMeta?.number]);

  if (!partMeta) return null;
  const q = questions[index];

  const handleInstantUnlock = () => {
    sfx.complete();
    unlockPart(partMeta.number);
    onUnlocked?.(partMeta.number);
    onClose();
  };

  const handleCheck = () => {
    if (!selectedId || !q) return;
    const isCorrect = selectedId === q.correctId;
    setChecked(true);
    if (isCorrect) {
      sfx.correct();
      setScore((s) => s + 1);
    } else {
      sfx.wrong();
    }
  };

  const handleNext = () => {
    if (index + 1 >= questions.length) {
      const passed = score >= Math.max(1, questions.length - 1);
      setFinished(true);
      if (passed) {
        sfx.complete();
        unlockPart(partMeta.number);
        addBonusXp(15);
      }
      return;
    }
    setIndex((i) => i + 1);
    setSelectedId(null);
    setChecked(false);
  };

  const passed = score >= Math.max(1, questions.length - 1);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <div className="animate-pop bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border-2 border-[#E5E7EB] relative max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng"
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-[#F3F4F6] hover:bg-[#E5E7EB] flex items-center justify-center text-[#4B5563]"
        >
          <X className="w-5 h-5" />
        </button>

        {!started && (
          <div className="text-center pt-2">
            <div className="flex justify-center">
              <MochiMascot mood="cheer" size={100} />
            </div>
            <span className="inline-flex items-center gap-1 mt-2 bg-[#CCFBF1] text-[#0F766E] text-xs font-black px-3 py-1 rounded-full">
              <FastForward className="w-3.5 h-3.5" /> Học vượt Part {partMeta.number}
            </span>
            <h2 className="text-xl font-black text-[#3C3C3C] mt-2">{partMeta.title}</h2>
            <p className="text-sm font-semibold text-[#6B7280] mt-2 leading-relaxed">
              Vượt qua bài kiểm tra phản xạ nhanh 3 câu để mở khóa ngay (nhận +15 XP), hoặc bạn có thể mở khóa thẳng nếu đã biết trước!
            </p>

            <div className="flex flex-col gap-2.5 mt-6">
              {questions.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    sfx.click();
                    setStarted(true);
                  }}
                  className="btn-3d-teal w-full py-3.5 text-base"
                >
                  Làm thử 3 câu nhanh
                </button>
              )}
              <button
                type="button"
                onClick={handleInstantUnlock}
                className="btn-3d-white w-full py-3 text-sm text-[#0F766E]"
              >
                Mở khóa học ngay Part {partMeta.number}
              </button>
            </div>
          </div>
        )}

        {started && !finished && q && (
          <div className="pt-1">
            <div className="flex items-center justify-between text-xs font-black text-[#0F766E] mb-2 pr-10">
              <span>Kiểm tra Học vượt • Part {partMeta.number}</span>
              <span>
                Câu {index + 1}/{questions.length}
              </span>
            </div>
            <div className="w-full h-3 bg-[#E5E7EB] rounded-full overflow-hidden mb-5">
              <div
                className="h-full bg-[#14B8A6] rounded-full transition-all"
                style={{ width: `${((index + (checked ? 1 : 0)) / questions.length) * 100}%` }}
              />
            </div>

            <p className="text-base font-black text-[#3C3C3C] mb-4">{q.prompt}</p>

            {q.type === 'listening' && (
              <div className="mb-4">
                <AudioButtons text={q.audioText} idPrefix={`jump-${q.id}`} size="lg" />
              </div>
            )}

            <div className="flex flex-col gap-2.5">
              {q.options.map((opt) => {
                const isSelected = selectedId === opt.id;
                const isRight = opt.id === q.correctId;
                let cls = 'bg-white border-[#E5E7EB] hover:bg-[#F9FAFB]';
                if (checked) {
                  if (isRight) cls = 'bg-[#DCFCE7] border-[#22C55E] text-[#14532D]';
                  else if (isSelected && !isRight) cls = 'bg-[#FEE2E2] border-[#EF4444] text-[#7F1D1D]';
                } else if (isSelected) {
                  cls = 'bg-[#CCFBF1] border-[#14B8A6] text-[#134E4A]';
                }

                return (
                  <button
                    key={opt.id}
                    type="button"
                    disabled={checked}
                    onClick={() => {
                      sfx.click();
                      setSelectedId(opt.id);
                    }}
                    className={`btn-3d w-full text-left p-3.5 rounded-2xl border-2 border-b-4 transition-all ${cls}`}
                  >
                    {q.type === 'situation' ? (
                      <JapaneseText romaji={opt.romaji} ja={opt.ja} size="md" />
                    ) : (
                      <span className="font-extrabold text-sm">{opt.label}</span>
                    )}
                  </button>
                );
              })}
            </div>

            {checked && (
              <div
                className={`mt-4 p-3 rounded-2xl text-xs font-bold flex items-start gap-2 ${
                  selectedId === q.correctId
                    ? 'bg-[#DCFCE7] text-[#166534]'
                    : 'bg-[#FEE2E2] text-[#991B1B]'
                }`}
              >
                {selectedId === q.correctId ? (
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                ) : (
                  <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
                )}
                <span>{q.explanation}</span>
              </div>
            )}

            <button
              type="button"
              disabled={!selectedId}
              onClick={checked ? handleNext : handleCheck}
              className={`btn-3d w-full mt-5 py-3.5 rounded-2xl font-black text-white border-b-4 ${
                !selectedId
                  ? 'bg-[#D1D5DB] border-[#9CA3AF] cursor-not-allowed'
                  : 'bg-[#14B8A6] hover:bg-[#1cccb8] border-[#0D9488]'
              }`}
            >
              {checked ? (index + 1 >= questions.length ? 'Xem kết quả' : 'Câu tiếp theo') : 'Kiểm tra'}
            </button>
          </div>
        )}

        {finished && (
          <div className="text-center pt-2">
            <div className="flex justify-center">
              <MochiMascot mood={passed ? 'cheer' : 'surprised'} size={100} />
            </div>
            <div className="inline-flex items-center gap-1.5 mt-2 bg-[#FEF9C3] text-[#854D0E] text-xs font-black px-3 py-1 rounded-full">
              <Trophy className="w-4 h-4" />
              Đúng {score}/{questions.length} câu
            </div>
            <h2 className="text-xl font-black text-[#3C3C3C] mt-2">
              {passed ? `Chúc mừng! Part ${partMeta.number} đã mở!` : 'Gần đạt rồi!'}
            </h2>
            <p className="text-sm font-semibold text-[#6B7280] mt-1">
              {passed
                ? 'Bạn đã nhận +15 XP thưởng và có thể học Part này ngay bây giờ.'
                : 'Bạn có thể thử lại hoặc vẫn mở khóa ngay để khám phá.'}
            </p>
            <div className="flex flex-col gap-2.5 mt-5">
              {passed ? (
                <button
                  type="button"
                  onClick={() => {
                    onUnlocked?.(partMeta.number);
                    onClose();
                  }}
                  className="btn-3d-green w-full py-3.5 text-base"
                >
                  Vào học Part {partMeta.number}!
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setIndex(0);
                      setSelectedId(null);
                      setChecked(false);
                      setScore(0);
                      setFinished(false);
                    }}
                    className="btn-3d-teal w-full py-3.5 text-base"
                  >
                    Thử lại bài test
                  </button>
                  <button
                    type="button"
                    onClick={handleInstantUnlock}
                    className="btn-3d-white w-full py-3 text-sm"
                  >
                    Vẫn mở khóa ngay
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
