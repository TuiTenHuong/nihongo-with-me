import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Lightbulb,
  Volume2,
  Turtle,
  ArrowRight,
  RotateCcw,
  CheckCircle2,
  Trophy,
  Headphones,
  Subtitles,
  Target,
  Mic,
  Check,
  Sparkles,
  Keyboard
} from 'lucide-react';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import CharacterAvatar from '../artwork/CharacterAvatar.jsx';
import MochiMascot from '../artwork/MochiMascot.jsx';
import JapaneseText from '../common/JapaneseText.jsx';
import AudioButtons from '../common/AudioButtons.jsx';
import SpeechStudioPanel from '../speech/SpeechStudioPanel.jsx';
import { useApp } from '../../context/AppContext.jsx';
import { stopSpeaking } from '../../utils/speech.js';
import { fireConfetti } from '../../utils/confetti.js';
import { chunkJapaneseByParticles, chunkRomajiByParticles } from '../../utils/particleChunker.js';
import { getConversationMissions } from '../../data/conversations/missions.js';

function seededShuffle(items, seedStr) {
  let seed = 0;
  for (let i = 0; i < seedStr.length; i++) {
    seed = (seed * 31 + seedStr.charCodeAt(i)) >>> 0;
  }
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export default function RoleplayChat({ conv, onSwitchToShadowing }) {
  const {
    progress,
    displayMode,
    speak,
    activeSpeakingId,
    recordSpeechMistake,
    sfx,
    addBonusXp,
    showToast
  } = useApp();

  const missions = useMemo(() => getConversationMissions(conv), [conv]);
  const userLineOrder = useMemo(() => {
    const map = {};
    let idx = 0;
    (conv.lines || []).forEach((line) => {
      if (line.speaker === 'user') {
        map[line.id] = idx;
        idx += 1;
      }
    });
    return map;
  }, [conv]);

  const [messages, setMessages] = useState([]);
  const [cursor, setCursor] = useState(0);
  const [revealedHints, setRevealedHints] = useState({});
  const [revealedViPerMsg, setRevealedViPerMsg] = useState({});
  const [showViSubtitles, setShowViSubtitles] = useState(true);
  const [selectedOptionId, setSelectedOptionId] = useState(null);
  const [micResult, setMicResult] = useState(null);
  const [quietMode, setQuietMode] = useState(false);
  const [quietPickedIds, setQuietPickedIds] = useState([]);
  const [quietChecked, setQuietChecked] = useState(false);
  const [quietOk, setQuietOk] = useState(false);
  const [completedMissions, setCompletedMissions] = useState([]);
  const [missionBonusAwarded, setMissionBonusAwarded] = useState(false);
  const [scoresHistory, setScoresHistory] = useState([]);
  const [combo, setCombo] = useState(0);
  const [finished, setFinished] = useState(false);

  const chatEndRef = useRef(null);

  // Reset state cleanly on scenario switch
  useEffect(() => {
    setMessages([]);
    setCursor(0);
    setRevealedHints({});
    setRevealedViPerMsg({});
    setSelectedOptionId(null);
    setMicResult(null);
    setQuietMode(false);
    setQuietPickedIds([]);
    setQuietChecked(false);
    setQuietOk(false);
    setCompletedMissions([]);
    setMissionBonusAwarded(false);
    setScoresHistory([]);
    setCombo(0);
    setFinished(false);

    return () => {
      stopSpeaking();
    };
  }, [conv.id]);

  // Automatically play partner lines as the cursor reaches them
  useEffect(() => {
    if (finished || !conv?.lines?.length) return;
    if (cursor >= conv.lines.length) {
      setFinished(true);
      addBonusXp(20);
      sfx.complete();
      fireConfetti({ particleCount: 65, spread: 70 });
      return;
    }

    const line = conv.lines[cursor];
    if (line.speaker === 'partner') {
      setMessages((prev) => {
        if (prev.some((m) => m.id === line.id)) return prev;
        return [...prev, { ...line }];
      });

      const speakTimer = setTimeout(() => {
        speak(line.ja, 1.0, `rp-${line.id}-1x`);
      }, 260);

      const nextTimer = setTimeout(() => {
        setCursor((c) => c + 1);
      }, 650);

      return () => {
        clearTimeout(speakTimer);
        clearTimeout(nextTimer);
      };
    }

    if (line.speaker === 'user' && line.options?.length) {
      setSelectedOptionId(line.options[0].id);
      setMicResult(null);
      setQuietPickedIds([]);
      setQuietChecked(false);
      setQuietOk(false);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cursor, conv.id, finished]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [messages.length, cursor, finished]);

  const currentLine = !finished ? conv.lines[cursor] : null;
  const isUserTurn = currentLine?.speaker === 'user';
  const activeOption =
    currentLine?.options?.find((o) => o.id === selectedOptionId) ||
    currentLine?.options?.[0] ||
    null;

  // Build particle-chunk tiles for "Không tiện nói?" silent sentence builder mode
  const quietTokens = useMemo(() => {
    if (!activeOption) return [];
    const rChunks = chunkRomajiByParticles(activeOption.romaji || '');
    const jChunks = chunkJapaneseByParticles(activeOption.ja || '');
    const baseList = rChunks.length >= 2 ? rChunks : (activeOption.romaji || activeOption.ja || '').split(/\s+/).filter(Boolean);
    const alignedJa = jChunks.length === baseList.length;

    return baseList.map((txt, idx) => ({
      id: `qt-${idx}`,
      romaji: txt,
      ja: alignedJa ? jChunks[idx] : txt
    }));
  }, [activeOption]);

  const shuffledQuietTokens = useMemo(
    () => seededShuffle(quietTokens, `${currentLine?.id || 'l'}-${activeOption?.id || 'o'}`),
    [quietTokens, currentLine?.id, activeOption?.id]
  );

  const toggleHint = (msgId) => {
    sfx.click();
    setRevealedHints((prev) => ({ ...prev, [msgId]: !prev[msgId] }));
  };

  const completeMissionForTurn = (turnIdx) => {
    const matched = missions.filter((m) => m.targetTurnIndex === turnIdx).map((m) => m.id);
    if (!matched.length) return;

    setCompletedMissions((prev) => {
      const next = [...new Set([...prev, ...matched])];
      if (next.length > prev.length) {
        sfx.missionCheck();
      }
      if (next.length === missions.length && !missionBonusAwarded) {
        setMissionBonusAwarded(true);
        addBonusXp(30);
        showToast('Hoàn thành 3/3 Nhiệm vụ giao tiếp! +30 XP thưởng 🎉', 'success');
        fireConfetti({ particleCount: 75, spread: 72 });
      }
      return next;
    });
  };

  const handleCheckQuiet = () => {
    if (!quietTokens.length || quietPickedIds.length === 0) return;
    const ok =
      quietPickedIds.length === quietTokens.length &&
      quietPickedIds.every((id, i) => id === quietTokens[i].id);
    setQuietChecked(true);
    setQuietOk(ok);
    if (ok) {
      const nextCombo = combo + 1;
      setCombo(nextCombo);
      sfx.correct(nextCombo);
      speak(activeOption.ja, 1.0, `quiet-ok-${currentLine.id}`);
    } else {
      setCombo(0);
      sfx.wrong();
    }
  };

  const handleSendUserTurn = () => {
    if (!currentLine || !activeOption) return;
    stopSpeaking();

    const recordedScore = micResult?.score ?? (quietOk ? 100 : null);
    if (recordedScore !== null) {
      setScoresHistory((prev) => [...prev, recordedScore]);
    }

    const nextCombo = recordedScore !== null && recordedScore >= 75 ? combo + 1 : combo;
    if (!quietChecked) {
      setCombo(nextCombo);
      sfx.correct(Math.max(1, nextCombo));
    }

    const turnIdx = userLineOrder[currentLine.id];
    if (typeof turnIdx === 'number') {
      completeMissionForTurn(turnIdx);
    }

    setMessages((prev) => [
      ...prev,
      {
        id: `${currentLine.id}-sent`,
        speaker: 'user',
        ...activeOption,
        micScore: recordedScore,
        viaQuiet: quietMode && quietOk
      }
    ]);

    setMicResult(null);
    setQuietPickedIds([]);
    setQuietChecked(false);
    setQuietOk(false);
    setCursor((c) => c + 1);
  };

  const handleRestart = () => {
    stopSpeaking();
    sfx.click();
    setMessages([]);
    setCursor(0);
    setRevealedHints({});
    setRevealedViPerMsg({});
    setSelectedOptionId(null);
    setMicResult(null);
    setQuietMode(false);
    setQuietPickedIds([]);
    setQuietChecked(false);
    setQuietOk(false);
    setCompletedMissions([]);
    setMissionBonusAwarded(false);
    setScoresHistory([]);
    setCombo(0);
    setFinished(false);
  };

  const avgScore =
    scoresHistory.length > 0
      ? Math.round(scoresHistory.reduce((a, b) => a + b, 0) / scoresHistory.length)
      : null;

  const doneCount = completedMissions.length;
  const totalMissions = missions.length;

  return (
    <div className="bg-[#FFFDF5] border-2 border-[#E5E7EB] rounded-3xl overflow-hidden shadow-sm">
      {/* Partner banner with Vietnamese subtitle toggle */}
      <div className="bg-[#58CC02] text-white p-4 flex items-center justify-between gap-2.5">
        <div className="flex items-center gap-3 min-w-0">
          <CharacterAvatar type={conv.avatarType} size={48} className="border-white/90" />
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h2 className="text-base sm:text-lg font-black truncate">{conv.partnerName}</h2>
              <span className="text-[10px] font-black bg-white/25 px-2 py-0.5 rounded-full">
                {conv.levelTag}
              </span>
            </div>
            <p className="text-xs font-bold text-white/90 truncate">{conv.setting}</p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            data-tour="conv-subtitles"
            onClick={() => {
              sfx.click();
              setShowViSubtitles((v) => !v);
            }}
            title={showViSubtitles ? 'Ẩn phụ đề tiếng Việt' : 'Hiện phụ đề tiếng Việt'}
            aria-pressed={showViSubtitles}
            className={`btn-3d inline-flex items-center gap-1 px-2.5 py-2 rounded-xl text-[11px] font-black border-b-2 ${
              showViSubtitles
                ? 'bg-white text-[#15803D] border-black/15'
                : 'bg-white/20 hover:bg-white/30 text-white border-black/15'
            }`}
          >
            <Subtitles className="w-4 h-4" />
            <span className="hidden sm:inline">{showViSubtitles ? 'Phụ đề TV' : 'Ẩn TV'}</span>
          </button>

          <button
            type="button"
            onClick={handleRestart}
            title="Chơi lại hội thoại"
            className="btn-3d bg-white/20 hover:bg-white/30 text-white border-b-2 border-black/15 p-2 rounded-xl"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Compact 3 Communication Missions Box */}
      <div
        data-tour="conv-missions"
        className="px-4 py-3 bg-gradient-to-r from-[#F0FDF4] via-[#FFFDF5] to-[#FFFBEB] border-b border-[#DCE5D5]"
      >
        <div className="flex items-center justify-between gap-2 mb-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-black text-[#3F6212]">
            <Target className="w-4 h-4 text-[#58CC02]" />
            Nhiệm vụ giao tiếp
          </span>
          <span
            className={`text-[11px] font-black px-2.5 py-0.5 rounded-full inline-flex items-center gap-1 ${
              doneCount === totalMissions
                ? 'bg-[#58CC02] text-white'
                : 'bg-[#FFF4B8] text-[#92400E]'
            }`}
          >
            {doneCount === totalMissions && <Sparkles className="w-3 h-3" />}
            {doneCount}/{totalMissions} • +30 XP
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-1.5">
          {missions.map((m, idx) => {
            const done = completedMissions.includes(m.id);
            return (
              <motion.div
                key={m.id}
                animate={done ? { scale: [0.92, 1.06, 1] } : { scale: 1 }}
                transition={{ type: 'spring', stiffness: 460, damping: 20 }}
                className={`flex items-center gap-1.5 rounded-xl px-2.5 py-1.5 border text-[11px] font-extrabold transition-colors ${
                  done
                    ? 'bg-[#DCFCE7] border-[#4ADE80] text-[#14532D]'
                    : 'bg-white/90 border-[#E5E7EB] text-[#57534E]'
                }`}
              >
                <span
                  className={`w-4 h-4 rounded-full flex items-center justify-center shrink-0 text-[10px] font-black ${
                    done ? 'bg-[#22C55E] text-white' : 'bg-[#F3F4F6] text-[#78716C]'
                  }`}
                >
                  {done ? <Check className="w-3 h-3 stroke-[3]" /> : idx + 1}
                </span>
                <span className={`leading-tight ${done ? 'line-through decoration-[#16A34A]/60' : ''}`}>
                  {m.label}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Cultural tip strip */}
      <div className="px-4 py-2 bg-[#FFFBEB] border-b border-[#FDE68A] flex items-start gap-2">
        <Lightbulb className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
        <p className="text-xs font-bold text-[#78350F] leading-snug">{conv.tip}</p>
      </div>

      {/* Chat message timeline */}
      <div className="p-4 space-y-4 min-h-[210px] max-h-[420px] overflow-y-auto bg-[#F8FAF6]">
        {messages.map((msg) => {
          const isBot = msg.speaker === 'partner';
          const hintOpen = Boolean(revealedHints[msg.id]);
          const singleViShown = showViSubtitles || Boolean(revealedViPerMsg[msg.id]);
          const isPlaying1x = activeSpeakingId === `rp-${msg.id}-1x`;
          const isPlayingSlow = activeSpeakingId === `rp-${msg.id}-075x`;

          if (isBot) {
            return (
              <div key={msg.id} className="animate-pop flex items-start gap-2.5">
                <CharacterAvatar type={conv.avatarType} size={40} className="mt-0.5" />
                <div className="max-w-[85%] flex flex-col gap-1">
                  <span className="text-[11px] font-extrabold text-[#78716C] px-1">
                    {conv.partnerName}
                  </span>

                  <div className="bg-white border-2 border-[#E5E7EB] rounded-2xl rounded-tl-sm p-3.5 shadow-sm">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => speak(msg.ja, 1.0, `rp-${msg.id}-1x`)}
                        className={`btn-3d inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-black border border-b-2 ${
                          isPlaying1x
                            ? 'bg-[#1CB0F6] border-[#1899D6] text-white'
                            : 'bg-[#EEF9FF] border-[#BAE6FD] text-[#0284C7]'
                        }`}
                      >
                        <Volume2 className={`w-3.5 h-3.5 ${isPlaying1x ? 'animate-pulse' : ''}`} />
                        1.0x
                      </button>

                      <button
                        type="button"
                        onClick={() => speak(msg.ja, 0.75, `rp-${msg.id}-075x`)}
                        className={`btn-3d inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-black border border-b-2 ${
                          isPlayingSlow
                            ? 'bg-[#58CC02] border-[#46A302] text-white'
                            : 'bg-[#F0FDF4] border-[#BBF7D0] text-[#15803D]'
                        }`}
                      >
                        <Turtle className="w-3.5 h-3.5" />
                        0.75x
                      </button>

                      <button
                        type="button"
                        onClick={() => toggleHint(msg.id)}
                        className={`btn-3d inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-black border border-b-2 ${
                          hintOpen
                            ? 'bg-[#FFF4B8] border-[#F5C518] text-[#92400E]'
                            : 'bg-[#F3F4F6] border-[#D1D5DB] text-[#4B5563]'
                        }`}
                      >
                        <Lightbulb className="w-3 h-3" />
                        {hintOpen ? 'Ẩn gợi ý' : 'Xem Romaji / Chữ'}
                      </button>
                    </div>

                    {hintOpen ? (
                      <div className="animate-pop mt-2.5 pt-2.5 border-t border-[#F1F5F9]">
                        <JapaneseText
                          romaji={msg.romaji}
                          romajiChunked={msg.romajiChunked}
                          ja={msg.ja}
                          size="md"
                          showChunkToggle
                        />
                        {singleViShown ? (
                          <p className="text-xs sm:text-sm font-bold text-[#15803D] mt-1">
                            {msg.vi}
                          </p>
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              setRevealedViPerMsg((prev) => ({ ...prev, [msg.id]: true }))
                            }
                            className="mt-1 text-[11px] font-black text-[#0284C7] hover:underline"
                          >
                            Chạm xem nghĩa tiếng Việt
                          </button>
                        )}
                        {msg.pitchHint && (
                          <p className="text-[11px] font-bold text-[#9CA3AF] mt-1">
                            ♪ {msg.pitchHint}
                          </p>
                        )}
                      </div>
                    ) : (
                      <p className="mt-2 text-xs font-bold text-[#9CA3AF] italic">
                        Hãy nghe trước xem {conv.partnerName} nói gì rồi bấm gợi ý nếu cần nhé!
                      </p>
                    )}
                  </div>
                </div>
              </div>
            );
          }

          return (
            <div key={msg.id} className="animate-pop flex items-start justify-end gap-2.5">
              <div className="max-w-[85%] flex flex-col items-end gap-1">
                <span className="text-[11px] font-extrabold text-[#15803D] px-1 flex items-center gap-1.5">
                  {progress.nickname || 'Bạn'}
                  {msg.viaQuiet && (
                    <span className="px-1.5 py-0.5 rounded-full text-[10px] font-black bg-[#E0F2FE] text-[#0369A1]">
                      Ghép câu
                    </span>
                  )}
                  {msg.micScore !== null && !msg.viaQuiet && (
                    <span
                      className={`px-1.5 py-0.5 rounded-full text-[10px] font-black ${
                        msg.micScore >= 75
                          ? 'bg-[#DCFCE7] text-[#15803D]'
                          : msg.micScore >= 45
                          ? 'bg-[#FEF3C7] text-[#B45309]'
                          : 'bg-[#FEE2E2] text-[#B91C1C]'
                      }`}
                    >
                      Mic {msg.micScore}%
                    </span>
                  )}
                </span>

                <div className="bg-[#DCFCE7] border-2 border-[#86EFAC] rounded-2xl rounded-tr-sm p-3.5 shadow-sm">
                  <JapaneseText romaji={msg.romaji} ja={msg.ja} size="md" />
                  {showViSubtitles && (
                    <p className="text-xs font-bold text-[#166534] mt-1">{msg.vi}</p>
                  )}
                  <div className="mt-2">
                    <AudioButtons text={msg.ja} idPrefix={`sent-${msg.id}`} size="sm" />
                  </div>
                </div>
              </div>
              <CharacterAvatar type="user" size={38} className="mt-0.5" />
            </div>
          );
        })}

        <div ref={chatEndRef} />
      </div>

      {/* User Turn Reply & Speech Studio / Quiet Fallback Deck */}
      {isUserTurn && currentLine && (
        <div className="p-4 bg-white border-t-2 border-[#E5E7EB] space-y-3.5">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <p className="text-xs sm:text-sm font-black text-[#0369A1]">
              🎯 Lượt của bạn: {currentLine.promptVi}
            </p>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => {
                  sfx.click();
                  setQuietMode((v) => !v);
                  setQuietChecked(false);
                  setQuietOk(false);
                }}
                className={`px-2.5 py-1 rounded-full text-[11px] font-black border inline-flex items-center gap-1 transition-all ${
                  quietMode
                    ? 'bg-[#E0F2FE] border-[#38BDF8] text-[#0369A1]'
                    : 'bg-[#F3F4F6] border-[#D1D5DB] text-[#4B5563]'
                }`}
              >
                {quietMode ? <Mic className="w-3 h-3" /> : <Keyboard className="w-3 h-3" />}
                {quietMode ? 'Quay lại Mic' : 'Không tiện nói?'}
              </button>
            </div>
          </div>

          {/* Reply option cards */}
          <div className="space-y-2">
            {currentLine.options.map((opt) => {
              const selected = opt.id === activeOption?.id;
              return (
                <div
                  key={opt.id}
                  role="button"
                  tabIndex={0}
                  onClick={() => {
                    sfx.click();
                    setSelectedOptionId(opt.id);
                    setMicResult(null);
                    setQuietPickedIds([]);
                    setQuietChecked(false);
                    setQuietOk(false);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedOptionId(opt.id);
                      setMicResult(null);
                    }
                  }}
                  className={`p-3 rounded-2xl border-2 border-b-4 transition-all cursor-pointer flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                    selected
                      ? 'bg-[#EEF9FF] border-[#0EA5E9] shadow-sm'
                      : 'bg-white hover:bg-[#F9FAFB] border-[#E5E7EB]'
                  }`}
                >
                  <div className="flex-1 min-w-0">
                    <span
                      className={`inline-block text-[10px] font-black px-2 py-0.5 rounded-full mb-1 ${
                        selected ? 'bg-[#0EA5E9] text-white' : 'bg-[#F3F4F6] text-[#6B7280]'
                      }`}
                    >
                      {opt.intentVi}
                    </span>
                    <JapaneseText
                      romaji={opt.romaji}
                      romajiChunked={opt.romajiChunked}
                      ja={opt.ja}
                      size="sm"
                      showChunkToggle={selected}
                    />
                    {showViSubtitles && (
                      <p className="text-xs font-bold text-[#6B7280] mt-0.5">{opt.vi}</p>
                    )}
                  </div>
                  <AudioButtons
                    text={opt.ja}
                    idPrefix={`opt-${currentLine.id}-${opt.id}`}
                    size="sm"
                  />
                </div>
              );
            })}
          </div>

          {/* Speech Engine Pro OR Silent Sentence Builder Fallback */}
          <AnimatePresence mode="wait">
            {!quietMode && activeOption && (
              <motion.div
                key={`mic-${currentLine.id}-${activeOption.id}`}
                data-tour="conv-mic-area"
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.16 }}
              >
                <SpeechStudioPanel
                  target={activeOption}
                  idPrefix={`rp-pro-${currentLine.id}-${activeOption.id}`}
                  onScored={(res) => {
                    setMicResult(res);
                    const hasWeak = (res.chunks || []).some(
                      (c) => c.status === 'close' || c.status === 'retry'
                    );
                    if (res.score < 75 || hasWeak) {
                      recordSpeechMistake({
                        id: `rp-${conv.id}-${currentLine.id}-${activeOption.id}`,
                        ...activeOption,
                        partNumber: conv.levelOrder || 1,
                        source: 'roleplay'
                      });
                    }
                  }}
                  onQuietFallback={() => {
                    setQuietMode(true);
                    setQuietPickedIds([]);
                    setQuietChecked(false);
                    setQuietOk(false);
                  }}
                />
              </motion.div>
            )}

            {quietMode && activeOption && (
              <motion.div
                key={`quiet-${currentLine.id}-${activeOption.id}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.16 }}
                className="bg-[#F0F9FF] border-2 border-[#BAE6FD] rounded-2xl p-3.5 space-y-3"
              >
                <p className="text-xs font-black text-[#0369A1]">
                  Chế độ yên lặng: Chạm các cụm từ theo đúng thứ tự câu trả lời!
                </p>

                <LayoutGroup id={`rp-quiet-${currentLine.id}-${activeOption.id}`}>
                  {/* Drop Zone */}
                  <div
                    className={`min-h-[56px] p-2.5 rounded-2xl border-2 border-dashed flex flex-wrap gap-2 items-center ${
                      quietChecked
                        ? quietOk
                          ? 'bg-[#DCFCE7] border-[#22C55E]'
                          : 'bg-[#FEE2E2] border-[#EF4444]'
                        : 'bg-white border-[#7DD3FC]'
                    }`}
                  >
                    {quietPickedIds.length === 0 ? (
                      <span className="text-xs font-bold text-[#9CA3AF] mx-auto">
                        Chạm các cụm bên dưới để ghép câu...
                      </span>
                    ) : (
                      quietPickedIds.map((id) => {
                        const tok = quietTokens.find((t) => t.id === id);
                        if (!tok) return null;
                        return (
                          <motion.button
                            layoutId={`rp-tile-${currentLine.id}-${activeOption.id}-${tok.id}`}
                            transition={{ type: 'spring', stiffness: 520, damping: 32 }}
                            key={tok.id}
                            type="button"
                            disabled={quietChecked && quietOk}
                            onClick={() => {
                              if (quietChecked && quietOk) return;
                              sfx.click();
                              setQuietChecked(false);
                              setQuietPickedIds((p) => p.filter((x) => x !== id));
                            }}
                            className="btn-3d bg-white border-2 border-[#0EA5E9] border-b-4 text-[#0369A1] px-3 py-1.5 rounded-xl text-xs font-black"
                          >
                            {displayMode === 'japanese' ? tok.ja : tok.romaji}
                          </motion.button>
                        );
                      })
                    )}
                  </div>

                  {/* Bank */}
                  <div className="flex flex-wrap gap-2 justify-center">
                    {shuffledQuietTokens.map((tok) => {
                      const used = quietPickedIds.includes(tok.id);
                      return (
                        <div key={tok.id} className="relative">
                          {used ? (
                            <span className="inline-block px-3 py-1.5 rounded-xl bg-[#E0F2FE] text-transparent text-xs font-black select-none">
                              {displayMode === 'japanese' ? tok.ja : tok.romaji}
                            </span>
                          ) : (
                            <motion.button
                              layoutId={`rp-tile-${currentLine.id}-${activeOption.id}-${tok.id}`}
                              transition={{ type: 'spring', stiffness: 520, damping: 32 }}
                              type="button"
                              onClick={() => {
                                sfx.click();
                                setQuietChecked(false);
                                setQuietPickedIds((p) => [...p, tok.id]);
                              }}
                              className="btn-3d bg-white hover:bg-[#FFFDF5] border-2 border-[#D1D5DB] border-b-4 text-[#3C3C3C] px-3 py-1.5 rounded-xl text-xs font-black"
                            >
                              {displayMode === 'japanese' ? tok.ja : tok.romaji}
                            </motion.button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </LayoutGroup>

                {quietChecked && !quietOk && (
                  <p className="text-xs font-extrabold text-[#B91C1C] text-center">
                    Thứ tự chưa chuẩn lắm — bấm vào cụm để gỡ ra và xếp lại nhé!
                  </p>
                )}

                {!quietOk && (
                  <button
                    type="button"
                    disabled={quietPickedIds.length === 0}
                    onClick={handleCheckQuiet}
                    className={`btn-3d w-full py-2.5 rounded-xl text-xs font-black text-white border-b-4 ${
                      quietPickedIds.length === 0
                        ? 'bg-[#D1D5DB] border-[#9CA3AF] cursor-not-allowed'
                        : 'bg-[#0EA5E9] hover:bg-[#38bdf8] border-[#0284C7]'
                    }`}
                  >
                    Kiểm tra câu đã ghép
                  </button>
                )}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Send / Continue Turn Button */}
          <button
            type="button"
            onClick={handleSendUserTurn}
            className={`btn-3d w-full py-3.5 px-5 rounded-2xl font-black text-sm flex items-center justify-center gap-1.5 ${
              (micResult && micResult.score >= 45) || quietOk
                ? 'bg-[#58CC02] hover:bg-[#61e002] text-white border-b-4 border-[#46A302]'
                : 'bg-white hover:bg-[#FFFDF5] text-[#4B5563] border-2 border-[#E5E7EB] border-b-4'
            }`}
          >
            {quietOk ? (
              <>
                <CheckCircle2 className="w-4 h-4" /> Chính xác! Gửi câu trả lời
              </>
            ) : micResult && micResult.score >= 45 ? (
              <>
                <CheckCircle2 className="w-4 h-4" /> Gửi câu ({micResult.score}%)
              </>
            ) : (
              <>
                Tôi đã đọc to / Tiếp tục <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      )}

      {/* Finished Roleplay Card */}
      {finished && (
        <div className="animate-pop p-6 bg-white border-t-2 border-[#86EFAC] text-center">
          <div className="flex justify-center">
            <MochiMascot mood="cheer" size={96} />
          </div>
          <div className="inline-flex items-center gap-1.5 mt-2 bg-[#DCFCE7] text-[#15803D] text-xs font-black px-3 py-1 rounded-full">
            <Trophy className="w-4 h-4" /> Hoàn thành đóng vai • +{missionBonusAwarded ? 50 : 20} XP
          </div>
          <h3 className="text-xl font-black text-[#3C3C3C] mt-2">
            {progress.nickname
              ? `${progress.nickname} trò chuyện cùng ${conv.partnerName} cực kỳ tự nhiên!`
              : `Bạn trò chuyện cùng ${conv.partnerName} cực kỳ tự nhiên!`}
          </h3>
          <p className="text-xs font-extrabold text-[#46A302] mt-1">
            Nhiệm vụ giao tiếp: {completedMissions.length}/{missions.length} hoàn thành
          </p>
          {avgScore !== null && (
            <p className="text-sm font-extrabold text-[#0284C7] mt-1">
              Điểm khớp phát âm trung bình: {avgScore}%
            </p>
          )}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5 mt-5">
            <button
              type="button"
              onClick={handleRestart}
              className="btn-3d-white w-full sm:w-auto px-5 py-3 text-sm flex items-center justify-center gap-1.5"
            >
              <RotateCcw className="w-4 h-4" /> Đóng vai lại
            </button>
            <button
              type="button"
              onClick={() => {
                showToast('Chuyển sang Shadowing để luyện ngữ điệu thật mượt nhé!', 'success');
                onSwitchToShadowing?.();
              }}
              className="btn-3d-green w-full sm:w-auto px-5 py-3 text-sm flex items-center justify-center gap-1.5"
            >
              <Headphones className="w-4 h-4" /> Luyện Shadowing
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
