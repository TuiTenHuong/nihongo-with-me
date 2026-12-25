import React from 'react';
import { Flame, Zap, BookMarked } from 'lucide-react';
import { NAV_ITEMS } from './LeftSidebar.jsx';
import DisplayModeToggle from '../common/DisplayModeToggle.jsx';
import { useApp } from '../../context/AppContext.jsx';

export function MobileTopBar({ onOpenCourseModal }) {
  const { progress } = useApp();

  return (
    <header className="md:hidden sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-[#E5E7EB] px-3 pt-2 pb-2 shadow-sm flex flex-col gap-2">
      {/* Row 1: Compact brand + Streak/XP + Chuyển khóa học */}
      <div className="flex items-center justify-between gap-2 min-w-0">
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="relative inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#FFFDF5] border-2 border-[#5C4033]">
            <span className="absolute -top-1.5 w-2.5 h-2 rounded-full bg-[#FF9600] border border-[#5C4033]" />
            <span className="text-[9px] font-black text-[#5C4033]">•‿•</span>
          </span>
          <span className="text-base font-black tracking-tight text-[#5C4033]">
            Mochi<span className="text-[#58CC02]">Go</span>
          </span>
        </div>

        <div className="flex items-center gap-1.5 min-w-0">
          <div
            className="flex items-center gap-0.5 bg-[#FFF7ED] border border-[#FED7AA] px-2 py-1 rounded-full text-xs font-black text-[#EA580C] shrink-0"
            title="Chuỗi ngày học liên tiếp"
          >
            <Flame className="w-3.5 h-3.5 fill-[#FB923C]" />
            <span>{progress.streak}</span>
          </div>
          <div
            className="flex items-center gap-0.5 bg-[#FEFCE8] border border-[#FEF08A] px-2 py-1 rounded-full text-xs font-black text-[#CA8A04] shrink-0"
            title="Tổng điểm kinh nghiệm XP"
          >
            <Zap className="w-3.5 h-3.5 fill-[#FACC15]" />
            <span>{progress.xp}</span>
          </div>
          <button
            type="button"
            onClick={onOpenCourseModal}
            aria-label="Chuyển khóa học"
            className="btn-3d-orange px-2.5 py-1.5 text-[11px] flex items-center gap-1 rounded-xl shrink-0 whitespace-nowrap"
          >
            <BookMarked className="w-3.5 h-3.5 shrink-0" />
            <span className="sm:hidden">Đổi khóa</span>
            <span className="hidden sm:inline">Chuyển khóa học</span>
          </button>
        </div>
      </div>

      {/* Row 2: Global Display Mode Toggle (Romaji / Song song / Thuần Nhật) */}
      <div className="w-full">
        <DisplayModeToggle />
      </div>
    </header>
  );
}

export function MobileBottomNav({ activeTab, onChangeTab }) {
  const { sfx } = useApp();

  return (
    <nav
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur border-t-2 border-[#E5E7EB] px-2 pt-1.5 pb-safe shadow-[0_-6px_20px_rgba(0,0,0,0.08)]"
      aria-label="Điều hướng di động"
    >
      <ul className="grid grid-cols-4 gap-1 max-w-md mx-auto">
        {NAV_ITEMS.map((item) => {
          const active = activeTab === item.id;
          const Icon = item.icon;
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => {
                  sfx.click();
                  onChangeTab(item.id);
                }}
                className={`w-full min-h-[48px] flex flex-col items-center justify-center py-1.5 px-1 rounded-2xl transition-all ${
                  active ? 'bg-[#FFF4B8] text-[#5C4033]' : 'text-[#6B7280]'
                }`}
              >
                <Icon
                  className={`w-5 h-5 ${
                    active ? 'stroke-[2.8] text-[#D97706]' : 'stroke-[2.2]'
                  }`}
                />
                <span className="text-[10px] font-extrabold mt-0.5 leading-none whitespace-nowrap">
                  {item.label}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
