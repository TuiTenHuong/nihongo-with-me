import React, { useState } from 'react';
import { Scissors } from 'lucide-react';
import { useApp } from '../../context/AppContext.jsx';
import {
  chunkJapaneseByParticles,
  chunkRomajiByParticles
} from '../../utils/particleChunker.js';

function ChunkedLine({ text, isJapanese = false, className = '' }) {
  const parts = isJapanese
    ? chunkJapaneseByParticles(text)
    : chunkRomajiByParticles(text);

  if (parts.length <= 1) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={`${className} inline-flex flex-wrap items-center justify-inherit gap-y-0.5`}>
      {parts.map((part, idx) => (
        <React.Fragment key={`${part}-${idx}`}>
          <span>{part}</span>
          {idx < parts.length - 1 && (
            <span
              className="text-[#FF9600] font-black mx-1.5 select-none opacity-90"
              aria-hidden="true"
            >
              /
            </span>
          )}
        </React.Fragment>
      ))}
    </span>
  );
}

/**
 * Renders any Japanese phrase strictly respecting the Global Display Mode:
 * 1) 'romaji': Large Romaji (hidden Japanese)
 * 2) 'dual': Large Romaji + clear Japanese text underneath
 * 3) 'japanese': Large Japanese text (Romaji hidden completely)
 *
 * Optional Particle Chunking:
 * - particleChunked: initial/controlled chunked state showing "/" breath dividers
 * - showChunkToggle: renders a compact scissors toggle pill right on the phrase card
 */
export default function JapaneseText({
  romaji,
  romajiChunked,
  ja,
  size = 'md',
  align = 'left',
  preferChunked = false,
  particleChunked = false,
  showChunkToggle = false,
  className = ''
}) {
  const { displayMode, sfx } = useApp();
  const [chunked, setChunked] = useState(Boolean(particleChunked));

  const alignClass =
    align === 'center'
      ? 'text-center items-center justify-center'
      : align === 'right'
      ? 'text-right items-end justify-end'
      : 'text-left items-start justify-start';

  const flexJustify =
    align === 'center' ? 'justify-center' : align === 'right' ? 'justify-end' : 'justify-start';

  const primarySize =
    size === 'xl'
      ? 'text-2xl sm:text-3xl font-black leading-tight'
      : size === 'lg'
      ? 'text-lg sm:text-xl font-extrabold leading-snug'
      : size === 'sm'
      ? 'text-sm font-extrabold leading-snug'
      : 'text-base font-extrabold leading-snug';

  const subSize =
    size === 'xl'
      ? 'text-base sm:text-lg font-bold'
      : size === 'lg'
      ? 'text-sm sm:text-base font-bold'
      : size === 'sm'
      ? 'text-xs font-semibold'
      : 'text-sm font-semibold';

  const isChunkActive = showChunkToggle ? chunked : Boolean(particleChunked);
  const shownRomaji =
    !isChunkActive && preferChunked && romajiChunked ? romajiChunked : romaji;

  const canChunk =
    showChunkToggle &&
    (chunkRomajiByParticles(romaji || '').length > 1 ||
      chunkJapaneseByParticles(ja || '').length > 1);

  const toggleButton = canChunk ? (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        sfx.click();
        setChunked((v) => !v);
      }}
      title="Tách cụm theo trợ từ (nhịp đọc)"
      aria-label="Tách cụm theo trợ từ"
      aria-pressed={isChunkActive}
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black border transition-all shrink-0 mt-1 ${
        isChunkActive
          ? 'bg-[#FFF4B8] border-[#F5C518] text-[#92400E] shadow-sm'
          : 'bg-[#F3F4F6] hover:bg-[#FFFBEB] border-[#E5E7EB] text-[#6B7280]'
      }`}
    >
      <Scissors className="w-3 h-3" />
      <span>{isChunkActive ? 'Nhịp đọc /' : 'Tách cụm'}</span>
    </button>
  ) : null;

  if (displayMode === 'romaji') {
    return (
      <div className={`flex flex-col ${alignClass} ${className}`}>
        {isChunkActive ? (
          <ChunkedLine
            text={romaji || ja}
            isJapanese={!romaji}
            className={`${primarySize} text-[#3C3C3C] ${flexJustify}`}
          />
        ) : (
          <span className={`${primarySize} text-[#3C3C3C]`}>{shownRomaji || ja}</span>
        )}
        {toggleButton}
      </div>
    );
  }

  if (displayMode === 'japanese') {
    return (
      <div className={`flex flex-col ${alignClass} ${className}`}>
        {isChunkActive ? (
          <ChunkedLine
            text={ja || romaji}
            isJapanese={Boolean(ja)}
            className={`${primarySize} text-[#3C3C3C] tracking-wide ${flexJustify}`}
          />
        ) : (
          <span className={`${primarySize} text-[#3C3C3C] tracking-wide`}>{ja || romaji}</span>
        )}
        {toggleButton}
      </div>
    );
  }

  // 'dual'
  return (
    <div className={`flex flex-col gap-0.5 ${alignClass} ${className}`}>
      {isChunkActive ? (
        <ChunkedLine
          text={romaji || ja}
          isJapanese={!romaji}
          className={`${primarySize} text-[#3C3C3C] ${flexJustify}`}
        />
      ) : (
        <span className={`${primarySize} text-[#3C3C3C]`}>{shownRomaji || ja}</span>
      )}
      {ja &&
        (isChunkActive ? (
          <ChunkedLine
            text={ja}
            isJapanese
            className={`${subSize} text-[#78716C] tracking-wide ${flexJustify}`}
          />
        ) : (
          <span className={`${subSize} text-[#78716C] tracking-wide`}>{ja}</span>
        ))}
      {toggleButton}
    </div>
  );
}
