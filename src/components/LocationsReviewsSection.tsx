import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Clock, Copy, ExternalLink, MapPin, Navigation, Star } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/restaurantData';

interface LocationsReviewsSectionProps {
  onPlaceholderAction: (title: string, message: string) => void;
}

export function LocationsReviewsSection(_props: LocationsReviewsSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = async () => {
    const text = `Ganpat Chaat Bhandar, ${RESTAURANT_INFO.addressDisplay} (${RESTAURANT_INFO.coordinatesDisplay})`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <>
      {/* Real Location & Embedded Google Map */}
      <section
        id="locations"
        className="bg-[#F2E4CE] text-[#171310] py-20 sm:py-28 border-t border-[#171310]/10"
      >
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-6 border-b border-[#171310]/14">
            <div className="max-w-2xl">
              <h2 className="font-display text-[clamp(2.1rem,4.1vw,3.4rem)] font-medium leading-[1.07] tracking-[-0.02em] text-[#171310] text-balance">
                Right on GT&nbsp;Road,{' '}
                <span className="italic text-[#1F4A34]">Bannadevi.</span>
              </h2>
            </div>
            <p className="text-sm text-[#171310]/72 max-w-sm leading-relaxed">
              Easy to spot in Aligarh. Open live directions directly on our
              verified Google Maps pin.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Outlet Info Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5 bg-[#FFFDF9] border border-[#171310]/14 p-7 sm:p-9 flex flex-col justify-between gap-8"
            >
              <div>
                <p className="text-xs font-semibold tracking-wider uppercase text-[#1F4A34]">
                  बन्नादेवी, अलीगढ़
                </p>
                <h3 className="mt-2 font-display text-2xl sm:text-3xl font-medium text-[#171310]">
                  Ganpat Chaat Bhandar
                </h3>
                <p className="mt-1 text-sm text-[#171310]/70">
                  {RESTAURANT_INFO.cityLabel} · {RESTAURANT_INFO.regionLabel}
                </p>

                <dl className="mt-8 space-y-5 text-sm">
                  <div className="flex items-start gap-3.5 pb-4 border-b border-[#171310]/10">
                    <MapPin className="w-4 h-4 text-[#B42E16] mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-[#171310]/55">
                        Address
                      </dt>
                      <dd className="mt-1 text-[#171310]/90 leading-relaxed">
                        {RESTAURANT_INFO.addressDisplay}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5 pb-4 border-b border-[#171310]/10">
                    <Navigation className="w-4 h-4 text-[#B42E16] mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-[#171310]/55">
                        Map Coordinates
                      </dt>
                      <dd className="mt-1 text-[#171310]/90 tabular-nums">
                        {RESTAURANT_INFO.coordinatesDisplay}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <Clock className="w-4 h-4 text-[#B42E16] mt-0.5 shrink-0" aria-hidden="true" />
                    <div>
                      <dt className="text-xs font-semibold uppercase tracking-wider text-[#171310]/55">
                        Hours &amp; Updates
                      </dt>
                      <dd className="mt-1 text-[#171310]/90">
                        {RESTAURANT_INFO.hoursDisplay}
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={RESTAURANT_INFO.verifiedMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 h-12 bg-[#171310] text-[#FAF2E3] text-sm font-semibold tracking-wide inline-flex items-center justify-center gap-2 hover:bg-[#B42E16] transition-colors"
                >
                  <span>Get Directions</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="h-12 px-5 border border-[#171310]/25 text-[#171310] text-sm font-medium inline-flex items-center justify-center gap-2 hover:border-[#B42E16] hover:text-[#B42E16] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-[#1F4A34]" />
                      <span className="text-[#1F4A34]">Address Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy Address</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>

            {/* Real Embedded Google Map */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.56, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 relative min-h-[380px] lg:min-h-full bg-[#1F4A34] overflow-hidden border border-[#171310]/15"
            >
              <iframe
                title="Google Map showing Ganpat Chaat Bhandar Bannadevi, Aligarh"
                src={RESTAURANT_INFO.mapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 w-full h-full border-0"
                allowFullScreen
              />
              <a
                href={RESTAURANT_INFO.verifiedMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute top-3 right-3 z-10 inline-flex items-center gap-2 bg-[#171310]/92 text-[#FAF2E3] px-3.5 py-2 text-xs font-semibold tracking-wide hover:bg-[#D9531E] transition-colors border border-[#D4A359]/35"
              >
                <MapPin className="w-3.5 h-3.5 text-[#D4A359]" />
                <span>Open in Google Maps</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Google Reviews Invitation (Honest, Zero Fabricated Quotes) */}
      <section className="bg-[#FAF2E3] text-[#171310] editorial-grain py-20 sm:py-24 border-t border-[#171310]/10">
        <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.52, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[#171310] text-[#FAF2E3] p-8 sm:p-12 lg:p-14 border border-[#FAF2E3]/12 flex flex-col lg:flex-row lg:items-center justify-between gap-10"
          >
            <div className="max-w-2xl">
              <div className="flex items-center gap-1.5 text-[#D4A359]" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((starIdx) => (
                  <Star key={starIdx} className="w-4 h-4 fill-[#D4A359]" />
                ))}
              </div>
              <h2 className="mt-4 font-display text-[clamp(1.9rem,3.6vw,3rem)] font-medium leading-[1.1] tracking-[-0.02em] text-[#FAF2E3] text-balance">
                Stopped By Recently? Rate Us on{' '}
                <span className="italic text-[#D9531E]">Google.</span>
              </h2>
              <p className="mt-3 text-sm sm:text-[15px] leading-relaxed text-[#FAF2E3]/75 max-w-xl">
                Read visitor reviews, check counter photos, or share your own
                rating on our Google Maps listing in Bannadevi, Aligarh.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
              <a
                href={RESTAURANT_INFO.verifiedMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 h-12 px-7 bg-[#D9531E] text-[#FAF2E3] text-sm font-semibold tracking-wide hover:bg-[#B54114] transition-colors whitespace-nowrap"
              >
                <span>View Google Reviews</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <a
                href={RESTAURANT_INFO.verifiedMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 h-12 px-7 border border-[#FAF2E3]/30 text-[#E9CFA0] text-sm font-medium hover:bg-[#FAF2E3] hover:text-[#171310] transition-colors whitespace-nowrap"
              >
                <span>Get Directions</span>
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
