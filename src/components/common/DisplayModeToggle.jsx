import React from 'react';
import { useApp } from '../../context/AppContext.jsx';

const MODES = [
  { id: 'romaji', label: 'Chỉ Romaji', shortLabel: 'Romaji', title: 'Ẩn chữ Nhật, tập trung nghe & nói' },
  { id: 'dual', label: 'Song song', shortLabel: 'Song song', title: 'Romaji lớn + chữ Nhật bên dưới' },
  { id: 'japanese', label: 'Thuần Nhật', shortLabel: 'Chữ Nhật', title: 'Ẩn Romaji để luyện đọc thực tế' }
];

export default function DisplayModeToggle({ compact = false }) {
  const { displayMode, setDisplayMode } = useApp();

  return (
    <div
      className={`inline-flex items-center bg-[#F1F5EE] border border-[#DCE5D5] rounded-2xl p-1 ${
        compact ? 'gap-0.5' : 'gap-1 w-full sm:w-auto'
      }`}
      role="tablist"
      aria-label="Chế độ hiển thị tiếng Nhật"
    >
      {MODES.map((mode) => {
        const active = displayMode === mode.id;
        return (
          <button
            key={mode.id}
            type="button"
            role="tab"
            aria-selected={active}
            title={mode.title}
            onClick={() => setDisplayMode(mode.id)}
            className={`rounded-xl font-extrabold transition-all whitespace-nowrap ${
              compact ? 'px-2.5 py-1 text-[11px]' : 'px-3 py-1.5 text-xs flex-1 sm:flex-none'
            } ${
              active
                ? 'bg-white text-[#46A302] shadow-sm border border-[#D4E7C5] border-b-2 border-b-[#9FD47A]'
                : 'text-[#6B7280] hover:text-[#374151]'
            }`}
          >
            {compact ? mode.shortLabel : mode.label}
          </button>
        );
      })}
    </div>
  );
}
