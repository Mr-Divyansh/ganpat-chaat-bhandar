import { motion } from 'framer-motion';
import { BRAND_HIGHLIGHTS } from '../data/restaurantData';

export function HighlightsSection() {
  return (
    <section className="bg-[#171310] text-[#FAF2E3] py-20 sm:py-28 border-y border-[#FAF2E3]/10">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4 space-y-4"
          >
            <h2 className="font-display text-[clamp(2.1rem,3.8vw,3.15rem)] font-medium leading-[1.08] tracking-[-0.02em] text-[#FAF2E3] text-balance">
              Explore the{' '}<span className="italic text-[#D9531E]">Menu.</span>
            </h2>
            <p className="text-sm leading-relaxed text-[#FAF2E3]/70 max-w-xs">
              Sample categories and menu content for this website concept; final details require owner approval.
            </p>
          </motion.div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-12">
            {BRAND_HIGHLIGHTS.map((item, idx) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.48,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="relative pt-6"
              >
                <motion.span
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.65,
                    delay: idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="block absolute top-0 inset-x-0 h-px bg-[#D4A359]/45 origin-left"
                  aria-hidden="true"
                />
                <span className="block font-display text-4xl font-normal text-[#D4A359]/85 tabular-nums leading-none">
                  {item.number}
                </span>
                <h3 className="mt-5 font-display text-2xl font-medium text-[#FAF2E3] tracking-[-0.01em]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-[1.7] text-[#FAF2E3]/72">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
