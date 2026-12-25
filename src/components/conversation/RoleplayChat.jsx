import React, { useEffect, useRef, useState } from 'react';
import {
  Mic,
  MicOff,
  Lightbulb,
  Volume2,
  Turtle,
  ArrowRight,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
  Trophy,
  Headphones
} from 'lucide-react';
import CharacterAvatar from '../artwork/CharacterAvatar.jsx';
import MochiMascot from '../artwork/MochiMascot.jsx';
import JapaneseText from '../common/JapaneseText.jsx';
import AudioButtons from '../common/AudioButtons.jsx';
import { useApp } from '../../context/AppContext.jsx';
import { stopSpeaking } from '../../utils/speech.js';
import {
  createJapaneseRecognizer,
  isSpeechRecognitionSupported
} from '../../utils/speechRecognition.js';
import { pickBestJapaneseTranscript } from '../../utils/japaneseMatch.js';

export default function RoleplayChat({ conv, onSwitchToShadowing }) {
  const { speak, activeSpeakingId, sfx, addBonusXp, showToast } = useApp();

  const [messages, setMessages] = useState([]);
  const [cursor, setCursor] = useState(0);
  const [revealedHints, setRevealedHints] = useState({});
  const [selectedOptionId, setSelectedOptionId] = useState(null);
  const [isRecording, setIsRecording] = useState(false);
  const [interimText, setInterimText] = useState('');
  const [micResult, setMicResult] = useState(null); // { transcript, score, verdict, feedback }
  const [micError, setMicError] = useState('');
  const [scoresHistory, setScoresHistory] = useState([]);
  const [finished, setFinished] = useState(false);

  const recognizerRef = useRef(null);
  const chatEndRef = useRef(null);
  const micSupported = isSpeechRecognitionSupported();

  // Cleanup speech & recognition on unmount or scenario change
  useEffect(() => {
    setMessages([]);
    setCursor(0);
    setRevealedHints({});
    setSelectedOptionId(null);
    setMicResult(null);
    setMicError('');
    setInterimText('');
    setScoresHistory([]);
    setFinished(false);

    return () => {
      stopSpeaking();
      try {
        recognizerRef.current?.abort();
      } catch {
        // ignore
      }
    };
  }, [conv.id]);

  // Automatically play partner lines as the conversation cursor reaches them
  useEffect(() => {
    if (finished || !conv?.lines?.length) return;
    if (cursor >= conv.lines.length) {
      setFinished(true);
      addBonusXp(20);
      sfx.complete();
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

      // Advance past partner line smoothly so the user's turn opens below it
      const nextTimer = setTimeout(() => {
        setCursor((c) => c + 1);
      }, 650);

      return () => {
        clearTimeout(speakTimer);
        clearTimeout(nextTimer);
      };
    }

    // It's user's turn — preselect first reply direction for instant Mic / listen UX
    if (line.speaker === 'user' && line.options?.length) {
      setSelectedOptionId(line.options[0].id);
      setMicResult(null);
      setMicError('');
      setInterimText('');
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

  const toggleHint = (msgId) => {
    sfx.click();
    setRevealedHints((prev) => ({ ...prev, [msgId]: !prev[msgId] }));
  };

  const stopRecording = () => {
    try {
      recognizerRef.current?.stop();
    } catch {
      // ignore
    }
    setIsRecording(false);
  };

  const handleToggleMic = () => {
    if (!activeOption) return;
    if (!micSupported) {
      setMicError(
        'Trình duyệt hiện tại chưa hỗ trợ Micro Web Speech API (khuyên dùng Chrome/Edge). Bạn hãy nghe mẫu, đọc to rồi bấm "Tôi đã đọc to / Tiếp tục" nhé!'
      );
      return;
    }

    if (isRecording) {
      stopRecording();
      return;
    }

    stopSpeaking();
    setMicError('');
    setMicResult(null);
    setInterimText('');

    const rec = createJapaneseRecognizer({
      onStart: () => {
        setIsRecording(true);
      },
      onInterim: (text) => {
        setInterimText(text);
      },
      onResult: (primary, alternatives) => {
        const best = pickBestJapaneseTranscript(
          alternatives,
          activeOption.ja,
          activeOption.kana
        );
        setInterimText('');
        setMicResult({
          transcript: best.transcript || primary,
          ...best.result
        });
        if (best.result.score >= 75) {
          sfx.correct();
        } else if (best.result.score >= 45) {
          sfx.click();
        } else {
          sfx.wrong();
        }
      },
      onError: (msg) => {
        setInterimText('');
        setMicError(msg);
      },
      onEnd: () => {
        setIsRecording(false);
      }
    });

    if (!rec) {
      setMicError('Không thể khởi tạo micro trên trình duyệt này.');
      return;
    }

    recognizerRef.current = rec;
    try {
      rec.start();
    } catch {
      setIsRecording(false);
      setMicError('Không thể mở micro. Hãy thử bấm lại hoặc dùng nút tiếp tục.');
    }
  };

  const handleSendUserTurn = () => {
    if (!currentLine || !activeOption) return;
    stopRecording();
    stopSpeaking();
    sfx.correct();

    const recordedScore = micResult?.score ?? null;
    if (recordedScore !== null) {
      setScoresHistory((prev) => [...prev, recordedScore]);
    }

    setMessages((prev) => [
      ...prev,
      {
        id: `${currentLine.id}-sent`,
        speaker: 'user',
        ...activeOption,
        micScore: recordedScore
      }
    ]);

    setMicResult(null);
    setMicError('');
    setInterimText('');
    setCursor((c) => c + 1);
  };

  const handleRestart = () => {
    stopRecording();
    stopSpeaking();
    sfx.click();
    setMessages([]);
    setCursor(0);
    setRevealedHints({});
    setSelectedOptionId(null);
    setMicResult(null);
    setMicError('');
    setInterimText('');
    setScoresHistory([]);
    setFinished(false);
  };

  const avgScore =
    scoresHistory.length > 0
      ? Math.round(scoresHistory.reduce((a, b) => a + b, 0) / scoresHistory.length)
      : null;

  return (
    <div className="bg-[#FFFDF5] border-2 border-[#E5E7EB] rounded-3xl overflow-hidden shadow-sm">
      {/* Partner banner */}
      <div className="bg-[#58CC02] text-white p-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <CharacterAvatar type={conv.avatarType} size={48} className="border-white/90" />
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h2 className="text-base sm:text-lg font-black truncate">{conv.partnerName}</h2>
              <span className="text-[10px] font-black bg-white/25 px-2 py-0.5 rounded-full">
                {conv.levelTag}
              </span>
            </div>
            <p className="text-xs font-bold text-white/90 truncate">{conv.setting}</p>
          </div>
        </div>

        <button
          type="button"
          onClick={handleRestart}
          title="Chơi lại hội thoại"
          className="btn-3d bg-white/20 hover:bg-white/30 text-white border-b-2 border-black/15 p-2 rounded-xl shrink-0"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* Cultural tip strip */}
      <div className="px-4 py-2.5 bg-[#FFFBEB] border-b border-[#FDE68A] flex items-start gap-2">
        <Lightbulb className="w-4 h-4 text-[#D97706] shrink-0 mt-0.5" />
        <p className="text-xs font-bold text-[#78350F] leading-snug">{conv.tip}</p>
      </div>

      {/* Chat message timeline */}
      <div className="p-4 space-y-4 min-h-[220px] max-h-[420px] overflow-y-auto bg-[#F8FAF6]">
        {messages.map((msg) => {
          const isBot = msg.speaker === 'partner';
          const hintOpen = Boolean(revealedHints[msg.id]);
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
                    {/* Audio-first controls for bot message */}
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
                        {hintOpen ? 'Ẩn gợi ý' : 'Xem Romaji / Dịch'}
                      </button>
                    </div>

                    {/* Toggleable hint (default open on hover/click or revealed immediately) */}
                    {hintOpen ? (
                      <div className="animate-pop mt-2.5 pt-2.5 border-t border-[#F1F5F9]">
                        <JapaneseText
                          romaji={msg.romaji}
                          romajiChunked={msg.romajiChunked}
                          ja={msg.ja}
                          size="md"
                        />
                        <p className="text-xs sm:text-sm font-bold text-[#15803D] mt-1">
                          {msg.vi}
                        </p>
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
                  Bạn
                  {msg.micScore !== null && (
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
                  <p className="text-xs font-bold text-[#166534] mt-1">{msg.vi}</p>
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

      {/* User Turn Reply & Speaking Deck */}
      {isUserTurn && currentLine && (
        <div className="p-4 bg-white border-t-2 border-[#E5E7EB] space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs sm:text-sm font-black text-[#0369A1]">
              🎯 Lượt của bạn: {currentLine.promptVi}
            </p>
            <span className="text-[10px] font-black bg-[#E0F2FE] text-[#0284C7] px-2 py-0.5 rounded-full shrink-0">
              {currentLine.options.length} gợi ý
            </span>
          </div>

          {/* 2-3 reply option cards */}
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
                    stopRecording();
                    setSelectedOptionId(opt.id);
                    setMicResult(null);
                    setMicError('');
                    setInterimText('');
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
                        selected
                          ? 'bg-[#0EA5E9] text-white'
                          : 'bg-[#F3F4F6] text-[#6B7280]'
                      }`}
                    >
                      {opt.intentVi}
                    </span>
                    <JapaneseText
                      romaji={opt.romaji}
                      romajiChunked={opt.romajiChunked}
                      ja={opt.ja}
                      size="sm"
                    />
                    <p className="text-xs font-bold text-[#6B7280] mt-0.5">{opt.vi}</p>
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

          {/* Live Speech Recognition Transcript & Match Score */}
          {(isRecording || interimText) && (
            <div className="animate-pop bg-[#FEF2F2] border-2 border-[#FCA5A5] rounded-2xl p-3 flex items-center gap-2.5">
              <span className="w-3 h-3 rounded-full bg-[#EF4444] animate-ping shrink-0" />
              <div className="text-xs font-bold text-[#991B1B] min-w-0">
                <p className="font-black">Đang nghe tiếng Nhật (ja-JP)...</p>
                {interimText && <p className="mt-0.5 text-[#7F1D1D]">{interimText}</p>}
              </div>
            </div>
          )}

          {micResult && (
            <div
              className={`animate-pop rounded-2xl p-3.5 border-2 flex items-start justify-between gap-3 ${
                micResult.verdict === 'great'
                  ? 'bg-[#DCFCE7] border-[#4ADE80] text-[#14532D]'
                  : micResult.verdict === 'good'
                  ? 'bg-[#FEF9C3] border-[#FACC15] text-[#713F12]'
                  : 'bg-[#FEE2E2] border-[#F87171] text-[#7F1D1D]'
              }`}
            >
              <div className="text-xs sm:text-sm min-w-0">
                <p className="font-black">
                  Máy nghe được:{' '}
                  <span className="underline decoration-dotted">{micResult.transcript}</span>
                </p>
                <p className="font-bold mt-1">{micResult.feedback}</p>
              </div>
              <div className="shrink-0 text-center bg-white/80 rounded-xl px-3 py-1.5 shadow-sm">
                <span className="block text-xl font-black leading-none">{micResult.score}%</span>
                <span className="text-[10px] font-extrabold opacity-80">Độ khớp</span>
              </div>
            </div>
          )}

          {micError && (
            <div className="bg-[#FFFBEB] border border-[#FCD34D] rounded-2xl p-3 flex items-start gap-2 text-xs font-bold text-[#92400E]">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>{micError}</span>
            </div>
          )}

          {/* Action Row: Mic + Fallback Continue */}
          <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto] gap-2.5 pt-1">
            <button
              type="button"
              onClick={handleToggleMic}
              className={`btn-3d py-3.5 px-4 rounded-2xl font-black text-sm flex items-center justify-center gap-2 text-white border-b-4 active:border-b-0 ${
                isRecording
                  ? 'bg-[#EF4444] border-[#B91C1C] animate-pulse'
                  : micSupported
                  ? 'bg-[#0EA5E9] hover:bg-[#38bdf8] border-[#0284C7]'
                  : 'bg-[#9CA3AF] border-[#6B7280]'
              }`}
            >
              {isRecording ? (
                <>
                  <MicOff className="w-5 h-5" /> Dừng & chấm điểm
                </>
              ) : (
                <>
                  <Mic className="w-5 h-5" />
                  {micResult ? 'Thử nói lại bằng Mic' : 'Bấm nói tiếng Nhật (Mic)'}
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleSendUserTurn}
              className={`btn-3d py-3.5 px-5 rounded-2xl font-black text-sm flex items-center justify-center gap-1.5 ${
                micResult && micResult.score >= 45
                  ? 'bg-[#58CC02] hover:bg-[#61e002] text-white border-b-4 border-[#46A302]'
                  : 'bg-white hover:bg-[#FFFDF5] text-[#4B5563] border-2 border-[#E5E7EB] border-b-4'
              }`}
            >
              {micResult && micResult.score >= 45 ? (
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
        </div>
      )}

      {/* Finished Roleplay Card */}
      {finished && (
        <div className="animate-pop p-6 bg-white border-t-2 border-[#86EFAC] text-center">
          <div className="flex justify-center">
            <MochiMascot mood="cheer" size={96} />
          </div>
          <div className="inline-flex items-center gap-1.5 mt-2 bg-[#DCFCE7] text-[#15803D] text-xs font-black px-3 py-1 rounded-full">
            <Trophy className="w-4 h-4" /> Hoàn thành đóng vai • +20 XP
          </div>
          <h3 className="text-xl font-black text-[#3C3C3C] mt-2">
            Bạn trò chuyện cùng {conv.partnerName} cực kỳ tự nhiên!
          </h3>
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
