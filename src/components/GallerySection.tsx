import { motion } from 'framer-motion';
import { Expand } from 'lucide-react';
import { GALLERY_ITEMS, RESTAURANT_INFO } from '../data/restaurantData';
import { SafeImage } from './SafeImage';

interface GallerySectionProps {
  onOpenLightbox: (index: number) => void;
}

export function GallerySection({ onOpenLightbox }: GallerySectionProps) {
  return (
    <section
      id="gallery"
      className="bg-[#FAF2E3] text-[#171310] editorial-grain py-20 sm:py-28"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-6 border-b border-[#171310]/14">
          <div className="max-w-xl">
            <h2 className="font-display text-[clamp(2.2rem,4.2vw,3.5rem)] font-medium leading-[1.06] tracking-[-0.02em] text-[#171310]">
              Straight Off the{' '}
              <span className="italic text-[#B42E16]">Counter.</span>
            </h2>
          </div>
          <p className="text-xs leading-relaxed text-[#171310]/65 max-w-sm">
            {RESTAURANT_INFO.imageryDisclaimer}
          </p>
        </div>

        {/* Asymmetrical Editorial Gallery Grid — every photo is unique */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6">
          {GALLERY_ITEMS.map((item, idx) => {
            const colSpan =
              idx === 0
                ? 'md:col-span-7 aspect-[16/10]'
                : idx === 1
                  ? 'md:col-span-5 aspect-[4/3] md:aspect-auto'
                  : idx === 5
                    ? 'md:col-span-6 aspect-[16/10]'
                    : idx === 4
                      ? 'md:col-span-6 aspect-[16/10]'
                      : 'md:col-span-6 aspect-[4/3]';

            return (
              <motion.figure
                key={item.id}
                initial={{ opacity: 0, y: 20, clipPath: 'inset(6% 0% 0% 0%)' }}
                whileInView={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0% 0%)' }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.6,
                  delay: (idx % 3) * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group relative card-sheen bg-[#231C17] ${colSpan}`}
              >
                <button
                  type="button"
                  onClick={() => onOpenLightbox(idx)}
                  aria-label={`Open ${item.title} in gallery lightbox`}
                  className="relative block w-full h-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D9531E] focus-visible:outline-offset-2"
                >
                  <SafeImage
                    src={item.image}
                    alt={item.alt}
                    fallbackTitle={item.title}
                    fallbackVariant="chaat"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#171310]/82 via-[#171310]/14 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />
                  <figcaption className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-4 text-[#FAF2E3] transition-transform duration-300 ease-out group-hover:-translate-y-0.5">
                    <div>
                      <p className="text-[11px] font-medium tracking-[0.14em] uppercase text-[#E9CFA0]">
                        {item.category}
                      </p>
                      <p className="mt-1 font-display text-lg sm:text-xl font-medium leading-snug">
                        {item.title}
                      </p>
                    </div>
                    <span
                      className="inline-flex items-center justify-center w-9 h-9 border border-[#FAF2E3]/35 text-[#FAF2E3] group-hover:bg-[#D9531E] group-hover:border-[#D9531E] transition-colors shrink-0"
                      aria-hidden="true"
                    >
                      <Expand className="w-4 h-4" />
                    </span>
                  </figcaption>
                </button>
              </motion.figure>
            );
          })}
        </div>
      </div>
    </section>
  );
}
