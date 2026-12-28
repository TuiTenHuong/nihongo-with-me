import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Headphones,
  Play,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Trophy,
  Sparkles,
  Subtitles
} from 'lucide-react';
import MochiMascot from '../artwork/MochiMascot.jsx';
import JapaneseText from '../common/JapaneseText.jsx';
import SpeechStudioPanel from '../speech/SpeechStudioPanel.jsx';
import { useApp } from '../../context/AppContext.jsx';
import { speakJapanese, stopSpeaking } from '../../utils/speech.js';
import { fireConfetti } from '../../utils/confetti.js';

export default function ShadowingMode({ conv }) {
  const { recordSpeechMistake, sfx, addBonusXp } = useApp();

  const sentences = useMemo(() => {
    return (conv.lines || []).map((line, i) => {
      if (line.speaker === 'partner') {
        return {
          id: `${conv.id}-sh-${i}`,
          who: conv.partnerName,
          ja: line.ja,
          kana: line.kana,
          romaji: line.romaji,
          romajiChunked: line.romajiChunked,
          vi: line.vi,
          pitchHint: line.pitchHint
        };
      }
      const opt = line.options?.[0] || {};
      return {
        id: `${conv.id}-sh-${i}`,
        who: 'Bạn',
        ja: opt.ja || '',
        kana: opt.kana || '',
        romaji: opt.romaji || '',
        romajiChunked: opt.romajiChunked || '',
        vi: opt.vi || '',
        pitchHint: opt.pitchHint || ''
      };
    });
  }, [conv]);

  const [idx, setIdx] = useState(0);
  const [rate, setRate] = useState(1.0);
  const [autoAdvance, setAutoAdvance] = useState(true);
  const [showVi, setShowVi] = useState(true);
  // phase: 'idle' | 'listening' | 'countdown' | 'repeat' | 'done'
  const [phase, setPhase] = useState('idle');
  const [countdown, setCountdown] = useState(3);

  const timersRef = useRef([]);

  const clearAllTimers = () => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
  };

  useEffect(() => {
    clearAllTimers();
    stopSpeaking();
    setIdx(0);
    setPhase('idle');
    setCountdown(3);
    return () => {
      clearAllTimers();
      stopSpeaking();
    };
  }, [conv.id]);

  const current = sentences[idx];

  const startCountdownAndRepeat = () => {
    clearAllTimers();
    setPhase('countdown');
    setCountdown(3);
    sfx.tick();

    const t1 = setTimeout(() => {
      setCountdown(2);
      sfx.tick();
    }, 1000);
    const t2 = setTimeout(() => {
      setCountdown(1);
      sfx.tick();
    }, 2000);
    const t3 = setTimeout(() => {
      setPhase('repeat');
      sfx.go();

      if (autoAdvance) {
        const t4 = setTimeout(() => {
          if (idx + 1 >= sentences.length) {
            setPhase('done');
            addBonusXp(15);
            sfx.complete();
            fireConfetti();
          } else {
            setIdx((prev) => prev + 1);
            setPhase('idle');
          }
        }, 3500);
        timersRef.current.push(t4);
      }
    }, 3000);

    timersRef.current.push(t1, t2, t3);
  };

  const playSentence = () => {
    if (!current) return;
    clearAllTimers();
    stopSpeaking();
    setPhase('listening');

    const started = speakJapanese(current.ja, {
      rate,
      onEnd: () => startCountdownAndRepeat(),
      onError: () => startCountdownAndRepeat()
    });

    if (!started) {
      startCountdownAndRepeat();
    }
  };

  if (phase === 'done') {
    return (
      <div className="animate-pop bg-white border-2 border-[#86EFAC] rounded-3xl p-6 text-center shadow-sm">
        <div className="flex justify-center">
          <MochiMascot mood="cheer" size={108} />
        </div>
        <div className="inline-flex items-center gap-1.5 mt-2 bg-[#DCFCE7] text-[#15803D] text-xs font-black px-3 py-1 rounded-full">
          <Trophy className="w-4 h-4" /> Hoàn thành Shadowing • +15 XP
        </div>
        <h3 className="text-xl font-black text-[#3C3C3C] mt-2">
          Tuyệt vời! Cơ miệng bạn đã quen ngữ điệu câu rồi đấy!
        </h3>
        <p className="text-xs sm:text-sm font-bold text-[#78716C] mt-1">
          Mẹo: Lặp lại Shadowing ở tốc độ 0.75x rồi nâng lên 1.0x mỗi ngày 3 phút.
        </p>
        <button
          type="button"
          onClick={() => {
            sfx.click();
            setIdx(0);
            setPhase('idle');
          }}
          className="btn-3d-green mt-5 px-6 py-3 text-sm inline-flex items-center gap-2"
        >
          <RotateCcw className="w-4 h-4" /> Nhại lại từ câu 1
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white border-2 border-[#E5E7EB] rounded-3xl overflow-hidden shadow-sm">
      {/* Top control bar */}
      <div className="bg-[#0EA5E9] text-white p-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Headphones className="w-5 h-5" />
          <div>
            <h2 className="text-base font-black leading-tight">Chế độ Shadowing (Nhại theo)</h2>
            <p className="text-[11px] font-bold text-white/90">
              Nghe mẫu → Đếm ngược 3 giây → Nhại theo đúng nhịp!
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              sfx.click();
              setShowVi((v) => !v);
            }}
            aria-pressed={showVi}
            className={`btn-3d inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-black border-b-2 ${
              showVi ? 'bg-white text-[#0369A1] border-black/15' : 'bg-white/20 text-white border-black/15'
            }`}
          >
            <Subtitles className="w-3.5 h-3.5" />
            {showVi ? 'TV' : 'Ẩn TV'}
          </button>
          <span className="text-xs font-black bg-white/25 px-3 py-1 rounded-full">
            Câu {idx + 1} / {sentences.length}
          </span>
        </div>
      </div>

      {/* Progress dots */}
      <div className="px-4 pt-3 flex gap-1.5">
        {sentences.map((s, i) => (
          <div
            key={s.id}
            className={`h-2 flex-1 rounded-full transition-colors ${
              i < idx ? 'bg-[#58CC02]' : i === idx ? 'bg-[#0EA5E9]' : 'bg-[#E5E7EB]'
            }`}
          />
        ))}
      </div>

      {/* Settings row */}
      <div className="px-4 pt-3 flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex bg-[#F1F5EE] p-1 rounded-xl border border-[#DCE5D5]">
          {[0.75, 1.0].map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => {
                sfx.click();
                setRate(r);
              }}
              className={`px-3 py-1 rounded-lg text-xs font-black transition-all ${
                rate === r ? 'bg-white text-[#0284C7] shadow-sm' : 'text-[#6B7280]'
              }`}
            >
              {r === 0.75 ? '🐢 0.75x Chậm' : '🔊 1.0x Chuẩn'}
            </button>
          ))}
        </div>

        <label className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#4B5563] cursor-pointer">
          <input
            type="checkbox"
            checked={autoAdvance}
            onChange={(e) => setAutoAdvance(e.target.checked)}
            className="w-4 h-4 accent-[#58CC02] rounded"
          />
          Tự chuyển câu sau khi nhại
        </label>
      </div>

      {/* Main Shadowing Stage */}
      {current && (
        <div className="p-5 sm:p-6 text-center space-y-4">
          <span className="inline-block text-[11px] font-black uppercase bg-[#F3F4F6] text-[#4B5563] px-3 py-1 rounded-full">
            Vai: {current.who}
          </span>

          <div className="bg-[#FFFDF5] border-2 border-[#FDE68A] rounded-3xl p-5 space-y-2">
            <JapaneseText
              romaji={current.romaji}
              romajiChunked={current.romajiChunked}
              ja={current.ja}
              size="xl"
              align="center"
              showChunkToggle
              particleChunked
            />
            {showVi && (
              <p className="text-sm font-extrabold text-[#15803D]">{current.vi}</p>
            )}
            {current.pitchHint && (
              <p className="text-xs font-bold text-[#92400E] flex items-center justify-center gap-1 pt-1">
                <Sparkles className="w-3.5 h-3.5 shrink-0" />
                {current.pitchHint}
              </p>
            )}
          </div>

          {/* Animated Phase Indicator */}
          <div className="min-h-[104px] flex flex-col items-center justify-center">
            {phase === 'idle' && (
              <button
                type="button"
                onClick={playSentence}
                className="btn-3d-green px-8 py-4 text-base inline-flex items-center gap-2 shadow-md"
              >
                <Play className="w-5 h-5 fill-current" />
                Nghe & Bắt đầu đếm ngược 3s
              </button>
            )}

            {phase === 'listening' && (
              <div className="animate-pop flex flex-col items-center gap-2">
                <div className="w-16 h-16 rounded-full bg-[#E0F2FE] border-4 border-[#0EA5E9] flex items-center justify-center text-[#0284C7] animate-pulse">
                  <Headphones className="w-8 h-8" />
                </div>
                <p className="text-sm font-black text-[#0284C7]">Đang đọc câu mẫu... Chú ý ngữ điệu!</p>
              </div>
            )}

            {phase === 'countdown' && (
              <div className="animate-pop flex flex-col items-center gap-2">
                <div
                  key={countdown}
                  className="animate-pop w-20 h-20 rounded-full bg-[#FFF4B8] border-[5px] border-[#F59E0B] flex items-center justify-center text-4xl font-black text-[#B45309] shadow-md"
                >
                  {countdown}
                </div>
                <p className="text-sm font-black text-[#B45309]">Chuẩn bị hít hơi & nhại theo...</p>
              </div>
            )}

            {phase === 'repeat' && (
              <div className="animate-pop w-full max-w-sm flex flex-col items-center gap-2">
                <div className="bg-[#DCFCE7] border-2 border-[#22C55E] rounded-2xl px-5 py-3 text-[#15803D] font-black text-base animate-bounce-soft">
                  🎙️ ĐẾN LƯỢT BẠN NHẠI THEO!
                </div>
                <button
                  type="button"
                  onClick={playSentence}
                  className="text-xs font-extrabold text-[#0284C7] hover:underline inline-flex items-center gap-1"
                >
                  <RotateCcw className="w-3.5 h-3.5" /> Nghe & nhại lại câu này
                </button>
              </div>
            )}
          </div>

          {/* Speech Engine Pro Studio Check (Waveform + Self-Playback + 3-color Fuzzy) */}
          <div className="text-left max-w-md mx-auto pt-1">
            <SpeechStudioPanel
              target={current}
              idPrefix={`sh-pro-${current.id}`}
              compact
              onScored={(res) => {
                const hasWeak = (res.chunks || []).some(
                  (c) => c.status === 'close' || c.status === 'retry'
                );
                if (res.score < 75 || hasWeak) {
                  recordSpeechMistake({
                    id: `sh-${current.id}`,
                    ...current,
                    partNumber: conv.levelOrder || 1,
                    source: 'shadowing'
                  });
                }
              }}
            />
          </div>

          {/* Step navigation */}
          <div className="flex items-center justify-between pt-2 border-t border-[#F1F5F9]">
            <button
              type="button"
              disabled={idx === 0}
              onClick={() => {
                clearAllTimers();
                stopSpeaking();
                sfx.click();
                setIdx((i) => Math.max(0, i - 1));
                setPhase('idle');
              }}
              className={`btn-3d-white px-3.5 py-2 text-xs flex items-center gap-1 ${
                idx === 0 ? 'opacity-40 cursor-not-allowed' : ''
              }`}
            >
              <ChevronLeft className="w-4 h-4" /> Câu trước
            </button>

            <button
              type="button"
              onClick={() => {
                clearAllTimers();
                stopSpeaking();
                sfx.click();
                if (idx + 1 >= sentences.length) {
                  setPhase('done');
                  addBonusXp(15);
                  sfx.complete();
                  fireConfetti();
                } else {
                  setIdx((i) => i + 1);
                  setPhase('idle');
                }
              }}
              className="btn-3d-white px-3.5 py-2 text-xs flex items-center gap-1 text-[#0284C7] border-[#BAE6FD]"
            >
              {idx + 1 >= sentences.length ? 'Hoàn thành' : 'Câu tiếp'}
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
