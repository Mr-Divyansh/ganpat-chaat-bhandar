import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { IMAGE_ASSETS, RESTAURANT_INFO } from '../data/restaurantData';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onExploreMenu: () => void;
  onDiscoverStory: () => void;
}

export function HeroSection({
  onExploreMenu,
  onDiscoverStory,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const emblemRotate = useTransform(scrollYProgress, [0, 1], [0, 75]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[100svh] flex items-end bg-[#171310] text-[#FAF2E3] overflow-hidden"
    >
      {/* Background food photography with smooth GPU parallax */}
      <motion.div
        style={{ y: bgY }}
        initial={{ scale: 1.08, opacity: 0.85 }}
        animate={{ scale: 1.03, opacity: 1 }}
        transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0 will-change-transform"
        aria-hidden="true"
      >
        <SafeImage
          src={IMAGE_ASSETS.heroFeast}
          alt="Assorted traditional Indian chaat dishes including golgappe, raj kachori, and aloo tikki arranged on hammered brass and dark stone"
          fallbackTitle="Ganpat Chaat Bhandar"
          fallbackVariant="chaat"
          eager
          className="w-full h-full object-cover object-center"
        />
      </motion.div>

      {/* Clean photographic legibility scrims */}
      <div
        className="absolute inset-0 bg-gradient-to-t from-[#171310] via-[#171310]/48 to-[#171310]/25"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#171310]/90 via-[#171310]/38 to-transparent"
        aria-hidden="true"
      />

      {/* Scroll-linked rotating brass stamp */}
      <motion.div
        style={{ rotate: emblemRotate }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.85 }}
        transition={{ duration: 0.9, delay: 0.35 }}
        className="hidden lg:flex absolute right-14 top-28 w-24 h-24 items-center justify-center pointer-events-none will-change-transform"
        aria-hidden="true"
      >
        <svg viewBox="0 0 120 120" className="w-full h-full text-[#D4A359]/60" fill="none">
          <circle cx="60" cy="60" r="54" stroke="currentColor" strokeWidth="1" strokeDasharray="3 5" />
          <circle cx="60" cy="60" r="42" stroke="#D9531E" strokeWidth="1" strokeOpacity="0.7" />
          <path d="M60 12L63 24L75 27L63 30L60 42L57 30L45 27L57 24L60 12Z" fill="#D4A359" fillOpacity="0.8" />
          <circle cx="60" cy="60" r="4" fill="#D9531E" />
        </svg>
      </motion.div>

      {/* Editorial hero content */}
      <div className="relative z-10 w-full max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10 pt-32 pb-14 sm:pb-20 lg:pb-24">
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="text-xs sm:text-sm font-medium text-[#E9CFA0] tracking-wide flex flex-wrap items-center gap-x-2.5 gap-y-1"
          >
            <span className="font-semibold text-[#D4A359]">बन्नादेवी, अलीगढ़ · GT Road</span>
            <span aria-hidden="true" className="text-[#FAF2E3]/35">|</span>
            <span className="text-[#FAF2E3]/80">{RESTAURANT_INFO.regionLabel}</span>
          </motion.p>

          <h1 className="mt-5 font-display text-[clamp(3rem,6.9vw,5.85rem)] font-medium leading-[1.01] tracking-[-0.025em] text-[#FAF2E3] text-balance">
            <span className="block overflow-hidden pb-1">
              <motion.span
                initial={{ y: '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.68, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                The Taste
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-2">
              <motion.span
                initial={{ y: '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{ duration: 0.74, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
                className="block"
              >
                of{' '}
                <span className="relative inline-block italic text-[#D9531E] pr-1">
                  Tradition.
                  <motion.span
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.65, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute left-0 right-1 bottom-0.5 h-[3px] bg-[#D9531E] origin-left"
                    aria-hidden="true"
                  />
                </span>
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 text-base sm:text-[18px] leading-relaxed text-[#FAF2E3]/88 max-w-[48ch]"
          >
            Hot tawa tikki, chilled mint pani &amp; plates finished to order.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.44, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center gap-3.5"
          >
            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={onExploreMenu}
              className="group inline-flex items-center justify-center gap-2.5 h-12 px-7 bg-[#D9531E] text-[#FAF2E3] text-sm font-semibold tracking-wide hover:bg-[#B54114] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#D4A359] focus-visible:outline-offset-2"
            >
              <span>See the Menu</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={onDiscoverStory}
              className="inline-flex items-center justify-center h-12 px-6 border border-[#FAF2E3]/38 bg-[#171310]/35 text-[#FAF2E3] text-sm font-medium tracking-wide hover:border-[#D4A359] hover:text-[#E9CFA0] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-[#D9531E] focus-visible:outline-offset-2"
            >
              Read Our Story
            </motion.button>
          </motion.div>
        </div>

        {/* Bottom metadata & subtle scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.65 }}
          className="mt-14 pt-6 border-t border-[#FAF2E3]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#FAF2E3]/72"
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>Chaat &amp; Golgappe</span>
            <span aria-hidden="true">·</span>
            <span>South Indian</span>
            <span aria-hidden="true">·</span>
            <span>Chinese &amp; Momos</span>
            <span aria-hidden="true">·</span>
            <span>Sweets &amp; Lassi</span>
          </div>

          <button
            type="button"
            onClick={onDiscoverStory}
            className="inline-flex items-center gap-2 text-[#D4A359] hover:text-[#FAF2E3] transition-colors self-start sm:self-auto cursor-pointer"
            aria-label="Scroll down to Our Story"
          >
            <span className="tracking-wider uppercase text-[11px] font-medium">
              Scroll down
            </span>
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowDown className="w-3.5 h-3.5" />
            </motion.span>
          </button>
        </motion.div>
      </div>
    </section>
  );
}
