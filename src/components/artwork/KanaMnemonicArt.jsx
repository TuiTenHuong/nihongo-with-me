import React from 'react';

/**
 * Playful warm orange-amber SVG mnemonic silhouettes behind each Kana character
 * on the 3 yellow MochiKana-style learning cards.
 */
export default function KanaMnemonicArt({ visual = 'star', className = '' }) {
  return (
    <svg
      viewBox="0 0 100 100"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      {visual === 'arch' && (
        <g fill="#F59E0B" opacity="0.34">
          <path d="M18 82 Q50 10 82 82 L68 82 Q50 32 32 82 Z" />
          <circle cx="50" cy="58" r="14" />
        </g>
      )}
      {visual === 'eyes' && (
        <g fill="#F59E0B" opacity="0.34">
          <ellipse cx="34" cy="48" rx="14" ry="24" />
          <ellipse cx="66" cy="48" rx="14" ry="24" />
          <circle cx="34" cy="52" r="6" fill="#FFFFFF" opacity="0.8" />
          <circle cx="66" cy="52" r="6" fill="#FFFFFF" opacity="0.8" />
        </g>
      )}
      {visual === 'ear' && (
        <g fill="none" stroke="#F59E0B" strokeWidth="10" strokeLinecap="round" opacity="0.35">
          <path d="M38 22 C74 16, 82 64, 48 80 C30 88, 22 68, 34 52" />
          <path d="M46 38 C62 36, 62 60, 44 66" strokeWidth="6" />
        </g>
      )}
      {visual === 'bird' && (
        <g fill="#F59E0B" opacity="0.34">
          <path d="M12 52 Q36 22 50 48 Q64 22 88 52 Q66 56 50 74 Q34 56 12 52 Z" />
          <circle cx="50" cy="36" r="10" />
        </g>
      )}
      {visual === 'ball' && (
        <g fill="#F59E0B" opacity="0.34">
          <circle cx="46" cy="56" r="28" />
          <circle cx="78" cy="24" r="9" />
        </g>
      )}
      {visual === 'knife' && (
        <g fill="#F59E0B" opacity="0.34">
          <path d="M22 76 L64 18 L80 30 L34 86 Z" />
          <rect x="64" y="16" width="18" height="8" rx="4" transform="rotate(38 64 16)" />
        </g>
      )}
      {visual === 'key' && (
        <g fill="#F59E0B" opacity="0.34">
          <circle cx="36" cy="50" r="18" />
          <circle cx="36" cy="50" r="7" fill="#FFE680" />
          <rect x="52" y="45" width="34" height="10" rx="5" />
          <rect x="68" y="55" width="7" height="14" rx="2" />
          <rect x="79" y="55" width="7" height="10" rx="2" />
        </g>
      )}
      {visual === 'wave' && (
        <g fill="none" stroke="#F59E0B" strokeWidth="10" strokeLinecap="round" opacity="0.34">
          <path d="M14 58 Q30 28 50 56 T86 48" />
          <path d="M20 76 Q38 56 58 76 T84 68" strokeWidth="7" />
        </g>
      )}
      {visual === 'smile' && (
        <g fill="#F59E0B" opacity="0.33">
          <circle cx="50" cy="50" r="32" />
          <circle cx="38" cy="42" r="5" fill="#FFE680" />
          <circle cx="62" cy="42" r="5" fill="#FFE680" />
          <path d="M34 58 Q50 74 66 58" fill="none" stroke="#FFE680" strokeWidth="6" strokeLinecap="round" />
        </g>
      )}
      {visual === 'hook' && (
        <g fill="none" stroke="#F59E0B" strokeWidth="11" strokeLinecap="round" opacity="0.35">
          <path d="M56 16 L56 62 C56 84, 24 84, 24 62" />
          <circle cx="56" cy="18" r="6" fill="#F59E0B" />
        </g>
      )}
      {visual === 'cat' && (
        <g fill="#F59E0B" opacity="0.33">
          <path d="M24 44 L26 18 L46 34 L54 34 L74 18 L76 44 C82 70, 68 82, 50 82 C32 82, 18 70, 24 44 Z" />
        </g>
      )}
      {visual === 'mountain' && (
        <g fill="#F59E0B" opacity="0.35">
          <path d="M12 80 L48 22 L64 46 L72 34 L90 80 Z" />
          <path d="M48 22 L38 40 L48 36 L58 40 Z" fill="#FFF7D6" opacity="0.8" />
        </g>
      )}
      {visual === 'coffee' && (
        <g fill="#F59E0B" opacity="0.34">
          <rect x="24" y="36" width="44" height="42" rx="10" />
          <path d="M68 44 C82 44, 82 68, 68 68" fill="none" stroke="#F59E0B" strokeWidth="8" />
          <path d="M36 26 Q34 16 40 12" fill="none" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" />
          <path d="M52 26 Q50 16 56 12" fill="none" stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" />
        </g>
      )}
      {visual === 'card' && (
        <g fill="#F59E0B" opacity="0.34">
          <rect x="14" y="28" width="72" height="48" rx="10" />
          <rect x="14" y="40" width="72" height="10" fill="#FFE680" opacity="0.9" />
          <rect x="24" y="58" width="22" height="7" rx="3" fill="#FFE680" opacity="0.9" />
        </g>
      )}
      {visual === 'menu' && (
        <g fill="#F59E0B" opacity="0.34">
          <rect x="22" y="18" width="56" height="66" rx="8" />
          <rect x="32" y="32" width="36" height="6" rx="3" fill="#FFE680" />
          <rect x="32" y="46" width="36" height="6" rx="3" fill="#FFE680" />
          <rect x="32" y="60" width="24" height="6" rx="3" fill="#FFE680" />
        </g>
      )}
      {visual === 'leaf' && (
        <g fill="#F59E0B" opacity="0.34">
          <path d="M22 76 C18 36, 48 16, 80 20 C82 54, 62 82, 22 76 Z" />
        </g>
      )}
      {(visual === 'star' || visual === 'spark') && (
        <g fill="#F59E0B" opacity="0.34">
          <path d="M50 14 L59 38 L85 40 L65 56 L72 82 L50 67 L28 82 L35 56 L15 40 L41 38 Z" />
        </g>
      )}
    </svg>
  );
}
