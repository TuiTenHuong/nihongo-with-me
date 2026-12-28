import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Zap,
  Clock,
  Heart,
  Trophy,
  RotateCcw,
  X,
  Flame,
  Sparkles,
  Volume2
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import MochiMascot from '../artwork/MochiMascot.jsx';
import JapaneseText from '../common/JapaneseText.jsx';
import { useApp } from '../../context/AppContext.jsx';
import { stopSpeaking } from '../../utils/speech.js';
import { fireConfetti } from '../../utils/confetti.js';

const BOARD_SIZE = 5;
const RELAXED_GOAL = 15;
const CHALLENGE_SECONDS = 60;

function shuffle(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function buildInitialBoard(pool) {
  const shuffled = shuffle(pool);
  const initial = shuffled.slice(0, Math.min(BOARD_SIZE, shuffled.length));
  const queue = shuffled.slice(initial.length);

  const leftSlots = initial.map((p) => ({ slotKey: `${p.id}-L-${Math.random()}`, phrase: p }));
  let rightSlots = shuffle(initial).map((p) => ({ slotKey: `${p.id}-R-${Math.random()}`, phrase: p }));

  // Avoid trivial all-same-row alignment on start
  if (
    leftSlots.length >= 2 &&
    rightSlots.every((r, i) => r.phrase.id === leftSlots[i].phrase.id)
  ) {
    [rightSlots[0], rightSlots[1]] = [rightSlots[1], rightSlots[0]];
  }

  return { leftSlots, rightSlots, queue };
}

export default function MatchMadnessSession({ pool = [], onExit }) {
  const {
    progress,
    speak,
    sfx,
    addBonusXp,
    recordPhraseMistake,
    saveMatchBestScore,
    showToast
  } = useApp();

  // mode: null (picker) | 'relaxed' | 'timed60'
  const [mode, setMode] = useState(null);
  const [leftSlots, setLeftSlots] = useState([]);
  const [rightSlots, setRightSlots] = useState([]);
  const [queue, setQueue] = useState([]);
  const [selectedLeft, setSelectedLeft] = useState(null); // slotIndex
  const [selectedRight, setSelectedRight] = useState(null); // slotIndex
  const [flashingMatch, setFlashingMatch] = useState(null); // { leftIdx, rightIdx }
  const [wrongPair, setWrongPair] = useState(null); // { leftIdx, rightIdx }
  const [clearingLeft, setClearingLeft] = useState([]); // indices awaiting refill
  const [clearingRight, setClearingRight] = useState([]);
  const [combo, setCombo] = useState(0);
  const [bestCombo, setBestCombo] = useState(0);
  const [matchedCount, setMatchedCount] = useState(0);
  const [score, setScore] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(CHALLENGE_SECONDS);
  const [isNewRecord, setIsNewRecord] = useState(false);
  const [finished, setFinished] = useState(false);

  const timersRef = useRef([]);
  const clearingPairBufferRef = useRef({ left: [], right: [] });

  const safePool = useMemo(() => {
    const unique = new Map();
    for (const p of pool) {
      if (p?.id && p?.vi && (p?.ja || p?.romaji)) unique.set(p.id, p);
    }
    return Array.from(unique.values());
  }, [pool]);

  const clearTimers = () => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => {
      clearTimers();
      stopSpeaking();
    };
  }, []);

  // Start selected game mode
  const startGame = (nextMode) => {
    if (safePool.length < 3) {
      showToast('Chưa đủ mẫu câu để chơi ghép đôi.', 'warning');
      return;
    }
    clearTimers();
    stopSpeaking();
    sfx.go();

    const { leftSlots: l, rightSlots: r, queue: q } = buildInitialBoard(safePool);
    setMode(nextMode);
    setLeftSlots(l);
    setRightSlots(r);
    setQueue(q);
    setSelectedLeft(null);
    setSelectedRight(null);
    setFlashingMatch(null);
    setWrongPair(null);
    setClearingLeft([]);
    setClearingRight([]);
    clearingPairBufferRef.current = { left: [], right: [] };
    setCombo(0);
    setBestCombo(0);
    setMatchedCount(0);
    setScore(0);
    setSecondsLeft(CHALLENGE_SECONDS);
    setIsNewRecord(false);
    setFinished(false);
  };

  const finishGame = (finalScore, finalMode) => {
    clearTimers();
    stopSpeaking();
    setFinished(true);
    if (finalMode === 'timed60') {
      const prevBest = progress.matchBestScore || 0;
      if (finalScore > prevBest) {
        saveMatchBestScore(finalScore);
        setIsNewRecord(true);
      }
      addBonusXp(30);
    } else {
      addBonusXp(25);
    }
    sfx.complete();
    fireConfetti({ particleCount: 80, spread: 74 });
  };

  // 60-second challenge timer
  useEffect(() => {
    if (mode !== 'timed60' || finished) return undefined;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        if (prev <= 6) {
          sfx.tick();
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode, finished]);

  useEffect(() => {
    if (mode === 'timed60' && secondsLeft === 0 && !finished) {
      finishGame(score, 'timed60');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [secondsLeft, mode, finished]);

  // Refill cleared pairs smoothly whenever 2 pairs have been cleared (or board drops below 4 pairs)
  const refillClearedSlots = (lIdxs, rIdxs) => {
    if (!lIdxs.length || !rIdxs.length) return;
    setQueue((prevQueue) => {
      // Recycle pool if we run out of unseen cards in 60s mode
      let nextQueue = [...prevQueue];
      const activeIds = new Set(
        leftSlots
          .filter((s, i) => s && !lIdxs.includes(i))
          .map((s) => s.phrase.id)
      );

      while (nextQueue.length < lIdxs.length) {
        const refillCandidates = shuffle(
          safePool.filter((p) => !activeIds.has(p.id) && !nextQueue.some((q) => q.id === p.id))
        );
        if (refillCandidates.length === 0) break;
        nextQueue.push(...refillCandidates);
      }

      const fresh = nextQueue.splice(0, Math.min(lIdxs.length, nextQueue.length));
      if (!fresh.length) return prevQueue;

      let freshRight = shuffle(fresh);
      // Prevent trivial row alignment when refilling 2 pairs
      if (
        fresh.length >= 2 &&
        fresh.every((f, i) => freshRight[i].id === f.id)
      ) {
        [freshRight[0], freshRight[1]] = [freshRight[1], freshRight[0]];
      }

      const ts = Date.now();
      setLeftSlots((prevL) => {
        const copy = [...prevL];
        lIdxs.forEach((slotIdx, i) => {
          copy[slotIdx] = fresh[i]
            ? { slotKey: `${fresh[i].id}-L-${ts}-${i}`, phrase: fresh[i] }
            : null;
        });
        return copy;
      });
      setRightSlots((prevR) => {
        const copy = [...prevR];
        rIdxs.forEach((slotIdx, i) => {
          copy[slotIdx] = freshRight[i]
            ? { slotKey: `${freshRight[i].id}-R-${ts}-${i}`, phrase: freshRight[i] }
            : null;
        });
        return copy;
      });
      setClearingLeft((prev) => prev.filter((i) => !lIdxs.includes(i)));
      setClearingRight((prev) => prev.filter((i) => !rIdxs.includes(i)));
      return nextQueue;
    });
  };

  const evaluatePair = (lIdx, rIdx) => {
    const lItem = leftSlots[lIdx];
    const rItem = rightSlots[rIdx];
    if (!lItem || !rItem) return;

    if (lItem.phrase.id === rItem.phrase.id) {
      // CORRECT MATCH!
      const nextCombo = combo + 1;
      const gain = 10 + Math.min(20, (nextCombo - 1) * 2);
      const nextScore = score + gain;
      const nextMatched = matchedCount + 1;

      setCombo(nextCombo);
      setBestCombo((b) => Math.max(b, nextCombo));
      setScore(nextScore);
      setMatchedCount(nextMatched);
      setFlashingMatch({ leftIdx: lIdx, rightIdx: rIdx });
      setSelectedLeft(null);
      setSelectedRight(null);
      sfx.correct(nextCombo);

      const t1 = setTimeout(() => {
        setFlashingMatch(null);
        setClearingLeft((prev) => [...prev, lIdx]);
        setClearingRight((prev) => [...prev, rIdx]);

        // Clear slot visually first
        setLeftSlots((prev) => prev.map((s, i) => (i === lIdx ? null : s)));
        setRightSlots((prev) => prev.map((s, i) => (i === rIdx ? null : s)));

        if (mode === 'relaxed' && nextMatched >= RELAXED_GOAL) {
          finishGame(nextScore, 'relaxed');
          return;
        }

        const buf = clearingPairBufferRef.current;
        buf.left.push(lIdx);
        buf.right.push(rIdx);

        if (buf.left.length >= 2) {
          const batchL = buf.left.splice(0, 2);
          const batchR = buf.right.splice(0, 2);
          const tRefill = setTimeout(() => {
            refillClearedSlots(batchL, batchR);
          }, 120);
          timersRef.current.push(tRefill);
        }
      }, 260);
      timersRef.current.push(t1);
    } else {
      // WRONG MATCH — gentle red shake, no lives lost, auto-log to Sổ lỗi sai
      setCombo(0);
      setWrongPair({ leftIdx: lIdx, rightIdx: rIdx });
      setSelectedLeft(null);
      setSelectedRight(null);
      sfx.wrong();
      recordPhraseMistake([lItem.phrase.id], 'match');

      const t = setTimeout(() => {
        setWrongPair(null);
      }, 380);
      timersRef.current.push(t);
    }
  };

  const handlePickLeft = (idx) => {
    const slot = leftSlots[idx];
    if (!slot || flashingMatch || clearingLeft.includes(idx)) return;

    // Immediately read Japanese pronunciation aloud!
    speak(slot.phrase.ja, 1.0, `mm-${slot.phrase.id}`);
    setWrongPair(null);

    if (selectedLeft === idx) {
      setSelectedLeft(null);
      return;
    }

    setSelectedLeft(idx);
    if (selectedRight !== null) {
      evaluatePair(idx, selectedRight);
    }
  };

  const handlePickRight = (idx) => {
    const slot = rightSlots[idx];
    if (!slot || flashingMatch || clearingRight.includes(idx)) return;

    sfx.click();
    setWrongPair(null);

    if (selectedRight === idx) {
      setSelectedRight(null);
      return;
    }

    setSelectedRight(idx);
    if (selectedLeft !== null) {
      evaluatePair(selectedLeft, idx);
    }
  };

  // Mode Picker Screen
  if (!mode) {
    return (
      <div className="animate-pop bg-white border-2 border-[#E5E7EB] rounded-3xl p-5 sm:p-6 shadow-sm space-y-5">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-3 min-w-0">
            <MochiMascot mood="cheer" size={68} className="shrink-0" />
            <div className="min-w-0">
              <h2 className="text-lg sm:text-xl font-black text-[#3C3C3C] leading-tight">
                Ghép đôi phản xạ
              </h2>
              <p className="text-xs font-bold text-[#78716C] mt-0.5">
                Chạm thẻ tiếng Nhật tự phát âm • Ghép đúng tăng Combo!
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onExit}
            aria-label="Đóng trò chơi"
            className="w-8 h-8 rounded-full bg-[#F3F4F6] hover:bg-[#E5E7EB] flex items-center justify-center text-[#6B7280] shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {(progress.matchBestScore || 0) > 0 && (
          <div className="bg-[#FEFCE8] border border-[#FDE047] rounded-2xl px-4 py-2.5 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-black text-[#A16207]">
              <Trophy className="w-4 h-4 text-[#EAB308]" /> Kỷ lục 60 giây của bạn
            </span>
            <span className="text-base font-black text-[#854D0E]">
              {progress.matchBestScore} điểm
            </span>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => startGame('relaxed')}
            className="btn-3d bg-[#F0FDF4] hover:bg-[#dcfce7] border-2 border-[#86EFAC] border-b-[5px] rounded-3xl p-5 text-left space-y-2"
          >
            <div className="flex items-center justify-between">
              <span className="w-11 h-11 rounded-2xl bg-[#58CC02] text-white flex items-center justify-center">
                <Heart className="w-5 h-5 fill-white" />
              </span>
              <span className="text-[10px] font-black bg-white text-[#15803D] px-2.5 py-1 rounded-full border border-[#BBF7D0]">
                +25 XP
              </span>
            </div>
            <h3 className="text-base font-black text-[#14532D]">Thư giãn</h3>
            <p className="text-xs font-bold text-[#166534]/85 leading-relaxed">
              Không giới hạn thời gian. Ghép nhẹ nhàng {RELAXED_GOAL} cặp câu theo nhịp của bạn.
            </p>
          </button>

          <button
            type="button"
            onClick={() => startGame('timed60')}
            className="btn-3d bg-[#FFF7ED] hover:bg-[#ffedd5] border-2 border-[#FDBA74] border-b-[5px] rounded-3xl p-5 text-left space-y-2"
          >
            <div className="flex items-center justify-between">
              <span className="w-11 h-11 rounded-2xl bg-[#FF9600] text-white flex items-center justify-center">
                <Zap className="w-5 h-5 fill-white" />
              </span>
              <span className="text-[10px] font-black bg-white text-[#C2410C] px-2.5 py-1 rounded-full border border-[#FED7AA]">
                +30 XP • Kỷ lục
              </span>
            </div>
            <h3 className="text-base font-black text-[#7C2D12]">Thử thách 60 giây</h3>
            <p className="text-xs font-bold text-[#9A3412]/85 leading-relaxed">
              Đua tốc độ 60 giây, nhân điểm theo chuỗi Combo và phá kỷ lục cá nhân!
            </p>
          </button>
        </div>
      </div>
    );
  }

  // Finish Screen
  if (finished) {
    return (
      <div className="animate-pop bg-white border-2 border-[#86EFAC] rounded-3xl p-6 text-center shadow-sm space-y-4">
        <div className="flex justify-center">
          <MochiMascot mood="cheer" size={108} />
        </div>

        <div className="inline-flex items-center gap-1.5 bg-[#DCFCE7] text-[#15803D] text-xs font-black px-3.5 py-1 rounded-full">
          {isNewRecord ? (
            <>
              <Sparkles className="w-4 h-4 text-[#EAB308]" /> Kỷ lục mới! +{mode === 'timed60' ? 30 : 25} XP
            </>
          ) : (
            <>
              <Trophy className="w-4 h-4" /> Hoàn thành! +{mode === 'timed60' ? 30 : 25} XP
            </>
          )}
        </div>

        <h2 className="text-xl sm:text-2xl font-black text-[#3C3C3C]">
          {progress.nickname
            ? `Phản xạ đỉnh lắm, ${progress.nickname}!`
            : 'Phản xạ ghép đôi đỉnh quá!'}
        </h2>

        <div className="grid grid-cols-3 gap-2.5">
          <div className="bg-[#FEFCE8] border border-[#FDE047] rounded-2xl p-3">
            <p className="text-2xl font-black text-[#CA8A04]">{score}</p>
            <p className="text-[10px] font-extrabold text-[#854D0E]">Điểm số</p>
          </div>
          <div className="bg-[#F0FDF4] border border-[#86EFAC] rounded-2xl p-3">
            <p className="text-2xl font-black text-[#16A34A]">{matchedCount}</p>
            <p className="text-[10px] font-extrabold text-[#166534]">Cặp đúng</p>
          </div>
          <div className="bg-[#FFF7ED] border border-[#FDBA74] rounded-2xl p-3">
            <p className="text-2xl font-black text-[#EA580C]">{bestCombo}x</p>
            <p className="text-[10px] font-extrabold text-[#9A3412]">Combo max</p>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-2.5 pt-2">
          <button
            type="button"
            onClick={() => startGame(mode)}
            className="btn-3d-orange flex-1 py-3.5 text-sm flex items-center justify-center gap-1.5"
          >
            <RotateCcw className="w-4 h-4" /> Chơi lại ngay
          </button>
          <button
            type="button"
            onClick={onExit}
            className="btn-3d-green flex-1 py-3.5 text-sm"
          >
            Quay về Ôn tập
          </button>
        </div>
      </div>
    );
  }

  // Active 2-column Match Madness Board
  const timePct = (secondsLeft / CHALLENGE_SECONDS) * 100;
  const relaxedPct = Math.min(100, (matchedCount / RELAXED_GOAL) * 100);

  return (
    <div className="bg-white border-2 border-[#E5E7EB] rounded-3xl p-3.5 sm:p-5 shadow-sm space-y-3.5">
      {/* Top Status Bar */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          {mode === 'timed60' ? (
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-black shrink-0 ${
                secondsLeft <= 10
                  ? 'bg-[#FEE2E2] text-[#DC2626] animate-pulse'
                  : 'bg-[#FFF7ED] text-[#C2410C]'
              }`}
            >
              <Clock className="w-3.5 h-3.5" /> {secondsLeft}s
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-black bg-[#DCFCE7] text-[#15803D] shrink-0">
              {matchedCount}/{RELAXED_GOAL} cặp
            </span>
          )}

          <span className="text-sm font-black text-[#854D0E] bg-[#FEFCE8] border border-[#FEF08A] px-2.5 py-1 rounded-full shrink-0">
            {score} đ
          </span>

          <AnimatePresence>
            {combo >= 2 && (
              <motion.span
                key={combo}
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.7, opacity: 0 }}
                className="inline-flex items-center gap-0.5 text-xs font-black text-[#EA580C] bg-[#FFEDD5] px-2 py-0.5 rounded-full shrink-0"
              >
                <Flame className="w-3.5 h-3.5 fill-[#FB923C]" />
                {combo}x
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <button
          type="button"
          onClick={() => {
            clearTimers();
            stopSpeaking();
            onExit();
          }}
          aria-label="Thoát mini-game"
          className="w-8 h-8 rounded-full bg-[#F3F4F6] hover:bg-[#E5E7EB] flex items-center justify-center text-[#6B7280] shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Progress / Timer Bar */}
      <div className="w-full h-3 bg-[#E5E7EB] rounded-full overflow-hidden p-0.5">
        <div
          className={`h-full rounded-full transition-all duration-300 ${
            mode === 'timed60'
              ? secondsLeft <= 10
                ? 'bg-[#EF4444]'
                : 'bg-[#FF9600]'
              : 'bg-[#58CC02]'
          }`}
          style={{ width: `${mode === 'timed60' ? timePct : relaxedPct}%` }}
        />
      </div>

      <p className="text-[11px] font-bold text-[#78716C] text-center flex items-center justify-center gap-1">
        <Volume2 className="w-3.5 h-3.5 text-[#0EA5E9]" />
        Chạm thẻ tiếng Nhật (tự đọc âm) rồi ghép với nghĩa tiếng Việt tương ứng!
      </p>

      {/* Symmetric 2-Column Matching Grid (5 pairs) */}
      <div className="grid grid-cols-2 gap-2 sm:gap-3">
        {/* Column Headers */}
        <span className="text-[10px] font-black uppercase tracking-wider text-center text-[#0369A1]">
          Tiếng Nhật
        </span>
        <span className="text-[10px] font-black uppercase tracking-wider text-center text-[#15803D]">
          Nghĩa tiếng Việt
        </span>

        {/* 5 Rows */}
        {Array.from({ length: Math.max(leftSlots.length, rightSlots.length) }).map((_, idx) => {
          const lSlot = leftSlots[idx];
          const rSlot = rightSlots[idx];

          const isLSelected = selectedLeft === idx;
          const isRSelected = selectedRight === idx;
          const isLFlash = flashingMatch?.leftIdx === idx;
          const isRFlash = flashingMatch?.rightIdx === idx;
          const isLWrong = wrongPair?.leftIdx === idx;
          const isRWrong = wrongPair?.rightIdx === idx;

          const leftClass = isLFlash
            ? 'bg-[#DCFCE7] border-[#22C55E] text-[#14532D] scale-[1.03]'
            : isLWrong
            ? 'bg-[#FEE2E2] border-[#EF4444] text-[#991B1B] animate-shake'
            : isLSelected
            ? 'bg-[#E0F2FE] border-[#0EA5E9] text-[#0C4A6E] ring-2 ring-[#BAE6FD]'
            : 'bg-white hover:bg-[#FFFDF5] border-[#E5E7EB] text-[#3C3C3C]';

          const rightClass = isRFlash
            ? 'bg-[#DCFCE7] border-[#22C55E] text-[#14532D] scale-[1.03]'
            : isRWrong
            ? 'bg-[#FEE2E2] border-[#EF4444] text-[#991B1B] animate-shake'
            : isRSelected
            ? 'bg-[#FFF4B8] border-[#F5C518] text-[#5C4033] ring-2 ring-[#FEF08A]'
            : 'bg-white hover:bg-[#FFFDF5] border-[#E5E7EB] text-[#3C3C3C]';

          return (
            <React.Fragment key={`row-${idx}`}>
              {/* Left Japanese Card */}
              <div className="min-h-[68px] min-w-0">
                <AnimatePresence mode="popLayout">
                  {lSlot && (
                    <motion.button
                      key={lSlot.slotKey}
                      initial={{ opacity: 0, y: -12, scale: 0.92 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.85 }}
                      transition={{ duration: 0.18 }}
                      type="button"
                      onClick={() => handlePickLeft(idx)}
                      className={`btn-3d w-full h-full min-h-[68px] p-2 sm:p-2.5 rounded-2xl border-2 border-b-4 active:border-b-2 flex items-center justify-center text-center break-words min-w-0 transition-colors ${leftClass}`}
                    >
                      <JapaneseText
                        romaji={lSlot.phrase.romaji}
                        ja={lSlot.phrase.ja}
                        size="sm"
                        align="center"
                      />
                    </motion.button>
                  )}
                </AnimatePresence>
              </div>

              {/* Right Vietnamese Card */}
              <div className="min-h-[68px] min-w-0">
                <AnimatePresence mode="popLayout">
                  {rSlot && (
                    <motion.button
                      key={rSlot.slotKey}
                      initial={{ opacity: 0, y: -12, scale: 0.92 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.85 }}
                      transition={{ duration: 0.18 }}
                      type="button"
                      onClick={() => handlePickRight(idx)}
                      className={`btn-3d w-full h-full min-h-[68px] p-2 sm:p-2.5 rounded-2xl border-2 border-b-4 active:border-b-2 flex items-center justify-center text-center break-words min-w-0 transition-colors ${rightClass}`}
                    >
                      <span className="text-xs sm:text-sm font-extrabold leading-snug">
                        {rSlot.phrase.vi}
                      </span>
                    </motion.button>
                  )}
                </AnimatePresence>
              </div>
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
