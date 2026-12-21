import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import type { CartItem, DemoCheckoutForm } from '../types';
import {
  calculateCartTotals,
  formatINR,
  validateDemoCheckoutForm,
} from '../utils/menuLogic';
import { VegIndicator } from './VegIndicator';

interface CartDrawerProps {
  isOpen: boolean;
  cart: CartItem[];
  onClose: () => void;
  onUpdateQty: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearCart: () => void;
  onBrowseMenu: () => void;
}

type DrawerStep = 'cart' | 'checkout' | 'preview';

export function CartDrawer({
  isOpen,
  cart,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onBrowseMenu,
}: CartDrawerProps) {
  const [step, setStep] = useState<DrawerStep>('cart');
  const [form, setForm] = useState<DemoCheckoutForm>({
    customerName: '',
    phone: '',
    orderType: 'Dine-In',
    notes: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof DemoCheckoutForm, string>>>({});
  const [previewSnapshot, setPreviewSnapshot] = useState<{
    items: CartItem[];
    total: number;
    form: DemoCheckoutForm;
  } | null>(null);

  const totals = calculateCartTotals(cart);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) {
      const timer = setTimeout(() => {
        if (step === 'preview') setStep('cart');
        setErrors({});
      }, 260);
      return () => clearTimeout(timer);
    }
  }, [isOpen, step]);

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateDemoCheckoutForm(form);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    setPreviewSnapshot({
      items: cart,
      total: totals.estimatedTotal,
      form: { ...form },
    });
    setStep('preview');
  };

  const handleResetDemo = () => {
    onClearCart();
    setForm({ customerName: '', phone: '', orderType: 'Dine-In', notes: '' });
    setPreviewSnapshot(null);
    setStep('cart');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#191714]/70 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Demo order cart"
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-[#FFF8ED] text-[#191714] border-l border-[#191714]/15 flex flex-col"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#191714]/12 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                {step === 'checkout' && (
                  <button
                    type="button"
                    onClick={() => setStep('cart')}
                    aria-label="Back to cart"
                    className="w-8 h-8 inline-flex items-center justify-center border border-[#191714]/20 hover:border-[#E86B22] cursor-pointer"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                )}
                <div>
                  <h2 className="font-display text-xl font-medium text-[#191714]">
                    {step === 'cart'
                      ? 'Your Order Cart'
                      : step === 'checkout'
                        ? 'Demo Checkout Preview'
                        : 'Demo Summary Ready'}
                  </h2>
                  <p className="text-xs text-[#191714]/60 tabular-nums">
                    {totals.itemCount} {totals.itemCount === 1 ? 'item' : 'items'} selected · Demo only
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close cart drawer"
                className="w-9 h-9 inline-flex items-center justify-center border border-[#191714]/20 hover:border-[#E86B22] hover:text-[#E86B22] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Honest Demonstration Notice */}
            <div className="px-6 py-3 bg-[#F5EAD7] border-b border-[#191714]/10 flex items-start gap-2.5 text-xs text-[#191714]/80">
              <AlertCircle className="w-4 h-4 text-[#E86B22] shrink-0 mt-0.5" aria-hidden="true" />
              <p>
                Demonstration interface only. No real payments are collected and
                no order is sent to the restaurant.
              </p>
            </div>

            {/* Body */}
            <div data-lenis-prevent className="flex-1 overflow-y-auto px-6 py-5">
              {step === 'cart' && cart.length === 0 && (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <ShoppingBag className="w-10 h-10 text-[#D6A45A]" aria-hidden="true" />
                  <h3 className="mt-4 font-display text-2xl text-[#191714]">
                    Your cart is empty
                  </h3>
                  <p className="mt-2 text-sm text-[#191714]/65 max-w-xs">
                    Browse our interactive menu to try out dish selection, quantity
                    controls, and live INR totals.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      onBrowseMenu();
                    }}
                    className="mt-6 h-11 px-6 bg-[#E86B22] text-[#FFF8ED] text-sm font-semibold hover:bg-[#C85615] transition-colors cursor-pointer"
                  >
                    Browse Digital Menu
                  </button>
                </div>
              )}

              {step === 'cart' && cart.length > 0 && (
                <ul className="divide-y divide-[#191714]/12">
                  {cart.map(({ item, quantity }) => (
                    <li key={item.id} className="py-4 flex items-start justify-between gap-4">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <VegIndicator isVeg={item.isVeg} />
                          <h3 className="font-display text-base font-medium text-[#191714] truncate">
                            {item.name}
                          </h3>
                        </div>
                        <p className="mt-1 text-xs text-[#191714]/60 tabular-nums">
                          {formatINR(item.price)} each
                        </p>

                        <div className="mt-3 inline-flex items-center border border-[#191714]/20 bg-white/70 h-8">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, -1)}
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="w-8 h-full inline-flex items-center justify-center hover:text-[#E86B22] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center text-xs font-semibold tabular-nums">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.id, 1)}
                            aria-label={`Increase quantity of ${item.name}`}
                            className="w-8 h-full inline-flex items-center justify-center hover:text-[#E86B22] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="flex flex-col items-end justify-between gap-4 shrink-0">
                        <span className="font-display text-base font-semibold text-[#191714] tabular-nums">
                          {formatINR(item.price * quantity)}
                        </span>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="text-[#191714]/45 hover:text-[#9B2C2C] transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>
              )}

              {step === 'checkout' && (
                <form id="demo-checkout-form" onSubmit={handleCheckoutSubmit} className="space-y-4">
                  <div>
                    <label
                      htmlFor="demo-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#191714]/70 mb-1.5"
                    >
                      Guest Name (Sample)
                    </label>
                    <input
                      id="demo-name"
                      type="text"
                      value={form.customerName}
                      onChange={(e) => setForm({ ...form, customerName: e.target.value })}
                      placeholder="e.g. Aarav (demo only)"
                      className="w-full h-11 px-3.5 bg-white/80 border border-[#191714]/20 text-sm focus:outline-none focus:border-[#E86B22]"
                    />
                    {errors.customerName && (
                      <p className="mt-1 text-xs text-[#9B2C2C]">{errors.customerName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="demo-phone"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#191714]/70 mb-1.5"
                    >
                      Contact Number (Sample Only)
                    </label>
                    <input
                      id="demo-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="e.g. 9876543210 (not stored)"
                      className="w-full h-11 px-3.5 bg-white/80 border border-[#191714]/20 text-sm focus:outline-none focus:border-[#E86B22]"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-[#9B2C2C]">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <span className="block text-xs font-semibold uppercase tracking-wider text-[#191714]/70 mb-1.5">
                      Dining Preference
                    </span>
                    <div className="grid grid-cols-2 gap-2">
                      {(['Dine-In', 'Takeaway'] as const).map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setForm({ ...form, orderType: option })}
                          className={`h-10 text-xs font-semibold border transition-colors cursor-pointer ${
                            form.orderType === option
                              ? 'bg-[#191714] text-[#FFF8ED] border-[#191714]'
                              : 'bg-transparent text-[#191714]/80 border-[#191714]/20 hover:border-[#E86B22]'
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="demo-notes"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#191714]/70 mb-1.5"
                    >
                      Preparation Note (Optional)
                    </label>
                    <textarea
                      id="demo-notes"
                      rows={3}
                      value={form.notes}
                      onChange={(e) => setForm({ ...form, notes: e.target.value })}
                      placeholder="e.g. Less spicy chutney, extra tamarind"
                      className="w-full p-3.5 bg-white/80 border border-[#191714]/20 text-sm focus:outline-none focus:border-[#E86B22] resize-none"
                    />
                  </div>
                </form>
              )}

              {step === 'preview' && previewSnapshot && (
                <div className="space-y-5">
                  <div className="bg-[#24533B] text-[#FFF8ED] p-5 space-y-2">
                    <div className="flex items-center gap-2 text-[#E8C994]">
                      <CheckCircle2 className="w-5 h-5" />
                      <span className="text-xs font-semibold tracking-wider uppercase">
                        Preview Generated (Not Submitted)
                      </span>
                    </div>
                    <p className="font-display text-xl">
                      Thank you for exploring this demo checkout, {previewSnapshot.form.customerName}.
                    </p>
                    <p className="text-xs text-[#FFF8ED]/80 leading-relaxed">
                      This is a simulated summary only. No real order has been sent
                      to Ganpat Chaat Bhandar and no payment was processed.
                    </p>
                  </div>

                  <div className="border border-[#191714]/15 bg-white/60 p-5 space-y-3 text-sm">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#191714]/55">
                      Simulated Receipt ({previewSnapshot.form.orderType})
                    </p>
                    <ul className="divide-y divide-[#191714]/10">
                      {previewSnapshot.items.map(({ item, quantity }) => (
                        <li key={item.id} className="py-2 flex justify-between gap-2">
                          <span className="text-[#191714]/85">
                            {quantity} × {item.name}
                          </span>
                          <span className="tabular-nums font-medium">
                            {formatINR(item.price * quantity)}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <div className="pt-3 border-t border-[#191714]/15 flex justify-between font-display text-lg font-semibold">
                      <span>Demo Total</span>
                      <span className="tabular-nums">{formatINR(previewSnapshot.total)}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer totals / CTA */}
            {cart.length > 0 && step === 'cart' && (
              <div className="px-6 py-5 border-t border-[#191714]/12 bg-[#FFFBF4] space-y-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#191714]/70">
                    <span>Reference Subtotal</span>
                    <span className="tabular-nums">{formatINR(totals.subtotal)}</span>
                  </div>
                  <div className="flex justify-between font-display text-lg font-semibold text-[#191714] pt-2 border-t border-[#191714]/10">
                    <span>Estimated Demo Total</span>
                    <span data-testid="cart-total" className="tabular-nums">
                      {formatINR(totals.estimatedTotal)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="w-full h-12 bg-[#E86B22] text-[#FFF8ED] text-sm font-semibold tracking-wide hover:bg-[#C85615] transition-colors cursor-pointer"
                >
                  Continue to Demo Checkout
                </button>
              </div>
            )}

            {step === 'checkout' && (
              <div className="px-6 py-5 border-t border-[#191714]/12 bg-[#FFFBF4]">
                <button
                  type="submit"
                  form="demo-checkout-form"
                  className="w-full h-12 bg-[#191714] text-[#FFF8ED] text-sm font-semibold tracking-wide hover:bg-[#E86B22] transition-colors cursor-pointer tabular-nums"
                >
                  Preview Demo Order ({formatINR(totals.estimatedTotal)})
                </button>
              </div>
            )}

            {step === 'preview' && (
              <div className="px-6 py-5 border-t border-[#191714]/12 bg-[#FFFBF4]">
                <button
                  type="button"
                  onClick={handleResetDemo}
                  className="w-full h-12 bg-[#191714] text-[#FFF8ED] text-sm font-semibold tracking-wide hover:bg-[#E86B22] transition-colors cursor-pointer"
                >
                  Clear Cart & Close Demo
                </button>
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
