import React, { useEffect, useRef, useState } from 'react';
import { Zap, X, Trophy, CheckCircle2, RotateCcw, Clock } from 'lucide-react';
import MochiMascot from '../artwork/MochiMascot.jsx';
import JapaneseText from '../common/JapaneseText.jsx';
import AudioButtons from '../common/AudioButtons.jsx';
import { useApp } from '../../context/AppContext.jsx';
import { stopSpeaking } from '../../utils/speech.js';

const TOTAL_MS = 5000;

export default function ReflexChallengeSession({ initialCards = [], isStarter, onExit }) {
  const { speak, ratePhraseSrs, addBonusXp, sfx } = useApp();

  const [idx, setIdx] = useState(0);
  const [remainingMs, setRemainingMs] = useState(TOTAL_MS);
  const [revealed, setRevealed] = useState(false);
  const [timedOut, setTimedOut] = useState(false);
  const [results, setResults] = useState([]); // { ok, reactionSec }
  const [finished, setFinished] = useState(false);

  const lastTickSecRef = useRef(5);
  const card = initialCards[idx];

  // Reset per card
  useEffect(() => {
    setRemainingMs(TOTAL_MS);
    setRevealed(false);
    setTimedOut(false);
    lastTickSecRef.current = 5;
  }, [idx]);

  // 5-second reflex countdown
  useEffect(() => {
    if (finished || revealed || !card) return;

    const start = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - start;
      const left = Math.max(0, TOTAL_MS - elapsed);
      setRemainingMs(left);

      const wholeSec = Math.ceil(left / 1000);
      if (wholeSec < lastTickSecRef.current && wholeSec > 0 && wholeSec <= 3) {
        lastTickSecRef.current = wholeSec;
        sfx.tick();
      }

      if (left <= 0) {
        clearInterval(interval);
        setTimedOut(true);
        setRevealed(true);
        sfx.wrong();
        speak(card.ja, 1.0, `reflex-${card.id}-1x`);
      }
    }, 80);

    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx, revealed, finished, card?.id]);

  const handleStopAndReveal = () => {
    if (!card || revealed) return;
    sfx.go();
    setRevealed(true);
    speak(card.ja, 1.0, `reflex-${card.id}-1x`);
  };

  const handleSelfCheck = (ok) => {
    if (!card) return;
    const reactionSec = timedOut ? 5.0 : Math.max(0.4, Number(((TOTAL_MS - remainingMs) / 1000).toFixed(1)));
    ratePhraseSrs(card.id, ok ? 'mastered' : 'forgot');
    if (ok) sfx.correct();
    else sfx.wrong();

    const nextResults = [...results, { ok, reactionSec }];
    setResults(nextResults);

    stopSpeaking();
    if (idx + 1 >= initialCards.length) {
      setFinished(true);
      addBonusXp(20);
      sfx.complete();
      return;
    }
    setIdx((i) => i + 1);
  };

  if (finished) {
    const okCount = results.filter((r) => r.ok).length;
    const avgSec =
      results.length > 0
        ? (results.reduce((s, r) => s + r.reactionSec, 0) / results.length).toFixed(1)
        : '0.0';

    return (
      <div className="animate-pop bg-white border-2 border-[#FDE68A] rounded-3xl p-6 text-center shadow-sm">
        <div className="flex justify-center">
          <MochiMascot mood={okCount >= Math.ceil(initialCards.length / 2) ? 'cheer' : 'surprised'} size={104} />
        </div>
        <div className="inline-flex items-center gap-1.5 mt-2 bg-[#FEF9C3] text-[#854D0E] text-xs font-black px-3 py-1 rounded-full">
          <Trophy className="w-4 h-4" /> Hoàn thành Thử thách 5s • +20 XP
        </div>
        <h2 className="text-xl font-black text-[#3C3C3C] mt-2">
          Phản xạ nói tiếng Nhật cực đã!
        </h2>

        <div className="grid grid-cols-2 gap-3 mt-5">
          <div className="bg-[#DCFCE7] border border-[#86EFAC] rounded-2xl p-3.5">
            <p className="text-2xl font-black text-[#15803D]">
              {okCount}/{initialCards.length}
            </p>
            <p className="text-xs font-extrabold text-[#166534]">Bật ra kịp</p>
          </div>
          <div className="bg-[#FFF7ED] border border-[#FED7AA] rounded-2xl p-3.5">
            <p className="text-2xl font-black text-[#EA580C]">{avgSec}s</p>
            <p className="text-xs font-extrabold text-[#9A3412]">Tốc độ trung bình</p>
          </div>
        </div>

        <button
          type="button"
          onClick={onExit}
          className="btn-3d-orange w-full mt-6 py-3.5 text-base"
        >
          Quay về trang Ôn tập
        </button>
      </div>
    );
  }

  if (!card) return null;
  const barPct = (remainingMs / TOTAL_MS) * 100;
  const secDisplay = Math.ceil(remainingMs / 1000);
  const urgent = !revealed && secDisplay <= 2;

  return (
    <div className="animate-pop bg-white border-2 border-[#E5E7EB] rounded-3xl p-4 sm:p-6 shadow-sm space-y-4">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-black text-[#EA580C]">
          <Zap className="w-4 h-4 fill-[#FB923C]" />
          <span>
            Phản xạ 5 giây • Câu {idx + 1}/{initialCards.length}
          </span>
        </div>
        <button
          type="button"
          onClick={() => {
            stopSpeaking();
            onExit();
          }}
          aria-label="Thoát thử thách"
          className="w-8 h-8 rounded-full bg-[#F3F4F6] hover:bg-[#E5E7EB] flex items-center justify-center text-[#6B7280]"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* 5-second countdown bar */}
      <div className="flex items-center gap-3">
        <div className="flex-1 h-4 bg-[#E5E7EB] rounded-full overflow-hidden p-0.5 shadow-inner">
          <div
            className={`h-full rounded-full transition-all duration-75 ${
              revealed
                ? 'bg-[#58CC02]'
                : urgent
                ? 'bg-[#EF4444]'
                : barPct <= 60
                ? 'bg-[#F59E0B]'
                : 'bg-[#FF9600]'
            }`}
            style={{ width: `${revealed ? 100 : barPct}%` }}
          />
        </div>

        <span
          className={`w-11 h-11 rounded-2xl flex items-center justify-center font-black text-xl border-b-4 shrink-0 ${
            revealed
              ? 'bg-[#DCFCE7] border-[#86EFAC] text-[#15803D]'
              : urgent
              ? 'bg-[#FEE2E2] border-[#FCA5A5] text-[#DC2626] animate-shake'
              : 'bg-[#FFF4B8] border-[#F5C518] text-[#B45309]'
          }`}
        >
          {revealed ? '✓' : secDisplay}
        </span>
      </div>

      {isStarter && (
        <p className="text-[11px] font-bold text-[#92400E] bg-[#FFFBEB] border border-[#FDE68A] px-3 py-1.5 rounded-xl text-center">
          Chế độ khởi động nhanh từ các mẫu câu sinh tồn Part 1!
        </p>
      )}

      {/* Vietnamese Prompt Card */}
      <div className="bg-[#FFF7ED] border-2 border-[#FED7AA] rounded-3xl p-5 sm:p-6 text-center space-y-2">
        <span className="inline-block text-[11px] font-black uppercase text-[#C2410C] bg-[#FFEDD5] px-2.5 py-0.5 rounded-full">
          Tình huống tiếng Việt • Nói ngay bằng tiếng Nhật!
        </span>
        <p className="text-2xl sm:text-3xl font-black text-[#5C4033] leading-snug pt-1">
          “{card.vi}”
        </p>
        {card.nuance && (
          <p className="text-xs font-bold text-[#9A3412] opacity-85 line-clamp-2">
            Gợi ý ngữ cảnh: {card.nuance}
          </p>
        )}
      </div>

      {/* Reveal vs Stop early button */}
      {!revealed ? (
        <button
          type="button"
          onClick={handleStopAndReveal}
          className="btn-3d-orange w-full py-4 text-base sm:text-lg shadow-md flex items-center justify-center gap-2"
        >
          <Zap className="w-5 h-5 fill-white" />
          Đã bật ra! Xem đáp án
        </button>
      ) : (
        <div className="animate-pop space-y-4">
          <div className="bg-[#F0FDF4] border-2 border-[#86EFAC] rounded-3xl p-5 text-center space-y-2.5">
            <span className="inline-flex items-center gap-1 text-[11px] font-black px-2.5 py-0.5 rounded-full bg-white text-[#15803D] border border-[#BBF7D0]">
              <Clock className="w-3.5 h-3.5" />
              {timedOut
                ? 'Hết 5 giây! Cùng nhắc lại nhé'
                : `Bật ra trong ${((TOTAL_MS - remainingMs) / 1000).toFixed(1)} giây!`}
            </span>

            <JapaneseText
              romaji={card.romaji}
              romajiChunked={card.romajiChunked}
              ja={card.ja}
              preferChunked
              size="xl"
              align="center"
            />

            <div className="flex justify-center pt-1">
              <AudioButtons text={card.ja} idPrefix={`reflex-${card.id}`} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => handleSelfCheck(false)}
              className="btn-3d bg-[#FEE2E2] hover:bg-[#fecaca] text-[#991B1B] border-2 border-[#FCA5A5] border-b-4 rounded-2xl py-3.5 px-3 text-sm font-black flex items-center justify-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" />
              Chưa kịp / Quên
            </button>
            <button
              type="button"
              onClick={() => handleSelfCheck(true)}
              className="btn-3d-green py-3.5 px-3 text-sm flex items-center justify-center gap-1.5"
            >
              <CheckCircle2 className="w-4 h-4" />
              Nói kịp & đúng!
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
