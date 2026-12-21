import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { BrandMark } from './BrandMark';

interface NavLinkItem {
  id: string;
  label: string;
}

const NAV_LINKS: NavLinkItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'story', label: 'Our Story' },
  { id: 'specialities', label: 'Specialities' },
  { id: 'menu', label: 'Menu' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'locations', label: 'Locations' },
  { id: 'contact', label: 'Contact' },
];

interface NavbarProps {
  activeSection: string;
  cartCount: number;
  onOpenCart: () => void;
  onNavigate: (sectionId: string) => void;
}

export function Navbar({
  activeSection,
  cartCount,
  onOpenCart,
  onNavigate,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [mobileOpen]);

  const handleLinkClick = (sectionId: string) => {
    setMobileOpen(false);
    onNavigate(sectionId);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-250 ${
          scrolled
            ? 'bg-[#171310]/98 border-b border-[#FAF2E3]/12'
            : 'bg-gradient-to-b from-[#171310]/82 via-[#171310]/35 to-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8 lg:px-10 h-[72px] flex items-center justify-between gap-3 sm:gap-6">
          {/* Zone 1: Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('home');
            }}
            className="focus-visible:outline-2 focus-visible:outline-[#E86B22] focus-visible:outline-offset-4 whitespace-nowrap shrink-0"
            aria-label="Ganpat Chaat Bhandar Home"
          >
            <span className="sm:hidden">
              <BrandMark inverted compact />
            </span>
            <span className="hidden sm:inline-flex">
              <BrandMark inverted compact={false} />
            </span>
          </a>

          {/* Zone 2: Desktop nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden xl:flex items-center gap-7 text-[13px] font-medium tracking-wide text-[#FFF8ED]/85"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.id);
                  }}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#FFF8ED] focus-visible:outline-2 focus-visible:outline-[#E86B22] focus-visible:outline-offset-4 ${
                    isActive ? 'text-[#FFF8ED]' : 'text-[#FFF8ED]/75'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#E86B22]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Compact desktop nav for lg screens (1024-1279px) */}
          <nav
            aria-label="Compact primary navigation"
            className="hidden lg:flex xl:hidden items-center gap-5 text-[13px] font-medium text-[#FFF8ED]/85"
          >
            {NAV_LINKS.filter((l) => l.id !== 'home' && l.id !== 'specialities').map(
              (link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.id);
                    }}
                    className={`relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#FFF8ED] ${
                      isActive ? 'text-[#FFF8ED]' : 'text-[#FFF8ED]/75'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#E86B22]" />
                    )}
                  </a>
                );
              },
            )}
          </nav>

          {/* Zone 3: Actions */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open cart with ${cartCount} item${cartCount === 1 ? '' : 's'}`}
              className="relative inline-flex items-center justify-center gap-2 h-10 px-3 text-sm font-medium text-[#FFF8ED] border border-[#FFF8ED]/25 hover:border-[#D6A45A] hover:text-[#D6A45A] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#E86B22] focus-visible:outline-offset-2"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Cart</span>
              <span
                data-testid="header-cart-count"
                className={`tabular-nums text-xs font-semibold px-1.5 py-0.5 leading-none transition-colors ${
                  cartCount > 0
                    ? 'bg-[#E86B22] text-[#FFF8ED]'
                    : 'bg-[#FFF8ED]/15 text-[#FFF8ED]'
                }`}
              >
                {cartCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleLinkClick('menu')}
              className="hidden sm:inline-flex items-center justify-center h-10 px-5 text-[13px] font-semibold tracking-wide bg-[#D9531E] text-[#FAF2E3] hover:bg-[#B54114] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#D4A359] focus-visible:outline-offset-2"
            >
              View Menu
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-[#FFF8ED] border border-[#FFF8ED]/25 hover:border-[#D6A45A] transition-colors cursor-pointer"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-50 lg:hidden bg-[#191714]/70 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="absolute right-0 top-0 bottom-0 w-[84%] max-w-sm bg-[#191714] border-l border-[#D6A45A]/20 flex flex-col p-6 text-[#FFF8ED]"
              aria-label="Mobile menu"
            >
              <div className="flex items-center justify-between pb-6 border-b border-[#FFF8ED]/10">
                <BrandMark inverted compact />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close mobile menu"
                  className="w-10 h-10 inline-flex items-center justify-center text-[#FFF8ED]/80 hover:text-[#FFF8ED] border border-[#FFF8ED]/20"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="flex-1 py-6 flex flex-col gap-1 overflow-y-auto">
                {NAV_LINKS.map((link, index) => {
                  const isActive = activeSection === link.id;
                  return (
                    <motion.a
                      key={link.id}
                      href={`#${link.id}`}
                      initial={{ opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.04 * index,
                        duration: 0.25,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(link.id);
                      }}
                      className={`py-3.5 px-3 text-lg font-display border-b border-[#FFF8ED]/8 flex items-center justify-between transition-colors ${
                        isActive
                          ? 'text-[#E86B22]'
                          : 'text-[#FFF8ED]/90 hover:text-[#D6A45A]'
                      }`}
                    >
                      <span>{link.label}</span>
                      <span className="text-xs font-sans tracking-widest text-[#D6A45A]/70 tabular-nums">
                        0{index + 1}
                      </span>
                    </motion.a>
                  );
                })}
              </nav>

              <div className="pt-5 border-t border-[#FFF8ED]/10 space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onNavigate('menu');
                  }}
                  className="w-full h-12 bg-[#D9531E] text-[#FAF2E3] font-semibold text-sm tracking-wide hover:bg-[#B54114] transition-colors"
                >
                  See the Menu
                </button>
                <p className="text-xs text-[#FAF2E3]/60 text-center">
                  बन्नादेवी, अलीगढ़ · GT Road
                </p>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
