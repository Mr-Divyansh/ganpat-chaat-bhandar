import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Minus, Plus, X } from 'lucide-react';
import type { MenuItem } from '../types';
import { formatINR } from '../utils/menuLogic';
import { SafeImage } from './SafeImage';
import { VegIndicator } from './VegIndicator';

interface DishModalProps {
  dish: MenuItem | null;
  onClose: () => void;
  onAddToCart: (item: MenuItem, quantity: number) => void;
}

export function DishModal({ dish, onClose, onAddToCart }: DishModalProps) {
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setQuantity(1);
  }, [dish?.id]);

  useEffect(() => {
    if (!dish) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [dish, onClose]);

  return (
    <AnimatePresence>
      {dish && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#191714]/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dish-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl bg-[#FFF8ED] text-[#191714] border border-[#191714]/15 overflow-hidden max-h-[92vh] flex flex-col"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close dish details"
              className="absolute top-4 right-4 z-10 w-10 h-10 bg-[#191714]/80 text-[#FFF8ED] inline-flex items-center justify-center hover:bg-[#E86B22] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="aspect-[16/9] w-full bg-[#26221D] shrink-0 overflow-hidden">
              <SafeImage
                src={dish.image}
                alt={dish.imageAlt ?? dish.name}
                fallbackTitle={dish.name}
                fallbackVariant={dish.artVariant}
                fallbackSubtitle={dish.category}
                className="w-full h-full object-cover"
              />
            </div>

            <div data-lenis-prevent className="p-6 sm:p-8 overflow-y-auto">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#191714]/65">
                <div className="flex items-center gap-2">
                  <VegIndicator isVeg={dish.isVeg} label />
                  <span aria-hidden="true">·</span>
                  <span>{dish.category}</span>
                  {dish.spiceLevel && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{dish.spiceLevel}</span>
                    </>
                  )}
                </div>
                {dish.isBestseller && (
                  <span className="font-semibold tracking-wider uppercase text-[#E86B22]">
                    Bestseller
                  </span>
                )}
              </div>

              <div className="mt-3 flex items-baseline justify-between gap-4">
                <h2
                  id="dish-modal-title"
                  className="font-display text-2xl sm:text-3xl font-medium text-[#191714]"
                >
                  {dish.name}
                </h2>
                <span className="font-display text-2xl font-semibold text-[#191714] tabular-nums shrink-0">
                  {formatINR(dish.price)}
                </span>
              </div>

              <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#191714]/75">
                {dish.description}
              </p>

              <p className="mt-4 text-xs text-[#191714]/55 border-t border-[#191714]/12 pt-3">
                {dish.priceNote || 'Indicative menu price — please confirm current counter rates at the outlet.'}
              </p>

              <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="inline-flex items-center justify-between border border-[#191714]/25 bg-white/70 h-12 px-2 sm:w-36 shrink-0">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-8 h-8 inline-flex items-center justify-center text-[#191714] hover:text-[#E86B22] cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span
                    data-testid="modal-qty"
                    className="text-sm font-semibold tabular-nums"
                  >
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(25, q + 1))}
                    aria-label="Increase quantity"
                    className="w-8 h-8 inline-flex items-center justify-center text-[#191714] hover:text-[#E86B22] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onAddToCart(dish, quantity);
                    onClose();
                  }}
                  className="flex-1 h-12 bg-[#E86B22] text-[#FFF8ED] text-sm font-semibold tracking-wide hover:bg-[#C85615] transition-colors cursor-pointer tabular-nums"
                >
                  Add to Cart — {formatINR(dish.price * quantity)}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
