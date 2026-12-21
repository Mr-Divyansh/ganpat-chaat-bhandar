import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus, Search, X } from 'lucide-react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  RESTAURANT_INFO,
} from '../data/restaurantData';
import type { MenuCategory, MenuItem } from '../types';
import { filterMenuItems, formatINR } from '../utils/menuLogic';
import { SafeImage } from './SafeImage';
import { VegIndicator } from './VegIndicator';

interface MenuSectionProps {
  onSelectDish: (item: MenuItem) => void;
  onQuickAdd: (item: MenuItem) => void;
}

export function MenuSection({ onSelectDish, onQuickAdd }: MenuSectionProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<MenuCategory>('All Items');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredItems = useMemo(
    () => filterMenuItems(MENU_ITEMS, selectedCategory, searchQuery),
    [selectedCategory, searchQuery],
  );

  const handleResetFilters = () => {
    setSelectedCategory('All Items');
    setSearchQuery('');
  };

  return (
    <section
      id="menu"
      className="bg-[#FAF2E3] text-[#171310] editorial-grain py-20 sm:py-28"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
        {/* Heading + Search row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 border-b border-[#171310]/15">
          <div className="max-w-xl">
            <h2 className="font-display text-[clamp(2.2rem,4.2vw,3.5rem)] font-medium leading-[1.06] tracking-[-0.02em] text-[#171310]">
              The Full <span className="italic text-[#B42E16]">Menu</span>
            </h2>
            <p className="mt-3 text-sm text-[#171310]/70 leading-relaxed">
              {RESTAURANT_INFO.priceDisclaimer}
            </p>
          </div>

          <div className="w-full lg:w-[340px] shrink-0">
            <label htmlFor="menu-search" className="sr-only">
              Search dishes by name
            </label>
            <div className="relative flex items-center">
              <Search
                className="absolute left-3.5 w-4 h-4 text-[#171310]/50 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="menu-search"
                type="text"
                inputMode="search"
                aria-label="Search dishes by name"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tikki, golgappe, dosa, momos..."
                className="w-full h-11 pl-10 pr-10 bg-[#FFFDF9] border border-[#171310]/20 text-sm text-[#171310] placeholder:text-[#171310]/45 focus:outline-none focus:border-[#B42E16] transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear menu search"
                  className="absolute right-2 w-7 h-7 inline-flex items-center justify-center text-[#171310]/55 hover:text-[#171310] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="mt-6 flex items-center gap-2 overflow-x-auto no-scrollbar pb-2"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`relative h-10 px-4 text-xs sm:text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D9531E] focus-visible:outline-offset-2 ${
                  isActive
                    ? 'text-[#FAF2E3]'
                    : 'text-[#171310]/78 hover:text-[#B42E16] border border-[#171310]/18 bg-[#FFFDF9]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="menu-category-bg"
                    transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 bg-[#B42E16] -z-0"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Results count */}
        <div className="mt-6 flex items-center justify-between text-xs text-[#171310]/65">
          <p className="tabular-nums">
            Showing <strong className="text-[#171310] font-semibold">{filteredItems.length}</strong>{' '}
            {filteredItems.length === 1 ? 'dish' : 'dishes'}
            {selectedCategory !== 'All Items' ? ` in ${selectedCategory}` : ''}
            {searchQuery.trim() ? ` matching "${searchQuery.trim()}"` : ''}
          </p>
          {(selectedCategory !== 'All Items' || searchQuery.trim()) && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="text-[#B42E16] font-semibold hover:underline cursor-pointer"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* Menu Grid or Empty State */}
        <AnimatePresence mode="wait">
          {filteredItems.length > 0 ? (
            <motion.div
              key={`${selectedCategory}-${searchQuery.trim().toLowerCase()}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7"
            >
              {filteredItems.map((item, idx) => (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{
                    duration: 0.38,
                    delay: Math.min((idx % 3) * 0.04, 0.1),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group bg-[#FFFDF9] border border-[#171310]/14 hover:border-[#B42E16] transition-colors duration-250 flex flex-col overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => onSelectDish(item)}
                    className="relative aspect-[16/10] w-full card-sheen bg-[#231C17] text-left cursor-pointer overflow-hidden"
                    aria-label={`View details for ${item.name}`}
                  >
                    <SafeImage
                      src={item.image}
                      alt={item.imageAlt ?? item.name}
                      fallbackTitle={item.name}
                      fallbackVariant={item.artVariant}
                      fallbackSubtitle={item.category}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </button>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-[#171310]/65">
                        <span className="inline-flex items-center gap-2 min-w-0">
                          <VegIndicator isVeg={item.isVeg} />
                          <span className="truncate">{item.category}</span>
                          {item.spiceLevel && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="shrink-0 text-[#7F2110] font-medium">
                                {item.spiceLevel}
                              </span>
                            </>
                          )}
                        </span>
                        {item.isBestseller && (
                          <span className="text-[11px] font-semibold text-[#B42E16] shrink-0">
                            Popular
                          </span>
                        )}
                      </div>

                      <div className="mt-2.5 flex items-baseline justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => onSelectDish(item)}
                          className="text-left cursor-pointer"
                        >
                          <h3 className="font-display text-[19px] font-medium text-[#171310] group-hover:text-[#B42E16] transition-colors leading-snug">
                            {item.name}
                          </h3>
                        </button>
                        <span className="font-display text-lg font-semibold text-[#B42E16] tabular-nums shrink-0">
                          {formatINR(item.price)}
                        </span>
                      </div>

                      <p className="mt-2 text-[13px] leading-relaxed text-[#171310]/72 line-clamp-2">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-5 pt-4 border-t border-[#171310]/10 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onSelectDish(item)}
                        className="text-xs font-semibold text-[#1F4A34] hover:text-[#B42E16] transition-colors cursor-pointer"
                      >
                        View details
                      </button>

                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.95 }}
                        onClick={() => onQuickAdd(item)}
                        className="inline-flex items-center gap-1.5 h-9 px-4 bg-[#D9531E] text-[#FAF2E3] text-xs font-semibold hover:bg-[#B54114] transition-colors cursor-pointer whitespace-nowrap"
                        aria-label={`Add ${item.name} to cart`}
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add to Cart</span>
                      </motion.button>
                    </div>
                  </div>
                </motion.article>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-10 py-16 px-6 text-center border border-[#171310]/15 bg-[#F2E4CE]/60"
            >
              <p className="font-display text-2xl text-[#171310]">
                No dishes found for "{searchQuery.trim()}"
              </p>
              <p className="mt-2 text-sm text-[#171310]/70">
                Try searching another term or browse all menu categories.
              </p>
              <button
                type="button"
                onClick={handleResetFilters}
                className="mt-6 h-10 px-5 bg-[#171310] text-[#FAF2E3] text-xs font-semibold tracking-wide hover:bg-[#B42E16] transition-colors cursor-pointer"
              >
                Show All Menu Items
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
