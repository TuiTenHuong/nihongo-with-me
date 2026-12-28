import React, { useMemo, useState } from 'react';
import {
  BarChart3,
  Headphones,
  Zap,
  Clock,
  AlertTriangle,
  CheckCircle2,
  LifeBuoy,
  Volume2,
  VolumeX
} from 'lucide-react';
import { ALL_PHRASES } from '../../data/index.js';
import { useApp } from '../../context/AppContext.jsx';
import DisplayModeToggle from '../common/DisplayModeToggle.jsx';
import JapaneseText from '../common/JapaneseText.jsx';
import AudioButtons from '../common/AudioButtons.jsx';
import MochiMascot from '../artwork/MochiMascot.jsx';
import AudioFlashcardSession from '../review/AudioFlashcardSession.jsx';
import ReflexChallengeSession from '../review/ReflexChallengeSession.jsx';
import {
  buildReviewPool,
  buildReviewQueue,
  formatNextReviewVi,
  isPhraseDue
} from '../../utils/srs.js';

export default function ReviewView() {
  const { progress, toggleSound, openCheatSheet, sfx } = useApp();
  const [sessionMode, setSessionMode] = useState(null); // null | 'audio-fc' | 'reflex-5s'
  const [sessionPayload, setSessionPayload] = useState({ items: [], isStarter: false });
  const [filter, setFilter] = useState('due'); // 'due' | 'wrong' | 'learned' | 'all'

  const srsRecords = progress.srsRecords || {};
  const wrongSet = useMemo(() => new Set(progress.wrongPhraseIds || []), [progress.wrongPhraseIds]);
  const masteredSet = useMemo(
    () => new Set(progress.masteredPhraseIds || []),
    [progress.masteredPhraseIds]
  );

  const poolInfo = useMemo(() => buildReviewPool(ALL_PHRASES, progress), [progress]);

  const counts = useMemo(() => {
    const dueCount = poolInfo.phrases.filter((p) => isPhraseDue(srsRecords[p.id])).length;
    const wrongCount = (progress.wrongPhraseIds || []).length;
    const strongCount = Object.values(srsRecords).filter(
      (r) => r?.lastRating === 'mastered' && !isPhraseDue(r)
    ).length;
    return { dueCount, wrongCount, strongCount };
  }, [poolInfo.phrases, srsRecords, progress.wrongPhraseIds]);

  const listPhrases = useMemo(() => {
    if (filter === 'wrong') {
      return ALL_PHRASES.filter((p) => wrongSet.has(p.id));
    }
    if (filter === 'learned') {
      return ALL_PHRASES.filter((p) => masteredSet.has(p.id));
    }
    if (filter === 'due') {
      return poolInfo.phrases.filter((p) => isPhraseDue(srsRecords[p.id]));
    }
    return ALL_PHRASES.filter((p) => progress.unlockedParts.includes(p.partNumber));
  }, [filter, wrongSet, masteredSet, poolInfo.phrases, srsRecords, progress.unlockedParts]);

  const launchMode = (mode) => {
    sfx.click();
    const { items, isStarter } = buildReviewQueue(ALL_PHRASES, progress, 8);
    setSessionPayload({ items, isStarter });
    setSessionMode(mode);
  };

  return (
    <div className="flex flex-col min-h-full">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-[#EEF2EA] px-4 py-3 flex flex-col gap-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <BarChart3 className="w-5 h-5 text-[#EA580C] shrink-0" />
            <h1 className="text-base sm:text-lg font-black text-[#3C3C3C] truncate">
              Ôn tập phản xạ SRS
            </h1>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                sfx.click();
                openCheatSheet();
              }}
              className="hidden md:inline-flex items-center gap-1 text-[11px] font-black text-[#0369A1] bg-[#E0F2FE] hover:bg-[#bae6fd] px-2.5 py-1 rounded-full transition-colors"
            >
              <LifeBuoy className="w-3.5 h-3.5" />
              Phao giao tiếp
            </button>
            <button
              type="button"
              onClick={toggleSound}
              aria-label="Bật/tắt hiệu ứng âm thanh"
              className="hidden md:inline-flex w-7 h-7 rounded-full items-center justify-center bg-[#F3F4F6] hover:bg-[#E5E7EB]"
            >
              {progress.soundEnabled ? (
                <Volume2 className="w-3.5 h-3.5 text-[#58CC02]" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 text-[#9CA3AF]" />
              )}
            </button>
            <span className="text-[11px] font-black bg-[#FFEDD5] text-[#C2410C] px-2.5 py-1 rounded-full shrink-0">
              Phiên 3 phút
            </span>
          </div>
        </div>
        <div className="hidden md:block">
          <DisplayModeToggle />
        </div>
      </div>

      <div className="p-4 sm:p-6 pb-28 md:pb-12 space-y-5 overflow-x-hidden">
        {/* Active SRS Session View */}
        {sessionMode === 'audio-fc' && (
          <AudioFlashcardSession
            initialCards={sessionPayload.items}
            isStarter={sessionPayload.isStarter}
            onExit={() => setSessionMode(null)}
          />
        )}

        {sessionMode === 'reflex-5s' && (
          <ReflexChallengeSession
            initialCards={sessionPayload.items}
            isStarter={sessionPayload.isStarter}
            onExit={() => setSessionMode(null)}
          />
        )}

        {/* Review Hub Dashboard */}
        {!sessionMode && (
          <>
            {/* SRS Summary Banner */}
            <div className="bg-gradient-to-br from-[#FFFDF5] to-[#FEF9C3] border-2 border-[#FDE68A] rounded-3xl p-4 sm:p-5">
              <div className="flex items-center gap-3 mb-4">
                <MochiMascot mood={counts.wrongCount > 0 ? 'surprised' : 'cheer'} size={66} />
                <div>
                  <h2 className="text-base sm:text-lg font-black text-[#5C4033]">
                    {poolInfo.isStarter
                      ? 'Sẵn sàng ôn tập phản xạ đầu tiên!'
                      : counts.dueCount > 0
                      ? `Bạn có ${counts.dueCount} mẫu câu đến hạn ôn!`
                      : 'Tuyệt vời! Mọi câu đã được lên lịch nhắc ôn!'}
                  </h2>
                  <p className="text-xs font-bold text-[#78716C] mt-0.5">
                    Hệ thống tự động gom câu đã học & câu làm sai từ tab Học tập.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-2.5 text-center">
                <div className="bg-white/90 border border-[#BAE6FD] rounded-2xl p-2.5">
                  <div className="flex items-center justify-center gap-1 text-[#0284C7] font-black text-xl">
                    <Clock className="w-4 h-4" /> {counts.dueCount}
                  </div>
                  <p className="text-[10px] font-extrabold text-[#0369A1]">Cần ôn ngay</p>
                </div>
                <div className="bg-white/90 border border-[#FCA5A5] rounded-2xl p-2.5">
                  <div className="flex items-center justify-center gap-1 text-[#DC2626] font-black text-xl">
                    <AlertTriangle className="w-4 h-4" /> {counts.wrongCount}
                  </div>
                  <p className="text-[10px] font-extrabold text-[#991B1B]">Hay làm sai</p>
                </div>
                <div className="bg-white/90 border border-[#86EFAC] rounded-2xl p-2.5">
                  <div className="flex items-center justify-center gap-1 text-[#16A34A] font-black text-xl">
                    <CheckCircle2 className="w-4 h-4" /> {counts.strongCount}
                  </div>
                  <p className="text-[10px] font-extrabold text-[#15803D]">Thuộc vững</p>
                </div>
              </div>
            </div>

            {/* 2 Quick 3-Minute Mode Launchers */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {/* Mode 1: Audio-Only SRS Flashcards */}
              <button
                type="button"
                onClick={() => launchMode('audio-fc')}
                className="btn-3d bg-[#EEF9FF] hover:bg-[#e0f4ff] border-2 border-[#7DD3FC] border-b-[5px] rounded-3xl p-5 text-left flex flex-col justify-between gap-3"
              >
                <div className="flex items-center justify-between w-full">
                  <span className="w-12 h-12 rounded-2xl bg-[#0EA5E9] text-white flex items-center justify-center shadow-sm">
                    <Headphones className="w-6 h-6" />
                  </span>
                  <span className="text-[11px] font-black bg-white text-[#0284C7] px-2.5 py-1 rounded-full border border-[#BAE6FD]">
                    3 phút • +20 XP
                  </span>
                </div>
                <div>
                  <h3 className="text-base font-black text-[#0C4A6E]">
                    Flashcard âm thanh
                  </h3>
                  <p className="text-xs font-bold text-[#0369A1]/85 mt-1 leading-relaxed">
                    Chỉ phát tiếng Nhật → tự nghĩ nghĩa & đọc theo → chấm <strong>Quên / Hơi khựng / Thuộc lòng</strong> để hẹn lịch ôn lại.
                  </p>
                </div>
              </button>

              {/* Mode 2: 5-Second Reflex Challenge */}
              <button
                type="button"
                onClick={() => launchMode('reflex-5s')}
                className="btn-3d bg-[#FFF7ED] hover:bg-[#ffeed9] border-2 border-[#FDBA74] border-b-[5px] rounded-3xl p-5 text-left flex flex-col justify-between gap-3"
              >
                <div className="flex items-center justify-between w-full">
                  <span className="w-12 h-12 rounded-2xl bg-[#FF9600] text-white flex items-center justify-center shadow-sm">
                    <Zap className="w-6 h-6 fill-white" />
                  </span>
                  <span className="text-[11px] font-black bg-white text-[#C2410C] px-2.5 py-1 rounded-full border border-[#FED7AA]">
                    5 giây / câu • +20 XP
                  </span>
                </div>
                <div>
                  <h3 className="text-base font-black text-[#7C2D12]">
                    Thử thách phản xạ 5 giây
                  </h3>
                  <p className="text-xs font-bold text-[#9A3412]/85 mt-1 leading-relaxed">
                    Hiện tình huống tiếng Việt → đếm ngược <strong>5 giây</strong> ép bạn bật ra câu tiếng Nhật ngay lập tức!
                  </p>
                </div>
              </button>
            </div>

            {/* Filterable SRS Phrase List */}
            <div className="space-y-3 pt-1">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-black text-[#3C3C3C]">
                  Kho mẫu câu SRS ({listPhrases.length})
                </h3>
              </div>

              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {[
                  { id: 'due', label: 'Cần ôn ngay' },
                  { id: 'wrong', label: 'Hay làm sai' },
                  { id: 'learned', label: 'Đã học' },
                  { id: 'all', label: 'Tất cả đã mở' }
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => {
                      sfx.click();
                      setFilter(f.id);
                    }}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold whitespace-nowrap border transition-all ${
                      filter === f.id
                        ? 'bg-[#5C4033] text-white border-[#5C4033]'
                        : 'bg-[#F3F4F6] text-[#4B5563] border-[#E5E7EB] hover:bg-[#E5E7EB]'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              {listPhrases.length === 0 ? (
                <div className="bg-[#F9FAFB] border border-dashed border-[#D1D5DB] rounded-2xl p-6 text-center">
                  <p className="text-sm font-extrabold text-[#6B7280]">
                    {filter === 'wrong'
                      ? 'Chưa có mẫu câu nào bị làm sai. Quá đỉnh!'
                      : filter === 'learned'
                      ? 'Hoàn thành 1 bài học ở tab Học tập để tự gom câu vào đây nhé!'
                      : 'Không có câu nào đến hạn ôn lúc này. Tuyệt vời!'}
                  </p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {listPhrases.map((p) => {
                    const rec = srsRecords[p.id];
                    const isWrong = wrongSet.has(p.id);
                    const due = isPhraseDue(rec);
                    const badgeLabel = formatNextReviewVi(rec);

                    return (
                      <div
                        key={p.id}
                        className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-2xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap mb-1">
                            <span className="text-[10px] font-black bg-white border border-[#E5E7EB] text-[#6B7280] px-2 py-0.5 rounded-full">
                              Part {p.partNumber}
                            </span>
                            {isWrong && (
                              <span className="text-[10px] font-black bg-[#FEE2E2] text-[#B91C1C] px-2 py-0.5 rounded-full">
                                Làm sai {rec?.wrongCount || 1}×
                              </span>
                            )}
                            <span
                              className={`text-[10px] font-black px-2 py-0.5 rounded-full ${
                                due
                                  ? 'bg-[#FEF3C7] text-[#B45309]'
                                  : 'bg-[#DCFCE7] text-[#15803D]'
                              }`}
                            >
                              {badgeLabel}
                            </span>
                          </div>
                          <JapaneseText romaji={p.romaji} ja={p.ja} size="md" />
                          <p className="text-xs sm:text-sm font-bold text-[#15803D]">{p.vi}</p>
                        </div>
                        <AudioButtons text={p.ja} idPrefix={`srs-list-${p.id}`} size="sm" />
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
