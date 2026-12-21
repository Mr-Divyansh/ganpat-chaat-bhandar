import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';

const SIGNATURE_ITEMS = [
  'Crisp Aloo Tikki',
  'Teekhe Golgappe',
  'Raj Kachori',
  'Butter Pav Bhaji',
  'Golden Plain Dosa',
  'Steamed Momos',
  'बन्नादेवी, अलीगढ़',
  'The Taste of Tradition',
];

const FLAVOUR_NOTES = [
  'Tamarind Saunth',
  'Chilled Mint Pani',
  'Roasted Jeera & Hing',
  'Cold Whisked Dahi',
  'Pomegranate Crunch',
  'Pure Vegetarian Kitchen',
  'Plated to Order',
  'GT Road · Aligarh',
];

export function SignatureMarquee() {
  const strip = [...SIGNATURE_ITEMS, ...SIGNATURE_ITEMS];

  return (
    <div
      className="relative bg-[#B42E16] border-y border-[#7F2110] py-4 overflow-hidden select-none"
      aria-hidden="true"
    >
      <div className="marquee-track">
        {strip.map((label, idx) => (
          <div
            key={`${label}-${idx}`}
            className="flex items-center gap-7 pr-7 whitespace-nowrap"
          >
            <span
              className={`font-display text-lg sm:text-[21px] tracking-wide ${
                idx % 2 === 1
                  ? 'italic font-medium text-[#FAF2E3]'
                  : 'font-semibold text-[#E9CFA0]'
              }`}
            >
              {label}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#E9CFA0]/75 shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function SpiceRibbon() {
  const strip = [...FLAVOUR_NOTES, ...FLAVOUR_NOTES];

  return (
    <div
      className="relative bg-[#171310] border-y border-[#FAF2E3]/14 py-3.5 overflow-hidden select-none"
      aria-hidden="true"
    >
      <div className="marquee-track-reverse">
        {strip.map((label, idx) => (
          <div
            key={`${label}-${idx}`}
            className="flex items-center gap-8 pr-8 whitespace-nowrap"
          >
            <span
              className={`text-xs sm:text-[13px] font-medium uppercase tracking-[0.2em] ${
                idx % 2 === 1 ? 'text-[#D4A359]' : 'text-[#FAF2E3]/82'
              }`}
            >
              {label}
            </span>
            <span className="w-1 h-1 rotate-45 bg-[#D9531E] shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function ScrollToTopButton({ onScrollTop }: { onScrollTop: () => void }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 560);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 14, scale: 0.92 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.92 }}
          transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          onClick={onScrollTop}
          aria-label="Scroll back to top"
          className="fixed bottom-5 left-5 z-30 w-11 h-11 bg-[#171310] text-[#D4A359] border border-[#D4A359]/45 inline-flex items-center justify-center hover:bg-[#D9531E] hover:text-[#FAF2E3] hover:border-[#D9531E] transition-colors cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
