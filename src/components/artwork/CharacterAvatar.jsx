import React from 'react';

/**
 * Cute MochiKana-style SVG circular avatars for Japanese roleplay characters
 * types: 'friend' | 'chef' | 'local' | 'clerk' | 'boss' | 'hotel' | 'pharmacist' | 'user'
 */
export default function CharacterAvatar({ type = 'friend', size = 44, className = '' }) {
  const bgMap = {
    friend: '#FCE7F3',
    chef: '#FEF3C7',
    local: '#E0F2FE',
    clerk: '#DCFCE7',
    boss: '#EDE9FE',
    hotel: '#FEF9C3',
    pharmacist: '#CCFBF1',
    user: '#FFF4B8'
  };

  return (
    <div
      style={{ width: size, height: size, backgroundColor: bgMap[type] || '#F3F4F6' }}
      className={`rounded-full border-2 border-[#5C4033]/75 shadow-sm overflow-hidden shrink-0 flex items-center justify-center ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 64 64" className="w-full h-full">
        {type === 'friend' && (
          <g>
            {/* Dark bob hair */}
            <path d="M12 34 C12 12 52 12 52 34 L54 56 L10 56 Z" fill="#3B2F2F" />
            {/* Face */}
            <ellipse cx="32" cy="36" rx="16" ry="15" fill="#FFE8D6" stroke="#5C4033" strokeWidth="2.2" />
            {/* Bangs */}
            <path d="M16 32 Q24 20 32 27 Q40 20 48 32 Q44 17 32 17 Q20 17 16 32 Z" fill="#3B2F2F" />
            {/* Cherry blossom hairpin */}
            <circle cx="44" cy="23" r="4" fill="#F472B6" />
            <circle cx="44" cy="23" r="1.5" fill="#FFF" />
            {/* Sweater */}
            <path d="M14 64 C16 51 48 51 50 64 Z" fill="#F472B6" stroke="#5C4033" strokeWidth="2" />
            {/* Eyes & cheeks */}
            <circle cx="26" cy="36" r="2.2" fill="#5C4033" />
            <circle cx="38" cy="36" r="2.2" fill="#5C4033" />
            <ellipse cx="22" cy="40" rx="3" ry="1.8" fill="#FDA4AF" />
            <ellipse cx="42" cy="40" rx="3" ry="1.8" fill="#FDA4AF" />
            <path d="M28 42 Q32 46 36 42" fill="none" stroke="#5C4033" strokeWidth="2" strokeLinecap="round" />
          </g>
        )}

        {type === 'chef' && (
          <g>
            {/* Happi uniform */}
            <path d="M12 64 C15 48 49 48 52 64 Z" fill="#1E3A8A" stroke="#5C4033" strokeWidth="2" />
            <path d="M25 51 L32 62 L39 51" fill="#FFFFFF" stroke="#5C4033" strokeWidth="1.8" />
            {/* Face */}
            <ellipse cx="32" cy="35" rx="16" ry="16" fill="#FDE2C8" stroke="#5C4033" strokeWidth="2.2" />
            {/* Short hair */}
            <path d="M16 28 C16 14 48 14 48 28 Z" fill="#4B5563" />
            {/* White chef headband (hachimaki) */}
            <rect x="14" y="21" width="36" height="6.5" rx="3" fill="#FFFFFF" stroke="#5C4033" strokeWidth="2" />
            <circle cx="32" cy="24.2" r="2.2" fill="#EF4444" />
            {/* Happy curved eyes & warm grin */}
            <path d="M23 35 Q26 31 29 35" fill="none" stroke="#5C4033" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M35 35 Q38 31 41 35" fill="none" stroke="#5C4033" strokeWidth="2.2" strokeLinecap="round" />
            <ellipse cx="22" cy="40" rx="3" ry="1.8" fill="#FCA5A5" />
            <ellipse cx="42" cy="40" rx="3" ry="1.8" fill="#FCA5A5" />
            <path d="M27 42 Q32 48 37 42 Z" fill="#FF6B6B" stroke="#5C4033" strokeWidth="1.8" />
          </g>
        )}

        {type === 'local' && (
          <g>
            {/* Ponytail */}
            <circle cx="48" cy="28" r="8" fill="#4A3525" />
            <path d="M15 35 C15 13 49 13 49 35 Z" fill="#4A3525" />
            {/* Coat & scarf */}
            <path d="M12 64 C14 48 50 48 52 64 Z" fill="#0284C7" stroke="#5C4033" strokeWidth="2" />
            <path d="M18 49 Q32 56 46 49 L44 57 Q32 62 20 57 Z" fill="#FDE047" stroke="#5C4033" strokeWidth="1.8" />
            {/* Face */}
            <ellipse cx="32" cy="34" rx="15" ry="15" fill="#FFE8D6" stroke="#5C4033" strokeWidth="2.2" />
            <path d="M17 30 Q26 21 34 26 Q42 20 47 30 Q43 16 32 16 Q21 16 17 30 Z" fill="#4A3525" />
            <circle cx="26.5" cy="34.5" r="2.2" fill="#5C4033" />
            <circle cx="37.5" cy="34.5" r="2.2" fill="#5C4033" />
            <path d="M28 41 Q32 45 36 41" fill="none" stroke="#5C4033" strokeWidth="2" strokeLinecap="round" />
          </g>
        )}

        {type === 'clerk' && (
          <g>
            {/* Konbini striped green uniform */}
            <path d="M12 64 C15 48 49 48 52 64 Z" fill="#16A34A" stroke="#5C4033" strokeWidth="2" />
            <path d="M26 50 L32 62 L38 50" fill="#FFFFFF" />
            <path d="M16 55 L48 55" stroke="#FF9600" strokeWidth="3" />
            {/* Face */}
            <ellipse cx="32" cy="35" rx="15" ry="15" fill="#FFE8D6" stroke="#5C4033" strokeWidth="2.2" />
            {/* Cap */}
            <path d="M15 27 C15 13 49 13 49 27 Z" fill="#15803D" stroke="#5C4033" strokeWidth="2" />
            <path d="M14 27 Q32 22 50 27 L48 30 Q32 26 16 30 Z" fill="#22C55E" stroke="#5C4033" strokeWidth="1.8" />
            <circle cx="32" cy="20" r="2.5" fill="#FFFFFF" />
            <circle cx="26.5" cy="36" r="2.1" fill="#5C4033" />
            <circle cx="37.5" cy="36" r="2.1" fill="#5C4033" />
            <path d="M28 42 Q32 46 36 42" fill="none" stroke="#5C4033" strokeWidth="2" strokeLinecap="round" />
          </g>
        )}

        {type === 'boss' && (
          <g>
            {/* Neat suit & tie */}
            <path d="M11 64 C14 48 50 48 53 64 Z" fill="#334155" stroke="#5C4033" strokeWidth="2" />
            <path d="M25 50 L32 64 L39 50 Z" fill="#FFFFFF" />
            <path d="M30 51 L34 51 L35 61 L32 64 L29 61 Z" fill="#7C3AED" />
            {/* Face */}
            <ellipse cx="32" cy="34" rx="15.5" ry="15.5" fill="#FDE2C8" stroke="#5C4033" strokeWidth="2.2" />
            {/* Neat parted hair */}
            <path d="M16 30 C16 14 48 14 48 30 Q40 20 29 22 Q20 23 16 30 Z" fill="#1F2937" />
            {/* Glasses */}
            <rect x="20" y="31" width="10" height="7" rx="2" fill="rgba(255,255,255,0.45)" stroke="#5C4033" strokeWidth="2" />
            <rect x="34" y="31" width="10" height="7" rx="2" fill="rgba(255,255,255,0.45)" stroke="#5C4033" strokeWidth="2" />
            <path d="M30 34 L34 34" stroke="#5C4033" strokeWidth="2" />
            <circle cx="25" cy="34.5" r="1.8" fill="#5C4033" />
            <circle cx="39" cy="34.5" r="1.8" fill="#5C4033" />
            <path d="M28 43 Q32 45 36 43" fill="none" stroke="#5C4033" strokeWidth="2" strokeLinecap="round" />
          </g>
        )}

        {type === 'hotel' && (
          <g>
            {/* Neat hotel concierge blazer & scarf */}
            <path d="M12 64 C14 48 50 48 52 64 Z" fill="#1E293B" stroke="#5C4033" strokeWidth="2" />
            <path d="M26 50 L32 61 L38 50 Z" fill="#FDE047" stroke="#5C4033" strokeWidth="1.5" />
            <path d="M17 20 C17 11 47 11 47 20 L48 36 L16 36 Z" fill="#3B2F2F" />
            <ellipse cx="32" cy="34" rx="15" ry="15" fill="#FFE8D6" stroke="#5C4033" strokeWidth="2.2" />
            <path d="M17 29 Q25 20 33 25 Q41 20 47 29 Q43 16 32 16 Q21 16 17 29 Z" fill="#3B2F2F" />
            <path d="M23 34 Q26 30 29 34" fill="none" stroke="#5C4033" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M35 34 Q38 30 41 34" fill="none" stroke="#5C4033" strokeWidth="2.2" strokeLinecap="round" />
            <ellipse cx="22" cy="39" rx="2.8" ry="1.6" fill="#FDA4AF" />
            <ellipse cx="42" cy="39" rx="2.8" ry="1.6" fill="#FDA4AF" />
            <path d="M28 41 Q32 45 36 41" fill="none" stroke="#5C4033" strokeWidth="2" strokeLinecap="round" />
          </g>
        )}

        {type === 'pharmacist' && (
          <g>
            {/* Clean white pharmacist coat + green cross badge */}
            <path d="M11 64 C14 48 50 48 53 64 Z" fill="#FFFFFF" stroke="#5C4033" strokeWidth="2" />
            <path d="M27 50 L32 62 L37 50 Z" fill="#14B8A6" />
            <path d="M41 56 L45 56 M43 54 L43 58" stroke="#16A34A" strokeWidth="2.2" strokeLinecap="round" />
            <ellipse cx="32" cy="34" rx="15" ry="15" fill="#FFE8D6" stroke="#5C4033" strokeWidth="2.2" />
            <path d="M16 30 C16 14 48 14 48 30 Q39 21 28 22 Q20 23 16 30 Z" fill="#374151" />
            <circle cx="26.5" cy="34.5" r="2.1" fill="#5C4033" />
            <circle cx="37.5" cy="34.5" r="2.1" fill="#5C4033" />
            <path d="M28 41.5 Q32 45 36 41.5" fill="none" stroke="#5C4033" strokeWidth="2" strokeLinecap="round" />
          </g>
        )}

        {type === 'user' && (
          <g>
            {/* Mini Mochi learner avatar */}
            <ellipse cx="32" cy="14" rx="5.5" ry="4" fill="#FF9600" stroke="#5C4033" strokeWidth="2" />
            <path d="M14 52 C12 28 22 18 32 18 C42 18 52 28 50 52 C49 60 41 62 32 62 C23 62 15 60 14 52 Z" fill="#FFFFFF" stroke="#5C4033" strokeWidth="2.4" />
            <path d="M15 47 C22 41 42 41 49 47 L48 56 Q32 61 16 56 Z" fill="#22C55E" stroke="#5C4033" strokeWidth="2" />
            <path d="M23 33 Q26 29 29 33" fill="none" stroke="#5C4033" strokeWidth="2.2" strokeLinecap="round" />
            <path d="M35 33 Q38 29 41 33" fill="none" stroke="#5C4033" strokeWidth="2.2" strokeLinecap="round" />
            <ellipse cx="22" cy="37" rx="3" ry="1.8" fill="#FCA5A5" />
            <ellipse cx="42" cy="37" rx="3" ry="1.8" fill="#FCA5A5" />
            <path d="M28 38 Q32 43 36 38" fill="none" stroke="#5C4033" strokeWidth="2" strokeLinecap="round" />
          </g>
        )}
      </svg>
    </div>
  );
}
