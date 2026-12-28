import React, { useEffect, useRef, useState } from 'react';
import {
  Mic,
  MicOff,
  Play,
  Square,
  AlertCircle,
  VolumeX
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import MochiMascot from '../artwork/MochiMascot.jsx';
import LiveWaveform from './LiveWaveform.jsx';
import AudioButtons from '../common/AudioButtons.jsx';
import { useApp } from '../../context/AppContext.jsx';
import { stopSpeaking } from '../../utils/speech.js';
import {
  createJapaneseRecognizer,
  isSpeechRecognitionSupported
} from '../../utils/speechRecognition.js';
import { createLiveAudioSession } from '../../utils/audioRecorder.js';
import { evaluatePronunciationChunks } from '../../utils/japaneseMatch.js';

const CHUNK_STATUS_STYLES = {
  correct: 'bg-[#DCFCE7] border-[#4ADE80] text-[#14532D]',
  close: 'bg-[#FEF3C7] border-[#FBBF24] text-[#92400E]',
  retry: 'bg-[#FEE2E2] border-[#FB7185] text-[#9F1239]'
};

/**
 * Speech Engine Pro:
 * - Parallel MediaRecorder (local self-playback comparison) + Web Audio AnalyserNode (live waveform)
 * - Web Speech Recognition (ja-JP) with 3-color fuzzy chunk highlighting
 * - Optional "Không tiện nói?" fallback trigger
 */
export default function SpeechStudioPanel({
  target,
  idPrefix = 'speech',
  compact = false,
  onScored,
  onQuietFallback,
  quietFallbackLabel = 'Không tiện nói?'
}) {
  const { progress, displayMode, markMicWarmupSeen, sfx } = useApp();

  const [isRecording, setIsRecording] = useState(false);
  const [showWarmup, setShowWarmup] = useState(false);
  const [analyser, setAnalyser] = useState(null);
  const [interimText, setInterimText] = useState('');
  const [result, setResult] = useState(null);
  const [micError, setMicError] = useState('');
  const [recordedUrl, setRecordedUrl] = useState(null);
  const [isPlayingSelf, setIsPlayingSelf] = useState(false);

  const recognizerRef = useRef(null);
  const audioSessionRef = useRef(null);
  const selfAudioRef = useRef(null);
  const recordedUrlRef = useRef(null);
  const micSupported = isSpeechRecognitionSupported();

  const stopSelfPlayback = () => {
    if (selfAudioRef.current) {
      try {
        selfAudioRef.current.pause();
        selfAudioRef.current.currentTime = 0;
      } catch {
        // ignore
      }
      selfAudioRef.current = null;
    }
    setIsPlayingSelf(false);
  };

  const cleanupRecording = (abort = false) => {
    if (recognizerRef.current) {
      try {
        if (abort) recognizerRef.current.abort();
        else recognizerRef.current.stop();
      } catch {
        // ignore
      }
      recognizerRef.current = null;
    }

    const session = audioSessionRef.current;
    audioSessionRef.current = null;

    if (session) {
      if (abort) {
        session.abort();
        setAnalyser(null);
      } else {
        session.stop().then(({ url }) => {
          setAnalyser(null);
          if (url) {
            if (recordedUrlRef.current) {
              URL.revokeObjectURL(recordedUrlRef.current);
            }
            recordedUrlRef.current = url;
            setRecordedUrl(url);
          }
        });
      }
    } else {
      setAnalyser(null);
    }

    setIsRecording(false);
  };

  // Reset state & clean up media tracks whenever target phrase changes or unmounts
  useEffect(() => {
    stopSelfPlayback();
    cleanupRecording(true);
    setInterimText('');
    setResult(null);
    setMicError('');
    if (recordedUrlRef.current) {
      URL.revokeObjectURL(recordedUrlRef.current);
      recordedUrlRef.current = null;
    }
    setRecordedUrl(null);

    return () => {
      stopSelfPlayback();
      cleanupRecording(true);
      if (recordedUrlRef.current) {
        URL.revokeObjectURL(recordedUrlRef.current);
        recordedUrlRef.current = null;
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target?.ja]);

  const handleToggleMic = async (bypassWarmup = false) => {
    if (!target?.ja) return;

    if (isRecording) {
      cleanupRecording(false);
      return;
    }

    // Friendly Pre-permission Warmup before the user's very first Mic click
    if (!bypassWarmup && !progress.micWarmupSeen) {
      sfx.click();
      setShowWarmup(true);
      return;
    }

    stopSelfPlayback();
    stopSpeaking();
    setMicError('');
    setInterimText('');
    setResult(null);

    if (recordedUrlRef.current) {
      URL.revokeObjectURL(recordedUrlRef.current);
      recordedUrlRef.current = null;
      setRecordedUrl(null);
    }

    if (!micSupported) {
      setMicError(
        'Trình duyệt hiện chưa hỗ trợ nhận diện giọng nói ja-JP (khuyên dùng Chrome/Edge). Bạn hãy nghe mẫu rồi chọn "Không tiện nói?" hoặc tiếp tục nhé.'
      );
      return;
    }

    // Start parallel MediaRecorder + Live AnalyserNode (safe if denied/unavailable)
    const session = createLiveAudioSession();
    audioSessionRef.current = session;
    setIsRecording(true);

    // Start SpeechRecognition immediately in user gesture stack
    const rec = createJapaneseRecognizer({
      onInterim: (text) => {
        setInterimText(text);
      },
      onResult: (primary, alternatives) => {
        const evalRes = evaluatePronunciationChunks({
          spokenText: primary,
          alternatives,
          romaji: target.romaji,
          ja: target.ja,
          kana: target.kana
        });
        setInterimText('');
        setResult(evalRes);
        onScored?.(evalRes);
        if (evalRes.score >= 75) {
          sfx.correct(evalRes.score >= 90 ? 3 : 2);
        } else if (evalRes.score >= 45) {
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
        cleanupRecording(false);
      }
    });

    if (!rec) {
      cleanupRecording(true);
      setMicError('Không thể khởi tạo micro trên trình duyệt này.');
      return;
    }

    recognizerRef.current = rec;

    // Kick off MediaRecorder + AnalyserNode in parallel
    session.start().then(({ analyser: node }) => {
      if (audioSessionRef.current === session && node) {
        setAnalyser(node);
      }
    });

    try {
      rec.start();
    } catch {
      cleanupRecording(true);
      setMicError('Không thể mở micro. Hãy thử bấm lại hoặc chọn "Không tiện nói?".');
    }
  };

  const handleToggleSelfPlay = () => {
    if (!recordedUrl) return;
    if (isPlayingSelf) {
      stopSelfPlayback();
      return;
    }
    stopSpeaking();
    const audio = new Audio(recordedUrl);
    audio.playsInline = true;
    audio.preload = 'auto';
    selfAudioRef.current = audio;
    audio.onplay = () => setIsPlayingSelf(true);
    audio.onended = () => {
      setIsPlayingSelf(false);
      selfAudioRef.current = null;
    };
    audio.onerror = () => {
      setIsPlayingSelf(false);
      selfAudioRef.current = null;
      setMicError('Không phát lại được bản ghi âm trên trình duyệt này. Bạn thử thu lại nhé!');
    };
    audio.play().catch(() => {
      setIsPlayingSelf(false);
      selfAudioRef.current = null;
      setMicError('Trình duyệt đang chặn tự phát âm thanh. Hãy bấm lại nút "Nghe lại giọng mình" nhé!');
    });
  };

  return (
    <div className="space-y-3 w-full">
      {/* Live Waveform while recording */}
      <AnimatePresence>
        {isRecording && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="bg-[#F0FDF4] border-2 border-[#86EFAC] rounded-2xl p-3 space-y-1.5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-black text-[#15803D]">
                <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444] animate-ping" />
                Đang ghi âm & nghe tiếng Nhật (ja-JP)...
              </span>
              <span className="text-[10px] font-black text-[#166534] bg-white px-2 py-0.5 rounded-full">
                Live
              </span>
            </div>

            <LiveWaveform analyser={analyser} active={isRecording} barCount={compact ? 16 : 22} />

            {interimText && (
              <p className="text-xs font-extrabold text-[#166534] text-center bg-white/80 rounded-xl px-2.5 py-1">
                “{interimText}”
              </p>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Pre-permission Mic Warmup Card (first time only) */}
      <AnimatePresence>
        {showWarmup && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.16 }}
            className="bg-[#FFFBEB] border-2 border-[#FCD34D] rounded-2xl p-3.5 space-y-3"
          >
            <div className="flex items-center gap-3">
              <MochiMascot mood="happy" size={56} className="shrink-0" />
              <div className="text-left min-w-0">
                <p className="text-xs font-black text-[#92400E]">Sẵn sàng luyện nói chưa?</p>
                <p className="text-xs font-bold text-[#78350F] leading-snug mt-0.5">
                  Cho phép Micro để Mochi chấm phát âm nhé — hoặc bấm &ldquo;Không tiện nói&rdquo; nếu bạn đang ở ngoài đường.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 justify-end">
              <button
                type="button"
                onClick={() => {
                  markMicWarmupSeen();
                  setShowWarmup(false);
                  sfx.click();
                  onQuietFallback?.();
                }}
                className="btn-3d-white px-3 py-1.5 text-xs text-[#5C4033]"
              >
                Không tiện nói
              </button>
              <button
                type="button"
                onClick={() => {
                  markMicWarmupSeen();
                  setShowWarmup(false);
                  handleToggleMic(true);
                }}
                className="btn-3d-green px-4 py-1.5 text-xs inline-flex items-center gap-1"
              >
                <Mic className="w-3.5 h-3.5" /> Bật Micro ngay
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Action Row: Record Mic + Optional Quiet Fallback */}
      <div className={`grid gap-2 ${onQuietFallback ? 'grid-cols-1 sm:grid-cols-[1fr_auto]' : 'grid-cols-1'}`}>
        <button
          type="button"
          onClick={() => handleToggleMic(false)}
          className={`btn-3d w-full ${compact ? 'py-2.5 px-4 text-xs' : 'py-3.5 px-4 text-sm'} rounded-2xl font-black flex items-center justify-center gap-2 text-white border-b-4 active:border-b-0 ${
            isRecording
              ? 'bg-[#EF4444] border-[#B91C1C]'
              : micSupported
              ? 'bg-[#0EA5E9] hover:bg-[#38bdf8] border-[#0284C7]'
              : 'bg-[#9CA3AF] border-[#6B7280]'
          }`}
        >
          {isRecording ? (
            <>
              <MicOff className={compact ? 'w-4 h-4' : 'w-5 h-5'} />
              Dừng & chấm phát âm
            </>
          ) : (
            <>
              <Mic className={compact ? 'w-4 h-4' : 'w-5 h-5'} />
              {result ? 'Nói lại để cải thiện điểm' : 'Bấm nói tiếng Nhật (Mic Pro)'}
            </>
          )}
        </button>

        {onQuietFallback && (
          <button
            type="button"
            onClick={() => {
              stopSelfPlayback();
              cleanupRecording(true);
              sfx.click();
              onQuietFallback();
            }}
            className={`btn-3d-white ${compact ? 'py-2.5 px-3 text-xs' : 'py-3 px-4 text-xs sm:text-sm'} flex items-center justify-center gap-1.5 text-[#5C4033] border-[#FDE68A] bg-[#FFFDF5] whitespace-nowrap`}
          >
            <VolumeX className="w-4 h-4 text-[#D97706]" />
            {quietFallbackLabel}
          </button>
        )}
      </div>

      {/* Compare Voice Row: Self-Playback vs Model Audio */}
      {recordedUrl && !isRecording && (
        <motion.div
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap items-center justify-between gap-2 bg-[#FFFDF5] border border-[#FDE68A] rounded-2xl px-3 py-2"
        >
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleToggleSelfPlay}
              className={`btn-3d inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-black border border-b-2 ${
                isPlayingSelf
                  ? 'bg-[#FF9600] border-[#CC7700] text-white'
                  : 'bg-[#FFF4B8] hover:bg-[#ffe999] border-[#F5C518] text-[#92400E]'
              }`}
            >
              {isPlayingSelf ? (
                <>
                  <Square className="w-3.5 h-3.5 fill-current" /> Dừng giọng mình
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" /> Nghe lại giọng mình
                </>
              )}
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <span className="text-[10px] font-extrabold text-[#78716C]">Giọng mẫu:</span>
            <AudioButtons text={target.ja} idPrefix={`${idPrefix}-cmp`} size="sm" />
          </div>
        </motion.div>
      )}

      {/* 3-Color Fuzzy Pronunciation Breakdown */}
      <AnimatePresence>
        {result && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0 }}
            className={`rounded-2xl p-3.5 border-2 space-y-2.5 ${
              result.verdict === 'great'
                ? 'bg-[#F0FDF4] border-[#86EFAC]'
                : result.verdict === 'good'
                ? 'bg-[#FFFBEB] border-[#FCD34D]'
                : 'bg-[#FFF1F2] border-[#FDA4AF]'
            }`}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-black text-[#3C3C3C]">
                  Máy nghe:{' '}
                  <span className="text-[#0369A1] underline decoration-dotted">
                    {result.transcript || '—'}
                  </span>
                </p>
                <p className="text-xs font-bold text-[#57534E] mt-0.5">{result.feedback}</p>
              </div>
              <div className="shrink-0 text-center bg-white rounded-xl px-3 py-1.5 shadow-sm border border-black/5">
                <span
                  className={`block text-xl font-black leading-none ${
                    result.score >= 75
                      ? 'text-[#16A34A]'
                      : result.score >= 45
                      ? 'text-[#D97706]'
                      : 'text-[#E11D48]'
                  }`}
                >
                  {result.score}%
                </span>
                <span className="text-[9px] font-extrabold text-[#78716C] uppercase">Độ khớp</span>
              </div>
            </div>

            {/* Colored phrase chunks */}
            {result.chunks?.length > 0 && (
              <div className="space-y-1.5 pt-1 border-t border-black/5">
                <div className="flex flex-wrap gap-1.5">
                  {result.chunks.map((chunk, i) => {
                    const showJaOnly = displayMode === 'japanese' && chunk.jaChunk;
                    const primary = showJaOnly ? chunk.jaChunk : chunk.text;
                    const sub = displayMode === 'dual' && chunk.jaChunk ? chunk.jaChunk : '';

                    return (
                      <span
                        key={`${chunk.text}-${i}`}
                        className={`inline-flex flex-col items-center px-2.5 py-1 rounded-xl border text-xs font-black ${
                          CHUNK_STATUS_STYLES[chunk.status] || CHUNK_STATUS_STYLES.close
                        }`}
                        title={`Độ khớp cụm: ${chunk.score}%`}
                      >
                        <span>{primary}</span>
                        {sub && <span className="text-[10px] font-bold opacity-80">{sub}</span>}
                      </span>
                    );
                  })}
                </div>

                {/* 3-color legend */}
                <div className="flex flex-wrap items-center gap-3 text-[10px] font-extrabold text-[#6B7280] pt-0.5">
                  <span className="inline-flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-[#22C55E]" /> Chuẩn
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-[#F59E0B]" /> Gần đúng
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-[#F43F5E]" /> Cần đọc lại
                  </span>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Friendly error / fallback message */}
      {micError && (
        <div className="bg-[#FFFBEB] border border-[#FCD34D] rounded-2xl p-3 flex items-start gap-2 text-xs font-bold text-[#92400E]">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{micError}</span>
        </div>
      )}
    </div>
  );
}
