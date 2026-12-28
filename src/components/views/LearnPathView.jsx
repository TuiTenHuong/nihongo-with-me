import React, { useState } from 'react';
import {
  BookOpenText,
  FastForward,
  Lock,
  PenTool,
  Check,
  BookMarked,
  LifeBuoy,
  Volume2,
  VolumeX,
  HelpCircle,
  Clock,
  Shuffle,
  ArrowRight
} from 'lucide-react';
import { ALL_PHRASES, COURSES, KANA_COURSES, LESSONS_BY_ID } from '../../data/index.js';
import { useApp } from '../../context/AppContext.jsx';
import DisplayModeToggle from '../common/DisplayModeToggle.jsx';
import ChibiMascot from '../artwork/ChibiMascot.jsx';
import { PathNodeIcon } from '../artwork/PathIcons.jsx';
import TreasureChestNode from '../artwork/TreasureChestNode.jsx';
import PartGuideModal from '../modals/PartGuideModal.jsx';
import JumpModal from '../modals/JumpModal.jsx';
import { fireChestConfetti } from '../../utils/confetti.js';
import { getGoldenTimePhrases } from '../../utils/srs.js';
import { MASCOTS } from '../../data/mascots.ts';

// Winding S-curve horizontal offsets kept safe for narrow mobile screens (360px+)
const OFFSETS = [0, 36, 52, 22, -26, -44];

export default function LearnPathView({
  onOpenLesson,
  onOpenCourseModal,
  onGoToWrite,
  onOpenReviewMode
}) {
  const {
    progress,
    activeMascot,
    openMascotPicker,
    claimTreasureChest,
    toggleSound,
    openCheatSheet,
    replayTour,
    showToast,
    sfx
  } = useApp();
  const [guidePart, setGuidePart] = useState(null);
  const [jumpPart, setJumpPart] = useState(null);

  const goldenCount = getGoldenTimePhrases(ALL_PHRASES, progress).length;

  const activeCourseId = progress.activeCourseId || 'comm-zero';
  const isKanaCourse = activeCourseId === 'hiragana' || activeCourseId === 'katakana';
  const courseMeta = COURSES.find((c) => c.id === activeCourseId) || COURSES[0];

  const allParts = isKanaCourse
    ? KANA_COURSES[activeCourseId].parts
    : COURSES[0].parts;

  const claimedSet = new Set(progress.claimedChests || []);

  // Determine first uncompleted lesson across unlocked parts
  let firstActiveLessonId = null;
  for (const part of allParts) {
    const unlocked = isKanaCourse || progress.unlockedParts.includes(part.number);
    if (!unlocked) continue;
    for (const lid of part.lessonIds) {
      if (!progress.completedLessons.includes(lid)) {
        firstActiveLessonId = lid;
        break;
      }
    }
    if (firstActiveLessonId) break;
  }

  const handleOpenChest = (e, chestId, status, remainingCount) => {
    if (status === 'claimed') return;
    if (status === 'locked') {
      sfx.click();
      showToast(
        `Hoàn thành thêm ${remainingCount} bài học nữa để mở rương +50 XP nhé!`,
        'warning'
      );
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const origin = {
      x: (rect.left + rect.width / 2) / Math.max(1, window.innerWidth),
      y: (rect.top + rect.height / 2) / Math.max(1, window.innerHeight)
    };
    sfx.chestOpen();
    fireChestConfetti(origin);
    claimTreasureChest(chestId, 50);
    showToast('Chúc mừng! Bạn mở rương nhận được +50 XP! 🎁', 'success');
  };

  return (
    <div className="flex flex-col min-h-full">
      {/* Sticky top header */}
      <div className="sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-[#EEF2EA] px-4 py-3 flex flex-col gap-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-xl shrink-0" aria-hidden="true">
              {courseMeta.emoji || '🗾'}
            </span>
            <h1 className="text-base sm:text-lg font-black text-[#46A302] truncate">
              {courseMeta.title}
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
              data-tour="cheat-sheet-btn"
              onClick={() => {
                sfx.click();
                openCheatSheet();
              }}
              className="hidden md:inline-flex items-center gap-1 text-[11px] font-black text-[#0369A1] bg-[#E0F2FE] hover:bg-[#bae6fd] px-2.5 py-1 rounded-full transition-colors"
              title="Mở Phao giao tiếp 30 giây"
            >
              <LifeBuoy className="w-3.5 h-3.5" />
              Phao giao tiếp
            </button>
            <button
              type="button"
              onClick={toggleSound}
              aria-label="Bật/tắt hiệu ứng âm thanh"
              className="hidden md:inline-flex w-7 h-7 rounded-full items-center justify-center bg-[#F3F4F6] hover:bg-[#E5E7EB] transition-colors"
              title={progress.soundEnabled ? 'Tắt hiệu ứng âm thanh' : 'Bật hiệu ứng âm thanh'}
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
                replayTour('learn');
              }}
              aria-label="Xem lại hướng dẫn tab Học tập"
              title="Xem hướng dẫn nhanh"
              className="w-7 h-7 rounded-full inline-flex items-center justify-center bg-[#FFF4B8] hover:bg-[#ffe999] text-[#B45309] border border-[#FDE68A]"
            >
              <HelpCircle className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                sfx.click();
                onOpenCourseModal?.();
              }}
              className="text-[11px] font-black text-[#B45309] bg-[#FFF4B8] hover:bg-[#ffe999] px-2.5 py-1 rounded-full shrink-0 inline-flex items-center gap-1 transition-colors"
            >
              <BookMarked className="w-3.5 h-3.5" />
              {isKanaCourse ? 'Đổi khóa' : '3 khóa học'}
            </button>
          </div>
        </div>

        {/* Context Bar */}
        {isKanaCourse ? (
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="text-xs font-bold text-[#78716C]">
              {activeCourseId === 'hiragana'
                ? 'Học từng nhóm 3–5 chữ kèm mẹo nhớ Việt'
                : 'Học 3–5 chữ/lần + từ mượn tiếng Anh thực tế'}
            </span>
            <button
              type="button"
              onClick={() => {
                sfx.click();
                onGoToWrite?.(activeCourseId);
              }}
              className="btn-3d bg-[#FFF4B8] border border-[#F5C518] border-b-2 text-[#92400E] px-3 py-1 rounded-xl text-xs font-black inline-flex items-center gap-1.5"
            >
              <PenTool className="w-3.5 h-3.5" />
              Mở bảng Tập viết
            </button>
          </div>
        ) : (
          <div className="hidden md:flex items-center justify-between gap-2 flex-wrap">
            <div data-tour="display-mode">
              <DisplayModeToggle />
            </div>
            <span className="hidden lg:inline text-[11px] font-bold text-[#78716C]">
              Đổi ngay cách hiện chữ toàn app
            </span>
          </div>
        )}
      </div>

      {/* Scrollable winding lesson path */}
      <div className="px-4 sm:px-6 pt-4 pb-32 md:pb-14 space-y-8 overflow-x-hidden">
        {/* Personalized Greeting + Golden Time Reminder Bar + Quick Match Madness Launch */}
        {!isKanaCourse && (
          <div className="space-y-2.5">
            {goldenCount > 0 && (
              <button
                type="button"
                onClick={() => {
                  sfx.click();
                  onOpenReviewMode?.('audio-fc');
                }}
                className="btn-3d w-full bg-gradient-to-r from-[#FFF7ED] via-[#FEF3C7] to-[#FFFBEB] border-2 border-[#F5C518] border-b-4 rounded-2xl px-3.5 py-2.5 flex items-center justify-between gap-2 text-left shadow-sm"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className="w-8 h-8 rounded-xl bg-[#FF9600] text-white flex items-center justify-center shrink-0">
                    <Clock className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-xs font-black text-[#92400E] truncate">
                      Thời điểm vàng: Có {goldenCount} câu đến giờ ôn phản xạ!
                    </p>
                    <p className="text-[11px] font-bold text-[#B45309]">
                      Ôn nhanh 2 phút để nhớ sâu hơn
                    </p>
                  </div>
                </div>
                <span className="bg-[#FF9600] text-white text-[11px] font-black px-2.5 py-1.5 rounded-xl shrink-0 inline-flex items-center gap-1">
                  Ôn ngay <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            )}

            <div className="flex items-center justify-between gap-2 flex-wrap">
              <p className="text-xs font-extrabold text-[#57534E]">
                {progress.nickname
                  ? `Chào ${progress.nickname}! Hôm nay luyện nói 1 bài ngắn nhé 💪`
                  : 'Mỗi ngày 1 bài nhỏ, giao tiếp Nhật thật tự nhiên!'}
              </p>
              <button
                type="button"
                onClick={() => {
                  sfx.click();
                  onOpenReviewMode?.('match');
                }}
                className="btn-3d inline-flex items-center gap-1 bg-[#F0FDF4] hover:bg-[#dcfce7] border border-[#86EFAC] border-b-2 text-[#15803D] px-3 py-1 rounded-full text-[11px] font-black"
              >
                <Shuffle className="w-3.5 h-3.5" /> Ghép đôi phản xạ
              </button>
            </div>
          </div>
        )}
        {allParts.map((part, pIdx) => {
          const isUnlocked = isKanaCourse || progress.unlockedParts.includes(part.number);
          const partCompletedCount = part.lessonIds.filter((id) =>
            progress.completedLessons.includes(id)
          ).length;

          const bannerColor = !isUnlocked
            ? 'bg-[#E5E7EB] border-[#CBD5E1] text-[#6B7280]'
            : activeCourseId === 'hiragana'
            ? 'bg-[#EC4899] border-[#BE185D] text-white shadow-md'
            : activeCourseId === 'katakana'
            ? 'bg-[#0EA5E9] border-[#0284C7] text-white shadow-md'
            : 'bg-[#58CC02] border-[#46A302] text-white shadow-md';

          return (
            <section key={part.number} className="flex flex-col items-center">
              {/* Part Banner */}
              <div
                className={`w-full rounded-2xl p-4 flex items-center justify-between gap-3 border-b-[5px] transition-colors ${bannerColor}`}
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-xs font-black uppercase tracking-wider ${
                        isUnlocked ? 'text-white/90' : 'text-[#9CA3AF]'
                      }`}
                    >
                      Part {part.number}
                    </span>
                    {!isUnlocked && <Lock className="w-3.5 h-3.5 text-[#9CA3AF]" />}
                    {isUnlocked && (
                      <span className="text-[10px] font-black bg-white/25 px-2 py-0.5 rounded-full">
                        {partCompletedCount}/{part.lessonIds.length}
                      </span>
                    )}
                  </div>
                  <h2 className="text-lg sm:text-xl font-black leading-tight mt-0.5">
                    {part.title}
                  </h2>
                  <p
                    className={`text-xs font-bold mt-0.5 ${
                      isUnlocked ? 'text-white/90' : 'text-[#9CA3AF]'
                    }`}
                  >
                    {part.subtitle}
                  </p>
                </div>

                {!isKanaCourse ? (
                  <button
                    type="button"
                    onClick={() => {
                      sfx.click();
                      setGuidePart(part);
                    }}
                    title={`Sổ tay mẫu câu Part ${part.number}`}
                    aria-label={`Mở sổ tay Part ${part.number}`}
                    className={`btn-3d shrink-0 w-11 h-11 rounded-xl flex items-center justify-center border-2 border-b-4 active:border-b-2 ${
                      isUnlocked
                        ? 'bg-[#58CC02] hover:bg-[#61e002] border-white/50 text-white'
                        : 'bg-white/60 hover:bg-white border-[#CBD5E1] text-[#6B7280]'
                    }`}
                  >
                    <BookOpenText className="w-5 h-5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      sfx.click();
                      onGoToWrite?.(activeCourseId);
                    }}
                    title="Tập viết chữ cái trên Canvas"
                    aria-label="Tập viết chữ cái trên Canvas"
                    className="btn-3d shrink-0 w-11 h-11 rounded-xl flex items-center justify-center border-2 border-white/50 border-b-4 bg-white/15 hover:bg-white/25 text-white"
                  >
                    <PenTool className="w-5 h-5" />
                  </button>
                )}
              </div>

              {/* "Học vượt?" teal button for locked Communication Parts 3-5 */}
              {!isUnlocked && !isKanaCourse && (
                <div className="mt-7 mb-2 flex flex-col items-center relative">
                  <div className="animate-bounce-soft bg-[#0D9488] text-white text-xs font-black px-3.5 py-1.5 rounded-xl shadow-md mb-2 relative">
                    Học vượt?
                    <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-[#0D9488] rotate-45" />
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      sfx.click();
                      setJumpPart(part);
                    }}
                    className="btn-3d-teal w-16 h-16 rounded-full flex items-center justify-center shadow-lg"
                    title={`Làm bài kiểm tra nhanh để mở khóa Part ${part.number}`}
                  >
                    <FastForward className="w-7 h-7 stroke-[2.6]" />
                  </button>
                  <span className="text-[11px] font-extrabold text-[#0F766E] mt-2">
                    Mở khóa nhanh Part {part.number}
                  </span>
                </div>
              )}

              {/* Winding 3D Circular Lesson Nodes + Treasure Chest after every 3 lessons */}
              <div className="relative w-full max-w-[360px] flex flex-col items-center gap-6 mt-7">
                {/* Distribute all 3 Genshin Chibi companions alternating across Parts 1–5 */}
                {(() => {
                  const stageMascot = MASCOTS[pIdx % MASCOTS.length];
                  const isLeft = pIdx % 2 === 0;
                  return (
                    <div
                      className={`hidden sm:block absolute ${
                        isLeft ? '-left-4 lg:-left-8' : '-right-4 lg:-right-8'
                      } top-[108px] z-10`}
                    >
                      <ChibiMascot
                        mascotId={stageMascot.id}
                        state="idle"
                        size={112}
                        interactive
                        bubbleAlign={isLeft ? 'left' : 'right'}
                      />
                    </div>
                  );
                })()}

                {part.lessonIds.map((lid, idx) => {
                  const lesson = LESSONS_BY_ID[lid];
                  if (!lesson) return null;

                  const completed = progress.completedLessons.includes(lid);
                  const isActive = isUnlocked && lid === firstActiveLessonId;
                  const status = !isUnlocked
                    ? 'locked'
                    : completed
                    ? 'completed'
                    : isActive
                    ? 'active'
                    : 'available';

                  const offset = OFFSETS[(idx + pIdx) % OFFSETS.length];

                  const nodeColorClass =
                    status === 'completed'
                      ? 'bg-[#FFC800] hover:bg-[#ffd22e] border-[#D99B00] text-white'
                      : status === 'active'
                      ? 'bg-[#58CC02] hover:bg-[#61e002] border-[#46A302] ring-[6px] ring-[#DCFCE7] text-white'
                      : status === 'available'
                      ? isKanaCourse
                        ? activeCourseId === 'hiragana'
                          ? 'bg-[#F472B6] hover:bg-[#ec4899] border-[#DB2777] text-white'
                          : 'bg-[#38BDF8] hover:bg-[#0ea5e9] border-[#0284C7] text-white'
                        : 'bg-[#58CC02]/90 hover:bg-[#58CC02] border-[#46A302] text-white'
                      : 'bg-[#E5E7EB] border-[#CBD5E1] cursor-pointer';

                  // Check if a Treasure Chest goes directly after this lesson (every 3 lessons)
                  const showChest = (idx + 1) % 3 === 0;
                  const groupIds = showChest ? part.lessonIds.slice(idx - 2, idx + 1) : [];
                  const doneInGroup = showChest
                    ? groupIds.filter((gid) => progress.completedLessons.includes(gid)).length
                    : 0;
                  const chestId = `chest-${activeCourseId}-p${part.number}-g${Math.floor(idx / 3) + 1}`;
                  const chestStatus = claimedSet.has(chestId)
                    ? 'claimed'
                    : isUnlocked && doneInGroup === groupIds.length
                    ? 'ready'
                    : 'locked';

                  return (
                    <React.Fragment key={lid}>
                      <div
                        className="flex flex-col items-center relative"
                        style={{ transform: `translateX(${offset}px)` }}
                      >
                        {isActive && (
                          <div className="animate-bounce-soft bg-[#58CC02] text-white text-[11px] font-black px-3 py-1 rounded-xl shadow-md mb-2 whitespace-nowrap relative">
                            Bắt đầu! {lesson.shortLabel}
                            <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-[#58CC02] rotate-45" />
                          </div>
                        )}

                        <button
                          type="button"
                          data-tour={isActive ? 'first-lesson' : undefined}
                          onClick={() => {
                            sfx.click();
                            if (!isUnlocked) {
                              setJumpPart(part);
                            } else {
                              onOpenLesson(lesson);
                            }
                          }}
                          aria-label={`${lesson.title} (${
                            completed ? 'Đã hoàn thành' : isUnlocked ? 'Mở bài học' : 'Đang khóa'
                          })`}
                          className={`btn-3d w-[72px] h-[72px] rounded-full border-b-[6px] active:border-b-2 flex items-center justify-center shadow-md transition-transform hover:scale-105 ${nodeColorClass}`}
                        >
                          {lesson.kind === 'kana' ? (
                            completed ? (
                              <Check className="w-8 h-8 stroke-[3.5]" />
                            ) : (
                              <span className="text-3xl font-black leading-none">
                                {lesson.leadChar}
                              </span>
                            )
                          ) : (
                            <PathNodeIcon icon={lesson.icon} status={status} />
                          )}
                        </button>

                        <span
                          className={`mt-1.5 text-[11px] font-extrabold px-2 py-0.5 rounded-full whitespace-nowrap ${
                            completed
                              ? 'text-[#B45309] bg-[#FEF9C3]'
                              : isUnlocked
                              ? 'text-[#4B5563] bg-white/90'
                              : 'text-[#9CA3AF]'
                          }`}
                        >
                          {lesson.shortLabel}
                        </span>
                      </div>

                      {showChest && (
                        <div style={{ transform: `translateX(${Math.round(offset * -0.4)}px)` }}>
                          <TreasureChestNode
                            status={chestStatus}
                            xpReward={50}
                            onClick={(e) =>
                              handleOpenChest(
                                e,
                                chestId,
                                chestStatus,
                                groupIds.length - doneInGroup
                              )
                            }
                          />
                        </div>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      {/* Part Guidebook Modal (Communication course) */}
      <PartGuideModal partMeta={guidePart} onClose={() => setGuidePart(null)} />

      {/* Jump Here? Modal (Communication Parts 3-5) */}
      <JumpModal partMeta={jumpPart} onClose={() => setJumpPart(null)} />
    </div>
  );
}
