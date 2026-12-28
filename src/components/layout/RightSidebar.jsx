import React, { useRef } from 'react';
import { Flame, Zap, BookMarked, Download, Upload, Target, Pencil, Sparkles } from 'lucide-react';
import ChibiMascot from '../artwork/ChibiMascot.jsx';
import { useApp } from '../../context/AppContext.jsx';
import { COURSES, getCourseStats } from '../../data/index.js';

export default function RightSidebar({ onOpenCourseModal, onEditNickname }) {
  const { progress, activeMascot, openMascotPicker, exportData, importData, sfx } = useApp();
  const fileInputRef = useRef(null);

  const currentCourse = COURSES.find((c) => c.id === progress.activeCourseId) || COURSES[0];
  const stats = getCourseStats(currentCourse.id, progress.completedLessons);
  const dailyPct = Math.min(100, Math.round((progress.dailyXp / progress.dailyGoal) * 100));

  const handleImportChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      importData(file);
    }
    e.target.value = '';
  };

  return (
    <aside className="hidden md:flex flex-col gap-4 lg:gap-5 sticky top-4 lg:top-6 self-start">
      {/* Top Course Progress Card (matching MochiKana right column) */}
      <div className="relative pt-3">
        <div className="flex justify-center">
          <span className="bg-[#FFF4B8] text-[#B45309] text-xs font-black px-4 py-1 rounded-full shadow-sm border border-[#FDE68A] relative z-10 -mb-3">
            Đang học
          </span>
        </div>

        <div className="bg-white/95 backdrop-blur rounded-3xl p-3.5 lg:p-5 pt-6 shadow-[0_10px_28px_rgba(45,76,42,0.16)] border border-white text-center">
          <h3 className="text-[15px] lg:text-[17px] font-black text-[#3C3C3C] leading-snug">
            {currentCourse.emoji} {currentCourse.title}
          </h3>
          <p className="text-xs font-bold text-[#78716C] mt-1">
            {currentCourse.badge}
          </p>

          {/* Chunky progress bar */}
          <div className="mt-4">
            <div className="w-full h-4 bg-[#E5E7EB] rounded-full overflow-hidden p-0.5 shadow-inner relative">
              <div
                className="h-full bg-[#58CC02] rounded-full transition-all duration-500"
                style={{ width: `${Math.max(stats.pct, stats.completed > 0 ? 8 : 0)}%` }}
              />
              <span className="absolute inset-0 flex items-center justify-center text-[10px] font-black text-[#3C3C3C]">
                {stats.completed}/{stats.total} bài
              </span>
            </div>
          </div>

          {/* Vibrant orange 3D switch course button */}
          <button
            type="button"
            onClick={() => {
              sfx.click();
              onOpenCourseModal();
            }}
            className="btn-3d-orange w-full mt-4 py-3 px-4 flex items-center justify-center gap-2 text-sm shadow-sm"
          >
            <BookMarked className="w-4 h-4 stroke-[2.5]" />
            Chuyển khóa học
          </button>
        </div>
      </div>

      {/* Interactive Chibi Companion + Streak / XP Stats Card */}
      <div className="relative pt-[72px]">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 z-20">
          <ChibiMascot state="idle" size={108} interactive bubbleAlign="right" />
        </div>

        <div className="bg-white/95 backdrop-blur rounded-3xl px-3.5 pb-3.5 lg:px-5 lg:pb-5 pt-12 shadow-[0_10px_28px_rgba(45,76,42,0.16)] border border-white">
          <div className="flex flex-col items-center gap-1.5 mb-3">
            <div className="flex items-center justify-center gap-1.5">
              <span className="text-xs font-black text-[#5C4033] truncate">
                {progress.nickname ? `Chào ${progress.nickname}!` : 'Học viên MochiGo'}
              </span>
              <button
                type="button"
                onClick={onEditNickname}
                aria-label="Đổi biệt danh"
                title="Đổi biệt danh"
                className="w-5 h-5 rounded-full bg-[#FFF4B8] hover:bg-[#ffe999] flex items-center justify-center text-[#B45309] shrink-0"
              >
                <Pencil className="w-3 h-3" />
              </button>
            </div>
            <button
              type="button"
              onClick={() => {
                sfx.click();
                openMascotPicker();
              }}
              style={{
                backgroundColor: activeMascot.accentBg,
                borderColor: activeMascot.accentBorder,
                color: activeMascot.accentText
              }}
              className="inline-flex items-center gap-1 text-[10px] font-black px-2.5 py-0.5 rounded-full border hover:brightness-95 transition-all"
            >
              <Sparkles className="w-3 h-3" />
              {activeMascot.shortName} • Đổi nhân vật
            </button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-[#FFF7ED] border border-[#FED7AA] rounded-2xl p-3 text-center">
              <div className="flex items-center justify-center gap-1 text-[#EA580C]">
                <Flame className="w-5 h-5 fill-[#FB923C]" />
                <span className="text-xl font-black">{progress.streak}</span>
              </div>
              <span className="text-[11px] font-extrabold text-[#9A3412]">Chuỗi ngày</span>
            </div>

            <div className="bg-[#FEFCE8] border border-[#FEF08A] rounded-2xl p-3 text-center">
              <div className="flex items-center justify-center gap-1 text-[#CA8A04]">
                <Zap className="w-5 h-5 fill-[#FACC15]" />
                <span className="text-xl font-black">{progress.xp}</span>
              </div>
              <span className="text-[11px] font-extrabold text-[#854D0E]">Tổng XP</span>
            </div>
          </div>

          {/* Daily goal bar */}
          <div className="mt-4 bg-[#F7F9F4] rounded-2xl p-3 border border-[#E6EEE0]">
            <div className="flex items-center justify-between text-xs font-extrabold text-[#4B5563] mb-1.5">
              <span className="flex items-center gap-1">
                <Target className="w-3.5 h-3.5 text-[#58CC02]" />
                Mục tiêu hôm nay
              </span>
              <span className="text-[#46A302]">
                {progress.dailyXp}/{progress.dailyGoal} XP
              </span>
            </div>
            <div className="w-full h-2.5 bg-[#E5E7EB] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#58CC02] rounded-full transition-all duration-500"
                style={{ width: `${dailyPct}%` }}
              />
            </div>
          </div>

          {/* Local JSON backup & restore */}
          <div className="mt-4 pt-3 border-t border-[#F1F5F9]">
            <p className="text-[11px] font-extrabold text-[#78716C] text-center mb-2">
              Tự động lưu cục bộ • Sao lưu JSON
            </p>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={exportData}
                className="btn-3d-white py-2 px-2 text-[11px] flex items-center justify-center gap-1"
              >
                <Download className="w-3.5 h-3.5 text-[#0EA5E9]" />
                Xuất JSON
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="btn-3d-white py-2 px-2 text-[11px] flex items-center justify-center gap-1"
              >
                <Upload className="w-3.5 h-3.5 text-[#16A34A]" />
                Nhập JSON
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                onChange={handleImportChange}
                className="hidden"
              />
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
}
