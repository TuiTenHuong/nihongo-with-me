import React from 'react';
import { useApp } from '../../context/AppContext.jsx';

/**
 * Renders any Japanese phrase strictly respecting the Global Display Mode:
 * 1) 'romaji': Large chunked Romaji + Vietnamese focus (Japanese hidden/soft blur if hinted)
 * 2) 'dual': Large Romaji + clear Japanese text underneath
 * 3) 'japanese': Large Japanese text (Romaji hidden completely)
 */
export default function JapaneseText({
  romaji,
  romajiChunked,
  ja,
  size = 'md',
  align = 'left',
  preferChunked = false,
  className = ''
}) {
  const { displayMode } = useApp();

  const alignClass =
    align === 'center' ? 'text-center items-center' : align === 'right' ? 'text-right items-end' : 'text-left items-start';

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

  const shownRomaji = preferChunked && romajiChunked ? romajiChunked : romaji;

  if (displayMode === 'romaji') {
    return (
      <div className={`flex flex-col ${alignClass} ${className}`}>
        <span className={`${primarySize} text-[#3C3C3C]`}>{shownRomaji || ja}</span>
      </div>
    );
  }

  if (displayMode === 'japanese') {
    return (
      <div className={`flex flex-col ${alignClass} ${className}`}>
        <span className={`${primarySize} text-[#3C3C3C] tracking-wide`}>{ja || romaji}</span>
      </div>
    );
  }

  // 'dual'
  return (
    <div className={`flex flex-col gap-0.5 ${alignClass} ${className}`}>
      <span className={`${primarySize} text-[#3C3C3C]`}>{shownRomaji || ja}</span>
      {ja && <span className={`${subSize} text-[#78716C] tracking-wide`}>{ja}</span>}
    </div>
  );
}
