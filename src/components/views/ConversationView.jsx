import React, { useState } from 'react';
import { MessageCircle, Headphones, ArrowLeft, LifeBuoy, Volume2, VolumeX, HelpCircle } from 'lucide-react';
import { CONVERSATIONS } from '../../data/index.js';
import { useApp } from '../../context/AppContext.jsx';
import DisplayModeToggle from '../common/DisplayModeToggle.jsx';
import CharacterAvatar from '../artwork/CharacterAvatar.jsx';
import RoleplayChat from '../conversation/RoleplayChat.jsx';
import ShadowingMode from '../conversation/ShadowingMode.jsx';
import { stopSpeaking } from '../../utils/speech.js';

const LEVEL_FILTERS = [
  { id: 'all', label: 'Tất cả (18)' },
  { id: '1', label: 'Cơ bản (6)' },
  { id: '2', label: 'Trung cấp (6)' },
  { id: '3', label: 'Nâng cao (6)' }
];

export default function ConversationView() {
  const { progress, activeMascot, openMascotPicker, toggleSound, openCheatSheet, replayTour, sfx } = useApp();
  const [levelFilter, setLevelFilter] = useState('all');
  const [activeConvId, setActiveConvId] = useState(CONVERSATIONS[0]?.id || 'conv-1');
  const [mode, setMode] = useState('chat'); // 'chat' | 'shadowing'
  const [showListOnMobile, setShowListOnMobile] = useState(true);

  const filtered = CONVERSATIONS.filter(
    (c) => levelFilter === 'all' || String(c.levelOrder) === levelFilter
  );

  const activeConv =
    CONVERSATIONS.find((c) => c.id === activeConvId) || CONVERSATIONS[0];

  const handleOpenScenario = (convId) => {
    stopSpeaking();
    sfx.click();
    setActiveConvId(convId);
    setShowListOnMobile(false);
  };

  return (
    <div className="flex flex-col min-h-full">
      {/* Sticky header with Display Mode toggle */}
      <div className="sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-[#EEF2EA] px-4 py-3 flex flex-col gap-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <MessageCircle className="w-5 h-5 text-[#16A34A] shrink-0" />
            <h1 className="text-base sm:text-lg font-black text-[#3C3C3C] truncate">
              Phòng luyện phản xạ & nói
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
                replayTour('conversation');
              }}
              aria-label="Xem lại hướng dẫn tab Hội thoại"
              title="Xem hướng dẫn nhanh"
              className="w-7 h-7 rounded-full inline-flex items-center justify-center bg-[#FFF4B8] hover:bg-[#ffe999] text-[#B45309] border border-[#FDE68A]"
            >
              <HelpCircle className="w-4 h-4" />
            </button>
            <span className="text-[11px] font-black bg-[#DCFCE7] text-[#15803D] px-2.5 py-1 rounded-full shrink-0">
              Mic Pro
            </span>
          </div>
        </div>
        <div className="hidden md:block">
          <DisplayModeToggle />
        </div>
      </div>

      <div className="p-4 sm:p-6 pb-32 md:pb-12 space-y-5 overflow-x-hidden">
        {/* Level filter pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {LEVEL_FILTERS.map((lf) => (
            <button
              key={lf.id}
              type="button"
              onClick={() => {
                sfx.click();
                setLevelFilter(lf.id);
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-extrabold whitespace-nowrap border transition-all ${
                levelFilter === lf.id
                  ? 'bg-[#5C4033] text-white border-[#5C4033]'
                  : 'bg-[#F3F4F6] text-[#4B5563] border-[#E5E7EB] hover:bg-[#E5E7EB]'
              }`}
            >
              {lf.label}
            </button>
          ))}
        </div>

        {/* Scenario cards grid */}
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 gap-2.5 ${
            !showListOnMobile ? 'hidden sm:grid' : 'grid'
          }`}
        >
          {filtered.map((item) => {
            const active = item.id === activeConvId;
            const badgeColor =
              item.levelOrder === 1
                ? 'bg-[#DCFCE7] text-[#15803D]'
                : item.levelOrder === 2
                ? 'bg-[#E0F2FE] text-[#0369A1]'
                : 'bg-[#EDE9FE] text-[#6D28D9]';

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleOpenScenario(item.id)}
                className={`btn-3d p-3 rounded-2xl border-2 border-b-4 text-left flex items-center gap-3 transition-all ${
                  active
                    ? 'bg-[#F0FDF4] border-[#58CC02] shadow-sm'
                    : 'bg-white hover:bg-[#FFFDF5] border-[#E5E7EB]'
                }`}
              >
                <CharacterAvatar type={item.avatarType} size={46} />
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${badgeColor}`}>
                      {item.levelTag}
                    </span>
                    <span className="text-[10px] font-bold text-[#9CA3AF]">
                      {item.partHint}
                    </span>
                  </div>
                  <p className="text-sm font-black text-[#3C3C3C] leading-snug mt-0.5 truncate">
                    {item.emoji} {item.title}
                  </p>
                  <p className="text-[11px] font-bold text-[#78716C] truncate">
                    Cùng {item.partnerName}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Mobile back-to-list button */}
        {!showListOnMobile && (
          <button
            type="button"
            onClick={() => {
              stopSpeaking();
              setShowListOnMobile(true);
            }}
            className="sm:hidden inline-flex items-center gap-1 text-xs font-black text-[#46A302]"
          >
            <ArrowLeft className="w-4 h-4" /> Chọn tình huống khác
          </button>
        )}

        {/* Roleplay Chat vs Shadowing Mode Switch */}
        <div className="grid grid-cols-2 gap-2 bg-[#F1F5EE] p-1.5 rounded-2xl border border-[#DCE5D5]">
          <button
            type="button"
            onClick={() => {
              stopSpeaking();
              sfx.click();
              setMode('chat');
            }}
            className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-black flex items-center justify-center gap-1.5 transition-all ${
              mode === 'chat'
                ? 'bg-white text-[#46A302] shadow-sm border-b-2 border-[#9FD47A]'
                : 'text-[#6B7280] hover:text-[#374151]'
            }`}
          >
            <MessageCircle className="w-4 h-4" />
            Chat Đóng Vai (Mic)
          </button>

          <button
            type="button"
            onClick={() => {
              stopSpeaking();
              sfx.click();
              setMode('shadowing');
            }}
            className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-black flex items-center justify-center gap-1.5 transition-all ${
              mode === 'shadowing'
                ? 'bg-white text-[#0284C7] shadow-sm border-b-2 border-[#7DD3FC]'
                : 'text-[#6B7280] hover:text-[#374151]'
            }`}
          >
            <Headphones className="w-4 h-4" />
            Shadowing (3s)
          </button>
        </div>

        {/* Active interactive room */}
        {mode === 'chat' ? (
          <RoleplayChat
            conv={activeConv}
            onSwitchToShadowing={() => {
              stopSpeaking();
              setMode('shadowing');
            }}
          />
        ) : (
          <ShadowingMode conv={activeConv} />
        )}
      </div>
    </div>
  );
}
