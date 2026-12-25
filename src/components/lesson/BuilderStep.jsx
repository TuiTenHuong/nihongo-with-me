import React, { useMemo } from 'react';
import { RotateCcw } from 'lucide-react';
import AudioButtons from '../common/AudioButtons.jsx';
import { useApp } from '../../context/AppContext.jsx';

// Deterministic Fisher-Yates shuffle seeded per exercise ID so switching displayMode never reshuffles tiles!
function seededShuffle(items, seedStr) {
  let seed = 0;
  for (let i = 0; i < seedStr.length; i++) {
    seed = (seed * 31 + seedStr.charCodeAt(i)) >>> 0;
  }
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const j = seed % (i + 1);
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function TokenFace({ token }) {
  const { displayMode } = useApp();
  if (displayMode === 'romaji') {
    return <span className="font-extrabold text-sm sm:text-base">{token.romaji}</span>;
  }
  if (displayMode === 'japanese') {
    return <span className="font-extrabold text-base sm:text-lg tracking-wide">{token.ja}</span>;
  }
  return (
    <span className="flex flex-col items-center leading-tight">
      <span className="font-extrabold text-sm sm:text-[15px]">{token.romaji}</span>
      <span className="text-[11px] font-bold text-[#78716C]">{token.ja}</span>
    </span>
  );
}

export default function BuilderStep({
  exercise,
  selectedTokens,
  onChangeTokens,
  checked,
  isCorrect
}) {
  const { sfx } = useApp();

  const bank = useMemo(
    () => seededShuffle(exercise.tokens, exercise.id),
    [exercise.id, exercise.tokens]
  );

  const tokenMap = useMemo(
    () =>
      exercise.tokens.reduce((acc, t) => {
        acc[t.id] = t;
        return acc;
      }, {}),
    [exercise.tokens]
  );

  const handleAdd = (tokenId) => {
    if (checked || selectedTokens.includes(tokenId)) return;
    sfx.click();
    onChangeTokens([...selectedTokens, tokenId]);
  };

  const handleRemove = (tokenId) => {
    if (checked) return;
    sfx.click();
    onChangeTokens(selectedTokens.filter((id) => id !== tokenId));
  };

  return (
    <div className="flex flex-col items-center w-full pt-2">
      <span className="text-xs font-black uppercase tracking-wider text-[#D97706] bg-[#FEF3C7] px-3 py-1 rounded-full">
        Ghép câu giao tiếp
      </span>
      <h2 className="text-xl sm:text-2xl font-black text-[#3C3C3C] text-center mt-2.5">
        {exercise.prompt}
      </h2>

      {exercise.hintVi && (
        <p className="text-xs sm:text-sm font-bold text-[#78716C] mt-1.5 text-center">
          Gợi ý: {exercise.hintVi}
        </p>
      )}

      {exercise.audioText && (
        <div className="mt-4">
          <AudioButtons text={exercise.audioText} idPrefix={`builder-${exercise.id}`} />
        </div>
      )}

      {/* Drop zone */}
      <div
        className={`w-full min-h-[96px] mt-5 p-3.5 rounded-3xl border-2 border-dashed flex flex-wrap items-center gap-2.5 transition-colors ${
          checked
            ? isCorrect
              ? 'bg-[#F0FDF4] border-[#22C55E]'
              : 'bg-[#FEF2F2] border-[#EF4444] animate-shake'
            : 'bg-[#F9FAFB] border-[#CBD5E1]'
        }`}
      >
        {selectedTokens.length === 0 ? (
          <span className="text-sm font-bold text-[#9CA3AF] mx-auto text-center">
            Chạm các khối từ bên dưới để xếp câu theo thứ tự...
          </span>
        ) : (
          selectedTokens.map((id) => {
            const token = tokenMap[id];
            if (!token) return null;
            return (
              <button
                key={id}
                type="button"
                disabled={checked}
                onClick={() => handleRemove(id)}
                className="btn-3d min-h-[52px] min-w-[68px] bg-white border-2 border-[#0EA5E9] border-b-4 text-[#0369A1] rounded-2xl px-4 sm:px-5 py-3 shadow-sm"
              >
                <TokenFace token={token} />
              </button>
            );
          })
        )}
      </div>

      {/* Clear shortcut */}
      {!checked && selectedTokens.length > 0 && (
        <button
          type="button"
          onClick={() => {
            sfx.click();
            onChangeTokens([]);
          }}
          className="mt-2 inline-flex items-center gap-1 text-xs font-extrabold text-[#6B7280] hover:text-[#374151]"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Xếp lại từ đầu
        </button>
      )}

      {/* Tile bank (thumb-friendly larger tap targets) */}
      <div className="flex flex-wrap items-center justify-center gap-3 mt-6 w-full">
        {bank.map((token) => {
          const used = selectedTokens.includes(token.id);
          return (
            <button
              key={token.id}
              type="button"
              disabled={checked || used}
              onClick={() => handleAdd(token.id)}
              className={`min-h-[54px] min-w-[72px] px-4 sm:px-5 py-3 rounded-2xl border-2 transition-all ${
                used
                  ? 'bg-[#E5E7EB] border-[#E5E7EB] text-transparent select-none pointer-events-none'
                  : 'btn-3d bg-white hover:bg-[#FFFDF5] border-[#D1D5DB] border-b-4 active:border-b-2 text-[#3C3C3C] shadow-sm'
              }`}
            >
              <span className={used ? 'opacity-0' : 'opacity-100'}>
                <TokenFace token={token} />
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
