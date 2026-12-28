import React, { useEffect, useMemo, useState } from 'react';
import {
  X,
  Volume2,
  VolumeX,
  Turtle,
  Sparkles,
  PenTool,
  Globe,
  Flame
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import GardenBackground from '../artwork/GardenBackground.jsx';
import ChibiMascot from '../artwork/ChibiMascot.jsx';
import KanaMnemonicArt from '../artwork/KanaMnemonicArt.jsx';
import AudioButtons from '../common/AudioButtons.jsx';
import AnswerFeedbackBox from './AnswerFeedbackBox.jsx';
import LessonCompleteScreen from './LessonCompleteScreen.jsx';
import { useApp } from '../../context/AppContext.jsx';
import { getTodayKey } from '../../utils/storage.js';
import { buildStructuredFeedback } from '../../utils/feedbackFormatter.js';

export default function KanaLessonModal({ lesson, onClose, onGoToWrite }) {
  const { progress, toggleSound, speak, activeSpeakingId, completeLesson, sfx } = useApp();
  const startTimeRef = React.useRef(Date.now());
  const wasFirstTodayRef = React.useRef(progress.lastStudyDate !== getTodayKey());

  const initialQueue = useMemo(() => {
    if (!lesson) return [];
    return [
      { kind: 'intro', id: `${lesson.id}-intro` },
      ...lesson.exercises.map((ex) => ({ kind: 'exercise', id: ex.id, data: ex }))
    ];
  }, [lesson]);

  const [queue, setQueue] = useState(initialQueue);
  const [stepIdx, setStepIdx] = useState(0);
  const [selectedCardIdx, setSelectedCardIdx] = useState(0);
  const [selectedId, setSelectedId] = useState(null);
  const [checked, setChecked] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [completedCount, setCompletedCount] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [combo, setCombo] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [finished, setFinished] = useState(false);

  const currentStep = queue[stepIdx];
  const isKatakana = lesson?.script === 'katakana';

  // Auto-play audio for audio-to-char questions
  useEffect(() => {
    if (finished || currentStep?.kind !== 'exercise') return;
    if (currentStep.data.type === 'audio-to-char') {
      const t = setTimeout(() => {
        speak(currentStep.data.audioText, 1.0, `kl-${currentStep.id}-1x`);
      }, 220);
      return () => clearTimeout(t);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stepIdx, finished, currentStep?.id]);

  if (!lesson) return null;

  const totalBase = initialQueue.length;
  const pct = finished
    ? 100
    : Math.min(98, Math.round((completedCount / Math.max(1, totalBase)) * 100));

  const activeChar = lesson.chars[selectedCardIdx] || lesson.chars[0];

  const handleCheck = () => {
    if (!selectedId || currentStep?.kind !== 'exercise') return;
    const right = selectedId === currentStep.data.correctId;
    setChecked(true);
    setIsCorrect(right);
    if (right) {
      const nextCombo = combo + 1;
      setCombo(nextCombo);
      sfx.correct(nextCombo);
      setCompletedCount((c) => Math.min(totalBase, c + 1));
    } else {
      setCombo(0);
      setMistakes((m) => m + 1);
      sfx.wrong();
      setQueue((prev) => [
        ...prev,
        {
          kind: 'exercise',
          id: `${currentStep.data.id}-retry-${Date.now()}`,
          data: currentStep.data,
          isRetry: true
        }
      ]);
    }
  };

  const handleContinue = () => {
    sfx.click();
    if (stepIdx + 1 >= queue.length) {
      const elapsed = Math.max(5, Math.round((Date.now() - startTimeRef.current) / 1000));
      setElapsedSeconds(elapsed);
      completeLesson(lesson.id, lesson.xp || 15, []);
      sfx.complete();
      setFinished(true);
      return;
    }
    setStepIdx((i) => i + 1);
    setSelectedId(null);
    setChecked(false);
    setIsCorrect(false);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto overflow-x-hidden flex justify-center">
      <GardenBackground />

      <div className="relative z-10 w-full max-w-[700px] min-h-[100dvh] bg-white md:my-4 md:min-h-[calc(100vh-2rem)] md:rounded-3xl shadow-2xl flex flex-col justify-between overflow-x-hidden">
        {/* Top bar */}
        <header className="px-4 sm:px-6 pt-4 pb-3 border-b border-[#F1F5F9] flex items-center gap-3">
          <button
            type="button"
            onClick={onClose}
            aria-label="Thoát bài học Kana"
            className="w-9 h-9 rounded-full hover:bg-[#F3F4F6] flex items-center justify-center text-[#6B7280] shrink-0"
          >
            <X className="w-6 h-6 stroke-[2.8]" />
          </button>

          <div className="flex-1 h-4 bg-[#E5E7EB] rounded-full overflow-hidden p-0.5 shadow-inner">
            <div
              className="h-full bg-[#58CC02] rounded-full transition-all duration-500 relative"
              style={{ width: `${Math.max(pct, 5)}%` }}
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
            className="w-8 h-8 rounded-full hover:bg-[#F3F4F6] flex items-center justify-center text-[#6B7280] shrink-0"
          >
            {progress.soundEnabled ? (
              <Volume2 className="w-4 h-4 text-[#58CC02]" />
            ) : (
              <VolumeX className="w-4 h-4 text-[#9CA3AF]" />
            )}
          </button>

          <span className="text-[11px] font-black uppercase px-2.5 py-1 rounded-full bg-[#FEF9C3] text-[#854D0E] shrink-0">
            {isKatakana ? 'Katakana' : 'Hiragana'}
          </span>
        </header>

        {/* Body */}
        <main className="flex-1 px-4 sm:px-8 pt-5 pb-28 sm:pb-12 flex flex-col items-center justify-center">
          {/* MochiKana Image 1-faithful 3-card intro */}
          {!finished && currentStep?.kind === 'intro' && (
            <div className="w-full max-w-[540px] flex flex-col items-center text-center">
              <ChibiMascot state="idle" size={112} />

              <h2 className="text-xl sm:text-2xl font-black text-[#3C3C3C] mt-1">
                Cùng học {lesson.chars.length} chữ {isKatakana ? 'Katakana' : 'Hiragana'}
              </h2>
              <p className="text-xs sm:text-sm font-bold text-[#78716C] mt-1">
                Chạm từng thẻ vàng để nghe phát âm & xem mẹo nhớ mnemonics tiếng Việt
              </p>

              {/* Warm Yellow MochiKana Cards (3 to 5 chars per lesson) */}
              <div
                className={`grid gap-3 sm:gap-3.5 w-full mt-9 ${
                  lesson.chars.length >= 5
                    ? 'grid-cols-3 sm:grid-cols-5'
                    : lesson.chars.length === 4
                    ? 'grid-cols-2 sm:grid-cols-4'
                    : 'grid-cols-3'
                }`}
              >
                {lesson.chars.map((item, idx) => {
                  const selected = idx === selectedCardIdx;
                  const speakId = `kintro-${item.char}-1x`;
                  const isPlaying = activeSpeakingId === speakId;
                  return (
                    <div key={item.char} className="flex flex-col items-center">
                      <div className="relative pt-4 w-full">
                        {/* Floating white circular speaker button overlapping top center */}
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedCardIdx(idx);
                            speak(item.char, 1.0, speakId);
                          }}
                          aria-label={`Nghe âm ${item.romaji}`}
                          className={`absolute -top-0.5 left-1/2 -translate-x-1/2 z-20 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white border-2 flex items-center justify-center shadow-md transition-transform active:scale-95 ${
                            isPlaying
                              ? 'border-[#1CB0F6] text-[#1CB0F6] scale-105'
                              : 'border-[#F3F4F6] text-[#F59E0B] hover:scale-105'
                          }`}
                        >
                          <Volume2 className={`w-5 h-5 ${isPlaying ? 'animate-pulse' : ''}`} />
                        </button>

                        {/* Warm yellow rounded card */}
                        <button
                          type="button"
                          onClick={() => {
                            sfx.click();
                            setSelectedCardIdx(idx);
                            speak(item.char, 1.0, speakId);
                          }}
                          className={`relative overflow-hidden w-full aspect-square rounded-2xl flex items-center justify-center border-b-[5px] active:translate-y-1 active:border-b-2 transition-all ${
                            selected
                              ? 'bg-[#FFE066] border-[#EAB308] ring-4 ring-[#FEF08A] shadow-lg'
                              : 'bg-[#FFF0A3] hover:bg-[#FFE680] border-[#F5C518] shadow-sm'
                          }`}
                        >
                          <KanaMnemonicArt
                            visual={item.visual}
                            className="absolute inset-2 w-[calc(100%-16px)] h-[calc(100%-16px)]"
                          />
                          <span
                            className={`relative z-10 font-black text-[#5C4033] leading-none ${
                              lesson.chars.length >= 5
                                ? 'text-4xl sm:text-5xl'
                                : 'text-5xl sm:text-6xl'
                            }`}
                          >
                            {item.char}
                          </span>
                        </button>
                      </div>

                      <span className="mt-2 text-base sm:text-lg font-black text-[#4B5563]">
                        {item.romaji}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Selected Character Mnemonic & Word Example / Katakana Loanword */}
              {activeChar && (
                <div
                  key={activeChar.char}
                  className="animate-pop w-full mt-5 bg-[#FFFDF5] border-2 border-[#FDE68A] rounded-3xl p-4 sm:p-5 text-left shadow-sm space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <span className="w-11 h-11 rounded-xl bg-[#FFE680] border-b-2 border-[#F5C518] flex items-center justify-center text-2xl font-black text-[#5C4033] shrink-0">
                        {activeChar.char}
                      </span>
                      <div>
                        <p className="text-base font-black text-[#3C3C3C]">
                          Đọc là: <span className="text-[#B45309]">{activeChar.romaji}</span>
                        </p>
                        <p className="text-xs font-bold text-[#78716C] flex items-center gap-1">
                          <Sparkles className="w-3.5 h-3.5 text-[#D97706]" />
                          {activeChar.tip}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => speak(activeChar.char, 0.75, `kintro-slow-${activeChar.char}`)}
                      className="btn-3d inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#F0FDF4] border border-[#BBF7D0] text-[#15803D] text-[11px] font-black shrink-0"
                    >
                      <Turtle className="w-3.5 h-3.5" /> 0.75x
                    </button>
                  </div>

                  {/* Example word or Katakana English loanword */}
                  {isKatakana && activeChar.loanwordJa ? (
                    <div className="bg-[#EEF9FF] border border-[#BAE6FD] rounded-2xl p-3 flex items-center justify-between gap-2">
                      <div>
                        <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase text-[#0284C7]">
                          <Globe className="w-3 h-3" /> Từ mượn tiếng Anh: {activeChar.englishOrigin}
                        </span>
                        <p className="text-sm sm:text-base font-black text-[#0C4A6E] mt-0.5">
                          {activeChar.loanwordJa}{' '}
                          <span className="text-xs font-bold text-[#0369A1]">
                            ({activeChar.loanwordRomaji}) = {activeChar.loanwordVi}
                          </span>
                        </p>
                      </div>
                      <AudioButtons
                        text={activeChar.loanwordJa}
                        idPrefix={`kloan-${activeChar.char}`}
                        size="sm"
                      />
                    </div>
                  ) : (
                    activeChar.exampleJa && (
                      <div className="bg-[#F0FDF4] border border-[#BBF7D0] rounded-2xl p-3 flex items-center justify-between gap-2">
                        <div>
                          <span className="text-[10px] font-black uppercase text-[#15803D]">
                            Từ giao tiếp chứa chữ {activeChar.char}
                          </span>
                          <p className="text-sm sm:text-base font-black text-[#14532D] mt-0.5">
                            {activeChar.exampleJa}{' '}
                            <span className="text-xs font-bold text-[#166534]">
                              ({activeChar.exampleRomaji}) = {activeChar.exampleVi}
                            </span>
                          </p>
                        </div>
                        <AudioButtons
                          text={activeChar.exampleJa}
                          idPrefix={`kex-${activeChar.char}`}
                          size="sm"
                        />
                      </div>
                    )
                  )}
                </div>
              )}

              <button
                type="button"
                onClick={() => {
                  sfx.click();
                  setCompletedCount(1);
                  setStepIdx(1);
                }}
                className="btn-3d-green w-full sm:w-auto sm:min-w-[260px] mt-6 py-3.5 px-8 text-base shadow-md"
              >
                Bắt đầu luyện tập
              </button>
            </div>
          )}

          {/* Practice Exercises */}
          {!finished && currentStep?.kind === 'exercise' && (
            <div className="w-full max-w-[520px] flex flex-col items-center text-center space-y-5">
              {currentStep.isRetry && (
                <span className="text-[11px] font-black bg-[#FEF3C7] text-[#B45309] px-3 py-1 rounded-full">
                  Cùng ôn lại chữ này cho thật chắc nhé!
                </span>
              )}

              <h2 className="text-xl sm:text-2xl font-black text-[#3C3C3C]">
                {currentStep.data.prompt}
              </h2>

              {currentStep.data.type === 'char-to-romaji' && (
                <div className="relative w-36 h-36 rounded-3xl bg-[#FFE680] border-b-[6px] border-[#F5C518] flex items-center justify-center shadow-md overflow-hidden">
                  <KanaMnemonicArt
                    visual={currentStep.data.targetChar.visual}
                    className="absolute inset-2 w-[calc(100%-16px)] h-[calc(100%-16px)]"
                  />
                  <span className="relative z-10 text-7xl font-black text-[#5C4033]">
                    {currentStep.data.targetChar.char}
                  </span>
                </div>
              )}

              {currentStep.data.type === 'audio-to-char' && (
                <AudioButtons
                  text={currentStep.data.audioText}
                  idPrefix={`kl-${currentStep.id}`}
                  size="lg"
                />
              )}

              {currentStep.data.type === 'word-apply' && (
                <div className="bg-[#FFFDF5] border-2 border-[#FDE68A] rounded-3xl px-6 py-5 space-y-2">
                  <p className="text-3xl sm:text-4xl font-black text-[#5C4033] tracking-wider">
                    {currentStep.data.wordJa}
                  </p>
                  <div className="flex justify-center pt-1">
                    <AudioButtons
                      text={currentStep.data.wordJa}
                      idPrefix={`kword-${currentStep.id}`}
                    />
                  </div>
                </div>
              )}

              <div className="grid grid-cols-2 gap-3 w-full pt-2">
                {currentStep.data.options.map((opt) => {
                  const selected = selectedId === opt.id;
                  const rightOpt = opt.id === currentStep.data.correctId;
                  let cls = 'bg-white hover:bg-[#FFFDF5] border-[#E5E7EB] text-[#3C3C3C]';
                  if (checked) {
                    if (rightOpt) cls = 'bg-[#DCFCE7] border-[#22C55E] text-[#14532D]';
                    else if (selected) cls = 'bg-[#FEE2E2] border-[#EF4444] text-[#7F1D1D] animate-shake';
                    else cls = 'bg-[#F9FAFB] border-[#E5E7EB] text-[#9CA3AF] opacity-75';
                  } else if (selected) {
                    cls = 'bg-[#FFF4B8] border-[#F5C518] text-[#5C4033]';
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
                      className={`btn-3d rounded-2xl border-2 border-b-4 active:border-b-2 p-4 flex items-center justify-center transition-all ${cls}`}
                    >
                      <span
                        className={
                          currentStep.data.type === 'audio-to-char'
                            ? 'text-4xl font-black'
                            : 'text-base sm:text-lg font-black'
                        }
                      >
                        {opt.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Completion Screen */}
          {finished && (
            <LessonCompleteScreen
              title={`Đã thuộc nhóm ${lesson.shortLabel}!`}
              subtitle={`Bảng chữ cái ${isKatakana ? 'Katakana' : 'Hiragana'}`}
              xpEarned={lesson.xp || 15}
              accuracyPct={
                mistakes === 0
                  ? 100
                  : Math.max(
                      40,
                      Math.round(((Math.max(1, totalBase - 1) - mistakes) / Math.max(1, totalBase - 1)) * 100)
                    )
              }
              elapsedSeconds={elapsedSeconds}
              streak={progress.streak}
              isFirstLessonToday={wasFirstTodayRef.current}
              actions={
                <div className="flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() => {
                      onGoToWrite?.(lesson.script, lesson.chars[0].char);
                      onClose();
                    }}
                    className="btn-3d-orange w-full py-3.5 text-sm flex items-center justify-center gap-2"
                  >
                    <PenTool className="w-4 h-4" />
                    Tập viết ngay {lesson.shortLabel} trên Canvas
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    className="btn-3d-green w-full py-3.5 text-base"
                  >
                    Quay về lộ trình
                  </button>
                </div>
              }
            >
              <div className="flex flex-wrap justify-center gap-2.5 mt-5">
                {lesson.chars.map((c) => (
                  <div
                    key={c.char}
                    className="w-16 sm:w-20 rounded-2xl bg-[#FFE680] border-b-4 border-[#F5C518] p-2.5 flex flex-col items-center"
                  >
                    <span className="text-3xl font-black text-[#5C4033]">{c.char}</span>
                    <span className="text-xs font-extrabold text-[#78350F]">{c.romaji}</span>
                  </div>
                ))}
              </div>
            </LessonCompleteScreen>
          )}
        </main>

        {/* Bottom feedback bar during exercises (sticky with safe bottom padding on mobile) */}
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
            <div className="max-w-[520px] mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3">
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
                          size={72}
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
                              ? `Combo ${combo}x! Giỏi quá!`
                              : 'Chuẩn rồi! Giỏi quá!'
                            : 'Chưa đúng, nhớ mẹo này nhé:'
                        }
                        why={fb.why}
                        quickTip={fb.quickTip}
                        audioText={fb.audioText}
                        idPrefix={`kfb-${currentStep.id}`}
                      />
                    </div>
                  );
                })()
              ) : (
                <div className="hidden sm:flex items-center gap-2 text-xs font-extrabold text-[#9CA3AF]">
                  <ChibiMascot state="idle" size={56} bubbleAlign="left" />
                  <span>Chọn đáp án đúng rồi bấm Kiểm tra!</span>
                </div>
              )}

              <button
                type="button"
                disabled={!checked && !selectedId}
                onClick={checked ? handleContinue : handleCheck}
                className={`btn-3d w-full sm:w-auto sm:min-w-[150px] min-h-[52px] py-3.5 px-6 rounded-2xl font-black text-white border-b-4 active:border-b-0 ${
                  !checked && !selectedId
                    ? 'bg-[#D1D5DB] border-[#9CA3AF] cursor-not-allowed'
                    : checked && !isCorrect
                    ? 'bg-[#FF4B4B] border-[#D93838]'
                    : 'bg-[#58CC02] border-[#46A302]'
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
