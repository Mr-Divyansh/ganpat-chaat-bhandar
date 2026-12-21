import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { IMAGE_ASSETS, RESTAURANT_INFO } from '../data/restaurantData';
import { SafeImage } from './SafeImage';

export function StorySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const mainPhotoY = useTransform(scrollYProgress, [0, 1], [-18, 18]);
  const sidePhotoY = useTransform(scrollYProgress, [0, 1], [30, -30]);

  return (
    <section
      id="story"
      ref={sectionRef}
      className="relative bg-[#FAF2E3] text-[#171310] editorial-grain py-20 sm:py-28 lg:py-32 overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Editorial storytelling column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-6"
          >
            <p className="text-xs font-semibold tracking-wider uppercase text-[#B42E16]">
              At the Counter
            </p>

            <h2 className="font-display text-[clamp(2.15rem,4.3vw,3.5rem)] font-medium leading-[1.06] tracking-[-0.02em] text-[#171310] text-balance">
              Crisp Puris. Cold Dahi.{' '}
              <span className="italic text-[#B42E16]">Fresh Chutneys.</span>
            </h2>

            <p className="text-[15px] sm:text-base leading-[1.78] text-[#171310]/82 max-w-[52ch]">
              Right along GT Road in {RESTAURANT_INFO.cityLabel},{' '}
              {RESTAURANT_INFO.name} serves plates built on straightforward
              balance — sharp mint-green pani, sweet-tart tamarind saunth, cold
              whisked curd, and hot iron-tawa aloo tikki finished the moment you
              order.
            </p>

            <p className="text-[15px] leading-[1.75] text-[#171310]/72 max-w-[52ch]">
              Come in for a quick plate of golgappe or stay through the evening
              with butter pav bhaji, crisp masala dosa, hot momos, and chilled
              sweet lassi.
            </p>

            <div className="pt-6 border-t border-[#171310]/15 grid grid-cols-3 gap-6">
              {[
                { value: '7', label: 'Menu sections' },
                { value: '100%', label: 'Pure vegetarian' },
                { value: 'GT Road', label: 'Bannadevi, Aligarh' },
              ].map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.42,
                    delay: 0.08 + idx * 0.07,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                >
                  <p className="font-display text-2xl sm:text-[28px] font-semibold text-[#B42E16] tabular-nums">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs text-[#171310]/65 leading-snug">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Asymmetrical parallax + curtain-reveal food photography */}
          <div className="lg:col-span-7 grid grid-cols-12 gap-4 sm:gap-6 items-end">
            <motion.figure
              style={{ y: mainPhotoY }}
              initial={{ opacity: 0, clipPath: 'inset(10% 0% 0% 0%)' }}
              whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.78, ease: [0.16, 1, 0.3, 1] }}
              className="group col-span-8 aspect-[4/3] card-sheen bg-[#231C17] will-change-transform"
            >
              <SafeImage
                src={IMAGE_ASSETS.rajKachori}
                alt="Editorial presentation of Raj Kachori chaat topped with curd, sev, sprouts and pomegranate"
                fallbackTitle="Special Raj Kachori"
                fallbackVariant="chaat"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            </motion.figure>

            <motion.figure
              style={{ y: sidePhotoY }}
              initial={{ opacity: 0, clipPath: 'inset(16% 0% 0% 0%)' }}
              whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.82, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group col-span-4 aspect-[3/4] card-sheen bg-[#231C17] mb-6 will-change-transform"
            >
              <SafeImage
                src={IMAGE_ASSETS.golgappe}
                alt="Golgappe pani puri served on hammered brass with emerald mint and tamarind waters"
                fallbackTitle="Golgappe Service"
                fallbackVariant="golgappe"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            </motion.figure>

            <div className="col-span-12 flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-3 border-t border-[#171310]/14 text-xs text-[#171310]/68">
              <span>{RESTAURANT_INFO.storySubtitle}</span>
              <span className="font-semibold text-[#1F4A34] whitespace-nowrap">
                बन्नादेवी · अलीगढ़
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
