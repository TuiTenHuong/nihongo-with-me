import React, { useMemo, useState } from 'react';
import { X, CheckCircle2, XCircle, Zap, Flame, Volume2, VolumeX } from 'lucide-react';
import GardenBackground from '../artwork/GardenBackground.jsx';
import MochiMascot from '../artwork/MochiMascot.jsx';
import DisplayModeToggle from '../common/DisplayModeToggle.jsx';
import JapaneseText from '../common/JapaneseText.jsx';
import AudioButtons from '../common/AudioButtons.jsx';
import IntroStep from './IntroStep.jsx';
import ListeningStep from './ListeningStep.jsx';
import BuilderStep from './BuilderStep.jsx';
import SituationStep from './SituationStep.jsx';
import { useApp } from '../../context/AppContext.jsx';

export default function LessonModal({ lesson, onClose }) {
  const { progress, toggleSound, completeLesson, recordPhraseMistake, sfx } = useApp();

  // Build initial step queue: Intro (3 yellow cards) -> Exercises
  const initialQueue = useMemo(() => {
    if (!lesson) return [];
    return [
      { kind: 'intro', id: `${lesson.id}-intro` },
      ...lesson.exercises.map((ex) => ({ kind: 'exercise', id: ex.id, data: ex }))
    ];
  }, [lesson]);

  const [queue, setQueue] = useState(initialQueue);
  const [stepIdx, setStepIdx] = useState(0);
  const [completedCount, setCompletedCount] = useState(0);
  const [selectedId, setSelectedId] = useState(null);
  const [selectedTokens, setSelectedTokens] = useState([]);
  const [checked, setChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [mistakes, setMistakes] = useState(0);
  const [finished, setFinished] = useState(false);

  if (!lesson) return null;

  const currentStep = queue[stepIdx];
  const totalBase = initialQueue.length;
  const progressPct = finished
    ? 100
    : Math.min(98, Math.round((completedCount / Math.max(1, totalBase)) * 100));

  const isAnswerReady = () => {
    if (!currentStep || currentStep.kind !== 'exercise') return false;
    if (currentStep.data.type === 'builder') return selectedTokens.length > 0;
    return Boolean(selectedId);
  };

  const resetInputs = () => {
    setSelectedId(null);
    setSelectedTokens([]);
    setChecked(false);
    setIsCorrect(false);
  };

  const handleStartFromIntro = () => {
    setCompletedCount(1);
    setStepIdx(1);
    resetInputs();
  };

  const handleCheck = () => {
    if (!currentStep || currentStep.kind !== 'exercise' || !isAnswerReady()) return;
    const ex = currentStep.data;
    let right = false;

    if (ex.type === 'builder') {
      right =
        selectedTokens.length === ex.correctOrder.length &&
        selectedTokens.every((id, i) => id === ex.correctOrder[i]);
    } else {
      right = selectedId === ex.correctId;
    }

    setChecked(true);
    setIsCorrect(right);

    if (right) {
      sfx.correct();
      setCompletedCount((c) => Math.min(totalBase, c + 1));
    } else {
      sfx.wrong();
      setMistakes((m) => m + 1);
      // Capture related intro phrase(s) so Review SRS automatically queues mistakes
      const matchedPhraseIds = lesson.intro
        .filter(
          (p) =>
            (ex.audioText && p.ja && ex.audioText.includes(p.ja)) ||
            (ex.displayRef?.ja && p.ja && ex.displayRef.ja === p.ja) ||
            (Array.isArray(ex.options) &&
              ex.options.some((o) => o.id === ex.correctId && o.ja === p.ja))
        )
        .map((p) => p.id);
      const fallbackIds =
        matchedPhraseIds.length > 0
          ? matchedPhraseIds
          : lesson.intro[0]?.id
          ? [lesson.intro[0].id]
          : [];
      if (fallbackIds.length > 0) {
        recordPhraseMistake(fallbackIds);
      }
      // Queue retry at the end so learner masters it!
      setQueue((prev) => [
        ...prev,
        { kind: 'exercise', id: `${ex.id}-retry-${Date.now()}`, data: ex, isRetry: true }
      ]);
    }
  };

  const handleContinue = () => {
    sfx.click();
    if (stepIdx + 1 >= queue.length) {
      const phraseIds = lesson.intro.map((p) => p.id);
      completeLesson(lesson.id, lesson.xp || 20, phraseIds);
      sfx.complete();
      setFinished(true);
      return;
    }
    setStepIdx((i) => i + 1);
    resetInputs();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto overflow-x-hidden flex justify-center">
      <GardenBackground />

      {/* Centered white MochiKana-style lesson sheet */}
      <div className="relative z-10 w-full max-w-[700px] min-h-[100dvh] bg-white md:my-4 md:min-h-[calc(100vh-2rem)] md:rounded-3xl shadow-2xl flex flex-col justify-between overflow-x-hidden">
        {/* Top bar: Close + Duolingo progress bar + DisplayModeToggle */}
        <header className="px-4 sm:px-6 pt-4 pb-3 border-b border-[#F1F5F9] flex flex-col gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              aria-label="Thoát bài học"
              className="w-9 h-9 rounded-full hover:bg-[#F3F4F6] flex items-center justify-center text-[#6B7280] shrink-0"
            >
              <X className="w-6 h-6 stroke-[2.8]" />
            </button>

            <div className="flex-1 h-4 bg-[#E5E7EB] rounded-full overflow-hidden p-0.5 shadow-inner">
              <div
                className="h-full bg-[#58CC02] rounded-full transition-all duration-500 relative"
                style={{ width: `${Math.max(progressPct, 4)}%` }}
              >
                <span className="absolute top-0.5 left-2 right-2 h-1 bg-white/35 rounded-full" />
              </div>
            </div>

            <button
              type="button"
              onClick={toggleSound}
              aria-label="Bật/tắt hiệu ứng âm thanh"
              className="w-9 h-9 rounded-full hover:bg-[#F3F4F6] flex items-center justify-center text-[#6B7280] shrink-0"
            >
              {progress.soundEnabled ? (
                <Volume2 className="w-5 h-5 text-[#58CC02]" />
              ) : (
                <VolumeX className="w-5 h-5 text-[#9CA3AF]" />
              )}
            </button>
          </div>

          {!finished && (
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="text-xs font-extrabold text-[#78716C] truncate">
                Part {lesson.part} • {lesson.title}
              </span>
              <DisplayModeToggle compact />
            </div>
          )}
        </header>

        {/* Body */}
        <main className="flex-1 px-4 sm:px-8 pt-4 pb-28 sm:pb-12 flex flex-col items-center justify-center">
          {!finished && currentStep?.kind === 'intro' && (
            <IntroStep
              heading={lesson.introHeading}
              phrases={lesson.intro}
              onStart={handleStartFromIntro}
            />
          )}

          {!finished && currentStep?.kind === 'exercise' && (
            <div className="w-full max-w-[560px]">
              {currentStep.isRetry && (
                <div className="mb-3 text-center">
                  <span className="text-[11px] font-black bg-[#FEF3C7] text-[#B45309] px-3 py-1 rounded-full">
                    Cùng làm lại câu này cho thật chắc nhé!
                  </span>
                </div>
              )}

              {currentStep.data.type === 'listening' && (
                <ListeningStep
                  exercise={currentStep.data}
                  selectedId={selectedId}
                  onSelect={setSelectedId}
                  checked={checked}
                  isCorrect={isCorrect}
                />
              )}

              {currentStep.data.type === 'builder' && (
                <BuilderStep
                  exercise={currentStep.data}
                  selectedTokens={selectedTokens}
                  onChangeTokens={setSelectedTokens}
                  checked={checked}
                  isCorrect={isCorrect}
                />
              )}

              {currentStep.data.type === 'situation' && (
                <SituationStep
                  exercise={currentStep.data}
                  selectedId={selectedId}
                  onSelect={setSelectedId}
                  checked={checked}
                />
              )}
            </div>
          )}

          {finished && (
            <div className="animate-pop w-full max-w-md text-center py-4">
              <div className="flex justify-center animate-float">
                <MochiMascot mood="cheer" size={126} />
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-[#3C3C3C] mt-2">
                Hoàn thành xuất sắc!
              </h2>
              <p className="text-sm font-bold text-[#78716C] mt-1">
                Bạn vừa nắm chắc bài “{lesson.title}” rồi đấy!
              </p>

              {/* Reward badges */}
              <div className="grid grid-cols-2 gap-3 mt-5">
                <div className="bg-[#FEFCE8] border-2 border-[#FEF08A] rounded-2xl p-3.5">
                  <div className="flex items-center justify-center gap-1 text-[#CA8A04] font-black text-2xl">
                    <Zap className="w-6 h-6 fill-[#FACC15]" />+{lesson.xp || 20} XP
                  </div>
                  <span className="text-xs font-extrabold text-[#854D0E]">Điểm kinh nghiệm</span>
                </div>
                <div className="bg-[#FFF7ED] border-2 border-[#FED7AA] rounded-2xl p-3.5">
                  <div className="flex items-center justify-center gap-1 text-[#EA580C] font-black text-2xl">
                    <Flame className="w-6 h-6 fill-[#FB923C]" />
                    {progress.streak} ngày
                  </div>
                  <span className="text-xs font-extrabold text-[#9A3412]">
                    {mistakes === 0 ? 'Chính xác 100%!' : `Làm lại ${mistakes} câu`}
                  </span>
                </div>
              </div>

              {/* Recap mastered phrases */}
              <div className="mt-5 text-left space-y-2">
                <p className="text-xs font-black uppercase text-[#78716C] px-1">
                  Mẫu câu đã mở khóa
                </p>
                {lesson.intro.map((p) => (
                  <div
                    key={p.id}
                    className="bg-[#F7F9F4] border border-[#E5E7EB] rounded-2xl p-3 flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <JapaneseText romaji={p.romaji} ja={p.ja} size="sm" />
                      <p className="text-xs font-bold text-[#15803D]">{p.vi}</p>
                    </div>
                    <AudioButtons text={p.ja} idPrefix={`recap-${p.id}`} size="sm" />
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={onClose}
                className="btn-3d-green w-full mt-6 py-4 text-base shadow-md"
              >
                Quay về lộ trình
              </button>
            </div>
          )}
        </main>

        {/* Bottom Check / Feedback Bar (sticky with safe bottom padding on mobile) */}
        {!finished && currentStep?.kind === 'exercise' && (
          <footer
            className={`sticky bottom-0 z-20 px-4 sm:px-8 pt-4 pb-lesson-safe border-t-2 transition-colors shadow-[0_-6px_20px_rgba(0,0,0,0.06)] ${
              !checked
                ? 'bg-white border-[#E5E7EB]'
                : isCorrect
                ? 'bg-[#DCFCE7] border-[#86EFAC]'
                : 'bg-[#FEE2E2] border-[#FCA5A5]'
            }`}
          >
            <div className="max-w-[560px] mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              {checked ? (
                <div className="flex items-start gap-3 flex-1">
                  <div className="shrink-0 mt-0.5">
                    {isCorrect ? (
                      <CheckCircle2 className="w-8 h-8 text-[#16A34A]" />
                    ) : (
                      <XCircle className="w-8 h-8 text-[#DC2626]" />
                    )}
                  </div>
                  <div className="text-left">
                    <p
                      className={`text-base font-black ${
                        isCorrect ? 'text-[#15803D]' : 'text-[#B91C1C]'
                      }`}
                    >
                      {isCorrect ? 'Chuẩn quá! Tuyệt vời!' : 'Chưa đúng rồi, xem gợi ý nhé!'}
                    </p>
                    <p
                      className={`text-xs sm:text-sm font-bold leading-snug mt-0.5 ${
                        isCorrect ? 'text-[#166534]' : 'text-[#991B1B]'
                      }`}
                    >
                      {currentStep.data.explanation}
                    </p>
                  </div>
                </div>
              ) : (
                <div className="hidden sm:flex items-center gap-2 text-xs font-extrabold text-[#9CA3AF]">
                  <MochiMascot mood="happy" size={44} />
                  <span>Chọn đáp án rồi bấm Kiểm tra nhé!</span>
                </div>
              )}

              <button
                type="button"
                disabled={!checked && !isAnswerReady()}
                onClick={checked ? handleContinue : handleCheck}
                className={`btn-3d w-full sm:w-auto sm:min-w-[160px] min-h-[52px] py-3.5 px-6 rounded-2xl font-black text-base text-white border-b-4 active:border-b-0 ${
                  !checked && !isAnswerReady()
                    ? 'bg-[#D1D5DB] border-[#9CA3AF] cursor-not-allowed'
                    : checked && !isCorrect
                    ? 'bg-[#FF4B4B] hover:bg-[#ff5e5e] border-[#D93838]'
                    : 'bg-[#58CC02] hover:bg-[#61e002] border-[#46A302]'
                }`}
              >
                {checked ? 'Tiếp tục' : 'Kiểm tra'}
              </button>
            </div>
          </footer>
        )}
      </div>
    </div>
  );
}
