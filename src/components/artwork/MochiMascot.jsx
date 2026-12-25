import React from 'react';

/**
 * Cute plump Mochi mascot wearing a green haori & tiny tangerine on its head.
 * Supports 3 expressions: 'happy' | 'cheer' | 'surprised'
 */
export default function MochiMascot({ mood = 'happy', size = 104, className = '' }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 140 140"
      className={`select-none ${className}`}
      role="img"
      aria-label={
        mood === 'cheer'
          ? 'Linh vật Mochi đang cổ vũ'
          : mood === 'surprised'
          ? 'Linh vật Mochi đang bất ngờ'
          : 'Linh vật Mochi đang vui vẻ'
      }
    >
      {/* Sparkles for cheer mood */}
      {mood === 'cheer' && (
        <g stroke="#FFB800" strokeWidth="3.5" strokeLinecap="round">
          <path d="M18 38 L24 38 M21 35 L21 41" />
          <path d="M116 34 L124 34 M120 30 L120 38" />
          <path d="M16 70 L21 66" />
          <path d="M122 68 L117 64" />
        </g>
      )}

      {/* Ground soft shadow */}
      <ellipse cx="70" cy="122" rx="38" ry="8" fill="#5C4033" opacity="0.14" />

      {/* Arms (raised in cheer mode, out in happy, tucked in surprised) */}
      {mood === 'cheer' ? (
        <g>
          <path
            d="M32 82 C16 68, 16 54, 28 52 C36 51, 38 64, 42 74"
            fill="#16A34A"
            stroke="#5C4033"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <circle cx="24" cy="51" r="6" fill="#FFFFFF" stroke="#5C4033" strokeWidth="3" />
          <path
            d="M108 82 C124 68, 124 54, 112 52 C104 51, 102 64, 98 74"
            fill="#16A34A"
            stroke="#5C4033"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <circle cx="116" cy="51" r="6" fill="#FFFFFF" stroke="#5C4033" strokeWidth="3" />
        </g>
      ) : mood === 'happy' ? (
        <g>
          <path
            d="M32 86 C18 82, 16 94, 26 100 L38 98"
            fill="#16A34A"
            stroke="#5C4033"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <circle cx="21" cy="90" r="5.5" fill="#FFFFFF" stroke="#5C4033" strokeWidth="3" />
          <path
            d="M108 86 C122 82, 124 94, 114 100 L102 98"
            fill="#16A34A"
            stroke="#5C4033"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <circle cx="119" cy="90" r="5.5" fill="#FFFFFF" stroke="#5C4033" strokeWidth="3" />
        </g>
      ) : (
        <g>
          <path
            d="M33 88 C22 76, 22 68, 30 66 C36 65, 38 74, 41 82"
            fill="#16A34A"
            stroke="#5C4033"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            d="M107 88 C118 76, 118 68, 110 66 C104 65, 102 74, 99 82"
            fill="#16A34A"
            stroke="#5C4033"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        </g>
      )}

      {/* Plump white mochi head/body */}
      <path
        d="M30 92 C28 54, 46 36, 70 36 C94 36, 112 54, 110 92 C109 112, 92 118, 70 118 C48 118, 31 112, 30 92 Z"
        fill="#FFFFFF"
        stroke="#5C4033"
        strokeWidth="4"
      />

      {/* Tiny tangerine on head */}
      <g>
        <ellipse cx="70" cy="30" rx="11.5" ry="9" fill="#FF9600" stroke="#5C4033" strokeWidth="3.2" />
        <ellipse cx="66" cy="27" rx="3" ry="1.8" fill="#FFD180" opacity="0.9" />
        <path
          d="M70 21 C74 14, 82 14, 80 20 C76 23, 72 22, 70 21 Z"
          fill="#58CC02"
          stroke="#5C4033"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </g>

      {/* Cute green haori kimono */}
      <path
        d="M32 91 C39 82, 52 80, 70 86 C88 80, 101 82, 108 91 C106 108, 91 116, 70 116 C49 116, 34 108, 32 91 Z"
        fill="#22C55E"
        stroke="#5C4033"
        strokeWidth="3.5"
        strokeLinejoin="round"
      />
      {/* Inner yellow kimono collar */}
      <path
        d="M55 83 L70 101 L85 83"
        fill="#FFE680"
        stroke="#5C4033"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      {/* Traditional teal sash line */}
      <path
        d="M37 104 Q70 111 103 104"
        fill="none"
        stroke="#15803D"
        strokeWidth="4"
        strokeLinecap="round"
      />
      <circle cx="70" cy="107" r="4" fill="#FF9600" stroke="#5C4033" strokeWidth="2.2" />

      {/* Rosy cheeks */}
      <ellipse cx="47" cy="70" rx="7.5" ry="4.2" fill="#FFADAD" opacity="0.85" />
      <ellipse cx="93" cy="70" rx="7.5" ry="4.2" fill="#FFADAD" opacity="0.85" />

      {/* Eyes & Mouth per expression */}
      {mood === 'happy' && (
        <g>
          <path d="M48 61 Q54 53 60 61" fill="none" stroke="#5C4033" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M80 61 Q86 53 92 61" fill="none" stroke="#5C4033" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M62 69 Q70 79 78 69 Z" fill="#FF6B6B" stroke="#5C4033" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M65 73 Q70 76 75 73" fill="none" stroke="#FFD1D1" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}

      {mood === 'cheer' && (
        <g>
          {/* Left wink, right sparkling eye */}
          <path d="M48 61 Q54 53 60 61" fill="none" stroke="#5C4033" strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="86" cy="59" r="5" fill="#5C4033" />
          <circle cx="88" cy="57" r="2" fill="#FFFFFF" />
          <path d="M60 68 Q70 82 80 68 Z" fill="#FF6B6B" stroke="#5C4033" strokeWidth="2.8" strokeLinejoin="round" />
          <path d="M64 73 Q70 77 76 73" fill="#FFA8A8" />
        </g>
      )}

      {mood === 'surprised' && (
        <g>
          {/* Cute wide eyes + tiny sweat drop + O mouth */}
          <circle cx="54" cy="59" r="5.2" fill="#5C4033" />
          <circle cx="55.8" cy="57.2" r="2" fill="#FFFFFF" />
          <circle cx="86" cy="59" r="5.2" fill="#5C4033" />
          <circle cx="87.8" cy="57.2" r="2" fill="#FFFFFF" />
          {/* Raised eyebrows */}
          <path d="M48 49 Q54 45 59 49" fill="none" stroke="#5C4033" strokeWidth="2.6" strokeLinecap="round" />
          <path d="M81 49 Q86 45 92 49" fill="none" stroke="#5C4033" strokeWidth="2.6" strokeLinecap="round" />
          {/* O mouth */}
          <ellipse cx="70" cy="72" rx="5.5" ry="6.5" fill="#FF6B6B" stroke="#5C4033" strokeWidth="2.8" />
          {/* Cute sweat drop */}
          <path
            d="M103 45 C107 52, 108 57, 103 58 C98 57, 99 52, 103 45 Z"
            fill="#60A5FA"
            stroke="#5C4033"
            strokeWidth="2"
          />
        </g>
      )}
    </svg>
  );
}
