import React from 'react';
import { CheckCircle2, XCircle, Sparkles } from 'lucide-react';
import AudioButtons from '../common/AudioButtons.jsx';

/**
 * Standardized 3-part answer feedback shown after every lesson exercise:
 * (1) Vì sao chọn câu này / ngữ cảnh dùng
 * (2) Mẹo nhớ nhanh 5 giây
 * (3) Nút loa nghe lại câu chuẩn để nhại theo
 */
export default function AnswerFeedbackBox({
  isCorrect,
  heading,
  why,
  quickTip,
  audioText,
  idPrefix = 'fb'
}) {
  return (
    <div className="flex items-start gap-2.5 flex-1 text-left min-w-0">
      <div className="shrink-0 mt-0.5">
        {isCorrect ? (
          <CheckCircle2 className="w-7 h-7 sm:w-8 sm:h-8 text-[#16A34A]" />
        ) : (
          <XCircle className="w-7 h-7 sm:w-8 sm:h-8 text-[#DC2626]" />
        )}
      </div>

      <div className="min-w-0 flex-1 space-y-1">
        <p
          className={`text-sm sm:text-base font-black leading-tight ${
            isCorrect ? 'text-[#15803D]' : 'text-[#B91C1C]'
          }`}
        >
          {heading}
        </p>

        {/* (1) Vì sao chọn / ngữ cảnh */}
        <p
          className={`text-xs font-bold leading-snug ${
            isCorrect ? 'text-[#166534]' : 'text-[#991B1B]'
          }`}
        >
          <span className="font-black">1. Ngữ cảnh: </span>
          {why}
        </p>

        {/* (2) Mẹo nhớ nhanh 5 giây */}
        {quickTip && (
          <p
            className={`text-[11px] sm:text-xs font-bold leading-snug flex items-start gap-1 ${
              isCorrect ? 'text-[#14532D]' : 'text-[#7F1D1D]'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D97706] shrink-0 mt-0.5" />
            <span>
              <span className="font-black">2. Mẹo 5s: </span>
              {quickTip}
            </span>
          </p>
        )}

        {/* (3) Nút loa nghe lại & nhại theo */}
        {audioText && (
          <div className="pt-1 flex flex-wrap items-center gap-1.5">
            <span
              className={`text-[10px] font-black uppercase ${
                isCorrect ? 'text-[#15803D]' : 'text-[#B91C1C]'
              }`}
            >
              3. Nhại theo:
            </span>
            <AudioButtons text={audioText} idPrefix={idPrefix} size="sm" />
          </div>
        )}
      </div>
    </div>
  );
}
