import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { GalleryItem } from '../types';
import { SafeImage } from './SafeImage';

interface GalleryLightboxProps {
  items: GalleryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}

export function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onNavigate,
}: GalleryLightboxProps) {
  const current = activeIndex !== null ? items[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate('next');
      if (e.key === 'ArrowLeft') onNavigate('prev');
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeIndex, onClose, onNavigate]);

  return (
    <AnimatePresence>
      {current && activeIndex !== null && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#191714]/94 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-8 text-[#FFF8ED]"
          role="dialog"
          aria-modal="true"
          aria-label={`Gallery lightbox: ${current.title}`}
        >
          <div className="flex items-center justify-between gap-4">
            <span className="text-xs font-medium tracking-[0.2em] uppercase text-[#D6A45A] tabular-nums">
              {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close gallery lightbox"
              className="w-10 h-10 border border-[#FFF8ED]/25 inline-flex items-center justify-center hover:border-[#E86B22] hover:text-[#E86B22] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative my-6 flex-1 flex items-center justify-center gap-4 min-h-0"
          >
            <button
              type="button"
              onClick={() => onNavigate('prev')}
              aria-label="Previous gallery image"
              className="hidden sm:inline-flex items-center justify-center w-12 h-12 border border-[#FFF8ED]/25 hover:border-[#E86B22] hover:bg-[#E86B22] transition-colors shrink-0 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <AnimatePresence mode="wait">
              <motion.figure
                key={current.id}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                className="w-full max-w-4xl flex flex-col items-center max-h-full"
              >
                <div className="w-full aspect-[16/10] max-h-[64vh] bg-[#26221D] overflow-hidden border border-[#FFF8ED]/10">
                  <SafeImage
                    src={current.image}
                    alt={current.alt}
                    fallbackTitle={current.title}
                    fallbackVariant="chaat"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="mt-5 text-center max-w-xl">
                  <p className="text-[11px] font-medium tracking-[0.2em] uppercase text-[#D6A45A]">
                    {current.category}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-medium">
                    {current.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#FFF8ED]/72">
                    {current.caption}
                  </p>
                </figcaption>
              </motion.figure>
            </AnimatePresence>

            <button
              type="button"
              onClick={() => onNavigate('next')}
              aria-label="Next gallery image"
              className="hidden sm:inline-flex items-center justify-center w-12 h-12 border border-[#FFF8ED]/25 hover:border-[#E86B22] hover:bg-[#E86B22] transition-colors shrink-0 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          <div className="flex sm:hidden items-center justify-center gap-4">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNavigate('prev');
              }}
              aria-label="Previous image"
              className="h-10 px-5 border border-[#FFF8ED]/30 text-xs font-medium inline-flex items-center gap-1"
            >
              <ChevronLeft className="w-4 h-4" /> Prev
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onNavigate('next');
              }}
              aria-label="Next image"
              className="h-10 px-5 border border-[#FFF8ED]/30 text-xs font-medium inline-flex items-center gap-1"
            >
              Next <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
