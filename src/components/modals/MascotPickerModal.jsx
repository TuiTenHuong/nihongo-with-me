import React, { useEffect } from 'react';
import { X, Check, Sparkles } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { MASCOTS } from '../../data/mascots.ts';
import { useApp } from '../../context/AppContext.jsx';

export default function MascotPickerModal({ isOpen, onClose }) {
  const { progress, setActiveMascotId, showToast, sfx } = useApp();

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  const handleChoose = (mascot) => {
    sfx.correct(2);
    setActiveMascotId(mascot.id);
    showToast(`${mascot.shortName} đã sẵn sàng đồng hành cùng bạn! ✨`, 'success');
    onClose?.();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={onClose}
          className="fixed inset-0 z-[75] flex items-end sm:items-center justify-center bg-black/45 backdrop-blur-[2px] p-0 sm:p-4"
        >
          <motion.div
            initial={{ y: 36, scale: 0.96, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            exit={{ y: 24, scale: 0.96, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 420, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Chọn bạn đồng hành"
            className="w-full sm:max-w-[600px] max-h-[88dvh] bg-[#FFFDF5] rounded-t-3xl sm:rounded-3xl shadow-2xl border-2 border-white flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="px-5 py-4 bg-white border-b border-[#EEF2EA] flex items-center justify-between gap-2 shrink-0">
              <div>
                <h2 className="text-lg font-black text-[#3C3C3C] flex items-center gap-1.5">
                  <Sparkles className="w-5 h-5 text-[#F59E0B]" />
                  Chọn bạn đồng hành
                </h2>
                <p className="text-xs font-bold text-[#78716C] mt-0.5">
                  Mở khóa sẵn tất cả • Đổi bất cứ lúc nào!
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Đóng chọn nhân vật"
                className="relative z-20 w-9 h-9 rounded-full bg-[#F3F4F6] hover:bg-[#E5E7EB] flex items-center justify-center text-[#6B7280] shrink-0"
              >
                <X className="w-5 h-5 stroke-[2.8]" />
              </button>
            </div>

            {/* Character Grid */}
            <div className="overflow-y-auto p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-3 gap-3 pb-6">
              {MASCOTS.map((m) => {
                const active = progress.activeMascotId === m.id;
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => handleChoose(m)}
                    style={{
                      backgroundColor: active ? m.accentBg : '#FFFFFF',
                      borderColor: active ? m.accentColor : '#E5E7EB'
                    }}
                    className={`btn-3d rounded-3xl border-2 border-b-[5px] p-3.5 text-center flex flex-col items-center gap-2 transition-all relative ${
                      active ? 'shadow-md ring-2 ring-black/5' : 'hover:bg-[#FFFDF5]'
                    }`}
                  >
                    {active && (
                      <span
                        style={{ backgroundColor: m.accentColor }}
                        className="absolute top-2.5 right-2.5 w-6 h-6 rounded-full text-white flex items-center justify-center shadow-sm"
                      >
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </span>
                    )}

                    <div className="w-28 h-28 flex items-end justify-center">
                      <img
                        src={active ? (m.images?.happy || m.image) : (m.images?.idle || m.image)}
                        alt={m.name}
                        draggable={false}
                        className="w-full h-full object-contain drop-shadow-[0_6px_10px_rgba(92,64,51,0.18)]"
                      />
                    </div>

                    <div className="space-y-0.5">
                      <h3 className="text-sm font-black text-[#3C3C3C]">{m.name}</h3>
                      <p
                        className="text-[10px] font-extrabold"
                        style={{ color: m.accentText }}
                      >
                        {m.title}
                      </p>
                    </div>

                    <p className="text-[11px] font-bold text-[#6B7280] italic bg-white/85 border border-black/5 rounded-xl px-2.5 py-1.5 leading-snug w-full">
                      “{m.previewQuote}”
                    </p>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
