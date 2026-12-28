import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import MochiMascot from '../artwork/MochiMascot.jsx';
import { useApp } from '../../context/AppContext.jsx';

export default function NicknameModal({ isOpen, onClose, allowEdit = false }) {
  const { progress, setNickname, skipNickname, sfx } = useApp();
  const [name, setName] = useState(progress.nickname || '');

  const visible = isOpen ?? !progress.onboardingNicknameSeen;

  const handleSave = (e) => {
    e.preventDefault();
    sfx.correct(2);
    setNickname(name);
    onClose?.();
  };

  const handleSkip = () => {
    sfx.click();
    if (!allowEdit) skipNickname();
    onClose?.();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/45 backdrop-blur-[2px] p-4"
        >
          <motion.div
            initial={{ scale: 0.9, y: 20, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.92, y: 12, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 400, damping: 28 }}
            role="dialog"
            aria-modal="true"
            aria-label="Đặt biệt danh học tập"
            className="w-full max-w-sm bg-[#FFFDF5] rounded-3xl p-6 shadow-2xl border-2 border-[#FDE68A] text-center space-y-4"
          >
            <div className="flex justify-center animate-bounce-soft">
              <MochiMascot mood="happy" size={96} />
            </div>

            <div>
              <h2 className="text-xl font-black text-[#5C4033]">
                {allowEdit ? 'Đổi biệt danh của bạn' : 'Konnichiwa! Mình là Mochi!'}
              </h2>
              <p className="text-xs sm:text-sm font-bold text-[#78716C] mt-1 leading-relaxed">
                Bạn muốn Mochi và các nhân vật hội thoại gọi bạn là gì?
              </p>
            </div>

            <form onSubmit={handleSave} className="space-y-3">
              <input
                type="text"
                maxLength={20}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="VD: Hương, Minh, An..."
                autoFocus
                className="w-full px-4 py-3 rounded-2xl border-2 border-[#FDE68A] focus:border-[#58CC02] focus:outline-none bg-white text-center text-base font-extrabold text-[#3C3C3C] placeholder:text-[#A8A29E]"
              />

              <button
                type="submit"
                className="btn-3d-green w-full py-3.5 text-sm sm:text-base shadow-sm"
              >
                {name.trim() ? `Chào ${name.trim()}! Bắt đầu học` : 'Bắt đầu học ngay'}
              </button>

              <button
                type="button"
                onClick={handleSkip}
                className="w-full py-2 text-xs font-extrabold text-[#78716C] hover:text-[#3C3C3C] transition-colors"
              >
                {allowEdit ? 'Đóng' : 'Bỏ qua bước này'}
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
