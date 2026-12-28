import React, { useEffect, useMemo, useState } from 'react';
import {
  PenTool,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  Globe,
  LifeBuoy,
  Volume2,
  VolumeX,
  HelpCircle
} from 'lucide-react';
import { KANA_DATA } from '../../data/index.js';
import { useApp } from '../../context/AppContext.jsx';
import AudioButtons from '../common/AudioButtons.jsx';
import KanaCanvasPad from '../write/KanaCanvasPad.jsx';

export default function KanaView({ preselect }) {
  const { progress, activeMascot, openMascotPicker, toggleSound, openCheatSheet, replayTour, speak, sfx } = useApp();

  const initialScript =
    preselect?.script ||
    (progress.activeCourseId === 'katakana' ? 'katakana' : 'hiragana');

  const [script, setScript] = useState(initialScript);
  const rows = KANA_DATA[script] || [];
  const flatChars = useMemo(() => rows.flatMap((r) => r.chars), [rows]);

  const [selectedCharStr, setSelectedCharStr] = useState(
    preselect?.char || flatChars[0]?.char
  );

  // Sync when navigated here from a Kana lesson or course switcher
  useEffect(() => {
    if (preselect?.script) {
      setScript(preselect.script);
      if (preselect.char) {
        setSelectedCharStr(preselect.char);
      } else {
        const nextFlat = (KANA_DATA[preselect.script] || []).flatMap((r) => r.chars);
        setSelectedCharStr(nextFlat[0]?.char);
      }
    }
  }, [preselect]);

  const selectedIdx = Math.max(
    0,
    flatChars.findIndex((c) => c.char === selectedCharStr)
  );
  const selectedChar = flatChars[selectedIdx] || flatChars[0];
  const isKatakana = script === 'katakana';

  const handleSelectScript = (nextScript) => {
    sfx.click();
    setScript(nextScript);
    const nextFlat = (KANA_DATA[nextScript] || []).flatMap((r) => r.chars);
    if (nextFlat[0]) {
      setSelectedCharStr(nextFlat[0].char);
    }
  };

  const handlePickChar = (item) => {
    sfx.click();
    setSelectedCharStr(item.char);
    speak(item.char, 1.0, `kana-${item.char}`);
  };

  const stepChar = (delta) => {
    sfx.click();
    const nextIdx = (selectedIdx + delta + flatChars.length) % flatChars.length;
    const next = flatChars[nextIdx];
    if (next) {
      setSelectedCharStr(next.char);
      speak(next.char, 1.0, `kana-${next.char}`);
    }
  };

  return (
    <div className="flex flex-col min-h-full">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-white/95 backdrop-blur border-b border-[#EEF2EA] px-4 py-3 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <PenTool className="w-5 h-5 text-[#CA8A04] shrink-0" />
          <h1 className="text-base sm:text-lg font-black text-[#3C3C3C] truncate">
            Tập viết (Write) • 46 chữ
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
              replayTour('kana');
            }}
            aria-label="Xem lại hướng dẫn tab Tập viết"
            title="Xem hướng dẫn nhanh"
            className="w-7 h-7 rounded-full inline-flex items-center justify-center bg-[#FFF4B8] hover:bg-[#ffe999] text-[#B45309] border border-[#FDE68A]"
          >
            <HelpCircle className="w-4 h-4" />
          </button>
          <span className="text-[11px] font-black bg-[#FEF9C3] text-[#854D0E] px-2.5 py-1 rounded-full shrink-0">
            {script === 'hiragana' ? 'Hiragana' : 'Katakana'}
          </span>
        </div>
      </div>

      <div className="p-4 sm:p-6 pb-32 md:pb-12 space-y-5 overflow-x-hidden">
        {/* Script Switcher */}
        <div
          data-tour="kana-script-switch"
          className="grid grid-cols-2 gap-2 bg-[#F1F5EE] p-1.5 rounded-2xl border border-[#DCE5D5]"
        >
          <button
            type="button"
            onClick={() => handleSelectScript('hiragana')}
            className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-black transition-all ${
              script === 'hiragana'
                ? 'bg-white text-[#BE185D] shadow-sm border-b-2 border-[#F472B6]'
                : 'text-[#6B7280]'
            }`}
          >
            🌸 Hiragana (46 chữ)
          </button>
          <button
            type="button"
            onClick={() => handleSelectScript('katakana')}
            className={`py-2.5 px-3 rounded-xl text-xs sm:text-sm font-black transition-all ${
              script === 'katakana'
                ? 'bg-white text-[#0369A1] shadow-sm border-b-2 border-[#38BDF8]'
                : 'text-[#6B7280]'
            }`}
          >
            🍜 Katakana (46 chữ)
          </button>
        </div>

        {/* Dedicated HTML5 Canvas Studio */}
        <div className="bg-[#FFFDF5] border-2 border-[#FDE68A] rounded-3xl p-4 sm:p-6 space-y-5 shadow-sm">
          {/* Top character stepper */}
          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => stepChar(-1)}
              className="btn-3d-white px-3 py-1.5 text-xs inline-flex items-center gap-1"
            >
              <ChevronLeft className="w-4 h-4" /> Chữ trước
            </button>

            <div className="text-center">
              <span className="text-2xl font-black text-[#5C4033] mr-2">{selectedChar.char}</span>
              <span className="text-base font-black text-[#B45309]">
                /{selectedChar.romaji}/
              </span>
              <p className="text-[10px] font-bold text-[#9CA3AF]">
                Chữ {selectedIdx + 1} / {flatChars.length}
              </p>
            </div>

            <button
              type="button"
              onClick={() => stepChar(1)}
              className="btn-3d-white px-3 py-1.5 text-xs inline-flex items-center gap-1"
            >
              Chữ tiếp <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* 4-quadrant Dashed Canvas Pad */}
          <div data-tour="kana-canvas">
            <KanaCanvasPad charObj={selectedChar} />
          </div>

          {/* Mnemonic & Loanword Info Card */}
          <div className="bg-white border border-[#E5E7EB] rounded-2xl p-4 space-y-2.5">
            <p className="text-xs font-black uppercase text-[#B45309] flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-[#D97706]" />
              Mẹo nhớ nhanh bằng tiếng Việt
            </p>
            <p className="text-sm font-bold text-[#4B5563] leading-relaxed">
              {selectedChar.tip}
            </p>

            {isKatakana && selectedChar.loanwordJa ? (
              <div className="bg-[#EEF9FF] border border-[#BAE6FD] rounded-2xl p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase text-[#0284C7]">
                    <Globe className="w-3 h-3" /> Từ mượn tiếng Anh: {selectedChar.englishOrigin}
                  </span>
                  <p className="text-sm font-black text-[#0C4A6E] mt-0.5">
                    {selectedChar.loanwordJa} ({selectedChar.loanwordRomaji}) ={' '}
                    {selectedChar.loanwordVi}
                  </p>
                </div>
                <AudioButtons
                  text={selectedChar.loanwordJa}
                  idPrefix={`write-loan-${selectedChar.char}`}
                  size="sm"
                />
              </div>
            ) : (
              selectedChar.exampleJa && (
                <div className="bg-[#F0FDF4] border border-[#BBF7D0] rounded-2xl p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-black uppercase text-[#15803D]">
                      Từ giao tiếp quen thuộc
                    </span>
                    <p className="text-sm font-black text-[#14532D] mt-0.5">
                      {selectedChar.exampleJa} ({selectedChar.exampleRomaji}) ={' '}
                      {selectedChar.exampleVi}
                    </p>
                  </div>
                  <AudioButtons
                    text={selectedChar.exampleJa}
                    idPrefix={`write-ex-${selectedChar.char}`}
                    size="sm"
                  />
                </div>
              )
            )}
          </div>
        </div>

        {/* Complete 46-Character Chart Picker */}
        <div className="space-y-4">
          <p className="text-xs font-extrabold text-[#78716C] px-1">
            Chạm bất kỳ chữ nào bên dưới để nghe phát âm & nạp vào bảng tập viết:
          </p>
          {rows.map((group) => (
            <div key={group.row}>
              <h3 className="text-xs font-black uppercase text-[#78716C] mb-2 px-1">
                {group.row}
              </h3>
              <div className="grid grid-cols-5 gap-2">
                {group.chars.map((item) => {
                  const active = selectedChar.char === item.char;
                  return (
                    <button
                      key={item.char}
                      type="button"
                      onClick={() => handlePickChar(item)}
                      className={`btn-3d rounded-2xl py-2.5 px-1 border-2 border-b-4 flex flex-col items-center justify-center transition-all ${
                        active
                          ? isKatakana
                            ? 'bg-[#E0F2FE] border-[#0EA5E9] text-[#0C4A6E]'
                            : 'bg-[#FCE7F3] border-[#EC4899] text-[#831843]'
                          : 'bg-white hover:bg-[#FFFDF5] border-[#E5E7EB] text-[#3C3C3C]'
                      }`}
                    >
                      <span className="text-2xl font-black leading-tight">{item.char}</span>
                      <span className="text-[11px] font-extrabold text-[#78716C] mt-0.5">
                        {item.romaji}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
