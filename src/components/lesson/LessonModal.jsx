import React, { useMemo, useRef, useState } from 'react';
import { X, Volume2, VolumeX, Flame } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import GardenBackground from '../artwork/GardenBackground.jsx';
import ChibiMascot from '../artwork/ChibiMascot.jsx';
import DisplayModeToggle from '../common/DisplayModeToggle.jsx';
import JapaneseText from '../common/JapaneseText.jsx';
import AudioButtons from '../common/AudioButtons.jsx';
import IntroStep from './IntroStep.jsx';
import ListeningStep from './ListeningStep.jsx';
import BuilderStep from './BuilderStep.jsx';
import SituationStep from './SituationStep.jsx';
import SpeakingStep from './SpeakingStep.jsx';
import AnswerFeedbackBox from './AnswerFeedbackBox.jsx';
import LessonCompleteScreen from './LessonCompleteScreen.jsx';
import { useApp } from '../../context/AppContext.jsx';
import { getTodayKey } from '../../utils/storage.js';
import { buildStructuredFeedback } from '../../utils/feedbackFormatter.js';

export default function LessonModal({ lesson, onClose }) {
  const {
    progress,
    toggleSound,
    completeLesson,
    recordPhraseMistake,
    recordSpeechMistake,
    speak,
    sfx
  } = useApp();

  // Track elapsed time & whether this is the learner's first study action today
  const startTimeRef = useRef(Date.now());
  const wasFirstTodayRef = useRef(progress.lastStudyDate !== getTodayKey());

  // Build initial step queue: Intro cards -> Exercises -> 1 Speech Engine Pro Speaking step
  const initialQueue = useMemo(() => {
    if (!lesson) return [];
    const baseExercises = lesson.exercises.map((ex) => ({
      kind: 'exercise',
      id: ex.id,
      data: ex
    }));
    const speakPhrase = lesson.intro?.[0];
    if (speakPhrase) {
      baseExercises.push({
        kind: 'exercise',
        id: `${lesson.id}-speak-pro`,
        data: {
          type: 'speaking',
          id: `${lesson.id}-speak-pro`,
          phrase: speakPhrase,
          explanation: `Câu mẫu: "${speakPhrase.romaji}" — ${speakPhrase.vi}`
        }
      });
    }
    return [{ kind: 'intro', id: `${lesson.id}-intro` }, ...baseExercises];
  }, [lesson]);

  const [queue, setQueue] = useState(initialQueue);
  const [stepIdx, setStepIdx] = useState(0);
  const [completedCount, setCompletedCount] = useState(0);
  const [selectedId, setSelectedId] = useState(null);
  const [selectedTokens, setSelectedTokens] = useState([]);
  const [checked, setChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [mistakes, setMistakes] = useState(0);
  const [combo, setCombo] = useState(0);
  const [speakingScore, setSpeakingScore] = useState(null);
  const [speakingQuietOk, setSpeakingQuietOk] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [finished, setFinished] = useState(false);

  if (!lesson) return null;

  const currentStep = queue[stepIdx];
  const totalBase = initialQueue.length;
  const totalGraded = Math.max(1, totalBase - 1);
  const progressPct = finished
    ? 100
    : Math.min(98, Math.round((completedCount / Math.max(1, totalBase)) * 100));

  const isSpeakingStep = currentStep?.kind === 'exercise' && currentStep.data.type === 'speaking';

  const isAnswerReady = () => {
    if (!currentStep || currentStep.kind !== 'exercise') return false;
    if (currentStep.data.type === 'speaking') return true;
    if (currentStep.data.type === 'builder') return selectedTokens.length > 0;
    return Boolean(selectedId);
  };

  const resetInputs = () => {
    setSelectedId(null);
    setSelectedTokens([]);
    setChecked(false);
    setIsCorrect(false);
    setSpeakingScore(null);
    setSpeakingQuietOk(false);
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

    if (ex.type === 'speaking') {
      right = true;
    } else if (ex.type === 'builder') {
      right =
        selectedTokens.length === ex.correctOrder.length &&
        selectedTokens.every((id, i) => id === ex.correctOrder[i]);
    } else {
      right = selectedId === ex.correctId;
    }

    setChecked(true);
    setIsCorrect(right);

    if (right) {
      const nextCombo = combo + 1;
      setCombo(nextCombo);
      sfx.correct(nextCombo);
      setCompletedCount((c) => Math.min(totalBase, c + 1));

      // Auto-read full sentence aloud when Builder exercise is assembled correctly!
      if (ex.type === 'builder') {
        const tokenMap = Object.fromEntries((ex.tokens || []).map((t) => [t.id, t]));
        const assembledJa = ex.correctOrder
          .map((id) => tokenMap[id]?.ja || '')
          .join('');
        const audioToRead = ex.audioText || assembledJa;
        if (audioToRead) {
          setTimeout(() => {
            speak(audioToRead, 1.0, `builder-ok-${ex.id}`);
          }, 260);
        }
      }
    } else {
      setCombo(0);
      sfx.wrong();
      setMistakes((m) => m + 1);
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
      setQueue((prev) => [
        ...prev,
        { kind: 'exercise', id: `${ex.id}-retry-${Date.now()}`, data: ex, isRetry: true }
      ]);
    }
  };

  const handleContinue = () => {
    sfx.click();
    if (stepIdx + 1 >= queue.length) {
      const elapsed = Math.max(5, Math.round((Date.now() - startTimeRef.current) / 1000));
      setElapsedSeconds(elapsed);
      const phraseIds = lesson.intro.map((p) => p.id);
      completeLesson(lesson.id, lesson.xp || 20, phraseIds);
      sfx.complete();
      setFinished(true);
      return;
    }
    setStepIdx((i) => i + 1);
    resetInputs();
  };

  const accuracyPct = Math.max(
    40,
    Math.min(100, Math.round(((totalGraded - mistakes) / totalGraded) * 100))
  );

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto overflow-x-hidden flex justify-center">
      <GardenBackground />

      <div className="relative z-10 w-full max-w-[700px] min-h-[100dvh] bg-white md:my-4 md:min-h-[calc(100vh-2rem)] md:rounded-3xl shadow-2xl flex flex-col justify-between overflow-x-hidden">
        {/* Top bar: Close + Duolingo progress bar + Combo badge + Sound Toggle */}
        <header className="px-4 sm:px-6 pt-4 pb-3 border-b border-[#F1F5F9] flex flex-col gap-3">
          <div className="flex items-center gap-2.5 sm:gap-3">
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

            <AnimatePresence>
              {!finished && combo >= 2 && (
                <motion.span
                  key={combo}
                  initial={{ scale: 0.7, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.7, opacity: 0 }}
                  className="inline-flex items-center gap-0.5 bg-[#FFF4B8] border border-[#F5C518] text-[#B45309] text-[11px] font-black px-2 py-0.5 rounded-full shrink-0"
                >
                  <Flame className="w-3.5 h-3.5 fill-[#FF9600] text-[#EA580C]" />
                  {combo}x
                </motion.span>
              )}
            </AnimatePresence>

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

              {currentStep.data.type === 'speaking' && (
                <SpeakingStep
                  phrase={currentStep.data.phrase}
                  lessonPhrases={lesson.intro}
                  onScored={(res) => {
                    setSpeakingScore(res.score);
                    const hasWeakChunk = (res.chunks || []).some(
                      (c) => c.status === 'close' || c.status === 'retry'
                    );
                    if (res.score < 75 || hasWeakChunk) {
                      recordSpeechMistake({
                        ...currentStep.data.phrase,
                        partNumber: lesson.part,
                        source: 'speech'
                      });
                    }
                    if (res.score >= 70) {
                      setCompletedCount((c) => Math.min(totalBase, c + 1));
                    }
                  }}
                  onQuietAnswer={(ok) => {
                    if (ok) {
                      setSpeakingQuietOk(true);
                      const nextCombo = combo + 1;
                      setCombo(nextCombo);
                      sfx.correct(nextCombo);
                      setCompletedCount((c) => Math.min(totalBase, c + 1));
                    }
                  }}
                />
              )}
            </div>
          )}

          {finished && (
            <LessonCompleteScreen
              title={
                progress.nickname
                  ? `Xuất sắc lắm, ${progress.nickname}!`
                  : 'Hoàn thành xuất sắc!'
              }
              subtitle={`Bạn vừa nắm chắc bài “${lesson.title}” rồi đấy!`}
              xpEarned={lesson.xp || 20}
              accuracyPct={mistakes === 0 ? 100 : accuracyPct}
              elapsedSeconds={elapsedSeconds}
              streak={progress.streak}
              isFirstLessonToday={wasFirstTodayRef.current}
              actions={
                <button
                  type="button"
                  onClick={onClose}
                  className="btn-3d-green w-full py-4 text-base shadow-md"
                >
                  Quay về lộ trình
                </button>
              }
            >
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
                      <JapaneseText romaji={p.romaji} ja={p.ja} size="sm" showChunkToggle />
                      <p className="text-xs font-bold text-[#15803D]">{p.vi}</p>
                    </div>
                    <AudioButtons text={p.ja} idPrefix={`recap-${p.id}`} size="sm" />
                  </div>
                ))}
              </div>
            </LessonCompleteScreen>
          )}
        </main>

        {/* Bottom Check / Feedback Bar */}
        {!finished && currentStep?.kind === 'exercise' && (
          <footer
            className={`sticky bottom-0 z-20 px-4 sm:px-8 pt-4 pb-lesson-safe border-t-2 transition-colors shadow-[0_-6px_20px_rgba(0,0,0,0.06)] ${
              isSpeakingStep
                ? speakingQuietOk || (speakingScore !== null && speakingScore >= 70)
                  ? 'bg-[#DCFCE7] border-[#86EFAC]'
                  : 'bg-white border-[#E5E7EB]'
                : !checked
                ? 'bg-white border-[#E5E7EB]'
                : isCorrect
                ? 'bg-[#DCFCE7] border-[#86EFAC]'
                : 'bg-[#FEE2E2] border-[#FCA5A5]'
            }`}
          >
            <div className="max-w-[560px] mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              {isSpeakingStep ? (
                <>
                  <div className="flex items-center gap-2 text-xs font-extrabold text-[#57534E]">
                    <ChibiMascot
                      state={
                        speakingQuietOk || (speakingScore !== null && speakingScore >= 70)
                          ? 'happy'
                          : 'idle'
                      }
                      size={54}
                      showBubble={speakingQuietOk || (speakingScore !== null && speakingScore >= 70)}
                      bubbleAlign="left"
                      quoteKey={`speak-${speakingScore}-${speakingQuietOk}`}
                      className="shrink-0"
                    />
                    <span>
                      {speakingQuietOk
                        ? 'Tuyệt vời! Bạn đã chọn đúng câu giao tiếp!'
                        : speakingScore !== null && speakingScore >= 70
                        ? `Phát âm quá chuẩn (${speakingScore}%)! Hoàn tất bài thôi!`
                        : 'Đọc thử bằng Mic Pro, hoặc chuyển "Không tiện nói?" nhé!'}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleContinue}
                    className={`btn-3d w-full sm:w-auto sm:min-w-[170px] min-h-[52px] py-3.5 px-6 rounded-2xl font-black text-base text-white border-b-4 active:border-b-0 ${
                      speakingQuietOk || (speakingScore !== null && speakingScore >= 70)
                        ? 'bg-[#58CC02] hover:bg-[#61e002] border-[#46A302]'
                        : 'bg-[#0EA5E9] hover:bg-[#38bdf8] border-[#0284C7]'
                    }`}
                  >
                    Hoàn thành bài
                  </button>
                </>
              ) : (
                <>
                  {checked ? (
                    (() => {
                      const fb = buildStructuredFeedback(currentStep.data, lesson);
                      const mascotState = isCorrect
                        ? combo >= 3
                          ? 'combo'
                          : 'happy'
                        : 'encourage';
                      return (
                        <div className="flex items-end gap-2 flex-1 min-w-0">
                          <div className="hidden sm:flex shrink-0">
                            <ChibiMascot
                              state={mascotState}
                              size={74}
                              showBubble
                              bubbleAlign="left"
                              quoteKey={`${currentStep.id}-${isCorrect}-${combo}`}
                            />
                          </div>
                          <AnswerFeedbackBox
                            isCorrect={isCorrect}
                            heading={
                              isCorrect
                                ? combo >= 3
                                  ? `Combo ${combo}x! Đỉnh quá!`
                                  : 'Chuẩn quá! Tuyệt vời!'
                                : 'Chưa đúng rồi, xem gợi ý nhé!'
                            }
                            why={fb.why}
                            quickTip={fb.quickTip}
                            audioText={fb.audioText}
                            idPrefix={`fb-${currentStep.id}`}
                          />
                        </div>
                      );
                    })()
                  ) : (
                    <div className="hidden sm:flex items-center gap-2.5 text-xs font-extrabold text-[#9CA3AF]">
                      <ChibiMascot state="idle" size={58} bubbleAlign="left" />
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
                </>
              )}
            </div>
          </footer>
        )}
      </div>
    </div>
  );
}
