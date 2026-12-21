import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Info, X } from 'lucide-react';

interface InfoModalProps {
  title: string | null;
  message: string | null;
  onClose: () => void;
}

export function InfoModal({ title, message, onClose }: InfoModalProps) {
  useEffect(() => {
    if (!title) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [title, onClose]);

  return (
    <AnimatePresence>
      {title && message && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#191714]/70 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="info-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-[#FFF8ED] text-[#191714] border border-[#191714]/20 p-6 sm:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-2.5 text-[#E86B22]">
                <Info className="w-5 h-5 shrink-0" aria-hidden="true" />
                <h2
                  id="info-modal-title"
                  className="font-display text-xl font-medium text-[#191714]"
                >
                  {title}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close notice"
                className="w-8 h-8 inline-flex items-center justify-center text-[#191714]/60 hover:text-[#191714] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#191714]/78">
              {message}
            </p>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={onClose}
                className="h-10 px-5 bg-[#191714] text-[#FFF8ED] text-xs font-semibold tracking-wide hover:bg-[#E86B22] transition-colors cursor-pointer"
              >
                Got it
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
