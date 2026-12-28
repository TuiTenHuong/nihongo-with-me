import React from 'react';
import { BookOpen, MessageCircle, BarChart3, PenTool, Volume2, VolumeX, LifeBuoy } from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';

export const NAV_ITEMS = [
  { id: 'learn', label: 'Học tập', sub: 'Learn', icon: BookOpen, color: 'text-[#0EA5E9]', bg: 'bg-[#E0F2FE]' },
  { id: 'conversation', label: 'Hội thoại', sub: 'Conversation', icon: MessageCircle, color: 'text-[#16A34A]', bg: 'bg-[#DCFCE7]' },
  { id: 'review', label: 'Ôn tập', sub: 'Review', icon: BarChart3, color: 'text-[#EA580C]', bg: 'bg-[#FFEDD5]' },
  { id: 'kana', label: 'Tập viết', sub: 'Write • Kana', icon: PenTool, color: 'text-[#CA8A04]', bg: 'bg-[#FEF9C3]' }
];

function BrandLogo() {
  return (
    <div className="flex items-center gap-1 px-1 lg:px-2 select-none">
      <span className="text-2xl lg:text-3xl font-black tracking-tight text-[#FFE066] drop-shadow-[0_3px_0_rgba(92,64,51,0.55)]">
        M
      </span>
      <span className="relative inline-flex items-center justify-center w-8 h-8 lg:w-9 lg:h-9 rounded-full bg-white border-[3px] border-[#5C4033] shadow-[0_3px_0_rgba(92,64,51,0.35)] -mx-0.5 shrink-0">
        <span className="absolute -top-2.5 w-3.5 h-2.5 rounded-full bg-[#FF9600] border-2 border-[#5C4033]" />
        <span className="text-[10px] lg:text-[11px] leading-none font-black text-[#5C4033]">•‿•</span>
      </span>
      <span className="text-2xl lg:text-3xl font-black tracking-tight text-[#FFE066] drop-shadow-[0_3px_0_rgba(92,64,51,0.55)]">
        CHIGO
      </span>
    </div>
  );
}

export default function LeftSidebar({ activeTab, onChangeTab }) {
  const { progress, toggleSound, openCheatSheet, sfx } = useApp();

  return (
    <aside className="hidden md:flex flex-col gap-4 lg:gap-5 sticky top-4 lg:top-6 self-start">
      <div className="pt-1">
        <BrandLogo />
        <p className="text-[11px] font-extrabold text-[#3f5932] px-2.5 mt-1 drop-shadow-[0_1px_0_rgba(255,255,255,0.6)]">
          Giao tiếp trước • Mặt chữ sau
        </p>
      </div>

      {/* White rounded nav card matching MochiKana style */}
      <nav
        className="bg-white/95 backdrop-blur rounded-3xl p-3 shadow-[0_10px_28px_rgba(45,76,42,0.16)] border border-white"
        aria-label="Menu chính"
      >
        <ul className="flex flex-col gap-1.5">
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
                  className={`w-full flex items-center gap-2.5 lg:gap-3 px-2.5 lg:px-3 py-2.5 lg:py-3 rounded-2xl transition-all text-left font-extrabold ${
                    active
                      ? 'bg-[#FFF4B8] text-[#5C4033] border border-[#F5C518]/60 shadow-[0_2px_0_rgba(245,197,24,0.45)]'
                      : 'text-[#525252] hover:bg-[#F7F9F4]'
                  }`}
                >
                  <span
                    className={`w-8 h-8 lg:w-9 lg:h-9 rounded-xl flex items-center justify-center shrink-0 ${item.bg} ${item.color}`}
                  >
                    <Icon className="w-4 h-4 lg:w-5 lg:h-5 stroke-[2.5]" />
                  </span>
                  <span className="flex flex-col leading-tight min-w-0">
                    <span className="text-[13px] lg:text-[15px] truncate">{item.label}</span>
                    <span className="text-[9px] lg:text-[10px] font-bold text-[#8A8A8A] truncate">{item.sub}</span>
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Quick Cheat Sheet trigger button */}
      <button
        type="button"
        onClick={() => {
          sfx.click();
          openCheatSheet();
        }}
        className="btn-3d-yellow flex items-center justify-center gap-2 px-4 py-2.5 text-xs shadow-md"
      >
        <LifeBuoy className="w-4 h-4 text-[#D97706] stroke-[2.5]" />
        Phao giao tiếp 30s
      </button>

      {/* Sound Effects Toggle pill */}
      <button
        type="button"
        onClick={toggleSound}
        className="btn-3d-white flex items-center justify-between px-4 py-2.5 text-xs shadow-md"
      >
        <span className="flex items-center gap-2 font-extrabold text-[#4B5563]">
          {progress.soundEnabled ? (
            <Volume2 className="w-4 h-4 text-[#58CC02]" />
          ) : (
            <VolumeX className="w-4 h-4 text-[#9CA3AF]" />
          )}
          Hiệu ứng âm thanh
        </span>
        <span
          className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
            progress.soundEnabled ? 'bg-[#DCFCE7] text-[#15803D]' : 'bg-[#F3F4F6] text-[#6B7280]'
          }`}
        >
          {progress.soundEnabled ? 'BẬT' : 'TẮT'}
        </span>
      </button>

      <div className="px-3 text-[11px] font-bold text-[#2f4723]/80 leading-relaxed">
        MochiGo • Ứng dụng PWA miễn phí cho người Việt học tiếng Nhật thực tế.
      </div>
    </aside>
  );
}
