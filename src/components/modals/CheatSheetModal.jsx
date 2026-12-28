import React, { useEffect, useState } from 'react';
import { X, LifeBuoy, ShieldAlert, Puzzle, Sparkles, ArrowLeftRight, Scissors } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import DisplayModeToggle from '../common/DisplayModeToggle.jsx';
import JapaneseText from '../common/JapaneseText.jsx';
import AudioButtons from '../common/AudioButtons.jsx';
import { CHEAT_SHEET_DATA } from '../../data/cheatSheetData.js';
import { useApp } from '../../context/AppContext.jsx';

const TABS = [
  { id: 'survival', label: 'Sinh tồn', icon: ShieldAlert },
  { id: 'particles', label: 'Trợ từ', icon: Puzzle },
  { id: 'fillers', label: 'Từ đệm', icon: Sparkles },
  { id: 'politeness', label: 'Lịch sự ↔ Thân', icon: ArrowLeftRight }
];

export default function CheatSheetModal({ isOpen, onClose }) {
  const { sfx } = useApp();
  const [activeTab, setActiveTab] = useState('survival');
  const [chunkedAll, setChunkedAll] = useState(true);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/45 backdrop-blur-[2px] p-0 sm:p-4"
        >
          <motion.div
            initial={{ y: 40, scale: 0.96, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 30, scale: 0.97, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 420, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Phao cứu sinh giao tiếp 30 giây"
            className="w-full sm:max-w-[640px] max-h-[88dvh] bg-[#FFFDF5] rounded-t-3xl sm:rounded-3xl shadow-2xl border-2 border-white flex flex-col overflow-hidden"
          >
            {/* Sticky Header */}
            <div className="bg-gradient-to-r from-[#58CC02] to-[#46A302] text-white px-4 py-3.5 flex items-center justify-between gap-2 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-9 h-9 rounded-2xl bg-white/25 flex items-center justify-center shrink-0">
                  <LifeBuoy className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <h2 className="text-base sm:text-lg font-black leading-tight truncate">
                    Phao cứu sinh giao tiếp 30s
                  </h2>
                  <p className="text-[11px] font-bold text-white/90 truncate">
                    Tra nhanh • Bấm loa nghe ngay • Tự động đổi theo chế độ chữ
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Đóng Phao giao tiếp"
                className="relative z-20 w-9 h-9 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center shrink-0 transition-colors"
              >
                <X className="w-5 h-5 stroke-[2.8]" />
              </button>
            </div>

            {/* Display Mode + Particle Chunking bar */}
            <div className="px-4 py-2.5 bg-white border-b border-[#EEF2EA] flex flex-wrap items-center justify-between gap-2 shrink-0">
              <DisplayModeToggle compact />
              <button
                type="button"
                onClick={() => {
                  sfx.click();
                  setChunkedAll((v) => !v);
                }}
                aria-pressed={chunkedAll}
                className={`px-2.5 py-1 rounded-full text-[11px] font-black border inline-flex items-center gap-1 transition-all ${
                  chunkedAll
                    ? 'bg-[#FFF4B8] border-[#F5C518] text-[#92400E]'
                    : 'bg-[#F3F4F6] border-[#E5E7EB] text-[#6B7280]'
                }`}
              >
                <Scissors className="w-3.5 h-3.5" />
                Nhịp đọc /
              </button>
            </div>

            {/* 4 Quick Tabs */}
            <div className="px-4 pt-3 pb-2 bg-[#FFFDF5] border-b border-[#F3EBD3] flex gap-1.5 overflow-x-auto shrink-0">
              {TABS.map((t) => {
                const active = activeTab === t.id;
                const Icon = t.icon;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      sfx.click();
                      setActiveTab(t.id);
                    }}
                    className={`px-3 py-2 rounded-2xl text-xs font-black whitespace-nowrap inline-flex items-center gap-1.5 border-b-2 transition-all shrink-0 ${
                      active
                        ? 'bg-[#FF9600] text-white border-[#CC7700] shadow-sm'
                        : 'bg-white text-[#5C4033] border-[#E5E7EB] hover:bg-[#FFF4B8]'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {t.label}
                  </button>
                );
              })}
            </div>

            {/* Scrollable Reference Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-2.5 pb-6">
              {activeTab === 'survival' &&
                CHEAT_SHEET_DATA.survival.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white border-2 border-[#E5E7EB] rounded-2xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 shadow-sm"
                  >
                    <div className="min-w-0">
                      <JapaneseText
                        romaji={item.romaji}
                        romajiChunked={item.romajiChunked}
                        ja={item.ja}
                        size="md"
                        particleChunked={chunkedAll}
                      />
                      <p className="text-xs sm:text-sm font-bold text-[#15803D] mt-0.5">
                        {item.vi}
                      </p>
                    </div>
                    <AudioButtons text={item.ja} idPrefix={item.id} size="sm" />
                  </div>
                ))}

              {activeTab === 'particles' &&
                CHEAT_SHEET_DATA.particles.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white border-2 border-[#E5E7EB] rounded-2xl p-3.5 space-y-2 shadow-sm"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <span className="inline-block text-xs font-black bg-[#FFF4B8] border border-[#F5C518] text-[#92400E] px-2.5 py-0.5 rounded-full mb-1">
                          {item.badge}
                        </span>
                        <p className="text-xs font-bold text-[#57534E] leading-relaxed">
                          {item.rule}
                        </p>
                      </div>
                      <AudioButtons text={item.ja} idPrefix={item.id} size="sm" />
                    </div>
                    <div className="bg-[#F7F9F4] border border-[#E6EEE0] rounded-xl px-3 py-2">
                      <JapaneseText
                        romaji={item.romaji}
                        ja={item.ja}
                        size="sm"
                        particleChunked={chunkedAll}
                      />
                      <p className="text-xs font-bold text-[#15803D] mt-0.5">{item.vi}</p>
                    </div>
                  </div>
                ))}

              {activeTab === 'fillers' &&
                CHEAT_SHEET_DATA.fillers.map((item) => (
                  <div
                    key={item.id}
                    className="bg-white border-2 border-[#E5E7EB] rounded-2xl p-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 shadow-sm"
                  >
                    <div className="min-w-0">
                      <span className="inline-block text-[10px] font-black bg-[#E0F2FE] text-[#0369A1] px-2 py-0.5 rounded-full mb-1">
                        {item.tag}
                      </span>
                      <JapaneseText
                        romaji={item.romaji}
                        ja={item.ja}
                        size="md"
                        particleChunked={chunkedAll}
                      />
                      <p className="text-xs sm:text-sm font-bold text-[#15803D] mt-0.5">
                        {item.vi}
                      </p>
                    </div>
                    <AudioButtons text={item.ja} idPrefix={item.id} size="sm" />
                  </div>
                ))}

              {activeTab === 'politeness' &&
                CHEAT_SHEET_DATA.politeness.map((pair) => (
                  <div
                    key={pair.id}
                    className="bg-white border-2 border-[#E5E7EB] rounded-2xl p-3.5 space-y-2 shadow-sm"
                  >
                    <span className="inline-block text-[10px] font-black uppercase tracking-wide text-[#B45309] bg-[#FEF9C3] px-2 py-0.5 rounded-full">
                      {pair.label}
                    </span>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {/* Polite */}
                      <div className="bg-[#EEF9FF] border border-[#BAE6FD] rounded-xl p-2.5 space-y-1.5">
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[10px] font-black text-[#0369A1]">
                            Lịch sự (Desu/Masu)
                          </span>
                          <AudioButtons
                            text={pair.polite.ja}
                            idPrefix={`${pair.id}-pol`}
                            size="sm"
                          />
                        </div>
                        <JapaneseText
                          romaji={pair.polite.romaji}
                          ja={pair.polite.ja}
                          size="sm"
                          particleChunked={chunkedAll}
                        />
                        <p className="text-[11px] font-bold text-[#0C4A6E]">{pair.polite.vi}</p>
                      </div>

                      {/* Casual */}
                      <div className="bg-[#FFF7ED] border border-[#FED7AA] rounded-xl p-2.5 space-y-1.5">
                        <div className="flex items-center justify-between gap-1">
                          <span className="text-[10px] font-black text-[#C2410C]">
                            Thân mật (Thể ngắn)
                          </span>
                          <AudioButtons
                            text={pair.casual.ja}
                            idPrefix={`${pair.id}-cas`}
                            size="sm"
                          />
                        </div>
                        <JapaneseText
                          romaji={pair.casual.romaji}
                          ja={pair.casual.ja}
                          size="sm"
                          particleChunked={chunkedAll}
                        />
                        <p className="text-[11px] font-bold text-[#7C2D12]">{pair.casual.vi}</p>
                      </div>
                    </div>
                  </div>
                ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
