import React, { useRef } from 'react';
import { X, CheckCircle2, ArrowRight, Download, Upload } from 'lucide-react';
import { COURSES, getCourseStats } from '../../data/index.js';
import { useApp } from '../../context/AppContext.jsx';
import MochiMascot from '../artwork/MochiMascot.jsx';

export default function CourseModal({ isOpen, onClose, onSelectTab }) {
  const { progress, setActiveCourseId, exportData, importData, showToast, sfx } = useApp();
  const fileInputRef = useRef(null);

  if (!isOpen) return null;

  const handleChoose = (course) => {
    sfx.click();
    setActiveCourseId(course.id);
    onSelectTab(course.targetTab || 'learn');
    showToast(`Đã chuyển sang: ${course.title}`, 'success');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 backdrop-blur-sm p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <div className="animate-pop bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border-2 border-[#E5E7EB] relative max-h-[90vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Đóng"
          className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-[#F3F4F6] hover:bg-[#E5E7EB] flex items-center justify-center text-[#4B5563]"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-3 mb-4">
          <MochiMascot mood="happy" size={64} />
          <div>
            <h2 className="text-xl font-black text-[#3C3C3C]">Chuyển khóa học</h2>
            <p className="text-xs font-bold text-[#78716C]">
              Chọn khóa Giao tiếp chính hoặc 2 khóa bảng chữ cái phụ
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          {COURSES.map((course) => {
            const active = progress.activeCourseId === course.id;
            const stats = getCourseStats(course.id, progress.completedLessons);

            const badgeClass =
              course.id === 'comm-zero'
                ? 'bg-[#58CC02] text-white'
                : course.id === 'hiragana'
                ? 'bg-[#FCE7F3] text-[#BE185D]'
                : 'bg-[#E0F2FE] text-[#0369A1]';

            const activeCardClass =
              course.id === 'comm-zero'
                ? 'bg-[#F0FDF4] border-[#58CC02]'
                : course.id === 'hiragana'
                ? 'bg-[#FDF2F8] border-[#EC4899]'
                : 'bg-[#EEF9FF] border-[#0EA5E9]';

            const barColor =
              course.id === 'comm-zero'
                ? 'bg-[#58CC02]'
                : course.id === 'hiragana'
                ? 'bg-[#EC4899]'
                : 'bg-[#0EA5E9]';

            return (
              <button
                key={course.id}
                type="button"
                onClick={() => handleChoose(course)}
                className={`btn-3d text-left p-4 rounded-2xl border-2 border-b-4 transition-all flex items-start justify-between gap-3 ${
                  active
                    ? `${activeCardClass} shadow-sm`
                    : 'bg-white border-[#E5E7EB] hover:bg-[#FFFDF5]'
                }`}
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${badgeClass}`}>
                      {course.badge}
                    </span>
                    {active && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-extrabold text-[#16A34A]">
                        <CheckCircle2 className="w-3.5 h-3.5" /> Đang học
                      </span>
                    )}
                  </div>

                  <h3 className="text-base font-black text-[#3C3C3C] mt-1.5 flex items-center gap-1.5">
                    <span>{course.emoji}</span>
                    <span>{course.title}</span>
                  </h3>
                  <p className="text-xs font-semibold text-[#6B7280] mt-1 leading-relaxed">
                    {course.description}
                  </p>

                  {/* Individual progress bar */}
                  <div className="mt-3 flex items-center gap-2.5">
                    <div className="flex-1 h-2.5 bg-[#E5E7EB] rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${barColor}`}
                        style={{ width: `${Math.max(stats.pct, stats.completed > 0 ? 6 : 0)}%` }}
                      />
                    </div>
                    <span className="text-[11px] font-extrabold text-[#4B5563] shrink-0">
                      {stats.completed}/{stats.total} bài
                    </span>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-[#9CA3AF] shrink-0 mt-5" />
              </button>
            );
          })}
        </div>

        {/* Backup / Restore JSON section */}
        <div className="mt-5 pt-4 border-t border-[#E5E7EB]">
          <p className="text-xs font-extrabold text-[#6B7280] mb-2">
            Sao lưu & khôi phục tiến độ (file JSON)
          </p>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={exportData}
              className="btn-3d-white py-2.5 text-xs flex items-center justify-center gap-1.5"
            >
              <Download className="w-4 h-4 text-[#0EA5E9]" />
              Xuất JSON
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="btn-3d-white py-2.5 text-xs flex items-center justify-center gap-1.5"
            >
              <Upload className="w-4 h-4 text-[#16A34A]" />
              Nhập JSON
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) importData(file);
                e.target.value = '';
              }}
              className="hidden"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
