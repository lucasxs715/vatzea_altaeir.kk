import { motion, useReducedMotion } from 'motion/react';
import { ATELIER_PILLARS } from '../data/atelierData';

export function DifferentialsSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="diferenciais"
      className="scroll-mt-20 py-20 md:py-28 bg-[#1B1917] text-[#F7F5F0]"
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Left visual showcase */}
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between"
          >
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] uppercase text-[#C9A97E] mb-3">
                Rigor Construtivo
              </p>
              <h2 className="font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.08] font-normal text-[#F7F5F0] [text-wrap:balance] mb-6">
                Por que arquitetos escolhem a Várzea Atelier
              </h2>
            </div>

            <div className="mt-4 overflow-hidden bg-[#26201A]">
              <img
                src="/assets/aistudio/09-banner-secundario_ff87822d.jpg"
                alt="Living arquitetônico integrado com estante em nogueira maciça e sofá curvo voltado para jardim tropical"
                loading="lazy"
                referrerPolicy="no-referrer"
                className="w-full aspect-[16/10] lg:aspect-[4/3] object-cover"
              />
            </div>
          </motion.div>

          {/* Right hairline pillars */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="divide-y divide-[#F7F5F0]/15 border-y border-[#F7F5F0]/15">
              {ATELIER_PILLARS.map((pillar, idx) => (
                <motion.div
                  key={pillar.index}
                  initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: 0.45,
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="py-6 first:pt-5 last:pb-5"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="text-xs font-medium tracking-widest text-[#C9A97E] tabular-nums shrink-0">
                      {pillar.index}.
                    </span>
                    <div>
                      <h3 className="font-display text-2xl font-normal text-[#F7F5F0] mb-1.5">
                        {pillar.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#E2DDD3]/80">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
