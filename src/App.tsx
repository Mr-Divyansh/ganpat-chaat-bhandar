import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import Lenis from 'lenis';
import { Check, ShoppingBag } from 'lucide-react';
import { CartDrawer } from './components/CartDrawer';
import { ContactFooter } from './components/ContactFooter';
import { DishModal } from './components/DishModal';
import { GalleryLightbox } from './components/GalleryLightbox';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { HighlightsSection } from './components/HighlightsSection';
import { InfoModal } from './components/InfoModal';
import { LocationsReviewsSection } from './components/LocationsReviewsSection';
import { MenuSection } from './components/MenuSection';
import {
  ScrollToTopButton,
  SignatureMarquee,
  SpiceRibbon,
} from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { SpecialitiesSection } from './components/SpecialitiesSection';
import { StorySection } from './components/StorySection';
import { GALLERY_ITEMS } from './data/restaurantData';
import type { CartItem, MenuItem } from './types';
import {
  addItemToCart,
  calculateCartTotals,
  getNextGalleryIndex,
  removeItemFromCart,
  updateCartQuantity,
} from './utils/menuLogic';

const CART_STORAGE_KEY = 'ganpat_chaat_demo_cart_v1';
const SECTION_IDS = [
  'home',
  'story',
  'specialities',
  'menu',
  'gallery',
  'locations',
  'contact',
];

function loadInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [cart, setCart] = useState<CartItem[]>(() => loadInitialCart());
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [selectedDish, setSelectedDish] = useState<MenuItem | null>(null);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [infoModal, setInfoModal] = useState<{ title: string; message: string } | null>(
    null,
  );
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  const totals = calculateCartTotals(cart);
  const hasOverlayOpen =
    isCartOpen || selectedDish !== null || lightboxIndex !== null || infoModal !== null;

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota issues in private browsing
    }
  }, [cart]);

  // Butter-smooth inertia scrolling with Lenis (respects prefers-reduced-motion)
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.35,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    return () => {
      window.cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // Pause Lenis while a modal or cart drawer is open
  useEffect(() => {
    const lenis = lenisRef.current;
    if (!lenis) return;
    if (hasOverlayOpen) {
      lenis.stop();
    } else {
      lenis.start();
    }
  }, [hasOverlayOpen]);

  // Scroll-spy active section tracking
  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const scrollMarker = window.scrollY + 150;
        let nextActive = 'home';
        for (let i = SECTION_IDS.length - 1; i >= 0; i--) {
          const id = SECTION_IDS[i];
          const el = document.getElementById(id);
          if (el && el.offsetTop <= scrollMarker) {
            nextActive = id;
            break;
          }
        }
        setActiveSection(nextActive);
        ticking = false;
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const handleNavigate = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (!el) return;
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { offset: -74, duration: 1.3 });
    } else {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleScrollTop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { duration: 1.35 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleAddToCart = useCallback((item: MenuItem, quantity = 1) => {
    setCart((prev) => addItemToCart(prev, item, quantity));
    setToastMessage(`Added ${quantity} × ${item.name} to cart`);
  }, []);

  const handleUpdateQty = useCallback((itemId: string, delta: number) => {
    setCart((prev) => updateCartQuantity(prev, itemId, delta));
  }, []);

  const handleRemoveItem = useCallback((itemId: string) => {
    setCart((prev) => removeItemFromCart(prev, itemId));
  }, []);

  const handleClearCart = useCallback(() => {
    setCart([]);
  }, []);

  const handleLightboxNavigate = useCallback((direction: 'prev' | 'next') => {
    setLightboxIndex((prev) =>
      prev === null ? null : getNextGalleryIndex(prev, direction, GALLERY_ITEMS.length),
    );
  }, []);

  const handlePlaceholderAction = useCallback((title: string, message: string) => {
    setInfoModal({ title, message });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAF2E3] text-[#171310] flex flex-col">
        <Navbar
          activeSection={activeSection}
          cartCount={totals.itemCount}
          onOpenCart={() => setIsCartOpen(true)}
          onNavigate={handleNavigate}
        />

        <main className="flex-1">
          <HeroSection
            onExploreMenu={() => handleNavigate('menu')}
            onDiscoverStory={() => handleNavigate('story')}
          />

          <SignatureMarquee />

          <StorySection />

          <SpecialitiesSection
            onSelectDish={setSelectedDish}
            onQuickAdd={(item) => handleAddToCart(item, 1)}
          />

          <MenuSection
            onSelectDish={setSelectedDish}
            onQuickAdd={(item) => handleAddToCart(item, 1)}
          />

          <SpiceRibbon />

          <HighlightsSection />

          <GallerySection onOpenLightbox={setLightboxIndex} />

          <LocationsReviewsSection onPlaceholderAction={handlePlaceholderAction} />

          <ContactFooter
            onNavigate={handleNavigate}
            onPlaceholderAction={handlePlaceholderAction}
          />
        </main>

        <ScrollToTopButton onScrollTop={handleScrollTop} />

        {/* Modals & Drawers */}
        <DishModal
          dish={selectedDish}
          onClose={() => setSelectedDish(null)}
          onAddToCart={handleAddToCart}
        />

        <CartDrawer
          isOpen={isCartOpen}
          cart={cart}
          onClose={() => setIsCartOpen(false)}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveItem}
          onClearCart={handleClearCart}
          onBrowseMenu={() => handleNavigate('menu')}
        />

        <GalleryLightbox
          items={GALLERY_ITEMS}
          activeIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={handleLightboxNavigate}
        />

        <InfoModal
          title={infoModal?.title ?? null}
          message={infoModal?.message ?? null}
          onClose={() => setInfoModal(null)}
        />

        {/* Subtle Add-to-Cart Toast */}
        <AnimatePresence>
          {toastMessage && (
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 14 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              role="status"
              aria-live="polite"
              className="fixed bottom-5 right-5 z-40 max-w-sm bg-[#171310] text-[#FAF2E3] border border-[#D4A359]/45 px-4 py-3 flex items-center gap-3 shadow-xl shadow-black/25"
            >
              <Check className="w-4 h-4 text-[#D4A359] shrink-0" aria-hidden="true" />
              <span className="text-xs sm:text-sm font-medium leading-snug">
                {toastMessage}
              </span>
              <button
                type="button"
                onClick={() => {
                  setToastMessage(null);
                  setIsCartOpen(true);
                }}
                className="ml-1 text-xs font-semibold text-[#D4A359] hover:text-[#FAF2E3] inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                View
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
