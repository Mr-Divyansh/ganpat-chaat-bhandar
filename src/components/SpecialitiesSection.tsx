import { motion } from 'framer-motion';
import { ArrowUpRight, Plus } from 'lucide-react';
import { SIGNATURE_DISHES } from '../data/restaurantData';
import type { MenuItem } from '../types';
import { formatINR } from '../utils/menuLogic';
import { SafeImage } from './SafeImage';
import { VegIndicator } from './VegIndicator';

interface SpecialitiesSectionProps {
  onSelectDish: (item: MenuItem) => void;
  onQuickAdd: (item: MenuItem) => void;
}

export function SpecialitiesSection({
  onSelectDish,
  onQuickAdd,
}: SpecialitiesSectionProps) {
  return (
    <section
      id="specialities"
      className="relative bg-[#171310] text-[#FAF2E3] py-20 sm:py-28 border-y border-[#FAF2E3]/10 overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16 pb-6 border-b border-[#FAF2E3]/14">
          <div className="max-w-2xl">
            <h2 className="font-display text-[clamp(2.2rem,4.3vw,3.55rem)] font-medium leading-[1.05] tracking-[-0.02em] text-[#FAF2E3] text-balance">
              Plates People{' '}
              <span className="italic text-[#D9531E]">Order First.</span>
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-[#FAF2E3]/72 max-w-sm">
            Six staples from the chaat counter, iron tawa, and momos steamer —
            plated hot when you ask.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {SIGNATURE_DISHES.map((dish, idx) => (
            <motion.article
              key={dish.id}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.5,
                delay: (idx % 3) * 0.07,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group bg-[#201A15] border border-[#FAF2E3]/12 hover:border-[#D9531E] transition-colors duration-250 flex flex-col overflow-hidden"
            >
              <button
                type="button"
                onClick={() => onSelectDish(dish)}
                className="relative aspect-[4/3] w-full card-sheen bg-[#2A221B] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D4A359] focus-visible:outline-offset-2 overflow-hidden"
                aria-label={`Inspect ${dish.name}`}
              >
                <SafeImage
                  src={dish.image}
                  alt={dish.imageAlt ?? dish.name}
                  fallbackTitle={dish.name}
                  fallbackVariant={dish.artVariant}
                  fallbackSubtitle={dish.category}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#171310]/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  aria-hidden="true"
                />
                <span
                  className="absolute bottom-3.5 right-3.5 inline-flex items-center gap-1 bg-[#171310]/85 px-2.5 py-1 text-xs font-medium text-[#FAF2E3] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  aria-hidden="true"
                >
                  View <ArrowUpRight className="w-3.5 h-3.5 text-[#D4A359]" />
                </span>
              </button>

              <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-xs text-[#FAF2E3]/65">
                      <VegIndicator isVeg={dish.isVeg} />
                      <span>{dish.category}</span>
                      {dish.spiceLevel && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#E9CFA0]">{dish.spiceLevel}</span>
                        </>
                      )}
                    </div>
                    <span className="font-display text-xl font-semibold text-[#D4A359] tabular-nums shrink-0">
                      {formatINR(dish.price)}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectDish(dish)}
                    className="mt-2.5 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D9531E]"
                  >
                    <h3 className="font-display text-xl sm:text-[22px] font-medium text-[#FAF2E3] group-hover:text-[#D9531E] transition-colors leading-snug">
                      {dish.name}
                    </h3>
                  </button>

                  <p className="mt-2 text-sm leading-relaxed text-[#FAF2E3]/70 line-clamp-2">
                    {dish.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#FAF2E3]/10 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectDish(dish)}
                    className="text-xs font-medium text-[#E9CFA0] hover:text-[#FAF2E3] underline underline-offset-4 transition-colors cursor-pointer"
                  >
                    Dish details
                  </button>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.95 }}
                    onClick={() => onQuickAdd(dish)}
                    className="inline-flex items-center gap-1.5 h-9 px-4 bg-[#D9531E] text-[#FAF2E3] text-xs font-semibold tracking-wide hover:bg-[#B54114] transition-colors cursor-pointer whitespace-nowrap"
                    aria-label={`Add ${dish.name} to cart`}
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add</span>
                  </motion.button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
