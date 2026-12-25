import React from 'react';

// Lush pastel garden backdrop inspired by MochiKana's warm whimsical botanical scenery
export default function GardenBackground() {
  return (
    <div
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none"
      aria-hidden="true"
    >
      <svg
        className="w-full h-full object-cover"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#cde0ad" />
            <stop offset="48%" stopColor="#dbe7be" />
            <stop offset="100%" stopColor="#a9bf84" />
          </linearGradient>
          <linearGradient id="hillBack" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#99b66b" />
            <stop offset="100%" stopColor="#6f8d4e" />
          </linearGradient>
          <linearGradient id="hillFront" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#6b8e49" />
            <stop offset="100%" stopColor="#3e6134" />
          </linearGradient>
          <radialGradient id="sunGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff8d6" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#ffe073" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="flowerGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffc83b" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.7" />
          </radialGradient>
          <linearGradient id="melonGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4f794c" />
            <stop offset="100%" stopColor="#2e5233" />
          </linearGradient>
        </defs>

        {/* Base warm garden sky */}
        <rect width="1440" height="900" fill="url(#skyGrad)" />

        {/* Soft glowing sunbeams */}
        <circle cx="160" cy="180" r="240" fill="url(#sunGlow)" />
        <circle cx="1290" cy="210" r="260" fill="url(#sunGlow)" />

        {/* Distant rolling hills */}
        <path
          d="M0 440 Q210 350 430 430 T980 410 T1440 390 L1440 900 L0 900 Z"
          fill="url(#hillBack)"
          opacity="0.8"
        />

        {/* Stylized pastel giant leaves & melons on LEFT flank */}
        <g opacity="0.9">
          <ellipse cx="115" cy="495" rx="170" ry="118" fill="url(#melonGrad)" transform="rotate(-12 115 495)" />
          <path d="M-20 475 Q110 420 265 495" fill="none" stroke="#85ad6b" strokeWidth="8" opacity="0.5" />
          <path d="M-20 520 Q120 475 260 540" fill="none" stroke="#85ad6b" strokeWidth="6" opacity="0.4" />
          {/* Little leaf */}
          <path d="M220 350 Q280 260 360 315 Q300 390 220 350 Z" fill="#6b9a53" />
          <path d="M60 320 Q150 250 180 355 Q95 375 60 320 Z" fill="#7da861" />
          {/* Warm yellow flower left */}
          <g transform="translate(245 255)">
            <circle cx="0" cy="-22" r="22" fill="#ffbe3b" opacity="0.85" />
            <circle cx="22" cy="-5" r="22" fill="#ffbe3b" opacity="0.85" />
            <circle cx="13" cy="20" r="20" fill="#f5a623" opacity="0.85" />
            <circle cx="-15" cy="18" r="20" fill="#f5a623" opacity="0.85" />
            <circle cx="-22" cy="-6" r="22" fill="#ffc94a" opacity="0.85" />
            <circle cx="0" cy="0" r="14" fill="#fff0a6" />
          </g>
          {/* Peeking little white garden mochi silhouette on bottom-left */}
          <path d="M-10 790 C-10 660 60 620 125 630 C185 640 215 700 205 795 Z" fill="#f6f3e8" opacity="0.88" />
          <path d="M40 625 Q110 570 190 645 Q130 675 40 625 Z" fill="#5e8749" />
          <ellipse cx="145" cy="690" rx="18" ry="12" fill="#ffbe3b" opacity="0.35" />
        </g>

        {/* Stylized pastel giant leaves & flowers on RIGHT flank */}
        <g opacity="0.9">
          <ellipse cx="1325" cy="480" rx="190" ry="130" fill="url(#melonGrad)" transform="rotate(14 1325 480)" />
          <path d="M1155 460 Q1310 415 1470 490" fill="none" stroke="#85ad6b" strokeWidth="8" opacity="0.5" />
          <path d="M1160 515 Q1320 475 1470 535" fill="none" stroke="#85ad6b" strokeWidth="6" opacity="0.4" />
          {/* Warm glowing garden stones */}
          <rect x="1150" y="610" width="150" height="72" rx="28" fill="#8b6656" opacity="0.72" />
          <rect x="1285" y="595" width="160" height="78" rx="30" fill="#7c5949" opacity="0.78" />
          <rect x="1195" y="668" width="210" height="70" rx="26" fill="#705042" opacity="0.75" />
          {/* Golden flowers right */}
          <g transform="translate(1200 235) scale(1.15)">
            <circle cx="0" cy="-22" r="22" fill="#ffc83b" opacity="0.88" />
            <circle cx="22" cy="-5" r="22" fill="#ffb82e" opacity="0.88" />
            <circle cx="13" cy="20" r="20" fill="#f5a623" opacity="0.85" />
            <circle cx="-15" cy="18" r="20" fill="#f5a623" opacity="0.85" />
            <circle cx="-22" cy="-6" r="22" fill="#ffd15c" opacity="0.88" />
            <circle cx="0" cy="0" r="14" fill="#fff3b8" />
          </g>
          <g transform="translate(1290 745) scale(1.35)">
            <circle cx="0" cy="-20" r="20" fill="#ffc83b" opacity="0.82" />
            <circle cx="20" cy="-4" r="20" fill="#ffb82e" opacity="0.82" />
            <circle cx="12" cy="18" r="18" fill="#f5a623" opacity="0.82" />
            <circle cx="-14" cy="16" r="18" fill="#f5a623" opacity="0.82" />
            <circle cx="-20" cy="-5" r="20" fill="#ffd15c" opacity="0.82" />
            <circle cx="0" cy="0" r="12" fill="#fff3b8" />
          </g>
          <circle cx="1385" cy="120" r="70" fill="url(#flowerGlow)" opacity="0.22" />
        </g>

        {/* Foreground dark sage foliage framing */}
        <path
          d="M0 780 Q150 700 320 790 T720 820 T1120 760 T1440 800 L1440 900 L0 900 Z"
          fill="url(#hillFront)"
          opacity="0.85"
        />
        <ellipse cx="90" cy="870" rx="140" ry="70" fill="#2d4c2a" opacity="0.65" />
        <ellipse cx="1360" cy="865" rx="150" ry="75" fill="#2d4c2a" opacity="0.65" />
        {/* Floating soft pollen dots */}
        <circle cx="120" cy="160" r="6" fill="#fff8d6" opacity="0.7" />
        <circle cx="295" cy="120" r="4" fill="#fff8d6" opacity="0.6" />
        <circle cx="1140" cy="145" r="5" fill="#fff8d6" opacity="0.65" />
        <circle cx="1355" cy="340" r="6" fill="#fff8d6" opacity="0.6" />
        <circle cx="215" cy="600" r="5" fill="#fff8d6" opacity="0.6" />
      </svg>
    </div>
  );
}
