import React, { useEffect, useMemo, useState } from 'react';
import {
  BarChart3,
  Headphones,
  Zap,
  Clock,
  AlertTriangle,
  LifeBuoy,
  Volume2,
  VolumeX,
  HelpCircle,
  Shuffle,
  Trophy,
  BookOpen,
  ArrowRight
} from 'lucide-react';
import { ALL_PHRASES } from '../../data/index.js';
import { useApp } from '../../context/AppContext.jsx';
import DisplayModeToggle from '../common/DisplayModeToggle.jsx';
import JapaneseText from '../common/JapaneseText.jsx';
import AudioButtons from '../common/AudioButtons.jsx';
import MochiMascot from '../artwork/MochiMascot.jsx';
import AudioFlashcardSession from '../review/AudioFlashcardSession.jsx';
import ReflexChallengeSession from '../review/ReflexChallengeSession.jsx';
import MatchMadnessSession from '../review/MatchMadnessSession.jsx';
import {
  SRS_LEVELS,
  buildReviewPool,
  buildReviewQueue,
  formatNextReviewVi,
  getAllTrackablePhrases,
  getGoldenTimePhrases,
  getSrsLevel,
  getSrsLevelDistribution,
  getSrsLevelMeta,
  isPhraseDue
} from '../../utils/srs.js';

export default function ReviewView({
  initialMode = null,
  onClearInitialMode,
  onContinueLearning
}) {
  const { progress, activeMascot, openMascotPicker, toggleSound, openCheatSheet, replayTour, sfx } = useApp();
  const [sessionMode, setSessionMode] = useState(null); // null | 'audio-fc' | 'reflex-5s' | 'match'
  const [sessionPayload, setSessionPayload] = useState({ items: [], isStarter: false });
  const [filter, setFilter] = useState(() =>
    (progress.wrongPhraseIds || []).length > 0 ? 'wrong' : 'due'
  ); // 'wrong' | 'due' | 'level-1..5' | 'all'

  // Support deep-links from Home ("Ghép đôi phản xạ" or "Ôn ngay 2 phút")
  useEffect(() => {
    if (!initialMode) return;
    if (initialMode === 'match') {
      setSessionMode('match');
    } else if (initialMode === 'audio-fc' || initialMode === 'reflex-5s') {
      const { items, isStarter } = buildReviewQueue(ALL_PHRASES, progress, 8);
      setSessionPayload({ items, isStarter });
      setSessionMode(initialMode);
    }
    onClearInitialMode?.();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialMode]);

  const srsRecords = progress.srsRecords || {};
  const wrongSet = useMemo(() => new Set(progress.wrongPhraseIds || []), [progress.wrongPhraseIds]);
  const allTrackable = useMemo(
    () => getAllTrackablePhrases(ALL_PHRASES, progress),
    [progress]
  );

  const poolInfo = useMemo(() => buildReviewPool(ALL_PHRASES, progress), [progress]);
  const goldenPhrases = useMemo(
    () => getGoldenTimePhrases(ALL_PHRASES, progress),
    [progress]
  );
  const levelCounts = useMemo(
    () => getSrsLevelDistribution(ALL_PHRASES, progress),
    [progress]
  );

  // Match Madness pool: unlocked parts (or all Part 1 if user hasn't started)
  const matchPool = useMemo(() => {
    const unlocked = ALL_PHRASES.filter((p) =>
      progress.unlockedParts.includes(p.partNumber)
    );
    const part1 = ALL_PHRASES.filter((p) => p.partNumber === 1);
    return unlocked.length >= 5 ? unlocked : part1;
  }, [progress.unlockedParts]);

  const maxLevelCount = Math.max(1, ...Object.values(levelCounts));

  const listPhrases = useMemo(() => {
    if (filter === 'wrong') {
      return allTrackable.filter((p) => wrongSet.has(p.id));
    }
    if (filter === 'due') {
      return goldenPhrases;
    }
    if (filter.startsWith('level-')) {
      const lvl = Number(filter.split('-')[1]);
      return poolInfo.phrases.filter(
        (p) => !poolInfo.isStarter && getSrsLevel(srsRecords[p.id]) === lvl
      );
    }
    return ALL_PHRASES.filter((p) => progress.unlockedParts.includes(p.partNumber));
  }, [
    filter,
    allTrackable,
    wrongSet,
    goldenPhrases,
    poolInfo,
    srsRecords,
    progress.unlockedParts
  ]);

  const launchMode = (mode) => {
    sfx.click();
    if (mode === 'match') {
      setSessionMode('match');
      return;
    }
    const { items, isStarter } = buildReviewQueue(ALL_PHRASES, progress, 8);
    setSessionPayload({ items, isStarter });
    setSessionMode(mode);
  };

  const greetName = progress.nickname ? `, ${progress.nickname}` : '';

  return (
    <div className="flex flex-col min-h-full">
      {/* Sticky Header */}
      <div className="sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-[#EEF2EA] px-4 py-3 flex flex-col gap-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <BarChart3 className="w-5 h-5 text-[#EA580C] shrink-0" />
            <h1 className="text-base sm:text-lg font-black text-[#3C3C3C] truncate">
              Sổ lỗi sai & Thời điểm vàng
            </h1>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                sfx.click();
                openMascotPicker();
              }}
              aria-label={`Đổi bạn đồng hành (đang chọn ${activeMascot.name})`}
              title={`Bạn đồng hành: ${activeMascot.name} — bấm để đổi`}
              style={{
                backgroundColor: activeMascot.accentBg,
                borderColor: activeMascot.accentColor
              }}
              className="hidden md:inline-flex w-8 h-8 rounded-full border-2 overflow-hidden items-end justify-center shrink-0 hover:scale-105 active:scale-95 transition-transform shadow-sm"
            >
              <img
                src={activeMascot.image}
                alt={activeMascot.name}
                draggable={false}
                className="w-full h-full object-contain scale-110"
              />
            </button>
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
            <button
              type="button"
              onClick={() => {
                sfx.click();
                replayTour('review');
              }}
              aria-label="Xem lại hướng dẫn tab Ôn tập"
              title="Xem hướng dẫn nhanh"
              className="w-7 h-7 rounded-full inline-flex items-center justify-center bg-[#FFF4B8] hover:bg-[#ffe999] text-[#B45309] border border-[#FDE68A]"
            >
              <HelpCircle className="w-4 h-4" />
            </button>
          </div>
        </div>
        <div className="hidden md:block">
          <DisplayModeToggle />
        </div>
      </div>

      <div className="p-4 sm:p-6 pb-32 md:pb-12 space-y-5 overflow-x-hidden">
        {/* Active Mini-game / Review Sessions */}
        {sessionMode === 'match' && (
          <MatchMadnessSession
            pool={matchPool}
            onExit={() => setSessionMode(null)}
          />
        )}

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
            {/* 5-Level MochiMochi Memory Chart */}
            <div
              data-tour="srs-levels"
              className="bg-gradient-to-br from-[#FFFDF5] to-[#FEF9C3] border-2 border-[#FDE68A] rounded-3xl p-4 sm:p-5 space-y-4"
            >
              <div className="flex items-center gap-3">
                <MochiMascot
                  mood={wrongSet.size > 0 ? 'surprised' : 'cheer'}
                  size={64}
                  className="shrink-0"
                />
                <div className="min-w-0">
                  <h2 className="text-base sm:text-lg font-black text-[#5C4033] leading-snug">
                    {goldenPhrases.length > 0
                      ? `Có ${goldenPhrases.length} câu đến Thời điểm vàng${greetName}!`
                      : wrongSet.size > 0
                      ? `Sổ lỗi sai đang giữ ${wrongSet.size} câu cần chinh phục`
                      : `Trí nhớ đang rất vững${greetName}!`}
                  </h2>
                  <p className="text-xs font-bold text-[#78716C] mt-0.5">
                    Câu làm sai hoặc phát âm vàng/đỏ tự động xếp vào Cấp 1 (10 phút).
                  </p>
                </div>
              </div>

              {/* 5 Vertical Level Bars (Clickable to filter) */}
              <div className="grid grid-cols-5 gap-1.5 sm:gap-2 items-end pt-2">
                {SRS_LEVELS.map((lvl) => {
                  const cnt = levelCounts[lvl.level] || 0;
                  const heightPct = cnt > 0 ? Math.max(22, Math.round((cnt / maxLevelCount) * 100)) : 12;
                  const active = filter === `level-${lvl.level}`;

                  return (
                    <button
                      key={lvl.level}
                      type="button"
                      onClick={() => {
                        sfx.click();
                        setFilter(active ? 'all' : `level-${lvl.level}`);
                      }}
                      className={`flex flex-col items-center gap-1 rounded-2xl p-1.5 transition-all ${
                        active ? 'bg-white ring-2 ring-[#5C4033] shadow-sm' : 'hover:bg-white/70'
                      }`}
                    >
                      <span className={`text-xs font-black ${lvl.textClass}`}>{cnt}</span>
                      <div className="w-full h-14 bg-white/80 rounded-xl flex items-end p-1 overflow-hidden border border-black/5">
                        <div
                          className="w-full rounded-lg transition-all duration-500"
                          style={{ height: `${heightPct}%`, backgroundColor: lvl.color }}
                        />
                      </div>
                      <span className="text-[10px] font-black text-[#4B5563] leading-none">
                        {lvl.label}
                      </span>
                      <span className="text-[9px] font-bold text-[#78716C] leading-none truncate max-w-full">
                        {lvl.shortLabel}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Featured Mini-Game: Match Madness (Ghép đôi phản xạ) */}
            <button
              data-tour="match-madness"
              type="button"
              onClick={() => launchMode('match')}
              className="btn-3d w-full bg-gradient-to-r from-[#58CC02] to-[#46A302] hover:brightness-105 text-white border-b-[5px] border-[#357A01] rounded-3xl p-4 sm:p-5 text-left flex items-center justify-between gap-3 shadow-md"
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span className="w-12 h-12 rounded-2xl bg-white/25 flex items-center justify-center shrink-0">
                  <Shuffle className="w-6 h-6 stroke-[2.6]" />
                </span>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-[10px] font-black uppercase bg-[#FFE066] text-[#5C4033] px-2 py-0.5 rounded-full">
                      Mini-game hot
                    </span>
                    {(progress.matchBestScore || 0) > 0 && (
                      <span className="inline-flex items-center gap-0.5 text-[10px] font-black bg-white/25 px-2 py-0.5 rounded-full">
                        <Trophy className="w-3 h-3" /> Kỷ lục {progress.matchBestScore}
                      </span>
                    )}
                  </div>
                  <h3 className="text-base sm:text-lg font-black leading-tight mt-0.5">
                    Ghép đôi phản xạ (Match Madness)
                  </h3>
                  <p className="text-xs font-bold text-white/90 mt-0.5">
                    Thư giãn hoặc Đua tốc độ 60 giây • Chạm thẻ Nhật tự phát âm!
                  </p>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 shrink-0" />
            </button>

            {/* 2 Classic 3-Minute SRS Launchers */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => launchMode('audio-fc')}
                className="btn-3d bg-[#EEF9FF] hover:bg-[#e0f4ff] border-2 border-[#7DD3FC] border-b-[5px] rounded-3xl p-4 text-left flex flex-col justify-between gap-2.5"
              >
                <div className="flex items-center justify-between w-full">
                  <span className="w-10 h-10 rounded-2xl bg-[#0EA5E9] text-white flex items-center justify-center shadow-sm">
                    <Headphones className="w-5 h-5" />
                  </span>
                  <span className="text-[10px] font-black bg-white text-[#0284C7] px-2.5 py-0.5 rounded-full border border-[#BAE6FD]">
                    3 phút • +20 XP
                  </span>
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-black text-[#0C4A6E]">
                    Flashcard âm thanh
                  </h3>
                  <p className="text-xs font-bold text-[#0369A1]/85 mt-0.5 leading-snug">
                    Chỉ nghe tiếng Nhật → chấm Quên / Hơi khựng / Thuộc lòng.
                  </p>
                </div>
              </button>

              <button
                type="button"
                onClick={() => launchMode('reflex-5s')}
                className="btn-3d bg-[#FFF7ED] hover:bg-[#ffeed9] border-2 border-[#FDBA74] border-b-[5px] rounded-3xl p-4 text-left flex flex-col justify-between gap-2.5"
              >
                <div className="flex items-center justify-between w-full">
                  <span className="w-10 h-10 rounded-2xl bg-[#FF9600] text-white flex items-center justify-center shadow-sm">
                    <Zap className="w-5 h-5 fill-white" />
                  </span>
                  <span className="text-[10px] font-black bg-white text-[#C2410C] px-2.5 py-0.5 rounded-full border border-[#FED7AA]">
                    5 giây / câu • +20 XP
                  </span>
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-black text-[#7C2D12]">
                    Thử thách phản xạ 5 giây
                  </h3>
                  <p className="text-xs font-bold text-[#9A3412]/85 mt-0.5 leading-snug">
                    Đọc nghĩa tiếng Việt → bật ra câu tiếng Nhật trong 5 giây!
                  </p>
                </div>
              </button>
            </div>

            {/* Mistake Notebook & Golden Time List */}
            <div className="space-y-3 pt-1">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-sm font-black text-[#3C3C3C] flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-[#EA580C]" />
                  {filter === 'wrong'
                    ? `Sổ lỗi sai (${listPhrases.length})`
                    : filter === 'due'
                    ? `Thời điểm vàng (${listPhrases.length})`
                    : filter.startsWith('level-')
                    ? `Cấp ${filter.split('-')[1]} (${listPhrases.length})`
                    : `Tất cả đã mở (${listPhrases.length})`}
                </h3>
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                {[
                  { id: 'wrong', label: `Sổ lỗi sai (${wrongSet.size})` },
                  { id: 'due', label: `Thời điểm vàng (${goldenPhrases.length})` },
                  { id: 'all', label: 'Tất cả đã mở' }
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => {
                      sfx.click();
                      setFilter(f.id);
                    }}
                    className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold whitespace-nowrap border transition-all shrink-0 ${
                      filter === f.id
                        ? 'bg-[#5C4033] text-white border-[#5C4033]'
                        : 'bg-[#F3F4F6] text-[#4B5563] border-[#E5E7EB] hover:bg-[#E5E7EB]'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              {/* Cute Empty State for Mistake Notebook */}
              {listPhrases.length === 0 ? (
                <div className="bg-[#FFFDF5] border-2 border-dashed border-[#FDE68A] rounded-3xl p-6 text-center space-y-3">
                  <div className="flex justify-center">
                    <MochiMascot mood="cheer" size={88} />
                  </div>
                  <p className="text-base font-black text-[#5C4033]">
                    {filter === 'wrong'
                      ? `Sổ lỗi sai trống trơn${greetName}! Quá đỉnh luôn!`
                      : filter === 'due'
                      ? 'Chưa có câu nào đến Thời điểm vàng!'
                      : 'Chưa có mẫu câu ở cấp nhớ này.'}
                  </p>
                  <p className="text-xs font-bold text-[#78716C] max-w-xs mx-auto">
                    {filter === 'wrong'
                      ? 'Mọi câu trả lời sai hoặc phát âm vàng/đỏ sẽ tự động lưu vào đây để bạn ôn lại.'
                      : 'Học thêm bài mới ở lộ trình để Mochi tự động hẹn giờ ôn tập nhé.'}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      sfx.click();
                      onContinueLearning?.();
                    }}
                    className="btn-3d-green px-6 py-3 text-sm inline-flex items-center gap-1.5"
                  >
                    Tiếp tục bài học tiếp theo <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {listPhrases.map((p) => {
                    const rec = srsRecords[p.id];
                    const isWrong = wrongSet.has(p.id);
                    const due = isPhraseDue(rec);
                    const level = getSrsLevel(rec);
                    const meta = getSrsLevelMeta(level);
                    const badgeLabel = formatNextReviewVi(rec);

                    return (
                      <div
                        key={p.id}
                        className="bg-[#F9FAFB] border border-[#E5E7EB] rounded-2xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap mb-1">
                            <span
                              className={`text-[10px] font-black px-2 py-0.5 rounded-full border ${meta.bgClass} ${meta.borderClass} ${meta.textClass}`}
                            >
                              {meta.label} • {meta.shortLabel}
                            </span>
                            {rec?.reason === 'speech' && (
                              <span className="text-[10px] font-black bg-[#E0F2FE] text-[#0369A1] px-2 py-0.5 rounded-full">
                                Phát âm
                              </span>
                            )}
                            {isWrong && (
                              <span className="text-[10px] font-black bg-[#FEE2E2] text-[#B91C1C] px-2 py-0.5 rounded-full inline-flex items-center gap-0.5">
                                <AlertTriangle className="w-3 h-3" /> Sai {rec?.wrongCount || 1}×
                              </span>
                            )}
                            {due && (
                              <span className="text-[10px] font-black bg-[#FEF3C7] text-[#B45309] px-2 py-0.5 rounded-full inline-flex items-center gap-0.5">
                                <Clock className="w-3 h-3" /> {badgeLabel}
                              </span>
                            )}
                          </div>
                          <JapaneseText romaji={p.romaji} ja={p.ja} size="md" showChunkToggle />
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
