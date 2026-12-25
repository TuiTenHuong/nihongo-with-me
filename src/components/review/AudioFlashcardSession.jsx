import React, { useEffect, useState } from 'react';
import {
  Headphones,
  Clock,
  RotateCw,
  X,
  Trophy,
  Sparkles
} from 'lucide-react';
import MochiMascot from '../artwork/MochiMascot.jsx';
import AudioButtons from '../common/AudioButtons.jsx';
import JapaneseText from '../common/JapaneseText.jsx';
import { useApp } from '../../context/AppContext.jsx';
import { stopSpeaking } from '../../utils/speech.js';

function formatClock(sec) {
  const s = Math.max(0, sec);
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, '0')}`;
}

export default function AudioFlashcardSession({ initialCards = [], isStarter, onExit }) {
  const { speak, ratePhraseSrs, addBonusXp, sfx } = useApp();

  const [queue, setQueue] = useState(initialCards);
  const [idx, setIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(180); // 3 minutes
  const [stats, setStats] = useState({ forgot: 0, hesitant: 0, mastered: 0 });
  const [finished, setFinished] = useState(false);

  const card = queue[idx];

  // 3-minute session countdown
  useEffect(() => {
    if (finished) return;
    const timer = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(timer);
          setFinished(true);
          addBonusXp(20);
          sfx.complete();
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finished]);

  // Auto-play audio on card load (audio-first!)
  useEffect(() => {
    if (finished || !card) return;
    const t = setTimeout(() => {
      speak(card.ja, 1.0, `srs-fc-${card.id}-1x`);
    }, 220);
    return () => {
      clearTimeout(t);
      stopSpeaking();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx, card?.id, finished]);

  const handleRate = (rating) => {
    if (!card) return;
    ratePhraseSrs(card.id, rating);
    setStats((prev) => ({ ...prev, [rating]: prev[rating] + 1 }));

    if (rating === 'forgot') {
      sfx.wrong();
      // Re-queue once in this session so learner recalls it before finishing
      if (queue.length < initialCards.length + 3) {
        setQueue((prev) => [...prev, { ...card, _retry: true }]);
      }
    } else if (rating === 'hesitant') {
      sfx.click();
    } else {
      sfx.correct();
    }

    if (idx + 1 >= queue.length) {
      setFinished(true);
      addBonusXp(20);
      sfx.complete();
      return;
    }

    setFlipped(false);
    setIdx((i) => i + 1);
  };

  if (finished) {
    return (
      <div className="animate-pop bg-white border-2 border-[#86EFAC] rounded-3xl p-6 text-center shadow-sm">
        <div className="flex justify-center">
          <MochiMascot mood="cheer" size={104} />
        </div>
        <div className="inline-flex items-center gap-1.5 mt-2 bg-[#DCFCE7] text-[#15803D] text-xs font-black px-3 py-1 rounded-full">
          <Trophy className="w-4 h-4" /> Hoàn thành Flashcard âm thanh • +20 XP
        </div>
        <h2 className="text-xl font-black text-[#3C3C3C] mt-2">
          Đôi tai tiếng Nhật của bạn vừa bén hơn nhiều đấy!
        </h2>

        <div className="grid grid-cols-3 gap-2.5 mt-5">
          <div className="bg-[#FEE2E2] border border-[#FCA5A5] rounded-2xl p-3">
            <p className="text-xl font-black text-[#B91C1C]">{stats.forgot}</p>
            <p className="text-[11px] font-extrabold text-[#991B1B]">Quên (10p)</p>
          </div>
          <div className="bg-[#FEF3C7] border border-[#FCD34D] rounded-2xl p-3">
            <p className="text-xl font-black text-[#B45309]">{stats.hesitant}</p>
            <p className="text-[11px] font-extrabold text-[#92400E]">Hơi khựng</p>
          </div>
          <div className="bg-[#DCFCE7] border border-[#86EFAC] rounded-2xl p-3">
            <p className="text-xl font-black text-[#15803D]">{stats.mastered}</p>
            <p className="text-[11px] font-extrabold text-[#166534]">Thuộc lòng</p>
          </div>
        </div>

        <button
          type="button"
          onClick={onExit}
          className="btn-3d-green w-full mt-6 py-3.5 text-base"
        >
          Quay về trang Ôn tập
        </button>
      </div>
    );
  }

  if (!card) return null;
  const pct = Math.min(100, Math.round((idx / Math.max(1, queue.length)) * 100));

  return (
    <div className="animate-pop bg-white border-2 border-[#E5E7EB] rounded-3xl p-4 sm:p-6 shadow-sm space-y-4">
      {/* Top Bar */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-black text-[#0284C7]">
          <Headphones className="w-4 h-4" />
          <span>
            Thẻ {idx + 1}/{queue.length}
            {card._retry ? ' • Nhắc lại' : ''}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 bg-[#E0F2FE] text-[#0369A1] text-xs font-black px-2.5 py-1 rounded-full">
            <Clock className="w-3.5 h-3.5" /> {formatClock(secondsLeft)}
          </span>
          <button
            type="button"
            onClick={() => {
              stopSpeaking();
              onExit();
            }}
            aria-label="Thoát phiên ôn"
            className="w-8 h-8 rounded-full bg-[#F3F4F6] hover:bg-[#E5E7EB] flex items-center justify-center text-[#6B7280]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="w-full h-2.5 bg-[#E5E7EB] rounded-full overflow-hidden">
        <div
          className="h-full bg-[#0EA5E9] rounded-full transition-all duration-300"
          style={{ width: `${Math.max(pct, 6)}%` }}
        />
      </div>

      {isStarter && (
        <p className="text-[11px] font-bold text-[#92400E] bg-[#FFFBEB] border border-[#FDE68A] px-3 py-1.5 rounded-xl text-center">
          Bạn chưa học xong bài đầu nên MochiGo nạp sẵn các câu sinh tồn Part 1 để bạn luyện ngay!
        </p>
      )}

      {/* Audio-First Card */}
      {!flipped ? (
        <div className="bg-[#EEF9FF] border-2 border-[#BAE6FD] border-b-[6px] rounded-3xl p-6 sm:p-8 text-center space-y-5">
          <div className="flex justify-center">
            <MochiMascot mood="happy" size={82} />
          </div>
          <div>
            <p className="text-xs font-black uppercase tracking-wider text-[#0284C7]">
              Chỉ nghe âm thanh • Tự nghĩ nghĩa
            </p>
            <p className="text-sm font-bold text-[#475569] mt-1">
              Nghe kỹ câu tiếng Nhật, nhẩm lại nghĩa tiếng Việt và đọc theo nhé!
            </p>
          </div>

          <AudioButtons text={card.ja} idPrefix={`srs-fc-${card.id}`} size="lg" />

          <button
            type="button"
            onClick={() => {
              sfx.click();
              setFlipped(true);
            }}
            className="btn-3d-yellow w-full sm:w-auto px-8 py-3.5 text-base inline-flex items-center justify-center gap-2"
          >
            <RotateCw className="w-5 h-5" />
            Lật thẻ & Chấm mức độ nhớ
          </button>
        </div>
      ) : (
        <div className="animate-pop space-y-4">
          <div className="bg-[#FFFDF5] border-2 border-[#58CC02] border-b-[6px] rounded-3xl p-5 sm:p-6 text-center space-y-3">
            <span className="inline-block text-[11px] font-black uppercase bg-[#DCFCE7] text-[#15803D] px-2.5 py-0.5 rounded-full">
              Part {card.partNumber} • Đáp án
            </span>

            <JapaneseText
              romaji={card.romaji}
              romajiChunked={card.romajiChunked}
              ja={card.ja}
              preferChunked
              size="xl"
              align="center"
            />

            <p className="text-xl font-black text-[#15803D]">{card.vi}</p>

            {card.nuance && (
              <div className="bg-[#FFFBEB] border border-[#FDE68A] rounded-2xl p-3 text-left flex items-start gap-2">
                <Sparkles className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
                <p className="text-xs font-bold text-[#78350F] leading-relaxed">{card.nuance}</p>
              </div>
            )}

            <div className="flex justify-center pt-1">
              <AudioButtons text={card.ja} idPrefix={`srs-fc-back-${card.id}`} />
            </div>
          </div>

          <p className="text-xs font-black text-center text-[#6B7280]">
            Bạn nhớ câu này ở mức nào? (SRS sẽ tự lên lịch nhắc ôn lại)
          </p>

          {/* 3 SRS Rating Buttons */}
          <div className="grid grid-cols-3 gap-2.5">
            <button
              type="button"
              onClick={() => handleRate('forgot')}
              className="btn-3d bg-[#FEE2E2] hover:bg-[#fecaca] text-[#991B1B] border-2 border-[#FCA5A5] border-b-4 rounded-2xl p-3 text-center"
            >
              <span className="block text-base sm:text-lg font-black">😵 Quên</span>
              <span className="block text-[10px] font-extrabold opacity-85 mt-0.5">
                Ôn lại 10 phút
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleRate('hesitant')}
              className="btn-3d bg-[#FEF3C7] hover:bg-[#fde68a] text-[#92400E] border-2 border-[#FCD34D] border-b-4 rounded-2xl p-3 text-center"
            >
              <span className="block text-base sm:text-lg font-black">🤔 Hơi khựng</span>
              <span className="block text-[10px] font-extrabold opacity-85 mt-0.5">
                Sau 1 ngày
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleRate('mastered')}
              className="btn-3d bg-[#DCFCE7] hover:bg-[#bbf7d0] text-[#14532D] border-2 border-[#86EFAC] border-b-4 rounded-2xl p-3 text-center"
            >
              <span className="block text-base sm:text-lg font-black">😎 Thuộc lòng</span>
              <span className="block text-[10px] font-extrabold opacity-85 mt-0.5">
                Sau 3+ ngày
              </span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
