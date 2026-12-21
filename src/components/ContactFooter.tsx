import { ArrowUpRight, MapPin, MessageCircle, Phone } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';
import { BrandMark } from './BrandMark';

interface ContactFooterProps {
  onNavigate: (sectionId: string) => void;
  onPlaceholderAction: (title: string, message: string) => void;
}

export function ContactFooter({
  onNavigate,
  onPlaceholderAction,
}: ContactFooterProps) {
  const handleCall = () => {
    if (RESTAURANT_INFO.verifiedPhoneHref) {
      window.location.href = `tel:${RESTAURANT_INFO.verifiedPhoneHref}`;
      return;
    }
    onPlaceholderAction(
      'Direct Phone Number',
      'Check our official Google Maps listing for the latest verified phone number and live counter timings.',
    );
  };

  const handleWhatsApp = () => {
    if (RESTAURANT_INFO.verifiedWhatsappNumber) {
      window.open(
        `https://wa.me/${RESTAURANT_INFO.verifiedWhatsappNumber}`,
        '_blank',
        'noopener,noreferrer',
      );
      return;
    }
    onPlaceholderAction(
      'WhatsApp Connect',
      'Direct WhatsApp ordering can be enabled instantly once the restaurant shares its official WhatsApp Business number.',
    );
  };

  const handleSocial = (platform: string, url: string) => {
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }
    onPlaceholderAction(
      `${platform} Page`,
      `Connect the official ${platform} profile URL for ${RESTAURANT_INFO.name} whenever ready.`,
    );
  };

  return (
    <>
      {/* Contact Section */}
      <section
        id="contact"
        className="bg-[#1F4A34] text-[#FAF2E3] py-20 sm:py-28"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
            <div className="lg:col-span-7">
              <h2 className="font-display text-[clamp(2.25rem,4.5vw,3.85rem)] font-medium leading-[1.06] tracking-[-0.02em] text-[#FAF2E3] text-balance">
                Stop By This{' '}
                <span className="italic text-[#E9CFA0]">Evening.</span>
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#FAF2E3]/84 max-w-xl">
                Craving crisp golgappe, hot aloo tikki, or a plate of butter pav
                bhaji? Drop by {RESTAURANT_INFO.name} on GT Road in{' '}
                {RESTAURANT_INFO.cityLabel}.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={RESTAURANT_INFO.verifiedMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 h-12 px-6 bg-[#D9531E] text-[#FAF2E3] text-sm font-semibold hover:bg-[#B54114] transition-colors"
                >
                  <MapPin className="w-4 h-4" />
                  <span>Get Directions</span>
                </a>
                <button
                  type="button"
                  onClick={handleCall}
                  className="inline-flex items-center gap-2 h-12 px-6 bg-[#FAF2E3] text-[#171310] text-sm font-semibold hover:bg-[#E9CFA0] transition-colors cursor-pointer"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Counter</span>
                </button>
                <button
                  type="button"
                  onClick={handleWhatsApp}
                  className="inline-flex items-center gap-2 h-12 px-6 border border-[#FAF2E3]/35 text-[#FAF2E3] text-sm font-medium hover:border-[#D4A359] hover:text-[#E9CFA0] transition-colors cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 border-t lg:border-t-0 lg:border-l border-[#FAF2E3]/20 pt-8 lg:pt-0 lg:pl-10 space-y-5 text-sm">
              <div>
                <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#E9CFA0]">
                  Address
                </p>
                <p className="mt-1 text-[#FAF2E3]/90">{RESTAURANT_INFO.addressDisplay}</p>
                <p className="mt-0.5 text-xs text-[#E9CFA0]/80 tabular-nums">
                  {RESTAURANT_INFO.coordinatesDisplay}
                </p>
              </div>
              <div>
                <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#E9CFA0]">
                  Inquiries
                </p>
                <p className="mt-1 text-[#FAF2E3]/88">{RESTAURANT_INFO.phoneDisplay}</p>
              </div>
              <div>
                <p className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#E9CFA0]">
                  Hours
                </p>
                <p className="mt-1 text-[#FAF2E3]/88">{RESTAURANT_INFO.hoursDisplay}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editorial Dark Footer */}
      <footer className="bg-[#171310] text-[#FAF2E3] pt-16 pb-10 border-t border-[#FAF2E3]/10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#FAF2E3]/12">
            <div className="lg:col-span-5 space-y-4">
              <BrandMark inverted />
              <p className="font-display italic text-lg text-[#D4A359]">
                {RESTAURANT_INFO.tagline}
              </p>
              <p className="text-xs leading-relaxed text-[#FAF2E3]/68 max-w-sm">
                Pure vegetarian chaat, golgappe, South Indian staples, momos and
                sweets on GT Road in {RESTAURANT_INFO.cityLabel}.
              </p>
            </div>

            <div className="lg:col-span-3 space-y-3">
              <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#D4A359]">
                Explore
              </p>
              <ul className="space-y-2.5 text-sm text-[#FAF2E3]/75">
                {[
                  { id: 'home', label: 'Home' },
                  { id: 'story', label: 'Our Story' },
                  { id: 'specialities', label: 'Popular Plates' },
                  { id: 'menu', label: 'Full Menu' },
                  { id: 'gallery', label: 'Gallery' },
                  { id: 'locations', label: 'Location & Map' },
                ].map((link) => (
                  <li key={link.id}>
                    <a
                      href={`#${link.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        onNavigate(link.id);
                      }}
                      className="hover:text-[#D9531E] transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-4 space-y-3">
              <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#D4A359]">
                Connect
              </p>
              <div className="flex flex-col items-start gap-2.5 text-sm text-[#FAF2E3]/75">
                <a
                  href={RESTAURANT_INFO.verifiedMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 hover:text-[#D9531E] transition-colors"
                >
                  <span>Google Maps Location</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
                <button
                  type="button"
                  onClick={() =>
                    handleSocial('Instagram', RESTAURANT_INFO.verifiedInstagramUrl)
                  }
                  className="inline-flex items-center gap-1.5 hover:text-[#D9531E] transition-colors cursor-pointer"
                >
                  <span>Instagram</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleSocial('Facebook', RESTAURANT_INFO.verifiedFacebookUrl)
                  }
                  className="inline-flex items-center gap-1.5 hover:text-[#D9531E] transition-colors cursor-pointer"
                >
                  <span>Facebook</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#FAF2E3]/55">
            <p>© {new Date().getFullYear()} {RESTAURANT_INFO.name} · {RESTAURANT_INFO.cityLabel}</p>
            <p>Website by {RESTAURANT_INFO.preparedBy}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
