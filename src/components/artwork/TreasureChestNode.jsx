import React from 'react';
import { motion } from 'framer-motion';
import { prefersReducedMotion } from '../../utils/confetti.js';

/**
 * MochiGo warm 3D SVG Treasure Chest placed on the winding learning path after every 3 lessons.
 * States:
 * - 'locked': waiting for the preceding 3 lessons
 * - 'ready': shakes gently with golden glow, ready to click (+50 XP + confetti)
 * - 'claimed': lid wide open with warm sparkle
 */
export default function TreasureChestNode({ status = 'locked', onClick, xpReward = 50 }) {
  const isReady = status === 'ready';
  const isClaimed = status === 'claimed';
  const reduced = prefersReducedMotion();

  return (
    <div className="flex flex-col items-center relative">
      {isReady && (
        <motion.div
          animate={reduced ? undefined : { y: [0, -4, 0] }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
          className="bg-[#FF9600] text-white text-[11px] font-black px-3 py-1 rounded-xl shadow-md mb-1.5 whitespace-nowrap relative"
        >
          Mở rương! +{xpReward} XP
          <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-[#FF9600] rotate-45" />
        </motion.div>
      )}

      <motion.button
        type="button"
        onClick={onClick}
        aria-label={
          isClaimed
            ? 'Rương báu đã mở'
            : isReady
            ? `Mở rương báu nhận ${xpReward} XP`
            : 'Rương báu (hoàn thành 3 bài học để mở)'
        }
        animate={
          isReady && !reduced
            ? { rotate: [-4, 4, -4, 4, 0], scale: [1, 1.06, 1] }
            : { rotate: 0, scale: 1 }
        }
        transition={
          isReady && !reduced
            ? { duration: 1.4, repeat: Infinity, repeatDelay: 0.9, ease: 'easeInOut' }
            : undefined
        }
        whileTap={{ scale: 0.92 }}
        className={`relative w-[82px] h-[72px] flex items-center justify-center rounded-2xl transition-all focus:outline-none ${
          isReady
            ? 'cursor-pointer drop-shadow-[0_6px_16px_rgba(255,150,0,0.45)]'
            : isClaimed
            ? 'cursor-default opacity-95'
            : 'cursor-pointer opacity-80 hover:opacity-100'
        }`}
      >
        <svg viewBox="0 0 92 80" className="w-[82px] h-[72px]" aria-hidden="true">
          {/* Warm glow halo when ready */}
          {isReady && (
            <circle cx="46" cy="42" r="36" fill="#FFE066" opacity="0.45" />
          )}

          {/* Ground shadow */}
          <ellipse cx="46" cy="69" rx="30" ry="7" fill="rgba(92,64,51,0.18)" />

          {/* Open chest interior sparkle */}
          {isClaimed && (
            <>
              <rect x="18" y="34" width="56" height="14" rx="4" fill="#7C2D12" />
              <circle cx="34" cy="36" r="5" fill="#FDE047" />
              <circle cx="46" cy="31" r="6.5" fill="#FFE066" />
              <circle cx="58" cy="36" r="5" fill="#FACC15" />
              <path d="M46 11 L48 18 L55 20 L48 22 L46 29 L44 22 L37 20 L44 18 Z" fill="#FACC15" />
              <circle cx="24" cy="20" r="2.8" fill="#58CC02" />
              <circle cx="68" cy="18" r="2.6" fill="#FF9600" />
            </>
          )}

          {/* Lid (tilted open if claimed) */}
          <g
            transform={isClaimed ? 'rotate(-36 18 35) translate(-4 -10)' : undefined}
          >
            <path
              d="M16 36 C16 20 26 16 46 16 C66 16 76 20 76 36 Z"
              fill={status === 'locked' ? '#D1D5DB' : '#FF9600'}
              stroke="#5C4033"
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            {/* Lid highlight */}
            <path
              d="M24 27 C28 22 36 20 46 20 C56 20 63 22 68 27"
              fill="none"
              stroke={status === 'locked' ? '#E5E7EB' : '#FDBA74'}
              strokeWidth="3"
              strokeLinecap="round"
            />
            {/* Metal straps on lid */}
            <rect
              x="29"
              y="17"
              width="7"
              height="19"
              fill={status === 'locked' ? '#9CA3AF' : '#FFE066'}
              stroke="#5C4033"
              strokeWidth="2.4"
            />
            <rect
              x="56"
              y="17"
              width="7"
              height="19"
              fill={status === 'locked' ? '#9CA3AF' : '#FFE066'}
              stroke="#5C4033"
              strokeWidth="2.4"
            />
          </g>

          {/* Chest Body */}
          <rect
            x="16"
            y="36"
            width="60"
            height="30"
            rx="7"
            fill={status === 'locked' ? '#E5E7EB' : '#EA580C'}
            stroke="#5C4033"
            strokeWidth="3.2"
          />

          {/* Body horizontal trim */}
          <rect
            x="29"
            y="36"
            width="7"
            height="30"
            fill={status === 'locked' ? '#9CA3AF' : '#FFE066'}
            stroke="#5C4033"
            strokeWidth="2.4"
          />
          <rect
            x="56"
            y="36"
            width="7"
            height="30"
            fill={status === 'locked' ? '#9CA3AF' : '#FFE066'}
            stroke="#5C4033"
            strokeWidth="2.4"
          />

          {/* Center Lock Clasp */}
          <rect
            x="39"
            y="32"
            width="14"
            height="16"
            rx="4"
            fill={status === 'locked' ? '#9CA3AF' : '#FFE680'}
            stroke="#5C4033"
            strokeWidth="2.8"
          />
          <circle cx="46" cy="40" r="2.3" fill="#5C4033" />
        </svg>
      </motion.button>

      <span
        className={`mt-0.5 text-[10px] font-black px-2 py-0.5 rounded-full whitespace-nowrap ${
          isClaimed
            ? 'text-[#15803D] bg-[#DCFCE7]'
            : isReady
            ? 'text-[#C2410C] bg-[#FFEDD5]'
            : 'text-[#9CA3AF] bg-[#F3F4F6]'
        }`}
      >
        {isClaimed ? 'Đã nhận +50 XP' : isReady ? 'Rương sẵn sàng!' : 'Rương 3 bài'}
      </span>
    </div>
  );
}
