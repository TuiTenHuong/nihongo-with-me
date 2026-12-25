import React from 'react';
import { Volume2, Turtle } from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';

export default function AudioButtons({
  text,
  idPrefix = 'audio',
  size = 'md',
  className = ''
}) {
  const { speak, activeSpeakingId } = useApp();

  const normalId = `${idPrefix}-1x`;
  const slowId = `${idPrefix}-075x`;
  const isNormalPlaying = activeSpeakingId === normalId;
  const isSlowPlaying = activeSpeakingId === slowId;

  const isSm = size === 'sm';
  const isLg = size === 'lg';

  const handleSpeak = (e, rate, id) => {
    e.stopPropagation();
    speak(text, rate, id);
  };

  if (isLg) {
    return (
      <div className={`flex items-center justify-center gap-3 ${className}`}>
        <button
          type="button"
          onClick={(e) => handleSpeak(e, 1.0, normalId)}
          aria-label="Nghe tốc độ chuẩn 1.0x"
          className={`btn-3d flex items-center gap-2.5 px-6 py-4 rounded-3xl font-extrabold text-white border-b-[5px] active:border-b-0 ${
            isNormalPlaying
              ? 'bg-[#38BDF8] border-[#0284C7] scale-[1.03]'
              : 'bg-[#1CB0F6] hover:bg-[#31bcff] border-[#1899D6]'
          }`}
        >
          <Volume2 className={`w-7 h-7 ${isNormalPlaying ? 'animate-pulse' : ''}`} />
          <span className="text-base">1.0x</span>
        </button>

        <button
          type="button"
          onClick={(e) => handleSpeak(e, 0.75, slowId)}
          aria-label="Nghe tốc độ chậm 0.75x"
          className={`btn-3d flex items-center gap-2 px-5 py-4 rounded-3xl font-extrabold border-2 border-b-[5px] active:border-b-2 ${
            isSlowPlaying
              ? 'bg-[#FFF4B8] border-[#F5C518] text-[#5C4033] scale-[1.03]'
              : 'bg-white hover:bg-[#FFFDF5] border-[#E5E7EB] text-[#4B5563]'
          }`}
        >
          <Turtle className={`w-6 h-6 text-[#58CC02] ${isSlowPlaying ? 'animate-bounce-soft' : ''}`} />
          <span className="text-base">0.75x</span>
        </button>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-1.5 ${className}`}>
      <button
        type="button"
        onClick={(e) => handleSpeak(e, 1.0, normalId)}
        title="Nghe tốc độ chuẩn (1.0x)"
        aria-label="Nghe tốc độ chuẩn 1.0x"
        className={`btn-3d inline-flex items-center gap-1 rounded-full border border-b-2 active:border-b font-extrabold transition-colors ${
          isSm ? 'px-2 py-1 text-[11px]' : 'px-2.5 py-1.5 text-xs'
        } ${
          isNormalPlaying
            ? 'bg-[#1CB0F6] border-[#1899D6] text-white'
            : 'bg-[#EEF9FF] hover:bg-[#ddf3ff] border-[#BAE6FD] text-[#0284C7]'
        }`}
      >
        <Volume2 className={`${isSm ? 'w-3.5 h-3.5' : 'w-4 h-4'} ${isNormalPlaying ? 'animate-pulse' : ''}`} />
        <span>1.0x</span>
      </button>

      <button
        type="button"
        onClick={(e) => handleSpeak(e, 0.75, slowId)}
        title="Nghe tốc độ chậm cho người mới (0.75x)"
        aria-label="Nghe tốc độ chậm 0.75x"
        className={`btn-3d inline-flex items-center gap-1 rounded-full border border-b-2 active:border-b font-extrabold transition-colors ${
          isSm ? 'px-2 py-1 text-[11px]' : 'px-2.5 py-1.5 text-xs'
        } ${
          isSlowPlaying
            ? 'bg-[#58CC02] border-[#46A302] text-white'
            : 'bg-[#F0FDF4] hover:bg-[#dcfce7] border-[#BBF7D0] text-[#15803D]'
        }`}
      >
        <Turtle className={`${isSm ? 'w-3.5 h-3.5' : 'w-4 h-4'} ${isSlowPlaying ? 'animate-bounce-soft' : ''}`} />
        <span>0.75x</span>
      </button>
    </div>
  );
}
