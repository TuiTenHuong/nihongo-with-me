import React, { useEffect, useRef, useState } from 'react';
import { Eraser, Undo2, Eye, EyeOff } from 'lucide-react';
import AudioButtons from '../common/AudioButtons.jsx';
import { useApp } from '../../context/AppContext.jsx';

const INK_COLORS = [
  { id: 'cocoa', value: '#5C4033', label: 'Nâu mực' },
  { id: 'green', value: '#16A34A', label: 'Xanh lá' },
  { id: 'blue', value: '#0284C7', label: 'Xanh biển' }
];

const CANVAS_SIZE = 544; // High-DPI internal resolution for silky-smooth strokes

/**
 * HTML5 Canvas writing pad with:
 * - 4-quadrant dashed crosshair grid (SVG underlay, never erased)
 * - Toggleable faint guide character (toggling never wipes drawn strokes)
 * - Smooth quadratic Bézier rendering for mouse & touch (pointer events + touch-none)
 * - Undo last stroke, Clear, Ink colors, and 1.0x / 0.75x audio playback
 */
export default function KanaCanvasPad({ charObj }) {
  const { sfx } = useApp();
  const canvasRef = useRef(null);
  const strokesRef = useRef([]); // Array of { color, points: [{x, y}] }
  const activeStrokeRef = useRef(null);
  const isDrawingRef = useRef(false);

  const [showGuide, setShowGuide] = useState(true);
  const [inkColor, setInkColor] = useState(INK_COLORS[0].value);
  const [strokeCount, setStrokeCount] = useState(0);

  const redrawAll = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, CANVAS_SIZE, CANVAS_SIZE);

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = 22;

    for (const stroke of strokesRef.current) {
      const pts = stroke.points;
      if (!pts.length) continue;
      ctx.strokeStyle = stroke.color;
      ctx.fillStyle = stroke.color;

      if (pts.length === 1) {
        ctx.beginPath();
        ctx.arc(pts[0].x, pts[0].y, 11, 0, Math.PI * 2);
        ctx.fill();
        continue;
      }

      ctx.beginPath();
      ctx.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length - 1; i++) {
        const midX = (pts[i].x + pts[i + 1].x) / 2;
        const midY = (pts[i].y + pts[i + 1].y) / 2;
        ctx.quadraticCurveTo(pts[i].x, pts[i].y, midX, midY);
      }
      const last = pts[pts.length - 1];
      ctx.lineTo(last.x, last.y);
      ctx.stroke();
    }
  };

  // Clear strokes when changing character
  useEffect(() => {
    strokesRef.current = [];
    activeStrokeRef.current = null;
    isDrawingRef.current = false;
    setStrokeCount(0);
    redrawAll();
  }, [charObj?.char]);

  const getCoords = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const scaleX = CANVAS_SIZE / rect.width;
    const scaleY = CANVAS_SIZE / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY
    };
  };

  const handlePointerDown = (e) => {
    e.preventDefault();
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.setPointerCapture?.(e.pointerId);
    const pt = getCoords(e);
    const newStroke = { color: inkColor, points: [pt] };
    strokesRef.current.push(newStroke);
    activeStrokeRef.current = newStroke;
    isDrawingRef.current = true;
    redrawAll();
  };

  const handlePointerMove = (e) => {
    if (!isDrawingRef.current || !activeStrokeRef.current) return;
    e.preventDefault();
    const pt = getCoords(e);
    const pts = activeStrokeRef.current.points;
    const prev = pts[pts.length - 1];
    // Skip tiny jitter for cleaner curves
    if (!prev || Math.hypot(pt.x - prev.x, pt.y - prev.y) >= 2.2) {
      pts.push(pt);
      redrawAll();
    }
  };

  const finishStroke = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    activeStrokeRef.current = null;
    setStrokeCount(strokesRef.current.length);
  };

  const handleUndo = () => {
    if (strokesRef.current.length === 0) return;
    sfx.click();
    strokesRef.current.pop();
    setStrokeCount(strokesRef.current.length);
    redrawAll();
  };

  const handleClear = () => {
    sfx.click();
    strokesRef.current = [];
    activeStrokeRef.current = null;
    setStrokeCount(0);
    redrawAll();
  };

  return (
    <div className="flex flex-col items-center gap-3.5 w-full">
      {/* Layered Square Writing Box: 4-quadrant dashed grid + faint guide + transparent Canvas */}
      <div className="relative w-[248px] h-[248px] sm:w-[272px] sm:h-[272px] bg-white rounded-3xl border-[3px] border-[#D6D3D1] shadow-[inset_0_2px_10px_rgba(92,64,51,0.06)] overflow-hidden">
        {/* Layer 1: Crisp 4-quadrant dashed square frame */}
        <svg
          viewBox="0 0 200 200"
          className="absolute inset-0 w-full h-full pointer-events-none select-none"
          aria-hidden="true"
        >
          <rect
            x="10"
            y="10"
            width="180"
            height="180"
            rx="12"
            fill="none"
            stroke="#E5E7EB"
            strokeWidth="2"
            strokeDasharray="6 6"
          />
          {/* Vertical center dashed line */}
          <line
            x1="100"
            y1="10"
            x2="100"
            y2="190"
            stroke="#CBD5E1"
            strokeWidth="2"
            strokeDasharray="6 6"
          />
          {/* Horizontal center dashed line */}
          <line
            x1="10"
            y1="100"
            x2="190"
            y2="100"
            stroke="#CBD5E1"
            strokeWidth="2"
            strokeDasharray="6 6"
          />
        </svg>

        {/* Layer 2: Toggleable faint guide letter (does NOT reset canvas ink!) */}
        {showGuide && charObj?.char && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
            <span className="text-[176px] sm:text-[192px] font-bold text-[#D6D3D1]/60 leading-none">
              {charObj.char}
            </span>
          </div>
        )}

        {/* Layer 3: Interactive HTML5 Canvas */}
        <canvas
          ref={canvasRef}
          width={CANVAS_SIZE}
          height={CANVAS_SIZE}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={finishStroke}
          onPointerLeave={finishStroke}
          onPointerCancel={finishStroke}
          style={{ touchAction: 'none' }}
          className="relative z-10 w-full h-full cursor-crosshair touch-none"
          aria-label={`Bảng tập viết chữ ${charObj?.char || ''}`}
        />

        {/* Subtle ink stroke counter badge */}
        <span className="pointer-events-none absolute top-2.5 right-3 z-20 text-[10px] font-black text-[#9CA3AF] bg-white/85 px-2 py-0.5 rounded-full">
          {strokeCount} nét
        </span>
      </div>

      {/* Color Dots + Audio Buttons */}
      <div className="flex flex-wrap items-center justify-center gap-3 w-full">
        <div className="inline-flex items-center gap-1.5 bg-[#F3F4F6] px-2.5 py-1.5 rounded-full">
          {INK_COLORS.map((c) => {
            const active = inkColor === c.value;
            return (
              <button
                key={c.id}
                type="button"
                title={c.label}
                aria-label={`Màu mực ${c.label}`}
                onClick={() => {
                  sfx.click();
                  setInkColor(c.value);
                }}
                style={{ backgroundColor: c.value }}
                className={`w-5 h-5 rounded-full transition-transform ${
                  active ? 'scale-125 ring-2 ring-offset-2 ring-[#F5C518]' : 'opacity-75 hover:opacity-100'
                }`}
              />
            );
          })}
        </div>

        {charObj?.char && (
          <AudioButtons text={charObj.char} idPrefix={`write-pad-${charObj.char}`} size="sm" />
        )}
      </div>

      {/* Action Controls: Toggle Guide / Undo / Clear */}
      <div className="flex flex-wrap items-center justify-center gap-2 w-full">
        <button
          type="button"
          onClick={() => {
            sfx.click();
            setShowGuide((g) => !g);
          }}
          className={`btn-3d px-3.5 py-2 text-xs font-black rounded-2xl border-2 border-b-4 inline-flex items-center gap-1.5 ${
            showGuide
              ? 'bg-[#FFF4B8] border-[#F5C518] text-[#92400E]'
              : 'bg-white border-[#E5E7EB] text-[#4B5563]'
          }`}
        >
          {showGuide ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          {showGuide ? 'Ẩn chữ mẫu' : 'Hiện chữ mẫu'}
        </button>

        <button
          type="button"
          disabled={strokeCount === 0}
          onClick={handleUndo}
          className={`btn-3d-white px-3.5 py-2 text-xs inline-flex items-center gap-1.5 ${
            strokeCount === 0 ? 'opacity-45 cursor-not-allowed' : ''
          }`}
        >
          <Undo2 className="w-4 h-4 text-[#0284C7]" />
          Hoàn tác
        </button>

        <button
          type="button"
          onClick={handleClear}
          className="btn-3d-white px-3.5 py-2 text-xs inline-flex items-center gap-1.5"
        >
          <Eraser className="w-4 h-4 text-[#EA580C]" />
          Xóa bảng
        </button>
      </div>
    </div>
  );
}
